// A cooperative job scheduler. Rendering of long lists is split into jobs that
// run in priority order inside time-boxed slices, each slice one task posted
// through a MessageChannel, so input can be handled between slices.

export const Priority = Object.freeze({
    IMMEDIATE: 0,
    HIGH: 1,
    NORMAL: 2,
    LOW: 3,
    IDLE: 4,
});

const PRIORITY_NAMES = ["immediate", "high", "normal", "low", "idle"];

class Job {
    constructor(id, callback, priority, label) {
        this.id = id;
        this.callback = callback;
        this.priority = priority;
        this.label = label;
        this.cancelled = false;
    }
}

export class Scheduler {
    #queues = PRIORITY_NAMES.map(() => []);
    #jobsById = new Map();
    #nextId = 1;
    #channel = null;
    #slicePending = false;
    #idleWaiters = [];
    #running = false;
    #stats = { slices: 0, jobs: 0, cancelled: 0, longestSlice: 0, byLabel: new Map() };

    constructor({ sliceBudget = 8 } = {}) {
        this.sliceBudget = sliceBudget;
    }

    addJob(callback, priority = Priority.NORMAL, label = "anonymous") {
        if (typeof callback !== "function")
            throw new TypeError("Scheduler jobs must be functions");
        const job = new Job(this.#nextId++, callback, priority, label);
        this.#queues[priority].push(job);
        this.#jobsById.set(job.id, job);
        this.#requestSlice();
        return job.id;
    }

    cancelJob(id) {
        const job = this.#jobsById.get(id);
        if (!job)
            return false;
        job.cancelled = true;
        this.#jobsById.delete(id);
        this.#stats.cancelled++;
        return true;
    }

    hasPendingJobs(maxPriority = Priority.IDLE) {
        for (let priority = 0; priority <= maxPriority; priority++) {
            for (const job of this.#queues[priority]) {
                if (!job.cancelled)
                    return true;
            }

        }
        return false;
    }

    // Resolves once every queued job, including ones queued by other jobs, has
    // run.
    whenIdle() {
        if (!this.#running && !this.hasPendingJobs())
            return Promise.resolve();
        return new Promise((resolve) => this.#idleWaiters.push(resolve));
    }

    get stats() {
        return this.#stats;
    }

    #requestSlice() {
        if (this.#slicePending)
            return;
        this.#slicePending = true;
        if (!this.#channel) {
            this.#channel = new MessageChannel();
            this.#channel.port1.onmessage = () => this.#runSlice();
        }
        this.#channel.port2.postMessage(null);
    }

    #takeNextJob() {
        for (const queue of this.#queues) {
            while (queue.length) {
                const job = queue.shift();
                if (!job.cancelled)
                    return job;
            }
        }
        return null;
    }

    #runSlice() {
        this.#slicePending = false;
        this.#running = true;
        const start = performance.now();
        const deadline = start + this.sliceBudget;
        this.#stats.slices++;
        for (let job = this.#takeNextJob(); job; job = this.#takeNextJob()) {
            this.#jobsById.delete(job.id);
            this.#stats.jobs++;
            this.#stats.byLabel.set(job.label, (this.#stats.byLabel.get(job.label) ?? 0) + 1);
            try {
                job.callback();
            } catch (error) {
                reportJobError(job, error);
            }
            if (job.priority > Priority.IMMEDIATE && performance.now() >= deadline)
                break;
        }
        this.#running = false;
        this.#stats.longestSlice = Math.max(this.#stats.longestSlice, performance.now() - start);
        if (this.hasPendingJobs())
            this.#requestSlice();
        else
            this.#notifyIdle();
    }

    #notifyIdle() {
        const waiters = this.#idleWaiters;
        this.#idleWaiters = [];
        for (const resolve of waiters)
            resolve();
    }
}

function reportJobError(job, error) {
    // Rethrown from a separate task so one broken job does not take down the
    // slice, but still reaches the console and the harness error handler.
    queueMicrotask(() => {
        error.message = `[scheduler:${job.label}] ${error.message}`;
        throw error;
    });
}

export const scheduler = new Scheduler();

// Keeps at most one evaluation in flight. Changes made while the worker is
// busy are folded into a single follow-up request carrying the latest state.

export class GraphConnection {
    #worker;
    #inFlight = false;
    #dirty = false;

    constructor(worker, buildRequest, onResult) {
        this.#worker = worker;
        this.buildRequest = buildRequest;
        this.onResult = onResult;
        worker.addEventListener("message", (event) => this.#receive(event.data));
    }

    static handshake(worker) {
        return new Promise((resolve) => {
            const listener = (event) => {
                if (event.data.type === "ready") {
                    worker.removeEventListener("message", listener);
                    resolve();
                }
            };
            worker.addEventListener("message", listener);
            worker.postMessage({ type: "hello" });
        });
    }

    get busy() {
        return this.#inFlight;
    }

    schedule() {
        if (this.#inFlight) {
            this.#dirty = true;
            return;
        }
        this.#send();
    }

    #send() {
        this.#inFlight = true;
        this.#worker.postMessage({ type: "evaluate", ...this.buildRequest() });
    }

    #receive(message) {
        if (message.type !== "result")
            return;
        this.#inFlight = false;
        if (this.#dirty) {
            this.#dirty = false;
            this.#send();
        }
        this.onResult(message);
    }
}

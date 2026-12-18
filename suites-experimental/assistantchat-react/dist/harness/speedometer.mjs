import { BenchmarkConnector } from "../speedometer-utils/benchmark.mjs";
import { Harness } from "./navigation.mjs";
import { createSteps } from "./steps.mjs";
import { appName, appVersion, createSuites } from "./workload-test.mjs";

// Opened on its own, the shell loads the conversation and lets you use it:
// what you send is answered by the recorded reply. In the Speedometer frame,
// or with ?benchmark, it prepares and waits for the suite. ?journey runs the
// steps (?journey=<n> times) and leaves the per-step times in
// window.journeyResult, the unscored steps marked ignored.
const harness = new Harness();
window.chatHarness = harness;
await harness.prepare();
const params = new URLSearchParams(location.search);

if (window.top !== window || params.has("benchmark")) {
    new BenchmarkConnector(createSuites(harness), appName, appVersion).connect();
} else if (params.has("journey")) {
    const result = { steps: [], done: false };
    window.journeyResult = result;
    const iterations = Number(params.get("journey")) || 1;
    for (let i = 0; i < iterations; i++) {
        for (const step of createSteps()) {
            const start = performance.now();
            try {
                await step.run(harness);
                result.steps.push({ name: step.name, ms: Math.round(performance.now() - start), ...(step.ignoreResult && { ignored: true }) });
            } catch (error) {
                result.steps.push({ name: step.name, error: String(error.stack ?? error) });
                result.done = true;
                throw error;
            }
        }
    }
    result.done = true;
} else {
    await harness.navigate();
}

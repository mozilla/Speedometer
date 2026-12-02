// Connects the workload to Speedometer. Opened on its own the page opens the document at once
// (src/app/main.js); in a frame, or with ?benchmark, it waits for the suite, whose first step opens
// it. ?benchmark&journey runs the steps once and leaves the times in window.journeyResult.
import { BenchmarkConnector } from "../speedometer-utils/benchmark.mjs";
import { steps } from "./steps.mjs";
import suites, { appName, appVersion } from "./workload-test.mjs";

await window.docsFontsReady;
const params = new URLSearchParams(location.search);

if (params.has("journey")) {
    const result = { steps: [], done: false };
    window.journeyResult = result;
    for (const step of steps) {
        const start = performance.now();
        try {
            step.run();
            result.steps.push({ name: step.name, ms: Math.round((performance.now() - start) * 10) / 10 });
        } catch (error) {
            result.steps.push({ name: step.name, error: String(error.stack ?? error) });
            break;
        }
        await new Promise((resolve) => setTimeout(resolve, 0));
    }
    result.done = true;
} else if (window.top !== window || params.has("benchmark")) {
    new BenchmarkConnector(suites, appName, appVersion).connect();
}

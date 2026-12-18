import { AsyncBenchmarkStep, AsyncBenchmarkSuite } from "../speedometer-utils/benchmark.mjs";
import { createSteps } from "./steps.mjs";

export const appName = "assistantchat-react";
export const appVersion = "0.1.0";

export function createSuites(harness) {
    return {
        default: new AsyncBenchmarkSuite(
            "AssistantChat-React",
            createSteps().map((step) => Object.assign(new AsyncBenchmarkStep(step.name, () => step.run(harness)), { ignoreResult: !!step.ignoreResult }))
        ),
    };
}

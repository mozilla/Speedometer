import { BenchmarkStep, BenchmarkSuite } from "../speedometer-utils/benchmark.mjs";
import { steps } from "./steps.mjs";

export const appName = "docseditor-closure";
export const appVersion = "0.1.0";

const suites = {
    default: new BenchmarkSuite(
        "DocsEditor-Closure",
        steps.map((step) => new BenchmarkStep(step.name, step.run))
    ),
};

export default suites;

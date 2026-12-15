// The numbers on the Results page, read from the experiment output in
// research/results/ at build time, so they cannot drift from the real runs.
import rgbMetrics from "../research/results/rgb_test_metrics.json";
import rgbHistory from "../research/results/rgb_history.json";
import msMetrics from "../research/results/multispectral_test_metrics.json";
import msHistory from "../research/results/multispectral_history.json";
import { EUROSAT_CLASSES } from "./classes";

export interface ModelResult {
  testAcc: number;
  precision: number;
  recall: number;
  f1: number;
  bestVal: number;
  f1ByClass: number[]; // in EUROSAT_CLASSES order
}

interface Metrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
  // sklearn's report also holds "accuracy" (a plain number) and the averages.
  report: Record<string, { "f1-score": number } | number>;
}

export function toResult(metrics: Metrics, bestVal: number): ModelResult {
  return {
    testAcc: metrics.accuracy,
    precision: metrics.precision,
    recall: metrics.recall,
    f1: metrics.f1,
    bestVal,
    f1ByClass: EUROSAT_CLASSES.map((c) => {
      const row = metrics.report[c];
      if (typeof row !== "object") throw new Error(`class ${c} missing from the metrics report`);
      return row["f1-score"];
    }),
  };
}

export const RUN = {
  rgb: toResult(rgbMetrics, rgbHistory.best_val_acc),
  ms: toResult(msMetrics, msHistory.best_val_acc),
};

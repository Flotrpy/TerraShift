import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { EUROSAT_CLASSES } from "../lib/classes";
import manifest from "../lib/dataset-sample-manifest.json";
import { RUN, toResult } from "../lib/results";
import rgbMetrics from "../research/results/rgb_test_metrics.json";

const root = join(__dirname, "..");

/** The class list from a Python file: the strings inside `CLASSES = [ ... ]`. */
function pythonClasses(file: string): string[] {
  const src = readFileSync(join(root, file), "utf8");
  const block = /^CLASSES\s*=\s*\[([\s\S]*?)\]/m.exec(src);
  if (!block) throw new Error(`no CLASSES list in ${file}`);
  return [...block[1].matchAll(/["']([A-Za-z]+)["']/g)].map((m) => m[1]);
}

describe("class order is the same everywhere", () => {
  // The model predicts an index; the order must match or every label is wrong.
  it("inference/model.py", () => expect(pythonClasses("inference/model.py")).toEqual([...EUROSAT_CLASSES]));
  it("research/experiments/data.py", () =>
    expect(pythonClasses("research/experiments/data.py")).toEqual([...EUROSAT_CLASSES]));
});

describe("dataset library sample", () => {
  it("every image exists and has a known class", () => {
    for (const { src, trueClass } of manifest) {
      expect(EUROSAT_CLASSES).toContain(trueClass);
      expect(existsSync(join(root, "public", src)), src).toBe(true);
      expect(src).toContain(`/${trueClass}/`);
    }
  });
  it("covers every class", () => {
    expect(new Set(manifest.map((m) => m.trueClass))).toEqual(new Set(EUROSAT_CLASSES));
  });
});

describe("results page numbers", () => {
  it("come straight from the metrics files", () => {
    expect(RUN.rgb.testAcc).toBe(rgbMetrics.accuracy);
    expect(RUN.rgb.f1ByClass).toHaveLength(EUROSAT_CLASSES.length);
    EUROSAT_CLASSES.forEach((c, i) => expect(RUN.rgb.f1ByClass[i]).toBe(rgbMetrics.report[c]["f1-score"]));
  });
  it("are proper fractions", () => {
    for (const m of [RUN.rgb, RUN.ms]) {
      for (const v of [m.testAcc, m.precision, m.recall, m.f1, m.bestVal, ...m.f1ByClass]) {
        expect(v).toBeGreaterThan(0);
        expect(v).toBeLessThanOrEqual(1);
      }
    }
  });
  it("overall accuracy equals weighted recall, as scikit-learn defines it", () => {
    expect(RUN.rgb.testAcc).toBeCloseTo(RUN.rgb.recall, 10);
    expect(RUN.ms.testAcc).toBeCloseTo(RUN.ms.recall, 10);
  });
  it("a metrics file missing a class is rejected, not shown as a gap", () => {
    const { AnnualCrop: _drop, ...rest } = rgbMetrics.report;
    void _drop;
    expect(() => toResult({ ...rgbMetrics, report: rest }, 0.9)).toThrow(/AnnualCrop/);
  });
});

import Image from "next/image";

import { EUROSAT_CLASSES as CLASSES } from "@/lib/classes";
import { RUN } from "@/lib/results";

const pct = (v: number) => `${(v * 100).toFixed(2)}%`;

export default function ResultsPage() {
  const gap = ((RUN.rgb.testAcc - RUN.ms.testAcc) * 100).toFixed(2);
  return (
    <div className="max-w-4xl space-y-12">
      <div className="rounded-xl border border-ink/10 bg-inv text-inv-fg px-6 py-8 sm:px-8 sm:py-10 space-y-8 -mx-2 sm:mx-0">
        <div className="grid gap-6 sm:grid-cols-[1.2fr_1fr] sm:items-start">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-inv-accent">
              Experimental findings overview
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold leading-tight text-inv-accent">
              RGB leads in the current experimental setup.
            </h1>
          </div>
          <p className="text-sm text-inv-fg/80 leading-relaxed sm:pt-1">
            In this specific baseline configuration, RGB transfer learning achieved{" "}
            {pct(RUN.rgb.testAcc)} test accuracy versus {pct(RUN.ms.testAcc)} for the 13-band
            multispectral model &mdash; a gap of {gap} percentage points.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-inv-fg/15 bg-inv-2 p-5">
            <p className="text-3xl font-semibold text-inv-accent">{pct(RUN.rgb.testAcc)}</p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-wide text-inv-fg/65">RGB test accuracy</p>
          </div>
          <div className="rounded-lg border border-inv-fg/15 bg-inv-2 p-5">
            <p className="text-3xl font-semibold text-inv-accent">{pct(RUN.ms.testAcc)}</p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-wide text-inv-fg/65">Multispectral test accuracy</p>
          </div>
          <div className="rounded-lg border border-inv-fg/15 bg-inv-2 p-5">
            <p className="text-3xl font-semibold text-inv-accent">+{gap}%</p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-wide text-inv-fg/65">RGB configuration gap</p>
          </div>
        </div>

        <div className="rounded-lg border border-inv-fg/15 bg-inv-2 p-5 space-y-2">
          <p className="font-mono text-[11px] uppercase tracking-wide text-inv-accent">Scientific interpretation note</p>
          <p className="text-sm text-inv-fg/80 leading-relaxed">
            This gap reflects the current baseline configuration &mdash; only the final classification
            layer was fine-tuned, and the multispectral model&apos;s 13-band input layer was adapted
            without extensive pretraining. It does <span className="italic">not</span> establish a
            universal superiority of RGB over multispectral satellite data.
          </p>
        </div>

        <p className="text-xs text-inv-fg/65">
          Training run on a Colab T4 GPU, September 17, 2026. Split 70/15/15, seed 42. Numbers may
          shift slightly between runs; an earlier September 16 run is kept in the research log for
          comparison.
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-medium text-ink">Overall test performance</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-ink/70 border-b border-ink/15">
              <tr>
                <th className="py-2 pr-4 font-medium">Model</th>
                <th className="py-2 pr-4 font-medium">Test accuracy</th>
                <th className="py-2 pr-4 font-medium">Weighted precision</th>
                <th className="py-2 pr-4 font-medium">Weighted recall</th>
                <th className="py-2 pr-4 font-medium">Weighted F1</th>
                <th className="py-2 font-medium">Best val accuracy</th>
              </tr>
            </thead>
            <tbody className="text-ink/90">
              {[["RGB ResNet50 (3 bands)", RUN.rgb], ["Multispectral ResNet50 (13 bands)", RUN.ms]].map(([name, m]) => {
                const r = m as typeof RUN.rgb;
                return (
                  <tr key={name as string} className="border-b border-ink/10">
                    <td className="py-2 pr-4">{name as string}</td>
                    <td className="py-2 pr-4 font-mono">{pct(r.testAcc)}</td>
                    <td className="py-2 pr-4 font-mono">{pct(r.precision)}</td>
                    <td className="py-2 pr-4 font-mono">{pct(r.recall)}</td>
                    <td className="py-2 pr-4 font-mono">{pct(r.f1)}</td>
                    <td className="py-2 font-mono">{pct(r.bestVal)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-medium text-ink">Training curves</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Image src="/figures/rgb_curves.png" alt="RGB training/validation loss and accuracy curves" width={800} height={500} className="rounded-md border border-ink/15 bg-white w-full" />
            <p className="text-xs text-ink/70">RGB ResNet50 — loss and accuracy over 10 epochs.</p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-medium text-ink">Confusion matrices</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Image src="/figures/rgb_confusion_matrix.png" alt="RGB model confusion matrix" width={800} height={800} className="rounded-md border border-ink/15 bg-white w-full" />
            <p className="text-xs text-ink/70">RGB ResNet50 test-set confusion matrix.</p>
          </div>
          <div className="space-y-2">
            <Image src="/figures/multispectral_confusion_matrix.png" alt="Multispectral model confusion matrix" width={800} height={800} className="rounded-md border border-ink/15 bg-white w-full" />
            <p className="text-xs text-ink/70">Multispectral ResNet50 test-set confusion matrix.</p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-medium text-ink">Per-class F1</h2>
        <p className="text-sm text-ink/70">
          Measured on this run&apos;s test set. Harder classes here reflect this data and setup, not
          fixed properties of those land-cover types.
        </p>
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {CLASSES.map((c, i) => (
            <div key={c} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 py-3 text-sm sm:grid-cols-[11rem_1fr_9.5rem]">
              <span className="col-span-2 text-ink/85 sm:col-span-1">{c}</span>
              <div className="space-y-1.5" role="img" aria-label={`${c}: RGB F1 ${RUN.rgb.f1ByClass[i].toFixed(3)}, multispectral F1 ${RUN.ms.f1ByClass[i].toFixed(3)}`}>
                <div className="h-2 rounded-sm bg-ink/[0.08]">
                  <div className="h-full rounded-sm bg-series-a" style={{ width: `${RUN.rgb.f1ByClass[i] * 100}%` }} />
                </div>
                <div className="h-2 rounded-sm bg-ink/[0.08]">
                  <div className="h-full rounded-sm bg-series-b" style={{ width: `${RUN.ms.f1ByClass[i] * 100}%` }} />
                </div>
              </div>
              <div className="space-y-1 text-right font-mono text-xs leading-[0.5rem]">
                <p className="flex h-2 items-center justify-end gap-2 text-ink"><span className="text-series-a">RGB</span><span className="w-11 text-right">{RUN.rgb.f1ByClass[i].toFixed(3)}</span></p>
                <p className="mt-1.5 flex h-2 items-center justify-end gap-2 text-ink/80"><span className="text-series-b">MS</span><span className="w-11 text-right">{RUN.ms.f1ByClass[i].toFixed(3)}</span></p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex gap-6 text-xs text-ink/70" aria-hidden>
          <span className="flex items-center gap-2"><span className="inline-block h-2 w-6 rounded-sm bg-series-a" />RGB</span>
          <span className="flex items-center gap-2"><span className="inline-block h-2 w-6 rounded-sm bg-series-b" />Multispectral (MS)</span>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-medium text-ink">Error analysis (Grad-CAM)</h2>
        <p className="text-ink/75 text-sm">
          Grad-CAM on the multispectral model surfaced an overconfident mistake: a Residential patch
          predicted as SeaLake at roughly 95% confidence. It is kept as an error-analysis example, not
          a success case. Grad-CAM shows where the model focused; it does not prove why it was wrong.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Image src="/figures/gradcam_rgb_example.png" alt="Grad-CAM example on a correctly classified RGB image" width={800} height={400} className="rounded-md border border-ink/15 bg-white w-full" />
            <p className="text-xs text-ink/70">Grad-CAM on a correctly classified RGB example.</p>
          </div>
          <div className="space-y-2">
            <Image src="/figures/gradcam_multispectral_error_residential.png" alt="Grad-CAM on the overconfident Residential to SeaLake misclassification" width={800} height={400} className="rounded-md border border-ink/15 bg-white w-full" />
            <p className="text-xs text-ink/70">Grad-CAM on the Residential → SeaLake error case.</p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-medium text-ink">Coming next</h2>
        <p className="text-ink/75 text-sm">
          Live inference in the Dataset Library and Upload &amp; Predict needs the trained RGB
          checkpoint wired up behind the FastAPI inference backend.
        </p>
      </section>
    </div>
  );
}

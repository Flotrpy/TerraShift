# TerraShift

Transfer learning on Sentinel-2 satellite imagery (EuroSAT) for land-cover classification, with an interactive
research website that lets visitors run real inference against the trained model.

## Research questions

- **Main:** How effectively can transfer learning using Sentinel-2 satellite imagery classify land-cover types,
  and can these classifications be used to identify potential land-cover changes?
- **Secondary:** Does multispectral Sentinel-2 imagery improve land-cover classification performance compared
  with RGB imagery?

## Repository structure

```
TerraShift/
├── app/            # Next.js frontend (Home, Dataset Library, Model Demo, Research, Methodology, Results, GitHub)
├── components/     # Shared React components
├── lib/            # Frontend utilities (API client, types)
├── public/         # Static assets
├── inference/      # FastAPI inference backend (GET /health, POST /predict)
├── research/
│   ├── experiments/  # Training + evaluation scripts
│   ├── results/       # Metrics, logs (no raw images)
│   ├── figures/        # Confusion matrices, curves, Grad-CAM
│   ├── prompts/
│   └── research_log.md
└── notebooks/      # Exploratory notebooks
```

## Dataset

[EuroSAT](https://github.com/phelber/EuroSAT) — 27,000 labeled Sentinel-2 patches across 10 land-cover classes
(AnnualCrop, Forest, HerbaceousVegetation, Highway, Industrial, Pasture, PermanentCrop, Residential, River,
SeaLake), in both RGB and 13-band multispectral form. Not committed to this repo — see `research/experiments/data.py`
for the download + split (70/15/15, seed 42).

## Models

- **RGB baseline:** ResNet50 (ImageNet-pretrained), frozen backbone, 10-class head. See `research/experiments/train_rgb.py`.
- **Multispectral baseline:** ResNet50 with a 13-channel first convolution, initialized from RGB weights.
  See `research/experiments/train_multispectral.py`.

Reported accuracy/precision/recall/F1 numbers always come from actual experiment runs logged under
`research/results/` — never hardcoded.

## Inference backend

```
cd inference
pip install -r requirements.txt
uvicorn main:app --reload
```

`GET /health`, `POST /predict` (multipart image upload → prediction, confidence, per-class probabilities).

## Frontend

```
npm install
npm run dev
```

The Model Demo page calls the inference backend at `NEXT_PUBLIC_INFERENCE_API_URL` (for example
`http://localhost:8000` when running `uvicorn` locally).

## Results

Numbers from the Colab T4 run of 2026-09-17 (70/15/15 split, seed 42, 4,050 test images), read from
`research/results/` by the Results page:

| Model | Test accuracy | Weighted F1 | Best validation accuracy |
|---|---|---|---|
| RGB ResNet50, frozen backbone | 94.96% | 94.95% | 94.27% |
| 13-band ResNet50, adapted first layer | 88.12% | 87.87% | 88.00% |

This is one run per model with no error bars, and only the classification layer (and the 13-band first
layer) was trained, so it does not show that RGB is better than multispectral in general. The
2026-09-16 run (94.79% and 87.06%) is kept in `research/results/run_2026-09-16_colab_t4.json`.

## Checks

```
npm run lint
npm run typecheck
npm test
npm run build
```

`npm test` checks that the class order is the same in the site, the inference service and the training
code, that every Dataset Library image exists, and that the Results page numbers come from the metrics files.

## Status

The site, inference service and both baseline experiments exist. The model-demo page needs the inference
backend running (see above); `research/research_log.md` has the progress notes.

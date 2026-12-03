---
title: Architectural Gravity Research Lab
emoji: 🌐
colorFrom: gray
colorTo: blue
sdk: static
app_file: index.html
pinned: true
short_description: Explore model-native information architecture
---

# Architectural Gravity Research Lab

Interactive, browser-only exhibits for [Architectural Gravity](https://github.com/ArchitecturalGravity/ArchitecturalGravity).

- **Context Triad Model:** unchanged, original illustrative HTML model.
- **Experiments:** published aggregate counts for all 36 Glip, 12 Fox–Leopard, and 13 planetary study conditions, with stimuli reconstructed from documented appendices. No live inference.
- **ArcGrav:** compare and edit local copies of the five actual registered ARB treatment texts. Editing does not score a prompt.
- **AgMark:** published cross-run accuracy, exact match, token and timing measurements.
- **Research Atlas:** original atlas and source-linked research navigation.

All evidence is pinned to GitHub commit `9d7fee2df748d84940c7946f16a8efd735d00a87`. [Evidence provenance](data/evidence.json) contains source URLs and blob identities. The conceptual model is not a calibrated behavioral prediction; observed results do not isolate mechanisms or establish universal superiority.

## Local preview

From the GitHub repository root:

```sh
python -m http.server 8000 --directory Research-Lab
```

Open http://localhost:8000. Use an HTTP server, not file://, because the explorers load local JSON and text. No dependencies, build step, credentials, or provider calls are required.

## Publication

See [DEPLOY.md](DEPLOY.md). Publish the contents of this directory at the root of a public static Hugging Face Space.

## Rights

Original project: Architectural Gravity; copyright Architectural Gravity LLC. Consult [the upstream licensing map](licenses/LICENSING.md), [attribution](licenses/ATTRIBUTION.md), [Apache 2.0](licenses/Apache-2.0.txt), [CC BY 4.0](licenses/CC-BY-4.0.txt) and [NOTICE](licenses/NOTICE). The new application code is proposed under Apache-2.0; copied assets and research retain their original rights. This snapshot contains published counts and prompt stimuli, not third-party trajectories or raw model replies.

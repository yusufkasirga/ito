# Independent English search acceptance set

`high-intent-en-30.json` defines 30 new English tasks against the actual catalogue and retrieval code. Each case names its relevant canonical destinations before the run. The original audit's 200 queries, 40 homepage tasks and 1,000 UX scenarios are unavailable; these results must never be presented as their replacement or as a new UX score.

Run from the repository root:

```sh
npm run search:acceptance
npm run search:acceptance -- --report-only --output=/absolute/path/search-report.json
```

The command reports hit rates in the first three and first five results, zero-result queries, the actual first five results and implementation hashes. It validates expected destinations against the canonical catalogue, checks that the e-Visa result includes the specified official host, and checks the information-only classification of the health-travel landing page. It does not send a request, create a lead, change the site or call external services.

Without `--report-only`, a missing top-three target or scope/source failure exits with status 1. The set is separate from `prebuild`: a failure describes a search gap to inspect, not permission to weaken a task, alter its expected answer to the observed result, or fabricate a missing answer. Targets and scoring should change only for an explicit, documented editorial reason.

The selected target is a relevance judgement based on the current article's subject and text. Passing retrieval does not establish content accuracy, clinical review, current legal requirements, user satisfaction, SEO rankings or AI citations. This is a small curated regression set, not a representative traffic sample or an independent held-out evaluation after using its cases to diagnose defects.

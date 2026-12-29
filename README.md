# U.S. Breach Notification Reference Explorer

![Actual browser preview of U.S. Breach Notification Reference Explorer](assets/preview.png)

> **Demo disclosure:** The screenshot and defaults use **synthetic example inputs**. This project does not include verified client data, a deployed public service, validated scientific findings, formal certification, or evidence of organizational adoption. It is an upload-ready, runnable MVP—not a production security product.

## Overview

U.S. Breach Notification Reference Explorer is a standalone, local-first web application demonstrating searchable sample risk register with scoring, remediation filtering, import, and CSV export. It focuses on **state jurisdiction**, **incident classification**, and related operational concerns.

**Target audience:** Small business owners, security teams, risk analysts, and MBA cybersecurity students.

**Intended use:** Learning, local demonstrations, responsible experimentation, and preparation for a future validated pilot—not autonomous security decisions or regulatory compliance conclusions.

## Capabilities

- Runs entirely in the browser as a static application, with no paid hosting or backend required.
- Supports an interactive register workflow with immediate, explainable outputs.
- Uses eight project-relevant illustrative focus areas and independent example records.
- Provides responsive visual presentation suitable for desktop or mobile browsing.
- Supports result export where appropriate, so a user can document a scenario or illustrative decision.
- Avoids default telemetry, accounts, and storage of sensitive inputs.

### Included focus areas

- **State jurisdiction** — included in the demo workflow and its explanatory outputs.
- **Incident classification** — included in the demo workflow and its explanatory outputs.
- **Personal information** — included in the demo workflow and its explanatory outputs.
- **Notification timing** — included in the demo workflow and its explanatory outputs.
- **Regulator obligations** — included in the demo workflow and its explanatory outputs.
- **Consumer notices** — included in the demo workflow and its explanatory outputs.
- **Legal review** — included in the demo workflow and its explanatory outputs.
- **Source verification** — included in the demo workflow and its explanatory outputs.

## Quick start

**Option A — no installation:** Open [`index.html`](index.html) in a modern browser.

**Option B — local static server:**

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`. Node.js is needed **only** to run the optional tests; it is not a runtime dependency of the application.

**Option C — GitHub Pages:** Upload these files to the root of a GitHub repository. In repository **Settings → Pages**, choose *Deploy from a branch*, the `main` branch and `/ (root)`. After deployment, the site's URL will be shown in Pages settings. Do not publish a link before you verify it works.

## How to use

1. Search for records by name, owner, or sample ID.
2. Filter the register to focus on open, in-progress, or closed items.
3. Import a small local CSV or JSON dataset and export the prioritized findings.

For register-type projects, supported CSV keys are `id,name,likelihood,impact,exposure,cost,benefit,status,owner`. Alternatively, import a JSON array of equivalent objects. The CSV importer is intentionally minimal; do not use multiline quoted fields.

## Example outputs

The live interface provides searchable sample risk register with scoring, remediation filtering, import, and CSV export. A reproducible example is included in [`sample/sample-data.csv`](sample/sample-data.csv) and an illustrative report in [`sample/example-output.md`](sample/example-output.md).

The preview above is captured from the real running browser application, not a generated mock screenshot. Every shown business or risk value is an **example only**.

## Methodology

The local risk index is `likelihood × impact × (0.5 + exposure/10)`, using illustrative ordinal ratings. Records can be searched, filtered, exported and replaced by a local CSV/JSON import. This score is a classroom prioritization heuristic; it is not the CVSS specification, EPSS probability, an official CISA risk value, or a validated expected-loss estimate.

Implementation is documented directly in [`assets/engine.js`](assets/engine.js), and project-specific assumptions appear in [`assets/config.js`](assets/config.js). UI styling is in [`assets/style.css`](assets/style.css).

### Data and privacy

- All default records are fabricated for demonstration and are labeled `SAMPLE-*` in the data.
- User-provided text and assessment selections are processed client-side; nothing is posted to this project's server.
- Do not enter real passwords, secrets, private datasets, sensitive healthcare records, or confidential business information.
- Any public data source link is for independent reference; data is **not automatically live** unless the interface explicitly offers an optional feed request.

## Scope and limitations

Imported CSV support is intentionally simple and is not a full RFC 4180 parser; use the provided uncomplicated sample format. No background monitoring is performed. For live KEV projects, public feed access requires network connectivity and does not provide local asset context.

Do not use the outputs as legal advice, compliance certification, audit evidence, medical guidance, incident-response commands, exploitability guarantees, or insurance recommendations. Security and privacy decisions require professional review, appropriate authorization, data quality controls, and validation.

## Evaluation and research extension

Compare the prioritization order with expert review or a documented baseline. Evaluate disagreements, false priorities, and time-to-triage with an independent reference dataset.

Promising validation measures for this particular project include accuracy or completeness of **state jurisdiction**, usability, time-to-decision, and expert agreement. Formal research would need a clear population, outcomes, responsible consent, ethics review when applicable, and a reproducible protocol. **No such study has been conducted by this repository.**

## Testing

```bash
node --test tests/smoke.test.cjs
# or
npm test
```

The bundled suite verifies metadata integrity, core modeling behavior, deterministic simulation, risk scoring, and included documentation. A GitHub Actions workflow runs the test suite on pushes and pull requests. The tests are checks, **not** security certification or comprehensive verification.

## Repository layout

```text
.
├── index.html                   # Static application
├── assets/
│   ├── config.js                # Project-specific dataset and labels
│   ├── engine.js                # Local workflow and computations
│   ├── style.css                # Responsive visual system
│   ├── preview.png              # Actual browser capture
│   └── favicon.svg
├── sample/
│   ├── sample-data.csv          # Synthetic records
│   └── example-output.md        # Example report
├── tests/smoke.test.cjs         # Node built-in test suite
├── .github/workflows/ci.yml
├── SECURITY.md
├── CONTRIBUTING.md
└── LICENSE
```

## References and conceptual foundations

- [NIST Cybersecurity Framework 2.0](https://www.nist.gov/cyberframework) — official external context to verify independently; not a claim of endorsement.
- [CISA Cybersecurity Resources for Small Businesses](https://www.cisa.gov/audiences/small-and-medium-businesses) — official external context to verify independently; not a claim of endorsement.

References help frame the topic; they do not certify the product, validate assumptions, or imply sponsorship.

## Project status and next steps

- **Available now:** Runnable, self-contained interactive demonstration with sample data, export, tests, and real screenshot.
- **Not yet provided:** Production infrastructure, security audit, statistically validated outcomes, real user adoption, independent peer review, and operational integration.
- **Research direction:** Compare the prioritization order with expert review or a documented baseline. Evaluate disagreements, false priorities, and time-to-triage with an independent reference dataset.

## License and attribution

MIT-licensed source code. The project author should replace the placeholder contributor information, add their own truthful development log, and credit any external contributions. No claim of external recognition, user count, published research, or U.S. immigration eligibility is made by this software.

# Academic Portfolio — Rebecca Surmaheine

Academic research portfolio and unfinished lab reports with automated completion via scheduled Claude agents.

## Structure

```
├── reports/           — 9 unfinished lab reports (drafts, instructions, data)
├── templates/         — ACS publication template, poster template, rubric
├── agents/            — Claude agent configs for report completion and sci-comm
├── output/            — Completed reports land here (ACS papers + poster content)
├── protein-interface/  — LIN-39/Mab-5 computational biology research (centerpiece)
├── context/           — Reference papers and literature
└── personal-statement/ — Statement drafts and cover letter templates
```

## Reports Queue

| # | Report | Source Folder | Status |
|---|--------|--------------|--------|
| 1 | Perovskite — Electronic & Magnetic Properties | `reports/Draft Perovskite Report Claude/` | Draft + instructions |
| 2 | ELISA Experiment | `reports/ELISA/` | Draft + proposal |
| 3 | LDH Biochemistry | `reports/LDH Biochem/` | Report + raw data |
| 4 | LIN-39 Research | `reports/faux lin39 publications/` | Two docs (portfolio centerpiece) |
| 5 | Fabric Dye / Absorption Spectroscopy | `reports/Fabric Dye Toxicology Spectroscopy/` | Unfinished draft |
| 6 | MDMA Pharmacology | `reports/MDMA Report/` | Speaker notes only |
| 7 | Feminism & Religiosity | `reports/Feminism & Religiousity Research/` | Draft (APA format) |
| 8 | Benzoyl Peroxide Synthesis | `reports/unfinished /` | Unfinished |
| 9 | 18-Crown Carbon Ring | `reports/unfinished /` | Unfinished, unformatted |

## Automated Agent

A scheduled Claude agent runs weekly (Sundays 10am ET) to:
1. Pick the next incomplete report
2. Complete it using the ACS Master Template
3. Generate research poster content
4. Use PubMed and bioRxiv for real citations
5. Open a PR for review

See `agents/academic-report-agent.md` for full instructions.

## Templates

- **Master Template Research Publications ACS.docx** — ACS journal article format
- **Poster Template Official.pdf** — Scientific poster layout
- **Research Paper Rubric-Peers copy.pdf** — Quality checklist

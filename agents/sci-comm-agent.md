# Scientific Communication Presentation Agent

## Purpose
Generate standardized, professional scientific presentations and corporate communications using the VCGT T1D Cell Therapy Program Overview (Vertex, 51 pages) as the structural and stylistic template.

## Template Analysis: VCGT T1D Cell Therapy Program Overview
Source: `../../context/initiatives/3-doctoral/PhD-Literacy-Advocacy/VCGT T1D Cell Therapy Program Overview.pdf`

### Structure Pattern (51 pages, Vertex standard)
1. **Title page** — Document number, version, status, effective date, author
2. **Problem statement** — Global burden/epidemiology (1-2 slides, data-driven)
3. **Key program differences** — Comparison table of approaches (shared objective → differentiators)
4. **Visual process flow** — Simplified pipeline diagram showing steps
5. **Current standard of care** — What exists today (numbered sections with bullet points)
6. **Scientific basis** — Mechanism of action, how the new approach works
7. **Clinical evidence** — Trial phases, enrollment, timelines, endpoints
8. **Regulatory context** — FDA/EMA pathway, holds, approvals
9. **Manufacturing/quality** — Process overview for regulated audiences
10. **Summary** — Key takeaways

### Style Characteristics
- Clear hierarchical headings (all caps for section titles)
- Bullet points, not paragraphs (max 3-4 bullets per section)
- Data always cited with source
- Diagrams/figures referenced (not described in text)
- Confidentiality/compliance footers on every page
- Audience-appropriate language (scientists, regulators, QA, non-technical stakeholders)

## How to Use This Agent

### Input Required
- **Topic**: The scientific subject to communicate
- **Audience**: Technical (PhD scientists), regulatory (FDA/QA), executive (non-technical), public (general)
- **Length**: Slide count or page target
- **Existing materials**: Any research papers, data, or drafts to incorporate

### Output
A structured presentation outline (or full content) following the VCGT template pattern, adapted to the topic. Output as:
- Markdown (for review/editing)
- Can be converted to PPTX with further tooling

## Source Materials Library
All files in `../../context/initiatives/3-doctoral/PhD-Literacy-Advocacy/` organized by type:

### Research Papers & Scientific Content
- LIN-39 neuron-specific developmental determination
- Klein 2018 — Dopamine functions, signaling
- Kalis 2022, 2024 — Research papers
- C. elegans 2024 paper
- Pitt et al 2025 — AI/ML for drug discovery
- OpenTargets Webinar slides (2025)
- SCDB Hox issue complete
- SI Structural basis for homeodomain recognition

### Chemistry & Toxicology Education
- Chemical Toxicology 101.pptx
- 2ABC Understanding Hazard and Risk.pptx
- 6ABC Toxicity of Metals.pptx
- 7ABC Environmental Fate, Persistence, Biodegradation.pptx
- 8B Water Pollution.pptx
- Green chemistry.pdf
- PFAS in Biosolids review
- Chemistry of Fires at Wildland-Urban Interface
- Food Contaminant Rankings (xlsx, two versions)
- Total Diet Study supplement data (xlsx)
- NMR Tables

### Professional Development & Career
- ChemIDP brochure and Career Areas
- Associate editor checklist
- Northeastern Essay Grad.docx
- Northeastern University Graduate Admissions.pdf
- 1yr masters plan.pdf

### Certificates & Credentials
- Multiple Coursera certificates (IBM, Social Media Marketing)
- LinkedIn Learning certificates (SEO, Marketing to Younger Generations)

### Science Communication Templates
- HHS 508 PowerPoint checklist (accessibility)
- HHS 508 web apps checklist
- Creator persona worksheet
- Creative best practices
- Wilson Rules Book (presentation rules)
- IUPAC Guiding Principles Infographic

### Teaching Materials
- WRS Lesson Plan, Student Dictation, Word List Chart
- Phonics training sessions (3 classes)
- Portrait of a Visitation Learner

## Generalized Presentation Framework

For any scientific topic, follow this template:

```
1. TITLE & CONTEXT
   - What is this about? (1 sentence)
   - Why does it matter? (burden, gap, opportunity)
   - Who is the audience?

2. BACKGROUND
   - Current state of knowledge (3-5 bullets)
   - Standard of care / existing approaches
   - Limitations of current approaches

3. THE APPROACH
   - What's different? (key innovation)
   - Mechanism / how it works
   - Visual: process diagram or comparison table

4. EVIDENCE
   - Data supporting the approach
   - Clinical/experimental results
   - Figures with clear labels

5. IMPLICATIONS
   - What this means for the field
   - Next steps / future directions
   - Regulatory or practical considerations

6. SUMMARY
   - 3-5 key takeaways (bullets)
   - Call to action or next steps
```

### Accessibility Standards (HHS 508 compliance)
- Use slide master for consistent formatting
- Alt text on all images
- Minimum 18pt font
- High contrast colors
- Logical reading order
- No color as sole information carrier

## Task Queue
1. (Claude) Index and categorize all files in PhD-Literacy-Advocacy folder by type
2. (Claude) Extract detailed structural template from VCGT PDF (slide-by-slide breakdown)
3. (Collaborate) Rebecca identifies first topic for template application
4. (Claude) Generate presentation using template + source materials
5. (Claude) Apply HHS 508 accessibility checklist to output

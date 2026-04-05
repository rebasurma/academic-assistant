# Computational Study: LIN-39 Structural Dynamics & Mutant Analysis
## A stepwise build-up from monomer → complex → mutant comparison

---

## Study Design Overview

```
Phase 1: LIN-39 alone (apo)
    ↓
Phase 2: LIN-39 + DNA (CRM target)
    ↓
Phase 3: LIN-39 + DNA + MAB-5 (± CEH-20)
    ↓
Phase 4: Repeat 1–3 with mutant LIN-39 (C-terminal KO)
    ↓
Compare/Contrast: WT vs mutant across all conditions
```

---

## Phase 1: LIN-39 Alone — Apo Structural Dynamics

**Goal:** Characterize the conformational ensemble of LIN-39 in isolation. The protein has a structured homeodomain (HD, ~60 aa) flanked by intrinsically disordered N- and C-terminal regions. You need both the folded HD structure and the IDP ensemble.

### Tools & Workflow

| Step | Tool | What It Does | Output |
|------|------|-------------|--------|
| 1a | **Boltz-2** | Predict static structure of full-length LIN-39 | .cif structure, pLDDT per residue |
| 1b | **CALVADOS** | Generate IDP conformational ensemble | Ensemble of 500-1000 conformers |
| 1c | **IDPConformerGenerator** | Alternative/complementary IDP ensemble | Ensemble with radius of gyration distribution |

### Key Inputs
- **Sequence:** LIN-39 (UniProt P34684, C. elegans, 259 aa)
- **Domain map:** Hexapeptide motif (~aa 147-152), Homeodomain (~aa 163-223), disordered N-term (1-146), disordered C-term (224-259)
- **Known functional sites:** MAPK docking site (FXFP motif), putative phosphorylation site (S/TP)

### What to Measure
- pLDDT profile across the full sequence (expect high in HD, low in flanks)
- Radius of gyration (Rg) distribution from IDP ensemble
- Secondary structure propensity in disordered regions
- Solvent-accessible surface area of the hexapeptide motif (relevant for cofactor binding)

### Boltz-2 Input (my_lin39_apo.yaml)
```yaml
version: 1
sequences:
  - protein:
      id: A
      sequence: [PASTE FULL LIN-39 SEQUENCE FROM UNIPROT P34684]
```

```bash
boltz predict my_lin39_apo.yaml --use_msa_server --use_potentials --diffusion_samples 5
```

---

## Phase 2: LIN-39 + DNA — Homeodomain-CRM Docking

**Goal:** Model how LIN-39 binds its target cis-regulatory module (CRM) DNA. The homeodomain recognizes a core TAAT motif, but specificity comes from flanking sequences and the hexapeptide-TALE cofactor axis.

### Tools & Workflow

| Step | Tool | What It Does | Output |
|------|------|-------------|--------|
| 2a | **Boltz-2 or AF3 Server** | Predict protein-DNA complex | Complex structure with confidence |
| 2b | **HADDOCK3** | Restraint-driven docking using known binding data | Ranked docking poses |
| 2c | **CALVADOS** (optional) | Sample IDP dynamics in DNA-bound state | Bound-state ensemble |

### Key Inputs
- **LIN-39 structure** from Phase 1
- **DNA sequence:** Target CRM from the lin-39 regulatory region
  - The 338-bp upstream fragment (embryonic enhancer, JW3.9)
  - Or the 1.3-kb Ras-responsive module
  - For docking: use a shorter ~20-30 bp fragment centered on the Hox/Pbx binding motif
- **Experimental restraints for HADDOCK:**
  - Homeodomain recognition helix (helix 3) contacts major groove
  - N-terminal arm contacts minor groove
  - Known Hox core binding motif: TAAT
  - Hexapeptide motif mediates TALE cofactor interaction

### What to Measure (compare to Phase 1)
- **Conformational change:** RMSD of HD between apo and DNA-bound states
- **DNA bending:** Angle induced by LIN-39 binding
- **IDP behavior change:** Does the C-terminal disorder increase or decrease upon DNA binding?
- **Interface contacts:** Which residues make direct DNA contacts?
- **ipTM score:** Confidence in the protein-DNA interface

### HADDOCK Advantage Here
HADDOCK is ideal because you can encode what's known from:
- Homology to Drosophila Scr/Dfd homeodomain-DNA crystal structures
- Mutagenesis data (which residues are essential)
- The known TAAT core motif positioning

### Boltz-2 Input (lin39_dna.yaml)
```yaml
version: 1
sequences:
  - protein:
      id: A
      sequence: [LIN-39 SEQUENCE]
  - dna:
      id: B
      sequence: [SENSE STRAND OF TARGET CRM, e.g., GCTAATGGATGC...]
  - dna:
      id: C
      sequence: [ANTISENSE STRAND, reverse complement]
```

---

## Phase 3: LIN-39 + DNA + MAB-5 (± CEH-20) — The Full Complex

**Goal:** Model the cooperative binding complex. BiFC data shows LIN-39 and MAB-5 interact directly, and this interaction is mediated by CEH-20 (PBX homolog). The trimeric (or tetrameric with UNC-62) complex on DNA is the functional unit that specifies neuronal fates in the co-expression zone.

### Tools & Workflow

| Step | Tool | What It Does | Output |
|------|------|-------------|--------|
| 3a | **Boltz-2** | Predict multi-protein complex | Structure + ipTM for all interfaces |
| 3b | **HADDOCK3** | Dock with BiFC + mutagenesis restraints | Restrained complex models |
| 3c | **IMP** | Integrative modeling combining all data | Ensemble of consistent models |
| 3d | **CALVADOS** | IDP dynamics in the full complex | Bound-state IDP ensemble |

### Key Inputs
- **LIN-39** (P34684): full sequence
- **MAB-5** (P10469): C. elegans Antp homolog, similar domain architecture
- **CEH-20** (Q18234): PBX/Exd TALE homeodomain cofactor
- **DNA:** CRM target sequence (e.g., CRM2 active in CPs 5-6)
- **Experimental restraints:**
  - BiFC: LIN-39 ↔ MAB-5 direct interaction (confirmed)
  - BiFC: CEH-20 ↔ LIN-39 interaction (confirmed)
  - BiFC: CEH-20 ↔ MAB-5 interaction (confirmed)
  - RNAi of ceh-20 disrupts LIN-39/MAB-5 interaction → CEH-20 bridges or stabilizes
  - LIN-39 C-terminal mutations disrupt MAB-5 interaction
  - LIN-39 C-terminal mutations partially disrupt CEH-20 interaction
  - Hexapeptide motif mediates Hox-TALE interaction (conserved from Drosophila)

### What to Measure (compare to Phase 2)
- **New protein-protein interfaces:** LIN-39↔MAB-5, LIN-39↔CEH-20, MAB-5↔CEH-20
- **Allosteric effects on DNA binding:** Does MAB-5 change how LIN-39 contacts DNA?
- **Cooperative DNA bending:** Does the complex induce more bending than LIN-39 alone?
- **IDP behavior:** Do disordered tails become ordered upon complex formation?
- **Interface residue mapping:** Which residues mediate each pairwise interaction?

### Boltz-2 Input (lin39_mab5_dna.yaml)
```yaml
version: 1
sequences:
  - protein:
      id: A
      sequence: [LIN-39 FULL SEQUENCE]
  - protein:
      id: B
      sequence: [MAB-5 FULL SEQUENCE]
  - protein:
      id: C
      sequence: [CEH-20 FULL SEQUENCE]
  - dna:
      id: D
      sequence: [CRM SENSE STRAND]
  - dna:
      id: E
      sequence: [CRM ANTISENSE STRAND]
```

---

## Phase 4: Mutant LIN-39 — C-terminal Knockout Comparison

**Goal:** Model the lin-39(ccc16) or equivalent C-terminal truncation/mutation and repeat all phases. The C-terminal region is hypothesized to be essential for the MAB-5 interaction but not for basic homeodomain function.

### The Mutant
Based on the published genetics:
- **lin-39(ccc16):** C-terminal mutation that transforms neuronal fates specifically in the LIN-39/MAB-5 co-expression zone
- **C-terminal truncation series:** From the Sommer lab:
  - P232stop → still functional for vulva development
  - N224stop → still functional (entire C-term post-HD deleted)
  - K210stop → null (disrupts homeodomain)
- **For your study:** Use a truncation removing the C-terminal region beyond the homeodomain (e.g., residues 224-259 deleted) OR the specific ccc16 mutation

### Comparison Matrix

| Condition | WT LIN-39 | Mutant LIN-39 | Δ (what changes) |
|-----------|-----------|---------------|-----------------|
| **Apo** | Phase 1 output | Repeat Phase 1 with truncated sequence | IDP ensemble change, Rg shift |
| **+ DNA** | Phase 2 output | Repeat Phase 2 | DNA affinity change, HD conformation |
| **+ DNA + MAB-5** | Phase 3 output | Repeat Phase 3 | MAB-5 interface loss, ipTM drop |
| **+ DNA + MAB-5 + CEH-20** | Phase 3 output | Repeat Phase 3 | CEH-20 partial disruption |

### Key Metrics for Comparison

| Metric | Tool | What It Shows |
|--------|------|---------------|
| **ΔipTM** (protein-protein) | Boltz-2 | Interface confidence loss at LIN-39↔MAB-5 |
| **ΔipTM** (protein-DNA) | Boltz-2 | Whether DNA binding is preserved |
| **ΔRMSD** (homeodomain) | PyMOL superposition | Whether HD fold is affected by truncation |
| **ΔRg** (IDP ensemble) | CALVADOS | Whether loss of C-term changes overall compaction |
| **ΔInterface contacts** | HADDOCK3 / contact analysis | Which specific contacts are lost |
| **ΔPAE** (inter-chain) | Boltz-2 | Predicted error at interfaces |
| **ΔDockQ** | HADDOCK3 | Quality of protein-protein docking |
| **ΔSASA** (hexapeptide) | FreeSASA | Whether hex motif accessibility changes |

### Predictions to Test
Based on the biology:
1. **Mutant apo ≈ WT apo for HD region** (the truncation shouldn't affect HD folding)
2. **Mutant + DNA ≈ WT + DNA** (basic DNA binding preserved — consistent with vulva development rescue)
3. **Mutant + DNA + MAB-5 ≠ WT** (MAB-5 interface disrupted — consistent with BiFC data)
4. **Mutant + DNA + CEH-20 partially disrupted** (consistent with partial BiFC loss)
5. **Mutant loses the cooperative complex** → neuronal fate specification fails in the co-expression zone

---

## Tool Installation Priority

### Must-have (Phase 1-2)
1. **Boltz-2** — `pip install boltz[cuda]` (see quickstart guide)
2. **PyMOL** — for visualization and superposition
3. **HADDOCK3 web server** — register at wenmr.science.uu.nl (free for academic)

### Nice-to-have (Phase 3-4)
4. **CALVADOS** — `pip install calvados` (IDP ensemble generation)
5. **IMP** — Sali lab integrative modeling (combines everything)
6. **ChimeraX** — alternative visualization, good for PAE plots

### API connectors to build (for Claude integration)
7. **UniProt REST API** — pull sequences programmatically
8. **EMBL-EBI AlphaFold DB API** — retrieve pre-computed structures
9. **HADDOCK3 API** — submit docking jobs from Claude

---

## Suggested Timeline

| Week | Phase | Key Deliverable |
|------|-------|----------------|
| 1 | Setup + Phase 1 | Boltz-2 installed, LIN-39 apo structure + pLDDT profile |
| 2 | Phase 2 | LIN-39-DNA complex, HADDOCK docking |
| 3 | Phase 3 | Full trimeric complex models |
| 4 | Phase 4 | Mutant comparison panel, figures |

---

## Why This Study Design Works for PhD Applications

This demonstrates:
- **Computational biology literacy** — using state-of-the-art AI structure prediction
- **Experimental thinking** — stepwise build-up mirrors wet-lab logic
- **Integration** — combining AI predictions with experimental restraints (BiFC, mutagenesis)
- **Hypothesis-driven** — the mutant comparison tests a specific mechanistic prediction
- **Connects to your NMR background** — HADDOCK was built for NMR-driven modeling
- **Novel contribution** — no published structure of the LIN-39/MAB-5/CEH-20/DNA complex exists

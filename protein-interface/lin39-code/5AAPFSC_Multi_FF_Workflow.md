# 5AAPFSC Multi-Force-Field Database: Build & Connect Workflow

## Executive Summary

This document expands the proposal from Yang et al. (2022, *Proteins* 90:1851–1872) Section 4.5 — "Future Works" — into a concrete computational workflow. The goal is to generate the complete **5AAPFSC database** (all possible folding shapes for 3,200,000 permutations of five amino acid residues) using **three independent molecular dynamics force fields** (AMBER, CHARMM, GROMOS), then integrate the results to ensure maximal coverage of folding space.

This is relevant to Reba's research interests in structural biochemistry, IDPs, and NMR-informed protein analysis, and could serve as a PhD-scale project or a collaborative initiative.

---

## 1. The Problem Being Solved

### 1.1 What Is the 5AAPFSC Database?

The 5AAPFSC database catalogs every possible **local folding shape** for every possible sequence of five consecutive amino acid residues. The key concepts are:

- **Folden**: A fragment of 5 consecutive amino acid residues — the smallest unit with 2 continuous backbone dihedral angles, enough to reveal whether a twist continues or reverses.
- **PFSC (Protein Folding Shape Code)**: A 27-letter alphabet (A–Z + "$") that encodes all possible backbone folding geometries for a folden. "A" = α-helix, "B" = β-strand, etc.
- **5AAPFSC**: The database mapping all 3,200,000 permutations of 5 amino acids (20^5 = 3.2M) to their observed/computed PFSC letter sets.

### 1.2 Current State

- ~2,000,000 permutations have experimental folding data from PDB structures.
- ~1,200,000 permutations lack PDB coverage and were computed using CHARMM force fields only.
- The paper proposes that **all 3.2M permutations should be separately simulated by AMBER, CHARMM, and GROMOS** to cross-validate and fill gaps.

### 1.3 Why Three Force Fields?

Each force field parameterizes atoms, bonds, dihedral angles, and non-bonded interactions differently:

| Force Field | Philosophy | Key Features |
|-------------|-----------|--------------|
| **AMBER** | United-atom / all-atom | Excellent for nucleic acids + proteins; well-validated dihedral corrections (ff19SB) |
| **CHARMM** | All-atom with CMAP corrections | Most mature MD platform; explicit backbone dihedral corrections; c43b1 used in original paper |
| **GROMOS** | United-atom (implicit H) | Faster computation; good for large systems; different solvation model (SPC water) |

Different force fields may produce different folding conformations for the same 5-residue sequence, especially for:
- Rare or strained backbone geometries
- Glycine/proline-rich fragments (high flexibility)
- Charged residue clusters (electrostatic treatment differs)
- Fragments near disorder/order boundaries

Integrating all three ensures **no folding shape is missed due to force-field bias**.

---

## 2. Database Architecture

### 2.1 Schema Design

```
5AAPFSC_Database/
├── permutations/           # 3,200,000 entries
│   ├── AAAAA/
│   │   ├── amber/
│   │   │   ├── trajectories/    # Final 50 frames
│   │   │   ├── pfsc_letters.json  # Assigned PFSC codes
│   │   │   └── energies.json      # Free energies per conformation
│   │   ├── charmm/
│   │   │   ├── trajectories/
│   │   │   ├── pfsc_letters.json
│   │   │   └── energies.json
│   │   ├── gromos/
│   │   │   ├── trajectories/
│   │   │   ├── pfsc_letters.json
│   │   │   └── energies.json
│   │   ├── pdb_observed/
│   │   │   ├── structures.json    # PDB IDs + chains where found
│   │   │   └── pfsc_letters.json  # PFSC from experimental data
│   │   └── consensus/
│   │       ├── all_pfsc.json      # Union of all PFSC letters
│   │       ├── ranked_pfsc.json   # Ranked by frequency + energy
│   │       └── force_field_agreement.json  # Which FFs agree
│   ├── AAAAC/
│   │   └── ...
│   └── YYYYY/
│       └── ...
├── metadata/
│   ├── pdb_coverage.json     # Which permutations exist in PDB
│   ├── simulation_params/    # Force field configs
│   │   ├── amber_ff19sb.json
│   │   ├── charmm_c43b1.json
│   │   └── gromos_54a7.json
│   └── pfsc_cube.json        # The 27-letter PFSC definition
└── analysis/
    ├── disagreements/         # Cases where FFs disagree
    ├── coverage_stats.json    # Completeness metrics
    └── force_field_comparison/ # Systematic FF comparison
```

### 2.2 Data Per Permutation

For each of the 3.2M five-residue sequences:

| Field | Description |
|-------|-------------|
| `sequence` | 5-letter amino acid sequence (e.g., "FLASK") |
| `pdb_sources` | List of PDB IDs where this sequence appears (if any) |
| `pfsc_letters` | Set of 1–27 PFSC letters observed/computed |
| `pfsc_ranked` | PFSC letters ranked by probability (frequency × Boltzmann weight) |
| `amber_pfsc` | PFSC letters from AMBER simulation |
| `charmm_pfsc` | PFSC letters from CHARMM simulation |
| `gromos_pfsc` | PFSC letters from GROMOS simulation |
| `pdb_pfsc` | PFSC letters from experimental PDB structures |
| `consensus_pfsc` | Union of all sources, deduplicated |
| `free_energies` | Per-conformation free energy from each FF |
| `agreement_score` | Fraction of PFSC letters shared across all 3 FFs |

---

## 3. Computational Pipeline

### Phase 1: Input Preparation (Weeks 1–4)

**Task**: Generate all 3,200,000 pentapeptide starting structures.

1. **Enumerate permutations**: 20^5 = 3,200,000 unique sequences
2. **Build initial structures**: Use tleap (AMBER), CHARMM-GUI, or GROMOS tools to build extended-chain pentapeptides with ACE/NME capping groups
3. **Solvate**: TIP3P water (AMBER/CHARMM) or SPC water (GROMOS), box padding ~12 Å
4. **Add ions**: Neutralize with Na+/Cl- at ~0.15 M

**Tools needed**: AmberTools (tleap), CHARMM-GUI, GROMOS gromos++ utilities

### Phase 2: MD Simulation (Months 1–12)

**Task**: Run 1 μs MD for each permutation under each force field.

Per the original paper's protocol:
- **Simulation time**: 1 μs (10^6 timesteps at 1 fs, or fewer with SHAKE/LINCS)
- **Temperature**: 300 K (Langevin or Nosé-Hoover thermostat)
- **Pressure**: 1 atm (Berendsen or Parrinello-Rahman)
- **Collection**: Final 50 trajectory frames after entropy convergence

**Scale**: 3.2M permutations × 3 force fields = **9.6 million simulations**

**Compute estimates** (per simulation: ~1 μs of 5 residues ≈ 2–4 GPU-hours):
- Total: ~20–40 million GPU-hours
- On 1,000 GPUs: ~2.5–5 years
- On 10,000 GPUs (cloud burst): ~3–6 months
- On Folding@Home-scale distributed: feasible within months

**Parallelization strategy**:
```
For each FF in [AMBER, CHARMM, GROMOS]:
    For each batch of 10,000 permutations:
        Submit array job to HPC/cloud
        Each job: build → minimize → equilibrate → 1μs production → extract 50 frames
        Write trajectory + energy to storage
```

### Phase 3: PFSC Assignment (Months 6–14, overlapping Phase 2)

**Task**: Convert each trajectory frame to PFSC letters.

For each 5-residue structure:
1. Extract Cα coordinates from trajectory frame
2. Compute two backbone dihedral angles
3. Map (θ1, θ2) to one of 27 PFSC letters using the geometric partition defined by Yang et al.
4. Record frequency of each PFSC letter across all 50 frames

**The PFSC assignment algorithm** (from the paper):
- 5 Cα atoms define 2 dihedral angles
- The dihedral space is partitioned into a 3×3×3 cube
- Each cell of the cube = one PFSC letter
- Letters have neighborhood relationships (structural similarity)

### Phase 4: Integration & Consensus (Months 12–16)

**Task**: Merge PFSC results from PDB + AMBER + CHARMM + GROMOS.

```python
for each permutation in 3.2M:
    pdb_pfsc    = get_pdb_pfsc(sequence)          # From experimental structures
    amber_pfsc  = get_md_pfsc(sequence, "amber")   # From AMBER simulation
    charmm_pfsc = get_md_pfsc(sequence, "charmm")  # From CHARMM simulation
    gromos_pfsc = get_md_pfsc(sequence, "gromos")   # From GROMOS simulation
    
    # Union: all possible folding shapes
    all_pfsc = pdb_pfsc | amber_pfsc | charmm_pfsc | gromos_pfsc
    
    # Rank by consensus:
    #   - Shapes seen in PDB get highest weight
    #   - Shapes seen in 3/3 FFs > 2/3 > 1/3
    #   - Within tier, rank by Boltzmann-weighted frequency
    ranked_pfsc = rank_by_consensus_and_energy(all_pfsc, ...)
    
    # Flag disagreements for manual review
    if len(amber_pfsc ^ charmm_pfsc ^ gromos_pfsc) > 0:
        flag_for_review(sequence)
    
    write_to_database(sequence, ranked_pfsc)
```

### Phase 5: Validation (Months 14–18)

**Task**: Validate the integrated database against known structures.

1. **PFVM reconstruction**: For proteins with known structures (SUMO1, P53, etc.), generate PFVM from the new database and verify it covers all known conformations (as shown in Tables 5 and 6 of the paper).
2. **Cross-validation**: Hold out 10% of PDB data, predict PFVM, check coverage.
3. **Force field bias analysis**: Identify systematic differences between AMBER/CHARMM/GROMOS — which amino acid combinations show the most disagreement?
4. **IDP validation**: Test against known IDP ensembles (DisProt, MobiDB data).

---

## 4. Connection Points & Applications

### 4.1 How This Connects to Your Work

| Your Interest | Connection to 5AAPFSC |
|--------------|----------------------|
| **NMR spectroscopy** | NMR chemical shifts can validate/refine PFSC assignments; PFVM can predict expected NMR observables for each conformation |
| **IDPs** | PFVM directly shows disorder regions; the multi-FF database will better capture IDP conformational ensembles |
| **Drug design** | PFVM reveals druggable conformational states; mutation effects on folding (Table 4 in paper) directly relevant to drug targets |
| **Protein structure prediction** | PFVM-01 (most probable conformation) can be constructed into 3D structures, complementing AlphaFold |
| **GAGs/glycobiology** | Could extend the 5AAPFSC concept to glycosylated residues or modified amino acids |

### 4.2 Software Stack

| Component | Options |
|-----------|---------|
| **MD engines** | AMBER (sander/pmemd.cuda), CHARMM (c47+), GROMACS (for GROMOS FF) |
| **Structure building** | AmberTools tleap, CHARMM-GUI, GROMOS gromos++ |
| **Trajectory analysis** | MDAnalysis (Python), cpptraj (AMBER), VMD |
| **PFSC computation** | Custom Python/C++ (implement Yang's geometric partition) |
| **Database** | PostgreSQL + HDF5 for trajectories, or flat JSON/Parquet |
| **Web interface** | Flask/FastAPI backend, React frontend (like micropht.com) |
| **HPC scheduling** | SLURM (cluster), or AWS Batch / Google Cloud HPC |

### 4.3 Existing Resources

- **Original PFSC/PFVM tools**: Available at http://www.micropht.com/ and http://pfsc.considerin.net
- **PDB**: ~250,000+ structures to mine for experimental PFSC data
- **UniProt**: 230M+ sequences that could have PFVMs generated
- **AlphaFold DB**: 200M+ predicted structures — could supplement PDB mining

### 4.4 What You Could Build as a Research Contribution

**Tier 1 — Feasible solo / small lab (PhD project)**:
- Implement the PFSC assignment algorithm from scratch
- Validate against published PFVM results (SUMO1, P53)
- Run a subset (~100,000 permutations) through all 3 FFs
- Analyze force-field disagreement patterns
- Publish a methods paper on multi-FF integration

**Tier 2 — Lab-scale collaboration**:
- Complete the 1.2M missing permutations with 2+ force fields
- Build a web-queryable database
- Connect to NMR chemical shift prediction
- Validate against IDP ensembles

**Tier 3 — Multi-institution / consortium**:
- Full 3.2M × 3 FF generation
- Integration with AlphaFold predictions
- Real-time PFVM generation web service
- Extension to non-standard amino acids, PTMs

---

## 5. Technical Deep Dive: PFSC Mathematics

### 5.1 The Geometric Partition

Five Cα atoms in sequence define:
- 3 bond vectors (v₁₂, v₂₃, v₃₄, v₄₅)
- 2 dihedral angles: θ₁ (atoms 1-2-3-4) and θ₂ (atoms 2-3-4-5)

The dihedral space (-180° to +180°) for each angle is partitioned into 3 regions:
- **α-region**: approximately -120° to 0° (helical)
- **β-region**: approximately 60° to 180° (extended)
- **\*-region**: everything else (irregular)

This gives a 3×3 grid = 9 categories for the (θ₁, θ₂) pair. But the paper uses a 3×3×3 cube (27 letters), suggesting an additional dimension — likely the **relative twist angle** between the two dihedral planes, partitioned into 3 sectors.

### 5.2 The Product Formula

Total conformations for a protein of length N:

$$\text{Total conformations} = \prod_{i=1}^{N-4} m(i)$$

Where m(i) is the number of PFSC letters for the i-th column in the PFVM.

Examples from the paper:
| Protein | Length | Total Conformations |
|---------|--------|-------------------|
| SUMO1 | 101 aa | 1.587 × 10⁷⁷ |
| Insulin | 110 aa | 4.940 × 10⁹⁵ |
| α-Synuclein | 140 aa | 2.385 × 10¹²⁶ |
| P53 | 393 aa | 2.008 × 10²⁷⁰ |
| Insulin receptor | 1382 aa | 2.232 × 10⁷⁸⁴ |

### 5.3 PFVM-01 to 3D Structure

The workflow for converting the most probable conformation (PFVM-01) to a 3D structure:

1. Extract PFVM-01 string (top row of PFVM)
2. Search PDB-PFSC database for similar PFSC strings (similarity score ≥ 0.8)
3. If match found → use as template backbone
4. If not → split into secondary/tertiary fragments, search each
5. Join fragment structures
6. Add side chains based on sequence
7. Optimize with CHARMM energy minimization

---

## 6. Timeline & Milestones

| Month | Milestone |
|-------|-----------|
| 1–2 | Implement PFSC assignment algorithm, validate on known structures |
| 3–4 | Build pentapeptide generation pipeline for all 3 FFs |
| 5–6 | Pilot run: 10,000 permutations × 3 FFs, analyze results |
| 7–12 | Scale to 100K–1.2M permutations (missing PDB coverage first) |
| 12–14 | Integration pipeline: merge PDB + 3 FF results into consensus |
| 14–16 | Validation against known protein structures and IDP data |
| 16–18 | Web interface + API for querying database |
| 18–24 | Publication, extension to full 3.2M if resources allow |

---

## 7. References

1. Yang J et al. (2022) Comprehensive folding variations for protein folding. *Proteins* 90:1851–1872. DOI: 10.1002/prot.26381
2. Yang J (2008) Comprehensive description of protein structures using protein folding shape code. *Proteins* 71(3):1497–1518.
3. Brooks BR et al. (2009) CHARMM: The biomolecular simulation program. *J Comput Chem* 30(10):1545–1614.
4. Yang L et al. (2006) New-generation amber united-atom force field. *J Phys Chem B* 110:13166–13176.
5. Riniker S et al. (2011) Calculation of relative free energies... using the GROMOS software. *J Phys Chem B* 115:13570–13577.
6. Jumper J et al. (2021) Highly accurate protein structure prediction with AlphaFold. *Nature* 596:583–589.

---

*Document prepared April 3, 2026 — for research planning purposes.*

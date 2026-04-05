import { useState } from "react";

const c = {
  teal: { bg: "#E1F5EE", border: "#0F6E56", text: "#085041" },
  blue: { bg: "#E6F1FB", border: "#185FA5", text: "#0C447C" },
  purple: { bg: "#EEEDFE", border: "#534AB7", text: "#3C3489" },
  coral: { bg: "#FAECE7", border: "#993C1D", text: "#712B13" },
  amber: { bg: "#FAEEDA", border: "#854F0B", text: "#633806" },
  green: { bg: "#EAF3DE", border: "#3B6D11", text: "#27500A" },
  pink: { bg: "#FBEAF0", border: "#993556", text: "#72243E" },
  gray: { bg: "#F1EFE8", border: "#5F5E5A", text: "#444441" },
  red: { bg: "#FCEBEB", border: "#A32D2D", text: "#791F1F" },
};

function B({ color, title, children, style }) {
  const cl = c[color] || c.gray;
  return (
    <div style={{ background: cl.bg, border: `1.5px solid ${cl.border}`, borderRadius: 12, padding: "12px 14px", ...style }}>
      {title && <div style={{ fontWeight: 600, color: cl.text, fontSize: 13, marginBottom: 6 }}>{title}</div>}
      <div style={{ color: cl.text, fontSize: 12, lineHeight: 1.55 }}>{children}</div>
    </div>
  );
}

function Arr({ label }) {
  return <div style={{ textAlign: "center", padding: "4px 0", color: "#888", fontSize: 11 }}>{label && <span style={{ fontStyle: "italic" }}>{label} </span>}↓</div>;
}

const tabs = [
  { id: "findings", label: "Paper findings" },
  { id: "mutant", label: "Mutant details" },
  { id: "crm", label: "CRM model" },
  { id: "pfvm", label: "PFVM approach" },
  { id: "system", label: "System map" },
];

function Findings() {
  return <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
    <B color="teal" title="Kalis, Sterrett et al. 2022 (GENETICS) — Wolff lab, St. Catherine U. & Carleton College">
      <strong>Core finding:</strong> LIN-39 and MAB-5 interact directly (BiFC confirmed) and cooperate at specific CRMs to define neuronal subtypes in zone 2 (CPs 5-6) of the C. elegans male ventral nerve cord. The lin-39(ccc16) allele specifically disrupts this cooperation, transforming zone 2 neurons to zone 3 fates.
    </B>
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      <B color="blue" title="BiFC results (Fig. 6)" style={{ flex: "1 1 200px" }}>
        <div>• LIN-39 ↔ CEH-20: strong interaction ✓</div>
        <div>• MAB-5 ↔ CEH-20: strong interaction ✓</div>
        <div>• <strong>LIN-39 ↔ MAB-5: direct interaction ✓</strong></div>
        <div>• ccc16ex/in → MAB-5 interaction <strong>disrupted</strong></div>
        <div>• ccc16ex/in → CEH-20 only <strong>partially</strong> reduced</div>
        <div>• ceh-20 RNAi → LIN-39/MAB-5 BiFC <strong>reduced</strong></div>
        <div style={{ marginTop: 4, fontWeight: 600 }}>→ CEH-20 bridges/stabilizes Hox-Hox interaction</div>
      </B>
      <B color="purple" title="Genetic evidence (Figs. 3-5)" style={{ flex: "1 1 200px" }}>
        <div>• mab-5(gf) expands MAB-5 anteriorly → zone 1 CPs adopt zone 2 fates</div>
        <div>• lin-39(ccc16): zone 1 normal, zone 2 → zone 3 fates</div>
        <div>• lin-39(ccc16); mab-5(0): zone 2 CPs regain zone 1 fates</div>
        <div>• ccc16 protein functions normally in vulva development</div>
        <div>• TALE RNAi: tph-1 reduced (zones 1-2), flp-21 unaffected (zone 3)</div>
        <div style={{ marginTop: 4, fontWeight: 600 }}>→ LIN-39(ccc16) works alone, fails with MAB-5</div>
      </B>
    </div>
    <B color="green" title="What this means for computational modeling">
      <div>1. The mutant to model is NOT a simple truncation — it produces the neomorphic peptide KCVRKTS (ccc16in isoform, mimicked by CRISPR allele ccc21)</div>
      <div>2. Model both WT and ccc16in C-terminus — the alternative peptide may actively interfere with the MAB-5 interface</div>
      <div>3. CEH-20 is required for LIN-39/MAB-5 interaction — the trimer (LIN-39/MAB-5/CEH-20) is the functional unit, not a dimer</div>
      <div>4. The MAPK phosphorylation site (PMTP → valine substitution, ccc23) has NO effect on CP fates — exclude from modeling priorities</div>
    </B>
  </div>;
}

function Mutant() {
  return <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
    <B color="coral" title="lin-39(ccc16) molecular details (Fig. 5)">
      The ccc16 mutation is a G→A splice acceptor mutation for the final exon of lin-39. It produces two splice products:
    </B>
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      <B color="red" title="ccc16ex (exon frameshift)" style={{ flex: "1 1 180px" }}>
        <div>Exon 5 frameshift → replaces last 28 aa with:</div>
        <div style={{ fontFamily: "monospace", fontSize: 13, fontWeight: 700, margin: "4px 0" }}>...INQ*</div>
        <div>Only 3 aa before stop. Severe truncation of C-term.</div>
        <div style={{ marginTop: 4 }}>CRISPR mimics: ccc19, ccc20, ccc22</div>
        <div>These partially phenocopy ccc16 — more zone 2 CPs retain tph-1 than in ccc16</div>
      </B>
      <B color="pink" title="ccc16in (intronic splice) ← KEY ISOFORM" style={{ flex: "1 1 180px" }}>
        <div>Intronic alternative splice site → replaces last 28 aa with:</div>
        <div style={{ fontFamily: "monospace", fontSize: 13, fontWeight: 700, margin: "4px 0" }}>...KCVRKTS*</div>
        <div>7 aa neomorphic peptide before stop.</div>
        <div style={{ marginTop: 4 }}>CRISPR mimic: <strong>ccc21</strong></div>
        <div><strong>ccc21 phenocopies ccc16 most closely</strong> — near-complete loss of zone 2 fates</div>
      </B>
    </div>
    <Arr label="implications for modeling" />
    <B color="amber" title="What to model: WT vs ccc16in (KCVRKTS)">
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 200px", background: "rgba(255,255,255,0.5)", borderRadius: 8, padding: 8 }}>
          <strong>WT LIN-39 C-terminus</strong><br/>
          <span style={{ fontFamily: "monospace" }}>...DKPMTPP...</span> (28 aa of exon 5)<br/>
          Contains: PMTP MAPK site + downstream residues<br/>
          Mediates MAB-5 interaction
        </div>
        <div style={{ flex: "1 1 200px", background: "rgba(255,255,255,0.5)", borderRadius: 8, padding: 8 }}>
          <strong>ccc16in mutant C-terminus</strong><br/>
          <span style={{ fontFamily: "monospace" }}>...KCVRKTS*</span> (7 aa replacement)<br/>
          Neomorphic: basic residues (K, R, K) may create aberrant surface<br/>
          Hypothesis: KCVRKTS actively disrupts MAB-5 binding interface
        </div>
      </div>
    </B>
    <B color="gray" title="CRISPR allele series — modeling priorities">
      <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
        {[
          { name: "WT", desc: "Full exon 5", priority: "Baseline" },
          { name: "ccc21 (in)", desc: "KCVRKTS", priority: "Primary mutant" },
          { name: "ccc19 (ex)", desc: "INQ", priority: "Secondary" },
          { name: "ccc23 (TxV)", desc: "PMTP→PMVP", priority: "Negative control" },
        ].map((a, i) => (
          <div key={i} style={{ flex: "1 1 120px", background: "rgba(255,255,255,0.5)", borderRadius: 8, padding: "6px 8px", fontSize: 11 }}>
            <div style={{ fontWeight: 600 }}>{a.name}</div>
            <div style={{ fontFamily: "monospace", fontSize: 10 }}>{a.desc}</div>
            <div style={{ fontStyle: "italic", marginTop: 2 }}>{a.priority}</div>
          </div>
        ))}
      </div>
    </B>
  </div>;
}

function CRM() {
  return <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
    <B color="purple" title="Three-CRM model of CP neuronal subtype specification (Fig. 7)">
      Zone-specific fates emerge from combinatorial Hox/TALE regulation at three independent cis-regulatory modules. This is the model your computational study would test structurally.
    </B>
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      {[
        { name: "CRM 1", genes: "tph-1, flp-22", zone: "Zone 1 (CPs 1-4)", color: "blue",
          act: "LIN-39 + CEH-20 + UNC-62 → ACTIVATE", rep: "MAB-5 → REPRESS",
          ccc16: "LIN-39(ccc16) functional here" },
        { name: "CRM 2", genes: "tph-1 (intense)", zone: "Zone 2 (CPs 5-6)", color: "green",
          act: "LIN-39 + MAB-5 (cooperative) → ACTIVATE", rep: "Neither alone sufficient",
          ccc16: "LIN-39(ccc16) FAILS here — key defect" },
        { name: "CRM 3", genes: "flp-21", zone: "Zone 3 (CPs 7-9)", color: "amber",
          act: "MAB-5 alone → ACTIVATE", rep: "LIN-39 complex → REPRESS",
          ccc16: "LIN-39(ccc16) fails to repress → flp-21 expands into zone 2" },
      ].map((crm, i) => {
        const cl = c[crm.color];
        return <div key={i} style={{ flex: "1 1 180px", background: cl.bg, border: `1.5px solid ${cl.border}`, borderRadius: 12, padding: "10px 12px" }}>
          <div style={{ fontWeight: 700, color: cl.text, fontSize: 14 }}>{crm.name}</div>
          <div style={{ fontSize: 11, color: cl.text, fontFamily: "monospace" }}>{crm.genes}</div>
          <div style={{ fontSize: 11, color: cl.text, marginTop: 4 }}>{crm.zone}</div>
          <div style={{ fontSize: 11, marginTop: 6, color: "#27500A" }}>✓ {crm.act}</div>
          <div style={{ fontSize: 11, color: "#791F1F" }}>✗ {crm.rep}</div>
          <div style={{ fontSize: 11, marginTop: 6, fontWeight: 600, color: cl.border }}>{crm.ccc16}</div>
        </div>;
      })}
    </div>
    <Arr label="computational predictions to test" />
    <B color="teal" title="What structural modeling should reveal">
      <div>1. <strong>CRM2 activation requires a specific ternary complex geometry</strong> — LIN-39 + MAB-5 + (CEH-20) on DNA. The Boltz-2/HADDOCK models should show an interface between LIN-39's C-term and MAB-5 that is disrupted when KCVRKTS replaces the native 28 aa.</div>
      <div style={{ marginTop: 4 }}>2. <strong>CRM1 activation uses a different LIN-39 surface</strong> — the hexapeptide/CEH-20 interaction, which is only partially affected by ccc16. Models should show CEH-20 binding is partially preserved.</div>
      <div style={{ marginTop: 4 }}>3. <strong>CRM3 repression requires the C-term</strong> — LIN-39(ccc16) fails to repress flp-21 in zone 2, suggesting the C-term mediates the repressive complex at CRM3 binding sites.</div>
      <div style={{ marginTop: 4 }}>4. <strong>KCVRKTS may create a novel surface</strong> — the basic residues (K, R, K) could form aberrant electrostatic interactions that actively interfere, explaining why ccc21 (in) phenocopies more closely than ccc19 (ex truncation).</div>
    </B>
  </div>;
}

function PFVM() {
  return <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
    <B color="purple" title="Yang et al. 2022 — Protein Folding Variation Matrix (PFVM)">
      A method to map ALL possible local folding conformations from sequence alone, using a 27-letter alphabet (PFSC) describing the fold of every 5-residue window. Directly relevant for IDPs and mutant comparison.
    </B>
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      <B color="blue" title="How PFVM works" style={{ flex: "1 1 280px" }}>
        <div>1. Define a "folden" = backbone of 5 consecutive amino acids (2 dihedral angles, smallest unit to capture fold continuity/reversal)</div>
        <div>2. 27 Protein Folding Shape Codes (PFSC letters A-Z + $) cover ALL possible folds for 5 residues — from α-helix ("A") to β-strand ("B") to all irregular tertiary folds</div>
        <div>3. Database (5AAPFSC): all 3,200,000 permutations of 5 amino acids → their observed/computed PFSC letters, ranked by frequency</div>
        <div>4. For any sequence: slide a 5-residue window N→C, look up each pentapeptide → build the PFVM matrix. Each column shows all possible local folds, ranked by probability</div>
        <div>5. Total conformations = product of PFSC count per column (e.g., p53 has 2.008 × 10²⁷⁰ possible conformations)</div>
      </B>
      <B color="teal" title="Why this matters for LIN-39" style={{ flex: "1 1 280px" }}>
        <div><strong>IDP regions:</strong> columns with many PFSC letters = high flexibility (disorder). Columns with 1-2 letters = rigid (structured). PFVM reveals the flexibility profile without needing a 3D structure.</div>
        <div style={{ marginTop: 4 }}><strong>Mutation comparison:</strong> replacing even 1 residue changes ~5 columns in PFVM. For ccc16, replacing 28 C-terminal residues with KCVRKTS would dramatically alter the entire C-terminal PFVM landscape.</div>
        <div style={{ marginTop: 4 }}><strong>Conformational ensemble:</strong> PFVM-01 (top row) = most probable conformation. But the full matrix gives the conformational space for CALVADOS/MD to sample.</div>
        <div style={{ marginTop: 4 }}><strong>Disorder-order transition:</strong> when LIN-39 binds MAB-5, some disordered columns may collapse to fewer PFSC options → detectable conformational ordering.</div>
      </B>
    </div>
    <Arr label="application to your study" />
    <B color="green" title="PFVM as Phase 0.5: between disorder prediction and structure prediction">
      <div>Run the PFVM web server (micropht.com or pfsc.considerin.net) on:</div>
      <div style={{ display: "flex", gap: 6, marginTop: 6, flexWrap: "wrap" }}>
        {["WT LIN-39 full-length", "ccc16in (KCVRKTS C-term)", "ccc19 (INQ truncation)", "MAB-5 full-length"].map((s, i) => (
          <div key={i} style={{ background: "rgba(255,255,255,0.5)", borderRadius: 8, padding: "6px 10px", fontSize: 11, fontWeight: 500 }}>{s}</div>
        ))}
      </div>
      <div style={{ marginTop: 6 }}>Compare: number of PFSC letters per column at the C-terminus. WT should show moderate flexibility; ccc16in (KCVRKTS) may show either increased disorder (loss of structured contacts) or aberrant rigidity (new basic-residue interactions).</div>
    </B>
  </div>;
}

function SystemMap() {
  const layers = [
    { label: "You (scientist)", color: "purple", items: ["Define sequences", "Choose mutants", "Set CRM targets", "Review results"], y: 0 },
    { label: "Claude.ai / Claude Code", color: "blue", items: ["Interpret biology", "Generate YAML inputs", "Parse confidence scores", "Draft figures"], y: 1 },
    { label: "MCP connectors", color: "teal", items: ["SSH tunnel → HPC", "UniProt API", "PFVM web API", "File transfer"], y: 2 },
    { label: "HPC compute (Lambda/RunPod)", color: "green", items: ["Boltz-2 (GPU)", "HADDOCK3 (CPU)", "CALVADOS (CPU)", "PEPPI (CPU)"], y: 3 },
    { label: "Databases & servers", color: "amber", items: ["PDB / AlphaFold DB", "5AAPFSC (PFVM)", "UniProt / InterPro", "STRING / cisBP"], y: 4 },
    { label: "Outputs", color: "coral", items: [".cif structures", "Confidence JSONs", "PFVM matrices", "PyMOL scripts"], y: 5 },
  ];
  return <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
    <div style={{ fontSize: 12, color: "#555", lineHeight: 1.5, marginBottom: 4 }}>
      How all the pieces connect — from your scientific questions through Claude, the HPC environment, databases, and back to results.
    </div>
    {layers.map((layer, i) => {
      const cl = c[layer.color];
      return <div key={i}>
        <div style={{ background: cl.bg, border: `1.5px solid ${cl.border}`, borderRadius: 12, padding: "10px 14px" }}>
          <div style={{ fontWeight: 600, color: cl.text, fontSize: 13, marginBottom: 4 }}>{layer.label}</div>
          <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
            {layer.items.map((item, j) => (
              <span key={j} style={{ background: "rgba(255,255,255,0.6)", borderRadius: 6, padding: "3px 8px", fontSize: 11, color: cl.text }}>{item}</span>
            ))}
          </div>
        </div>
        {i < layers.length - 1 && <div style={{ textAlign: "center", color: "#aaa", fontSize: 14, padding: "2px 0" }}>↕</div>}
      </div>;
    })}
    <B color="gray" title="Data flow for one prediction cycle">
      <div style={{ fontFamily: "monospace", fontSize: 11, lineHeight: 1.8 }}>
        You: "Run Phase 3 WT complex on CRM2 target"<br/>
        → Claude: generates lin39_mab5_ceh20_crm2.yaml<br/>
        → MCP SSH: uploads to Lambda Labs A100<br/>
        → Boltz-2: boltz predict --use_msa_server --use_potentials<br/>
        → Output: .cif + confidence JSON + PAE matrix<br/>
        → MCP SSH: downloads results<br/>
        → Claude: parses ipTM=0.82, protein_iptm=0.78<br/>
        → Claude: "Interface confidence is good. Proceeding to mutant run."<br/>
        → Repeat with ccc16in sequence → compare ΔipTM<br/>
        → Claude: generates WT vs mutant comparison table + PyMOL overlay script
      </div>
    </B>
    <B color="pink" title="Key integration points to build">
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {[
          { step: "1. Boltz-2 skill", desc: "YAML format, CLI flags, output parsing. Store in /mnt/skills/user/boltz2/" },
          { step: "2. MCP SSH server", desc: "npm install mcp-server-ssh. Configure with Lambda credentials." },
          { step: "3. PFVM connector", desc: "Web scrape or API call to micropht.com/pfsc. Parse PFSC matrix output." },
          { step: "4. Comparison agent", desc: "Claude Code script: runs WT → runs mutant → computes delta metrics → reports." },
        ].map((s, i) => (
          <div key={i} style={{ flex: "1 1 150px", background: "rgba(255,255,255,0.5)", borderRadius: 8, padding: "8px 10px" }}>
            <div style={{ fontWeight: 600, fontSize: 11 }}>{s.step}</div>
            <div style={{ fontSize: 10, marginTop: 2 }}>{s.desc}</div>
          </div>
        ))}
      </div>
    </B>
  </div>;
}

const sections = { findings: Findings, mutant: Mutant, crm: CRM, pfvm: PFVM, system: SystemMap };

export default function App() {
  const [active, setActive] = useState("findings");
  const S = sections[active];
  return (
    <div style={{ fontFamily: "'DM Sans', system-ui, sans-serif", maxWidth: 720, margin: "0 auto", padding: "0 8px" }}>
      <div style={{ marginBottom: 12 }}>
        <h2 style={{ fontSize: 17, fontWeight: 700, color: "#2C2C2A", margin: "0 0 3px", letterSpacing: "-0.02em" }}>
          LIN-39 / MAB-5 — scientific findings & system architecture
        </h2>
        <p style={{ fontSize: 12, color: "#73726c", margin: 0 }}>
          From Kalis et al. 2022 + Yang et al. 2022 (PFVM) → computational study design → dev environment
        </p>
      </div>
      <div style={{ display: "flex", gap: 3, marginBottom: 14, flexWrap: "wrap", borderBottom: "1.5px solid #D3D1C7", paddingBottom: 6 }}>
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setActive(t.id)} style={{
            padding: "5px 10px", fontSize: 11.5, fontWeight: active === t.id ? 600 : 400,
            background: active === t.id ? "#EEEDFE" : "transparent",
            border: active === t.id ? "1.5px solid #534AB7" : "1.5px solid transparent",
            borderRadius: 7, cursor: "pointer", color: active === t.id ? "#3C3489" : "#73726c",
          }}>{t.label}</button>
        ))}
      </div>
      <S />
    </div>
  );
}

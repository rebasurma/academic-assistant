import { useState } from "react";

const tabs = [
  { id: "biology", label: "1. Biology" },
  { id: "papers", label: "2. Key Findings" },
  { id: "software", label: "3. Software" },
  { id: "pfvm", label: "4. PFVM Model" },
  { id: "claude", label: "5. Claude" },
  { id: "hpc", label: "6. HPC" },
  { id: "pipeline", label: "7. Pipeline" },
];

const colors = {
  teal: { bg: "#E1F5EE", border: "#0F6E56", text: "#085041", light: "#9FE1CB" },
  blue: { bg: "#E6F1FB", border: "#185FA5", text: "#0C447C", light: "#85B7EB" },
  purple: { bg: "#EEEDFE", border: "#534AB7", text: "#3C3489", light: "#AFA9EC" },
  coral: { bg: "#FAECE7", border: "#993C1D", text: "#712B13", light: "#F0997B" },
  amber: { bg: "#FAEEDA", border: "#854F0B", text: "#633806", light: "#FAC775" },
  green: { bg: "#EAF3DE", border: "#3B6D11", text: "#27500A", light: "#C0DD97" },
  pink: { bg: "#FBEAF0", border: "#993556", text: "#72243E", light: "#ED93B1" },
  gray: { bg: "#F1EFE8", border: "#5F5E5A", text: "#444441", light: "#D3D1C7" },
  red: { bg: "#FCEBEB", border: "#A32D2D", text: "#791F1F", light: "#F09595" },
};

function Card({ color, title, children, width, minHeight }) {
  const c = colors[color] || colors.gray;
  return (
    <div style={{
      background: c.bg, border: `1.5px solid ${c.border}`, borderRadius: 12,
      padding: "14px 16px", width: width || "100%", minHeight: minHeight || "auto",
      boxSizing: "border-box",
    }}>
      {title && <div style={{ fontWeight: 600, color: c.text, fontSize: 14, marginBottom: 8, letterSpacing: "-0.01em" }}>{title}</div>}
      <div style={{ color: c.text, fontSize: 12.5, lineHeight: 1.55 }}>{children}</div>
    </div>
  );
}

function Arrow({ direction = "down", label }) {
  const isDown = direction === "down";
  const isRight = direction === "right";
  return (
    <div style={{
      display: "flex", flexDirection: isRight ? "row" : "column", alignItems: "center",
      justifyContent: "center", padding: isRight ? "0 4px" : "4px 0", gap: 2,
    }}>
      {label && <span style={{ fontSize: 10, color: "#888", fontStyle: "italic" }}>{label}</span>}
      <span style={{ fontSize: 16, color: "#888", lineHeight: 1 }}>
        {isDown ? "↓" : isRight ? "→" : "↓"}
      </span>
    </div>
  );
}

function ProConBox({ title, color, pros, cons }) {
  const c = colors[color];
  return (
    <div style={{
      background: c.bg, border: `1.5px solid ${c.border}`, borderRadius: 12,
      padding: "12px 14px", flex: "1 1 200px", minWidth: 180,
    }}>
      <div style={{ fontWeight: 600, color: c.text, fontSize: 13, marginBottom: 8 }}>{title}</div>
      <div style={{ fontSize: 11.5, lineHeight: 1.5 }}>
        <div style={{ color: "#27500A", marginBottom: 6 }}>
          <span style={{ fontWeight: 600 }}>Strengths</span>
          {pros.map((p, i) => <div key={i} style={{ paddingLeft: 8 }}>+ {p}</div>)}
        </div>
        <div style={{ color: "#791F1F" }}>
          <span style={{ fontWeight: 600 }}>Limitations</span>
          {cons.map((c, i) => <div key={i} style={{ paddingLeft: 8 }}>- {c}</div>)}
        </div>
      </div>
    </div>
  );
}

function HPCCard({ name, color, price, pros, cons, best }) {
  const c = colors[color];
  return (
    <div style={{
      background: c.bg, border: `1.5px solid ${c.border}`, borderRadius: 12,
      padding: "12px 14px", flex: "1 1 180px", minWidth: 170,
    }}>
      <div style={{ fontWeight: 600, color: c.text, fontSize: 13 }}>{name}</div>
      <div style={{ fontSize: 18, fontWeight: 700, color: c.border, margin: "4px 0" }}>{price}</div>
      <div style={{ fontSize: 11, color: c.text, lineHeight: 1.5 }}>
        {pros.map((p, i) => <div key={i} style={{ color: "#27500A" }}>+ {p}</div>)}
        {cons.map((c, i) => <div key={i} style={{ color: "#791F1F" }}>- {c}</div>)}
        <div style={{ marginTop: 6, fontWeight: 600, fontStyle: "italic", color: c.border }}>{best}</div>
      </div>
    </div>
  );
}

function Section1() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ fontSize: 13, color: "#555", marginBottom: 4, lineHeight: 1.6 }}>
        Start here: understand the biology, the protein system, and what the literature tells us before touching any software.
      </div>

      <Card color="teal" title="Proteins of interest">
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 140px" }}>
            <strong>LIN-39</strong> (P34684, 259 aa)<br/>
            Hox TF, Scr/Dfd class. Structured homeodomain (~60 aa) flanked by intrinsically disordered N-/C-termini. Hexapeptide motif for TALE cofactor binding. MAPK docking site (FXFP). C-terminal region mediates MAB-5 interaction.
          </div>
          <div style={{ flex: "1 1 140px" }}>
            <strong>MAB-5</strong> (P10469)<br/>
            Antp-class Hox. Co-expressed with LIN-39 in mid-body. Direct physical interaction confirmed by BiFC. Cooperative DNA binding at CRMs for neuronal specification.
          </div>
          <div style={{ flex: "1 1 140px" }}>
            <strong>CEH-20</strong> (Q18234)<br/>
            PBX/Exd TALE cofactor. Bridges LIN-39↔MAB-5 interaction. RNAi disrupts LIN-39/MAB-5 BiFC signal. Binds hexapeptide motif.
          </div>
        </div>
      </Card>

      <Arrow label="inherent challenges" />

      <Card color="coral" title="IDP challenges for modeling">
        LIN-39's N- and C-termini are intrinsically disordered — they don't adopt a single stable fold. AlphaFold confidence (pLDDT) collapses in these regions. The C-terminal disorder is functionally critical: it mediates MAB-5 binding, making this a "fuzzy" interaction where disorder-to-order transitions upon binding are likely. Standard rigid-body docking fails here.
      </Card>

      <Arrow label="key publications" />

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <Card color="blue" title="Essential reading" width="50%">
          <div>• Clark et al. 1993 — LIN-39 discovery, homeodomain characterization</div>
          <div>• Sommer lab 2001 — C-terminal truncation series (P232stop functional, K210stop null)</div>
          <div>• Eisenmann lab 2014 — 16 TFs bind lin-39 regulatory region</div>
          <div>• Howard et al. 2022 — LIN-39↔MAB-5 BiFC, C-term mutations disrupt interaction</div>
        </Card>
        <Card color="purple" title="Key experimental data to use as restraints" width="48%">
          <div>• BiFC: LIN-39↔MAB-5 direct interaction ✓</div>
          <div>• BiFC: CEH-20↔LIN-39 ✓, CEH-20↔MAB-5 ✓</div>
          <div>• C-term mutations → MAB-5 interaction lost</div>
          <div>• C-term mutations → CEH-20 interaction partially lost</div>
          <div>• ceh-20 RNAi → LIN-39/MAB-5 BiFC disrupted</div>
          <div>• Hox core motif: TAAT</div>
        </Card>
      </div>

      <Arrow label="what we need to model" />

      <Card color="green" title="Study design: stepwise build-up">
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {["Phase 1: LIN-39 apo (IDP ensemble)", "Phase 2: LIN-39 + DNA (CRM binding)", "Phase 3: LIN-39 + MAB-5 + DNA (complex)", "Phase 4: Mutant ΔC-term — repeat all, compare"].map((p, i) => (
            <div key={i} style={{
              flex: "1 1 140px", background: "rgba(255,255,255,0.6)", borderRadius: 8,
              padding: "8px 10px", fontSize: 12, fontWeight: 500,
            }}>{p}</div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Section2() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ fontSize: 13, color: "#555", marginBottom: 4, lineHeight: 1.6 }}>
        Each tool serves a different layer of the problem. No single tool handles IDPs + protein-protein + protein-DNA + mutant comparison.
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <ProConBox title="Boltz-2" color="teal"
          pros={["Open-source, MIT license", "Protein-protein + protein-DNA + ligand", "Binding affinity prediction", "ipTM confidence for interfaces", "Best overall for multi-chain complexes"]}
          cons={["GPU required (A100 ideal)", "IDP regions still low-confidence", "No conformational ensemble (single structure)", "New — less community validation"]}
        />
        <ProConBox title="AlphaFold3 Server" color="blue"
          pros={["Protein-DNA-RNA-ligand-ions", "Free for academic (web server)", "Best for structured domains", "Post-translational mods supported"]}
          cons={["No API for automation", "Daily job limits", "IDP confidence collapses", "Not open-source for local install", "Cannot run mutant series at scale"]}
        />
        <ProConBox title="PEPPI" color="purple"
          pros={["Predicts interaction likelihood (yes/no)", "Multi-evidence: structure + sequence + ML", "Proteome-scale capability", "Web server available (no install)", "Good validation step before docking"]}
          cons={["No 3D structure output", "Python 2.7 + Perl + Fortran + HHsuite", "Heavy install (databases)", "Answers 'do they interact?' not 'how?'"]}
        />
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <ProConBox title="HADDOCK3" color="coral"
          pros={["NMR/mutagenesis restraint-driven", "Protein-DNA docking (flexible)", "Uses YOUR experimental data (BiFC, mutations)", "Free web server for academics", "Python API + local install available"]}
          cons={["Needs pre-existing structures as input", "Not ab initio — requires restraints", "Complex setup for local install", "Slower than AI methods"]}
        />
        <ProConBox title="CALVADOS / IDP tools" color="green"
          pros={["Purpose-built for IDP ensembles", "Conformational sampling (500+ structures)", "Captures fuzzy binding", "Rg, SAXS-compatible output", "CPU-only (no GPU needed)"]}
          cons={["Coarse-grained (not atomic detail)", "Slow for large proteins", "Requires MD expertise", "No protein-DNA modeling"]}
        />
        <ProConBox title="IMP (Integrative)" color="amber"
          pros={["Combines ALL data sources", "BiFC + structures + mutations → ensemble", "Published for similar Hox studies", "Gold standard for multi-scale integration"]}
          cons={["Steep learning curve", "Python scripting required", "Slow to set up", "Best used after other tools produce inputs"]}
        />
      </div>

      <Arrow label="recommended combination" />

      <Card color="pink" title="Optimal workflow: layered approach">
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
          {[
            { step: "PEPPI", desc: "Validate interaction (yes/no)" },
            { step: "Boltz-2", desc: "Predict complex structures" },
            { step: "HADDOCK3", desc: "Refine with experimental restraints" },
            { step: "CALVADOS", desc: "IDP ensemble dynamics" },
            { step: "IMP", desc: "Integrate all evidence" },
          ].map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <div style={{
                background: "rgba(255,255,255,0.7)", borderRadius: 8, padding: "6px 10px",
                fontSize: 11, fontWeight: 600, textAlign: "center", minWidth: 80,
              }}>
                <div>{s.step}</div>
                <div style={{ fontWeight: 400, fontSize: 10 }}>{s.desc}</div>
              </div>
              {i < 4 && <span style={{ color: "#999" }}>→</span>}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Section3() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ fontSize: 13, color: "#555", marginBottom: 4, lineHeight: 1.6 }}>
        How to wire Claude into the computational pipeline — from skills and connectors to remote agents.
      </div>

      <Card color="purple" title="Layer 1: Claude skills & connectors (install in Claude)">
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 200px", background: "rgba(255,255,255,0.5)", borderRadius: 8, padding: 10 }}>
            <strong>MCP SSH server</strong><br/>
            Connects Claude to remote HPC via SSH tunnel. Exposes run_command, upload_file, download_file. Open-source implementations exist on GitHub (mcp-server-ssh).
          </div>
          <div style={{ flex: "1 1 200px", background: "rgba(255,255,255,0.5)", borderRadius: 8, padding: 10 }}>
            <strong>UniProt API connector</strong><br/>
            Pull protein sequences programmatically. Already possible via web_fetch in Claude, but a dedicated MCP tool would cache sequences and parse domain annotations.
          </div>
          <div style={{ flex: "1 1 200px", background: "rgba(255,255,255,0.5)", borderRadius: 8, padding: 10 }}>
            <strong>Custom Boltz-2 skill</strong><br/>
            A skill file that knows YAML input format, CLI flags, output parsing. Claude reads it before generating commands. Stored in /mnt/skills/user/.
          </div>
        </div>
      </Card>

      <Arrow label="remote execution" />

      <Card color="blue" title="Layer 2: Claude Code (remote agent)">
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 150px", background: "rgba(255,255,255,0.5)", borderRadius: 8, padding: 10 }}>
            <strong>Claude Code CLI</strong><br/>
            Terminal-based agent. Install on HPC instance. Runs Boltz-2, parses output, iterates. Agentic: can decide next steps based on confidence scores.
          </div>
          <div style={{ flex: "1 1 150px", background: "rgba(255,255,255,0.5)", borderRadius: 8, padding: 10 }}>
            <strong>Scheduled tasks</strong><br/>
            Use cron or Slurm job scheduler on HPC. Claude Code can write and submit batch scripts. Chain Phase 1 → 2 → 3 automatically.
          </div>
          <div style={{ flex: "1 1 150px", background: "rgba(255,255,255,0.5)", borderRadius: 8, padding: 10 }}>
            <strong>Agent loop</strong><br/>
            Claude Code runs predictions → checks ipTM → if low, adjusts parameters → reruns. Autonomous iteration until quality threshold met.
          </div>
        </div>
      </Card>

      <Arrow label="data flow" />

      <Card color="teal" title="Layer 3: results back to Claude.ai">
        Claude Code or MCP SSH downloads .cif structures, confidence JSONs, PAE matrices. Claude.ai can then help interpret results, generate PyMOL scripts, compare WT vs mutant metrics, and draft figures/text for publications.
      </Card>
    </div>
  );
}

function Section4() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ fontSize: 13, color: "#555", marginBottom: 4, lineHeight: 1.6 }}>
        You need GPU compute for Boltz-2 and CPU compute for PEPPI/HADDOCK. Here are the real options, with pricing as of April 2026.
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <HPCCard name="Lambda Labs" color="teal" price="~$2.49/hr (A100)"
          pros={["Academic HPC subsidies", "Zero egress fees", "Native SSH", "Pre-built PyTorch images", "Slurm support for HPC"]}
          cons={["Availability can be tight", "Min 1hr billing"]}
          best="Best for: academic researchers, your use case"
        />
        <HPCCard name="RunPod" color="blue" price="~$1.39–2.49/hr (A100)"
          pros={["Per-second billing", "$5-10 free credits", "30+ regions", "Docker templates", "SSH + Jupyter"]}
          cons={["Community Cloud = no SLA", "5sec SIGTERM on spot"]}
          best="Best for: prototyping, bursty jobs"
        />
        <HPCCard name="Vast.ai" color="purple" price="~$0.29/hr (RTX 4090)"
          pros={["Cheapest GPU access", "Marketplace model", "Good for experimentation"]}
          cons={["Variable reliability", "No SLA", "Security concerns", "Community-hosted"]}
          best="Best for: budget-first, non-sensitive"
        />
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <HPCCard name="AWS (EC2 p4d)" color="coral" price="~$4.10/hr (A100)"
          pros={["Enterprise reliability", "99.99% SLA", "Massive ecosystem", "S3 integration"]}
          cons={["Expensive", "$87-120/TB egress", "Complex IAM/VPC setup"]}
          best="Best for: enterprise, compliance needs"
        />
        <HPCCard name="Google Colab" color="green" price="Free–$12/mo (Pro)"
          pros={["Free tier available", "Zero setup", "Notebook interface", "Easy for Boltz-2 quick runs"]}
          cons={["Limited GPU time", "Session timeouts", "No SSH", "Can't run PEPPI"]}
          best="Best for: quick tests, learning"
        />
        <HPCCard name="Tamarind Bio" color="amber" price="Free (web UI)"
          pros={["Free A100 access", "Pre-installed Boltz-2", "No setup required", "Biotech-focused"]}
          cons={["Web-only (no SSH)", "Can't install PEPPI", "No automation", "Queue times"]}
          best="Best for: first Boltz-2 prediction today"
        />
      </div>

      <Card color="pink" title="Recommendation for your situation">
        <strong>Start:</strong> Tamarind Bio (free, instant Boltz-2) + PEPPI web server (free, instant interaction prediction).
        <br/><strong>Build:</strong> Lambda Labs A100 instance — SSH in, install full stack (Boltz-2 + HADDOCK3 + PEPPI). Academic subsidies available. Zero egress = iterate freely.
        <br/><strong>Scale:</strong> Once workflow proven, connect Claude Code via SSH. Automate Phase 1→4 pipeline.
      </Card>
    </div>
  );
}

function Section5() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ fontSize: 13, color: "#555", marginBottom: 4, lineHeight: 1.6 }}>
        The full architecture: how Claude, HPC, and the protein prediction tools connect end-to-end.
      </div>

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {[
          { step: "1", title: "You (Claude.ai)", desc: "Provide sequences, define mutants, review results", color: "purple" },
          { step: "2", title: "MCP SSH server", desc: "Tunnels commands from Claude to HPC", color: "blue" },
          { step: "3", title: "HPC instance", desc: "Lambda Labs A100 with full stack", color: "teal" },
          { step: "4", title: "Software stack", desc: "Boltz-2 + HADDOCK3 + PEPPI + CALVADOS", color: "green" },
          { step: "5", title: "Results back", desc: "Structures, scores, comparisons → Claude", color: "coral" },
        ].map((s, i) => {
          const c = colors[s.color];
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <div style={{
                background: c.bg, border: `1.5px solid ${c.border}`, borderRadius: 10,
                padding: "10px 12px", minWidth: 100, textAlign: "center",
              }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: c.border }}>{s.step}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: c.text }}>{s.title}</div>
                <div style={{ fontSize: 10, color: c.text, marginTop: 2 }}>{s.desc}</div>
              </div>
              {i < 4 && <span style={{ color: "#aaa", fontSize: 18 }}>→</span>}
            </div>
          );
        })}
      </div>

      <Card color="amber" title="Setup steps (one-time)">
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <div>1. Create Lambda Labs account → launch A100 instance → note SSH credentials</div>
          <div>2. SSH in → run setup script: conda create, pip install boltz[cuda], clone PEPPI, install HADDOCK3</div>
          <div>3. Install MCP SSH server locally (npm install mcp-server-ssh) → configure with HPC credentials</div>
          <div>4. Connect MCP server in Claude settings → test with simple command</div>
          <div>5. Create Boltz-2 skill file in Claude → teaches Claude YAML format, CLI flags, output parsing</div>
        </div>
      </Card>

      <Card color="purple" title="Automated agent workflow (per-run)">
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <div><strong>Trigger:</strong> "Run Phase 1 for LIN-39 wild-type"</div>
          <div><strong>Claude:</strong> Generates my_lin39_wt.yaml → uploads via MCP SSH → runs boltz predict</div>
          <div><strong>Agent waits:</strong> Polls for completion (checks output directory)</div>
          <div><strong>Claude:</strong> Downloads confidence JSON → parses ipTM, pLDDT → reports</div>
          <div><strong>Decision:</strong> If ipTM &gt; 0.7, proceed to Phase 2. If low, adjust parameters and rerun.</div>
          <div><strong>Phase 2-4:</strong> Same pattern, building on previous outputs. Mutant comparison automated.</div>
          <div><strong>Output:</strong> WT vs mutant comparison table, PyMOL visualization scripts, publication-ready metrics</div>
        </div>
      </Card>

      <Card color="teal" title="What you can do right now (today)">
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 200px", background: "rgba(255,255,255,0.5)", borderRadius: 8, padding: 10 }}>
            <strong>Immediate (zero install)</strong><br/>
            • PEPPI web server → test LIN-39 / MAB-5 interaction prediction<br/>
            • Tamarind Bio → run Boltz-2 on LIN-39 apo structure<br/>
            • AlphaFold3 Server → predict LIN-39 + DNA complex
          </div>
          <div style={{ flex: "1 1 200px", background: "rgba(255,255,255,0.5)", borderRadius: 8, padding: 10 }}>
            <strong>This week (light setup)</strong><br/>
            • Lambda Labs account → spin up A100<br/>
            • Install Boltz-2 → run Phase 1 manually<br/>
            • Register for HADDOCK3 web server
          </div>
          <div style={{ flex: "1 1 200px", background: "rgba(255,255,255,0.5)", borderRadius: 8, padding: 10 }}>
            <strong>Next sprint (full automation)</strong><br/>
            • Build MCP SSH connector<br/>
            • Create Boltz-2 skill for Claude<br/>
            • Automate Phase 1→4 pipeline<br/>
            • Claude Code agent on HPC
          </div>
        </div>
      </Card>
    </div>
  );
}

const sections = { biology: Section1, software: Section2, claude: Section3, hpc: Section4, pipeline: Section5 };

export default function App() {
  const [active, setActive] = useState("biology");
  const ActiveSection = sections[active];

  return (
    <div style={{ fontFamily: "'DM Sans', system-ui, sans-serif", maxWidth: 720, margin: "0 auto", padding: "0 8px" }}>
      <div style={{ marginBottom: 16 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: "#2C2C2A", margin: "0 0 4px 0", letterSpacing: "-0.02em" }}>
          LIN-39 / MAB-5 computational study — full workflow
        </h2>
        <p style={{ fontSize: 12.5, color: "#73726c", margin: 0, lineHeight: 1.5 }}>
          From biology → software selection → Claude integration → HPC setup → automated pipeline
        </p>
      </div>

      <div style={{
        display: "flex", gap: 4, marginBottom: 16, flexWrap: "wrap",
        borderBottom: "1.5px solid #D3D1C7", paddingBottom: 8,
      }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            style={{
              padding: "6px 12px", fontSize: 12, fontWeight: active === tab.id ? 600 : 400,
              background: active === tab.id ? "#EEEDFE" : "transparent",
              border: active === tab.id ? "1.5px solid #534AB7" : "1.5px solid transparent",
              borderRadius: 8, cursor: "pointer", color: active === tab.id ? "#3C3489" : "#73726c",
              transition: "all 0.15s ease",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <ActiveSection />
    </div>
  );
}

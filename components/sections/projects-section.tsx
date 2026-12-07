import { AsciiArt } from "@/components/ascii-art"
import { Pin } from "lucide-react"

function ProjectCard({
  name,
  description,
  href,
  pinned,
}: {
  name: string
  description: string
  href?: string
  pinned?: boolean
}) {
  const title = (
    <h3 className={pinned ? "text-primary font-bold" : "text-primary font-bold"}>
      {name}
      {pinned && <Pin className="inline h-3 w-3 ml-2 -mt-1" />}
    </h3>
  )

  return (
    <div className={pinned ? "p-3 border border-primary/50 rounded bg-primary/10" : "p-3 border border-primary/20 rounded bg-primary/5"}>
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className="hover:underline">
          {title}
        </a>
      ) : (
        title
      )}
      <p className="text-sm mt-1">{description}</p>
    </div>
  )
}

export function ProjectsSection() {
  return (
    <div className="space-y-4">
      <AsciiArt art="projects" />

      <div className="space-y-4">
        <div className="font-mono text-sm text-primary">
          <span className="text-white mr-2">$</span>ls ./projects --sort=impact
        </div>
        <div className="p-3 border border-primary/50 rounded bg-primary/10">
          <pre
            className="text-xs sm:text-sm whitespace-pre text-white overflow-x-auto"
            style={{ fontFamily: 'ui-monospace, Menlo, Consolas, "DejaVu Sans Mono", "Liberation Mono", monospace' }}
          >
            {"TuringOS — agentic execution layer (Debian)          "}
            <span className="text-primary font-bold">[co-builder]</span>
            {"\n├─ "}
            <span className="text-primary">what:</span>
            {" open-source OS where Claude Code agents work inside\n"}
            {"│        ephemeral Btrfs snapshots — you review the diff, then\n"}
            {"│        merge or roll back; nothing touches the real project\n"}
            {"│        unapproved\n"}
            {"├─ "}
            <span className="text-primary">my role:</span>
            {" ARM64 port · scripting · integration · end-to-end\n"}
            {"│           testing — two releases shipped (v1.3-stable),\n"}
            {"│           including the arm64 hybrid ISO (1.9 GB, SHA-256\n"}
            {"│           published) and live USB persistence\n"}
            {"├─ "}
            <span className="text-primary">context:</span>
            {" built at Opus Build Day (Anakin, YC S21)\n"}
            {"├─ "}
            <span className="text-primary">security angle:</span>
            {" the containment answer to the agent\n"}
            {"│        blast-radius class I report on (advisory: Entire CLI)\n"}
            {"└─ "}
            <span className="text-primary">link:</span>
            {" "}
            <a
              href="https://github.com/uncoalesced/TuringOS"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline hover:text-primary/80"
            >
              github.com/uncoalesced/TuringOS
            </a>
          </pre>
        </div>
        <ProjectCard
          name="PE-Static-Malware-Analysis"
          description="Automated static PE analysis and risk-scoring framework."
          href="https://github.com/Stavin13/PE-Static-Malware-Analysis-Automated-Risk-Assessment-Framework-"
        />
        <div className="p-3 border border-primary/20 rounded bg-primary/5">
          <pre
            className="text-xs sm:text-sm whitespace-pre text-white overflow-x-auto"
            style={{ fontFamily: 'ui-monospace, Menlo, Consolas, "DejaVu Sans Mono", "Liberation Mono", monospace' }}
          >
            <span className="font-bold">konkani-vaani-asr</span>
            {"   asr/tts for konkani — low-resource indic AI\n"}
            {"└─ customised speech models (ASR/TTS/NER/translation) · own\n"}
            {"   speech corpus · full training pipeline · python\n"}
            {"└─ "}
            <a
              href="https://github.com/Stavin13/konkani-vaani-asr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline hover:text-primary/80"
            >
              github.com/Stavin13/konkani-vaani-asr
            </a>
          </pre>
        </div>
        <div className="p-3 border border-primary/20 rounded bg-primary/5">
          <pre
            className="text-xs sm:text-sm whitespace-pre text-white overflow-x-auto"
            style={{ fontFamily: 'ui-monospace, Menlo, Consolas, "DejaVu Sans Mono", "Liberation Mono", monospace' }}
          >
            <span className="font-bold">Security-Analysis</span>
            {" — twitter threat-intel automation    "}
            <span className="text-primary">[owner]</span>
            {"\n├─ real-time threat detection + sentiment + fake-news\n"}
            {"│        analysis from twitter data\n"}
            {"├─ python/flask + react · NLTK/TextBlob · RoBERTa (HF) risk\n"}
            {"│        scoring · chart.js dashboards\n"}
            {"└─ first AI-security build (college, 2023–24) — the project that\n"}
            {"       started the path; still maintained (pushed 2026)\n"}
            <a
              href="https://github.com/Stavin13/Security-Analysis"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline hover:text-primary/80"
            >
              github.com/Stavin13/Security-Analysis
            </a>
          </pre>
        </div>
        <ProjectCard
          name="enterprise-bench"
          description="Open benchmark for enterprise AI agents."
          href="https://github.com/Stavin13/enterprise-bench"
        />
        <ProjectCard
          name="Harbor"
          description="CNCF-graduated container registry (contributions)."
          href="https://github.com/Stavin13/harbor"
        />
        <ProjectCard
          name="cve-scout"
          description="CVE research automation tooling."
          href="https://github.com/Stavin13/cve-scout"
        />
        <ProjectCard
          name="SnipSync"
          description="Cross-device clipboard product (founder)."
        />
        <ProjectCard
          name="DIY iPod (ESP32)"
          description="Hardware build."
          href="https://github.com/Stavin13/DIY--Ipod-with-esp32-board"
        />
      </div>
    </div>
  )
}

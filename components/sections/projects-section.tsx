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
        <ProjectCard
          pinned
          name="PE-Static-Malware-Analysis"
          description="Automated static PE analysis and risk-scoring framework."
          href="https://github.com/Stavin13/PE-Static-Malware-Analysis-Automated-Risk-Assessment-Framework-"
        />
        <ProjectCard
          name="IoT Zero-Trust Security with Post-Quantum Cryptography"
          description="Zero-trust IoT security architecture using post-quantum cryptography."
        />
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

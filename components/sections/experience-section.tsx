import { AsciiArt } from "@/components/ascii-art"

export function ExperienceSection() {
  return (
    <div className="space-y-4">
      <AsciiArt art="experience" />

      <div className="space-y-6">
        <div className="relative pl-5 border-l border-primary/30">
          <div className="absolute w-3 h-3 bg-primary rounded-full -left-[6.5px] top-1" />
          <div className="mb-1">
            <h3 className="text-primary font-bold">Founder &amp; Developer | SnipSync</h3>
            <p className="text-xs text-muted-foreground">Aug 2025 - Present</p>
          </div>
          <ul className="text-sm space-y-1 list-disc pl-4">
            <li>
              Built a secure cross-device clipboard sync tool with end-to-end AES encryption, real-time LAN
              sharing of text/images/files, and a low-latency network protocol stack
            </li>
            <li>
              Owned full product lifecycle: architecture, tech stack selection, and user feedback integration
            </li>
          </ul>
        </div>

        <div className="relative pl-5 border-l border-primary/30">
          <div className="absolute w-3 h-3 bg-primary rounded-full -left-[6.5px] top-1" />
          <div className="mb-1">
            <h3 className="text-primary font-bold">AI Security Intern | Solar Secure Solutions</h3>
            <p className="text-xs text-muted-foreground">May 2024 - Aug 2024</p>
          </div>
          <ul className="text-sm space-y-1 list-disc pl-4">
            <li>
              Engineered large-scale training datasets from 10,000+ security logs and PCAPs using
              Python/pandas, reducing manual prep time by ~30%
            </li>
            <li>
              Automated end-to-end ML pipelines integrating model outputs into live security infrastructure
              as actionable alerts and automated response workflows
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

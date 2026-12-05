import { AsciiArt } from "@/components/ascii-art"

export function ExperienceSection() {
  return (
    <div className="space-y-4">
      <AsciiArt art="experience" />

      <div className="space-y-6">
        <div className="relative pl-5 border-l border-primary/30">
          <div className="absolute w-3 h-3 bg-primary rounded-full -left-[6.5px] top-1" />
          <div className="mb-1">
            <h3 className="text-primary font-bold">Independent Security Researcher</h3>
            <p className="text-xs text-muted-foreground">May 2026 – Present</p>
          </div>
          <ul className="text-sm space-y-1 list-disc pl-4">
            <li>
              Open-source auditing &amp; coordinated disclosure; public record since Oct 2026;
              private codebase audits (authorized) before that
            </li>
          </ul>
        </div>

        <div className="relative pl-5 border-l border-primary/30">
          <div className="absolute w-3 h-3 bg-primary rounded-full -left-[6.5px] top-1" />
          <div className="mb-1">
            <h3 className="text-primary font-bold">Cyber Security Analyst (Consultant)</h3>
            <p className="text-xs text-muted-foreground">Jul 2026 – Present</p>
          </div>
          <ul className="text-sm space-y-1 list-disc pl-4">
            <li>
              Idioma Research Foundation: weekly pre-release security reviews across 7 repos,
              vulnerability triage, dependency/secret scanning
            </li>
          </ul>
        </div>

        <div className="relative pl-5 border-l border-primary/30">
          <div className="absolute w-3 h-3 bg-primary rounded-full -left-[6.5px] top-1" />
          <div className="mb-1">
            <h3 className="text-primary font-bold">AI Security Intern</h3>
            <p className="text-xs text-muted-foreground">May 2024 – Aug 2024</p>
          </div>
          <ul className="text-sm space-y-1 list-disc pl-4">
            <li>Solar Secure Solutions: AI/ML threat analysis on security logs</li>
          </ul>
        </div>

        <div className="relative pl-5 border-l border-primary/30">
          <div className="absolute w-3 h-3 bg-primary rounded-full -left-[6.5px] top-1" />
          <div className="mb-1">
            <h3 className="text-primary font-bold">ISACA Bangalore Chapter — Treasurer</h3>
            <p className="text-xs text-muted-foreground">Aug 2026 – Present</p>
          </div>
          <p className="text-sm text-muted-foreground">
            Education: M.Sc. Digital Forensics &amp; Information Security (2025–2027)
          </p>
        </div>
      </div>
    </div>
  )
}

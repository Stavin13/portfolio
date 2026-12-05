import { AsciiArt } from "@/components/ascii-art"

const skillGroups: { label: string; items: string }[] = [
  { label: "Core", items: "Vulnerability Research · Coordinated Disclosure · Code Auditing" },
  { label: "Languages", items: "Python · Go (reading/auditing) · TypeScript · Bash · SQL" },
  { label: "Analysis", items: "PE static analysis · log/PCAP analysis · MITRE ATT&CK" },
  { label: "Tooling", items: "Wireshark · Burp Suite · MobSF/JADX (expanding) · git internals" },
  { label: "Concepts", items: "prompt-injection threats · terminal security (OSC/CSI) · supply-chain trust · secrets scanning pipelines" },
]

export function SkillsSection() {
  return (
    <div className="space-y-4">
      <AsciiArt art="skills" />

      <div className="space-y-4">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <h3 className="text-primary font-bold text-sm">${group.label.toLowerCase()}</h3>
            <p className="text-sm text-white/90">{group.items}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

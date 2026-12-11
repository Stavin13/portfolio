import { AsciiArt } from "@/components/ascii-art"
import Image from "next/image"

export function AboutSection() {
  return (
    <div className="space-y-4">
      <AsciiArt art="about" />

      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-2/5">
          <Image
            src="/stavin-portrait.jpg"
            alt="Stavin Fernandes"
            width={768}
            height={596}
            className="w-full h-auto rounded-md border border-primary/30"
          />
          <div className="text-center text-xs text-muted-foreground mt-2">
            Stavin Fernandes
            <br />
            <span className="text-primary/60">Independent Security Researcher</span>
          </div>
        </div>

        <div className="space-y-3 md:w-3/5">
          <p>
            Hello! I'm Stavin Fernandes, an independent security researcher from Mumbai. My work is vulnerability
            research in open-source software and agentic systems: auditing projects end-to-end, verifying every
            finding, and disclosing through coordinated disclosure.
          </p>

          <p>
            This year: 8 verified vulnerabilities across 7 open-source projects, including a published advisory
            (CWE-150, terminal escape injection in the Entire CLI) with reporter credit and a co-authored fix, and a
            merged provenance validator on Enterprise-Bench, an open agent-evaluation leaderboard.
          </p>

          <p>
            I also build. I'm co-building TuringOS, an open-source agent-sandboxing operating system (Btrfs
            snapshots, review-then-merge), and my current research focus is agent authorization — how AI agents
            gain, hold and misuse authority on real systems.
          </p>

          <div className="mt-2 p-3 border border-primary/20 rounded bg-primary/5">
            <h3 className="text-primary font-bold mb-2">Quick Facts:</h3>
            <ul className="space-y-1">
              <li>
                <span className="text-muted-foreground">Location:</span> Mumbai, India
              </li>
              <li>
                <span className="text-muted-foreground">Role:</span> Independent Security Researcher
              </li>
              <li>
                <span className="text-muted-foreground">Education:</span> M.Sc. (Digital Forensics &amp; Information
                Security)
              </li>
              <li>
                <span className="text-muted-foreground">Focus:</span> Agent authorization · Coordinated disclosure ·
                Agentic-system security
              </li>
              <li>
                <span className="text-muted-foreground">Public work:</span>{" "}
                <a
                  href="https://github.com/Stavin13"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors underline"
                >
                  github.com/Stavin13
                </a>
              </li>
              <li>
                <span className="text-muted-foreground">Contact:</span>{" "}
                <a
                  href="mailto:stavinfernandes2098@gmail.com"
                  className="hover:text-primary transition-colors underline"
                >
                  stavinfernandes2098@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

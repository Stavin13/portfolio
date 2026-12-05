const ADVISORY_URL = "https://github.com/entireio/cli/security/advisories/GHSA-ccf9-h2wr-2rj3"

export function DisclosuresSection() {
  return (
    <div className="space-y-4">
      <div className="font-mono text-sm space-y-4">
        <div className="text-primary">
          <span className="text-white mr-2">$</span>ls ./disclosures
        </div>

        <div className="p-3 border border-primary/30 rounded bg-black/50 overflow-x-auto">
          <pre
            className="text-xs sm:text-sm whitespace-pre text-white"
            style={{ fontFamily: 'ui-monospace, Menlo, Consolas, "DejaVu Sans Mono", "Liberation Mono", monospace' }}
          >
            {"Coordinated Disclosure — Entire CLI\n"}
            {"├─ Finding: Terminal Escape Injection (CWE-150)\n"}
            {"├─ Status: FIXED — shipped in v0.13.5\n"}
            {"├─ Credit: co-author on fix commits · reporter on published advisory\n"}
            {"├─ Advisory: "}
            <span className="text-primary font-bold">GHSA-ccf9-h2wr-2rj3</span>
            {"\n│  "}
            <a
              href={ADVISORY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline hover:text-primary/80"
            >
              {"https://github.com/entireio/cli/security/advisories/GHSA-ccf9-h2wr-2rj3"}
            </a>
            {"\n└─ CVE: assignment in process\n"}
          </pre>
        </div>

        <div className="space-y-2 text-white/90">
          <p>
            <span className="text-primary">Scope:</span> 7 open-source projects audited (Go, Python,
            TypeScript, Bash) · 8 verified vulnerabilities, every one reproduced end-to-end before
            private reporting.
          </p>
          <p>
            <span className="text-primary">Method:</span> proof-or-drop — payload tests, clean-room
            reproduction, suggested fixes with every report.
          </p>
        </div>
      </div>
    </div>
  )
}

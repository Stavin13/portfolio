"use client"

export function ImageAsciiLogo() {
  return (
    <div className="bg-black p-2 font-mono text-white">
      <pre className="text-white whitespace-pre overflow-x-auto text-xs sm:text-sm md:text-base">
        {`
$ echo "Stavin Fernandes"
Stavin Fernandes

$ whoami
> Independent Security Researcher — Mumbai, India

$ cat focus.txt
> I audit open-source projects and publish what I find.
> 7 projects audited · 8 verified vulnerabilities · 1 published advisory
> Every finding reproduced end-to-end on local builds before
> private reporting. Proof-or-drop: no report without a working PoC.

$ ls
about  disclosures  blog  education  skills  experience  projects  certifications  contact
`}
      </pre>
    </div>
  )
}

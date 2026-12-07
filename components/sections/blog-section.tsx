const MEDIUM_PROFILE = "https://medium.com/@stavinfernandes2098"

type Post = {
  date: string
  title: string
  url: string
}

const posts: Post[] = [
  {
    date: "2026-09-14",
    title: "Building a Python Reverse Shell — Part 2: Encryption, Resilience & Detection",
    url: "https://medium.com/@stavinfernandes2098/building-a-python-reverse-shell-part-2-encryption-resilience-detection-001209ce6e92",
  },
  {
    date: "2026-07-15",
    title: "How Hard Is It to Build a Reverse Shell in Python?",
    url: "https://medium.com/@stavinfernandes2098/how-hard-is-it-to-build-a-reverse-shell-in-python-79082dada876",
  },
  {
    date: "2026-06-09",
    title: "From Template to Shell: Auditing and Securing a Python Server against SSTI",
    url: "https://medium.com/@stavinfernandes2098/from-template-to-shell-auditing-and-securing-a-python-server-against-ssti-86e7cb1d3e6c",
  },
]

export function BlogSection() {
  return (
    <div className="space-y-4">
      <div className="font-mono text-sm space-y-4">
        <div className="text-primary">
          <span className="text-white mr-2">$</span>ls ./blog
        </div>

        <div className="p-3 border border-primary/30 rounded bg-black/50 space-y-3">
          {posts.map((post, i) => (
            <div key={post.url}>
              <div className="text-xs text-muted-foreground">
                {String(i + 1).padStart(2, "0")} · {post.date}
              </div>
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-primary transition-colors text-sm"
              >
                {post.title}
              </a>
            </div>
          ))}
        </div>

        <div>
          <a
            href={MEDIUM_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline hover:text-primary/80 text-sm"
          >
            read all on medium.com/@stavinfernandes2098 →
          </a>
        </div>
      </div>
    </div>
  )
}

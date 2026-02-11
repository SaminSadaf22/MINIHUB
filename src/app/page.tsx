const quickLinks = [
  {
    title: "Browse repositories",
    href: "/repos",
    copy: "See everything that has been created so far.",
  },
  {
    title: "Create a repository",
    href: "/repos/new",
    copy: "Spin up a new repo by name and owner email.",
  },
  {
    title: "Upload and commit",
    href: "/repos",
    copy: "Open a repo, upload files, and commit in one step.",
  },
  {
    title: "Sign in",
    href: "/login",
    copy: "Get a token to create and push changes.",
  },
];

const steps = [
  "Create a repo with a name and owner email.",
  "Upload files and add a commit message.",
  "Review commit history to track changes.",
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-6 py-14 space-y-12">
        <header className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-800/60 px-3 py-1 text-xs font-semibold text-cyan-300 ring-1 ring-slate-700">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden />
            Live workspace
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-slate-50">MiniHub</h1>
          <p className="text-lg text-slate-300 max-w-3xl">
            A lightweight GitHub-style workspace to create repositories, upload files, and
            view commit history. Minimal setup, straightforward workflows.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow hover:bg-cyan-400 transition"
              href="/repos/new"
            >
              Create repository
            </a>
            <a
              className="rounded-full border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-100 hover:border-cyan-400 transition"
              href="/repos"
            >
              View repositories
            </a>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          {quickLinks.map((item) => (
            <a
              key={item.title}
              className="glass-card hover-raise block rounded-2xl border border-slate-800 p-5"
              href={item.href}
            >
              <div className="space-y-2">
                <p className="text-xs font-semibold text-cyan-300">Shortcut</p>
                <h2 className="text-lg font-semibold text-slate-50">{item.title}</h2>
                <p className="text-sm text-slate-300">{item.copy}</p>
              </div>
            </a>
          ))}
        </section>

        <section className="glass-card rounded-2xl border border-slate-800 p-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-cyan-300">How it works</p>
            <h2 className="text-xl font-semibold text-slate-50">3 quick steps</h2>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {steps.map((step, idx) => (
              <div key={step} className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-500 text-sm font-semibold text-slate-950">
                    {idx + 1}
                  </span>
                  <p className="text-sm text-slate-200">{step}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="glass-card rounded-2xl border border-slate-800 p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-cyan-300">Next actions</p>
              <h2 className="text-xl font-semibold text-slate-50">Ready to ship</h2>
              <p className="text-sm text-slate-300">
                Build, lint, or head to the API to verify everything works end-to-end.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a className="rounded border border-slate-700 px-3 py-2 text-sm font-semibold text-slate-100 hover:border-cyan-400 transition" href="/repos">
                Open repos
              </a>
              <a className="rounded border border-slate-700 px-3 py-2 text-sm font-semibold text-slate-100 hover:border-cyan-400 transition" href="/repos/new">
                New repo
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

import Image from "next/image"
import { StageHeader } from "@/components/stage-header"
import { GitCommit, GitPullRequest, Eye, GitMerge, Rocket } from "lucide-react"

const workflow = [
  { label: "Git Commit", icon: GitCommit },
  { label: "Pull Request", icon: GitPullRequest },
  { label: "Review", icon: Eye },
  { label: "Merge", icon: GitMerge },
  { label: "Release", icon: Rocket },
]

const tools: { name: string; abbr?: string; logo?: string }[] = [
  { name: "GitLab CI", abbr: "GL" },
  { name: "Jenkins", abbr: "Jk" },
  { name: "Coolify", abbr: "Co" },
  { name: "n8n", abbr: "n8" },
]

export function Release() {
  return (
    <section id="release" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <StageHeader
          id="release"
          title="Production Delivery"
          blurb="A disciplined release workflow — reviewed, merged, and shipped through Jenkins, GitLab CI and Coolify, with backup and rollback steps planned before every production change."
        />

        {/* Horizontal workflow */}
        <div className="glow-card rounded-md p-6 sm:p-8">
          <ol className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
            {workflow.map((step, i) => {
              const Icon = step.icon
              return (
                <li
                  key={step.label}
                  className="flex items-center gap-4 sm:flex-1 sm:flex-col sm:gap-3"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-primary/40 bg-primary/10 [box-shadow:0_0_16px_rgba(124,58,237,0.25)]">
                    <Icon className="size-5 text-primary" />
                  </span>
                  <span className="mono text-sm text-foreground sm:text-xs">
                    {step.label}
                  </span>
                  {i < workflow.length - 1 && (
                    <span className="ml-auto hidden h-px flex-1 bg-gradient-to-r from-primary/40 to-transparent sm:block" />
                  )}
                </li>
              )
            })}
          </ol>
        </div>

        {/* Tooling */}
        <div className="mt-6">
          <p className="mono mb-3 text-xs uppercase tracking-wider text-muted-foreground">
            Delivery tooling
          </p>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {tools.map((t) => (
              <li
                key={t.name}
                className="glow-card flex items-center gap-3 rounded-md p-4"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-sm border border-border bg-background">
                  {t.logo ? (
                    <Image
                      src={t.logo}
                      alt={`${t.name} logo`}
                      width={20}
                      height={20}
                      className="size-5 object-contain"
                    />
                  ) : (
                    <span className="mono text-xs font-semibold text-glow">
                      {t.abbr}
                    </span>
                  )}
                </span>
                <span className="text-sm font-medium">{t.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

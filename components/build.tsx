import { StageHeader } from "@/components/stage-header"
import { GitBranch, Package, FlaskConical, Container, ArrowDown } from "lucide-react"

const pipeline = [
  { label: "Git Push", icon: GitBranch, note: "trigger on main" },
  { label: "Build", icon: Package, note: "compile & bundle" },
  { label: "Test", icon: FlaskConical, note: "unit · integration" },
  { label: "Dockerize", icon: Container, note: "push to registry" },
]

const artifacts = [
  { id: "001", name: "Observability Stack", tag: "monitoring" },
  { id: "002", name: "RUNA Dev Automation", tag: "ai-ops" },
  { id: "003", name: "OpenStreetMap Platform", tag: "geospatial" },
]

export function Build() {
  return (
    <section id="build" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="ambient pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <StageHeader
          id="build"
          title="CI/CD Automation"
          blurb="Every commit flows through an automated pipeline — built, tested, and packaged into immutable container images, ready to ship."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Pipeline visualization */}
          <div className="glow-card rounded-md p-6">
            <p className="mono mb-6 text-xs uppercase tracking-wider text-muted-foreground">
              ~/pipeline
            </p>
            <ol className="flex flex-col items-center gap-0">
              {pipeline.map((step, i) => {
                const Icon = step.icon
                return (
                  <li
                    key={step.label}
                    className="flex w-full flex-col items-center"
                  >
                    <div className="flex w-full max-w-xs items-center gap-3 rounded-sm border border-primary/30 bg-primary/5 px-4 py-3">
                      <span className="grid size-9 shrink-0 place-items-center rounded-sm border border-primary/40 bg-primary/10">
                        <Icon className="size-4 text-primary" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold">{step.label}</p>
                        <p className="mono text-[11px] text-muted-foreground">
                          {step.note}
                        </p>
                      </div>
                    </div>
                    {i < pipeline.length - 1 && (
                      <ArrowDown className="my-2 size-4 text-primary/50" />
                    )}
                  </li>
                )
              })}
            </ol>
          </div>

          {/* Build artifacts */}
          <div className="flex flex-col gap-4">
            <p className="mono text-xs uppercase tracking-wider text-muted-foreground">
              Build artifacts
            </p>
            {artifacts.map((a) => (
              <div
                key={a.id}
                className="glow-card flex items-center justify-between gap-4 rounded-md p-5"
              >
                <div className="flex items-center gap-4">
                  <span className="mono text-xs text-primary">
                    #{a.id}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{a.name}</p>
                    <p className="mono text-[11px] text-muted-foreground">
                      #{a.tag}
                    </p>
                  </div>
                </div>
                <span className="mono flex items-center gap-1.5 rounded-sm border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[11px] text-emerald-400">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  passing
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

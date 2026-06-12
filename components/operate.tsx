import { StageHeader } from "@/components/stage-header"
import { Briefcase, GraduationCap, Award } from "lucide-react"

const timeline = [
  {
    period: "Dec 2024 — Present",
    role: "DevOps Engineer",
    company: "PT. Git Gow Ayo · Mamikos",
    desc: "Operating production Kubernetes and multi-cloud infrastructure (AWS, Azure, GCP) for Mamikos. Built CI/CD with GitLab CI and Jenkins that cut deployment lead time by up to 80%, and raised service availability from 99.5% to 99.95% through proactive monitoring and reliability engineering.",
    tags: ["Kubernetes", "Terraform", "Multi-Cloud", "GitLab CI", "Datadog"],
    type: "work" as const,
  },
  {
    period: "Jan 2023 — Dec 2024",
    role: "Junior DevOps Engineer",
    company: "PT. Shibly Teknologi Solusi",
    desc: "Streamlined CI/CD pipelines for 40% faster deployments, introduced containerization and infrastructure-as-code for consistent environments, and cut cloud costs 25% annually while reducing downtime 30% through automation.",
    tags: ["Docker", "Terraform", "CI/CD", "Cloud"],
    type: "work" as const,
  },
  {
    period: "Apr 2019 — Dec 2023",
    role: "B.A. Informatics Engineering",
    company: "UPN Veteran Yogyakarta",
    desc: "Thesis: Implementation of Distributed Tracing for Quality-of-Service (QoS) Monitoring in Microservices Architecture.",
    tags: ["Distributed Tracing", "Microservices", "Observability"],
    type: "education" as const,
  },
]

const awards = [
  {
    title: "Engineer of the Quarter — Speedster",
    meta: "Mamikos · Q1 2026",
  },
  {
    title: "Engineer of the Quarter — Most Helpful Engineer",
    meta: "Mamikos · Q1 & Q2 2025",
  },
]

const activityLog = [
  { level: "INFO", msg: "Self-service deployment workflows live via n8n" },
  { level: "INFO", msg: "Multi-cloud Terraform governance: AWS, Azure, GCP" },
  { level: "INFO", msg: "Observability: Prometheus, Grafana, Datadog, Elastic" },
]

export function Operate() {
  return (
    <section id="operate" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="ambient pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <StageHeader
          id="operate"
          title="Real Production Experience"
          blurb="Operating systems in production is where engineering proves itself. Here's the track record — and what's running right now."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-12">
          {/* Timeline */}
          <ol className="relative border-l border-border lg:col-span-2">
            {timeline.map((e) => (
              <li key={e.company} className="relative pb-8 pl-8 last:pb-0">
                <span className="absolute -left-[5px] top-1.5 grid size-[10px] place-items-center rounded-full border border-primary bg-background [box-shadow:0_0_10px_rgba(168,85,247,0.5)]">
                  <span className="size-1 rounded-full bg-primary" />
                </span>
                <div className="glow-card rounded-md p-5">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <div className="flex items-center gap-2">
                      {e.type === "education" ? (
                        <GraduationCap className="size-3.5 shrink-0 text-muted-foreground" />
                      ) : (
                        <Briefcase className="size-3.5 shrink-0 text-muted-foreground" />
                      )}
                      <h3 className="text-base font-semibold">{e.role}</h3>
                    </div>
                    <span className="mono text-xs text-muted-foreground">
                      {e.period}
                    </span>
                  </div>
                  <p className="mono mt-0.5 text-sm text-accent">{e.company}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {e.desc}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {e.tags.map((t) => (
                      <li
                        key={t}
                        className="mono rounded-sm border border-border px-2 py-0.5 text-[11px] text-muted-foreground"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          {/* Recognition + activity log */}
          <div className="flex h-fit flex-col gap-6">
            <div className="glow-card rounded-md">
              <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
                <Award className="size-3.5 text-glow" />
                <span className="mono text-xs text-muted-foreground">
                  recognition
                </span>
              </div>
              <ul className="space-y-4 p-4">
                {awards.map((a) => (
                  <li key={a.title} className="flex gap-3">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-sm border border-primary/50 bg-primary/10">
                      <Award className="size-3.5 text-primary" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold leading-snug">
                        {a.title}
                      </p>
                      <p className="mono mt-0.5 text-xs text-muted-foreground">
                        {a.meta}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glow-card rounded-md">
              <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
                <span className="size-2 rounded-full bg-emerald-400" />
                <span className="mono text-xs text-muted-foreground">
                  ~/var/log/activity.log
                </span>
              </div>
              <ul className="space-y-3 p-4">
                {activityLog.map((l) => (
                  <li key={l.msg} className="mono text-xs leading-relaxed">
                    <span className="mr-2 rounded-sm bg-primary/15 px-1.5 py-0.5 text-primary">
                      {l.level}
                    </span>
                    <span className="text-muted-foreground">{l.msg}</span>
                  </li>
                ))}
                <li className="mono text-xs">
                  <span className="mr-2 text-emerald-400">$</span>
                  <span className="animate-blink text-glow">▋</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

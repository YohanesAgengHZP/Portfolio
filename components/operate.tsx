import { StageHeader } from "@/components/stage-header"
import { Briefcase, GraduationCap, Award } from "lucide-react"

const timeline = [
  {
    period: "Dec 2024 — Present",
    role: "DevOps Engineer",
    company: "PT. Git Gow Ayo · Mamikos",
    desc: "Keep production at a 98% SLA across AWS, Azure and GCP. Cut daily operational time by 70% by automating routine work with n8n, Terraform and Jenkins. Run EKS and AKS clusters, build CI/CD on Jenkins, GitLab CI and Coolify, and am designing the EC2-to-EKS migration of the core payment service. Plan production upgrades (Ubuntu 24.04, Redis 7.4, PHP 8.2) with backup and rollback steps. Apply a security-first approach: investigate security concerns, follow current advisories, and evaluate tools like Coroot and Nuclei in a research lab.",
    tags: ["Kubernetes", "Terraform", "Multi-Cloud", "Jenkins", "GitLab CI", "ELK", "Datadog", "Security", "Nuclei"],
    type: "work" as const,
  },
  {
    period: "Jan 2023 — Dec 2024",
    role: "Junior DevOps Engineer",
    company: "PT. Shibly Teknologi Solusi",
    desc: "Rolled out OpenTelemetry, Prometheus and Grafana monitoring that cut MTTR by 40%, with alerting that improved uptime by 30%. Helped move SMR from a monolith to Docker microservices behind NGINX load balancing, cut Azure production server costs by 70%, and ran servers for the LinkAja CRM and HSSE projects.",
    tags: ["Azure", "Docker", "NGINX", "OpenTelemetry", "Prometheus", "Kafka"],
    type: "work" as const,
  },
  {
    period: "Aug 2021 — Jan 2022",
    role: "Game Developer (Kampus Merdeka)",
    company: "Agate Studio",
    desc: "Built gameplay features in Unity with C#, including physics and simulation, and shipped “Rock Bowling”, a playable 3D game, with a 10-person team.",
    tags: ["Unity", "C#", "Teamwork"],
    type: "work" as const,
  },
  {
    period: "2019 — 2023",
    role: "Bachelor of Informatics Engineering",
    company: "UPN “Veteran” Yogyakarta",
    desc: "GPA 3.69 / 4.00. Thesis: Analysis and Implementation of OpenTelemetry as Monitoring Quality of Services in Microservice Using Distributed Tracing.",
    tags: ["OpenTelemetry", "Distributed Tracing", "Microservices"],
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
  {
    title: "AWS Cloud Practitioner Essentials",
    meta: "Dicoding · 2024",
  },
  {
    title: "DevOps Fundamentals",
    meta: "Dicoding · 2023",
  },
  {
    title: "Computer Networking for Beginners",
    meta: "Dicoding · 2023",
  },
]

const activityLog = [
  { level: "INFO", msg: "Designing EC2 → EKS migration for core payment service" },
  { level: "INFO", msg: "Production at 98% SLA across AWS, Azure, GCP" },
  { level: "INFO", msg: "Observability: ELK, Prometheus, Grafana, Datadog" },
]

export function Operate() {
  return (
    <section id="operate" className="relative scroll-mt-24 py-20 sm:py-28">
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
                        className="mono rounded-sm border border-border px-2 py-0.5 text-xs text-muted-foreground"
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
                  recognition &amp; certifications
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
                    <span className="mr-2 rounded-sm bg-primary/15 px-1.5 py-0.5 text-glow">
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

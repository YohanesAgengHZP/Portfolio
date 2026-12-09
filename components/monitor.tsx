import { StageHeader } from "@/components/stage-header"

const stats = [
  { label: "Production SLA", value: "98%", note: "AWS · Azure · GCP" },
  { label: "Daily ops time", value: "−70%", note: "n8n + Terraform automation" },
  { label: "MTTR", value: "−40%", note: "OpenTelemetry rollout" },
  { label: "Azure server cost", value: "−70%", note: "Shibly production" },
  { label: "Engineer of the Quarter", value: "3×", note: "Mamikos, 2025–2026" },
]

const components = ["Prometheus", "Grafana", "Datadog", "OpenTelemetry", "Elasticsearch", "Logstash", "Kibana", "Filebeat"]

export function Monitor() {
  return (
    <section
      id="monitor"
      className="relative scroll-mt-24 border-y border-border bg-card/30 py-20 sm:py-28"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <StageHeader
          id="monitor"
          title="Observability Dashboard"
          blurb="Everything I build is observable by default. These are the numbers that came out of it in production."
        />

        <div className="glow-card overflow-hidden rounded-md">
          <div className="flex items-center gap-2 border-b border-border px-5 py-3">
            <span className="size-2 rounded-full bg-emerald-400" />
            <span className="mono text-xs text-muted-foreground">
              grafana · career-overview
            </span>
          </div>

          <dl className="grid grid-cols-1 divide-y divide-border border-b border-border sm:grid-cols-2 sm:divide-x lg:grid-cols-5 lg:divide-y-0">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col p-5">
                <dt className="mono text-xs text-muted-foreground">{s.label}</dt>
                <dd className="mono mt-1 text-2xl font-semibold tabular-nums text-foreground">
                  {s.value}
                </dd>
                <dd className="mt-1 text-xs text-muted-foreground">{s.note}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap items-center gap-2 px-5 py-4">
            <span className="mono text-xs text-muted-foreground">Stack:</span>
            {components.map((c) => (
              <span
                key={c}
                className="mono rounded-sm border border-border px-2 py-0.5 text-xs text-muted-foreground"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

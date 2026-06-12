import { StageHeader } from "@/components/stage-header"
import { Check } from "lucide-react"

const principles = [
  {
    title: "Scalability",
    desc: "Architect systems that grow horizontally without re-architecture — autoscaling, stateless services, and partitioned data.",
  },
  {
    title: "Reliability",
    desc: "Design for failure: redundancy, health checks, graceful degradation, and tested recovery paths.",
  },
  {
    title: "Security",
    desc: "Least-privilege IAM, secrets management, network segmentation, and policy-as-code from day one.",
  },
  {
    title: "Cost Efficiency",
    desc: "Right-size resources, schedule non-prod workloads, and continuously track spend against value.",
  },
  {
    title: "Automation First",
    desc: "If it's done twice, it's automated — provisioning, deployment, scaling, and remediation.",
  },
]

export function Plan() {
  return (
    <section id="plan" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="blueprint pointer-events-none absolute inset-0 opacity-40" />
      <div className="ambient pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <StageHeader
          id="plan"
          title="Designing Reliable Systems"
          blurb="Every platform starts with intent. These principles guide every architecture decision I make — before a single line of infrastructure is written."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Philosophy header card */}
          <div className="glow-card flex flex-col justify-center rounded-md p-6 lg:row-span-2">
            <p className="mono text-xs uppercase tracking-wider text-accent">
              ~/infrastructure-philosophy
            </p>
            <h3 className="mt-4 text-xl font-bold leading-snug">
              Reliable infrastructure is designed, not discovered.
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              I treat infrastructure as a product: versioned, reviewed, tested,
              and observable. The blueprint comes first — the automation makes it
              repeatable.
            </p>
          </div>

          {/* Principles */}
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-2">
            {principles.map((p) => (
              <li key={p.title} className="glow-card rounded-md p-5">
                <div className="flex items-center gap-2.5">
                  <span className="grid size-6 place-items-center rounded-sm border border-primary/50 bg-primary/10">
                    <Check className="size-3.5 text-primary" />
                  </span>
                  <h4 className="text-sm font-semibold">{p.title}</h4>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {p.desc}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

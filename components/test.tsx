import { StageHeader } from "@/components/stage-header"
import { Gauge, ShieldCheck, Zap, Activity } from "lucide-react"

const metrics = [
  { label: "Production SLA", value: "98%", bar: 98 },
  { label: "Daily Ops Time", value: "−70%", bar: 70 },
  { label: "MTTR", value: "−40%", bar: 40 },
]

const validations = [
  {
    title: "Security Research & Hardening",
    icon: ShieldCheck,
    desc: "Investigate security concerns in depth and track current advisories and threat news. Evaluate tools like Coroot and Nuclei in a research lab, then ship fixes: nginx CSP and security headers, blocking sensitive-file exposure, and patching a Laravel authentication advisory across services.",
  },
  {
    title: "Incident Response & RCA",
    icon: Activity,
    desc: "Led production incident investigations and root-cause analysis, shipping preventive fixes for recurring issues.",
  },
  {
    title: "Safe Upgrades",
    icon: Zap,
    desc: "Production upgrades planned with backup and rollback steps — Ubuntu 24.04, Redis 6.0 → 7.4, PHP 8.1 → 8.2, and nginx patching across hosts and containers.",
  },
  {
    title: "Monitoring Validation",
    icon: Gauge,
    desc: "Alert rules and synthetic checks ensure observability fires before users feel impact.",
  },
]

// A static Prometheus-style sparkline path.
const SPARK =
  "M0,28 L20,22 L40,25 L60,14 L80,18 L100,9 L120,16 L140,7 L160,12 L180,5 L200,10"

export function Test() {
  return (
    <section
      id="test"
      className="relative scroll-mt-24 border-y border-border bg-card/30 py-20 sm:py-28"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <StageHeader
          id="test"
          title="Quality & Reliability"
          blurb="Confidence comes from verification. Changes are hardened, monitored, and shipped with a rollback plan before they touch production."
        />

        {/* Prometheus-inspired metric panels */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-3">
          {metrics.map((m) => (
            <div key={m.label} className="bg-card p-5">
              <div className="flex items-baseline justify-between">
                <p className="mono text-xs text-muted-foreground">{m.label}</p>
                <p className="mono text-lg font-semibold text-foreground">
                  {m.value}
                </p>
              </div>
              <div className="blueprint mt-4 overflow-hidden rounded-sm border border-border">
                <svg
                  viewBox="0 0 200 32"
                  className="h-12 w-full"
                  preserveAspectRatio="none"
                >
                  <path
                    d={`${SPARK} L200,32 L0,32 Z`}
                    fill="url(#testGrad)"
                    opacity="0.3"
                  />
                  <path
                    d={SPARK}
                    fill="none"
                    stroke="#7c3aed"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <defs>
                    <linearGradient id="testGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#a855f7" />
                      <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Validation areas */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {validations.map((v) => {
            const Icon = v.icon
            return (
              <div key={v.title} className="glow-card rounded-md p-5">
                <span className="grid size-9 place-items-center rounded-sm border border-border bg-background">
                  <Icon className="size-4 text-accent" />
                </span>
                <h4 className="mt-3 text-sm font-semibold">{v.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {v.desc}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

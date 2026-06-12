"use client"

import { useEffect, useState } from "react"
import { StageHeader } from "@/components/stage-header"

function rand(min: number, max: number) {
  return Math.round(Math.random() * (max - min) + min)
}
function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v))
}

const INITIAL = [
  99.97, 99.94, 99.96, 99.91, 99.98, 99.95, 99.93, 99.97, 99.99, 99.96, 99.94,
  99.98, 99.95, 99.97, 99.93, 99.96, 99.99, 99.94, 99.97, 99.95, 99.96, 99.93,
  99.98, 99.95,
]

function path(points: number[]) {
  const min = 99.88
  const max = 100
  const w = 280
  const h = 40
  return (
    "M " +
    points
      .map((p, i) => {
        const x = (i / (points.length - 1)) * w
        const y = h - ((p - min) / (max - min)) * h
        return `${x},${y}`
      })
      .join(" L ")
  )
}

const components = ["Prometheus", "Grafana", "Datadog", "Elasticsearch", "n8n"]

export function Monitor() {
  const [points, setPoints] = useState(INITIAL)
  const [latency, setLatency] = useState(45)
  const [deploys, setDeploys] = useState(1247)

  useEffect(() => {
    const id = setInterval(() => {
      setPoints((prev) => [
        ...prev.slice(1),
        clamp(prev[prev.length - 1] + (Math.random() - 0.5) * 0.06, 99.88, 100),
      ])
      setLatency((v) => clamp(v + rand(-4, 4), 38, 64))
      setDeploys((v) => (Math.random() > 0.6 ? v + 1 : v))
    }, 2000)
    return () => clearInterval(id)
  }, [])

  const stats = [
    { label: "Availability", value: "99.95%" },
    { label: "Deployments", value: deploys.toLocaleString() },
    { label: "Deploy Lead Time", value: "−80%" },
    { label: "Cloud Providers", value: "3" },
    { label: "Automations", value: "n8n" },
  ]

  return (
    <section
      id="monitor"
      className="relative scroll-mt-24 border-y border-border bg-card/30 py-20 sm:py-28"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <StageHeader
          id="monitor"
          title="Observability Dashboard"
          blurb="Everything I build is observable by default. This is the system overview — metrics, logs, and traces, live."
        />

        <div className="glow-card overflow-hidden rounded-md">
          {/* header */}
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="relative grid size-2 place-items-center">
                <span className="absolute inset-0 rounded-full bg-emerald-400/70 [animation:pulse-ring_2.2s_ease-out_infinite]" />
                <span className="size-2 rounded-full bg-emerald-400" />
              </span>
              <span className="mono text-xs text-muted-foreground">
                grafana · system-overview
              </span>
            </div>
            <span className="mono text-xs text-muted-foreground">live</span>
          </div>

          {/* stat row */}
          <div className="grid grid-cols-2 divide-x divide-y divide-border border-b border-border sm:grid-cols-3 lg:grid-cols-5 lg:divide-y-0">
            {stats.map((s) => (
              <div key={s.label} className="p-5">
                <p className="mono text-xs text-muted-foreground">{s.label}</p>
                <p className="mono mt-1 text-xl font-semibold text-foreground transition-all duration-500">
                  {s.value}
                </p>
              </div>
            ))}
          </div>

          {/* sparkline */}
          <div className="grid grid-cols-1 gap-px bg-border lg:grid-cols-3">
            <div className="bg-card p-5 lg:col-span-2">
              <div className="mb-3 flex items-center justify-between">
                <p className="mono text-xs text-muted-foreground">
                  Availability % — rolling 24h
                </p>
                <span className="mono text-xs text-emerald-400">99.95%</span>
              </div>
              <div className="blueprint overflow-hidden rounded-sm border border-border">
                <svg
                  viewBox="0 0 280 44"
                  className="h-16 w-full"
                  preserveAspectRatio="none"
                >
                  <path
                    d={`${path(points)} L 280,44 L 0,44 Z`}
                    fill="url(#monGrad)"
                    opacity="0.3"
                  />
                  <path
                    d={path(points)}
                    fill="none"
                    stroke="#7c3aed"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <defs>
                    <linearGradient id="monGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#a855f7" />
                      <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-1 bg-card p-5">
              <p className="mono text-xs text-muted-foreground">
                Avg Response Time
              </p>
              <p className="mono text-2xl font-semibold text-foreground transition-all duration-500">
                {latency}ms
              </p>
              <p className="mono text-[11px] text-muted-foreground">
                p95: 120ms · p99: 210ms
              </p>
            </div>
          </div>

          {/* components */}
          <div className="flex flex-wrap items-center gap-2 border-t border-border px-5 py-4">
            <span className="mono text-xs text-muted-foreground">Stack:</span>
            {components.map((c) => (
              <span
                key={c}
                className="mono rounded-sm border border-border px-2 py-0.5 text-[11px] text-muted-foreground"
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

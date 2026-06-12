"use client"

import { useEffect, useState } from "react"

const pods = [
  { x: 50, y: 16 },
  { x: 16, y: 44 },
  { x: 84, y: 44 },
  { x: 32, y: 80 },
  { x: 68, y: 80 },
]

export function ClusterViz() {
  const [cpu, setCpu] = useState(62)
  const [mem, setMem] = useState(48)
  const [rps, setRps] = useState(1240)

  useEffect(() => {
    const id = setInterval(() => {
      setCpu((v) => clamp(v + rand(-6, 6), 28, 92))
      setMem((v) => clamp(v + rand(-5, 5), 30, 88))
      setRps((v) => clamp(v + rand(-120, 140), 600, 2400))
    }, 1600)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="panel rounded-md">
      {/* title bar */}
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="relative grid size-2 place-items-center">
            <span className="absolute inset-0 rounded-full bg-emerald-400/70 [animation:pulse-ring_2.2s_ease-out_infinite]" />
            <span className="size-2 rounded-full bg-emerald-400" />
          </span>
          <span className="mono text-xs text-muted-foreground">
            prod-cluster · us-east-1
          </span>
        </div>
        <span className="mono text-xs text-muted-foreground">k8s v1.31</span>
      </div>

      {/* cluster graph */}
      <div className="blueprint relative">
        <div className="relative mx-auto aspect-[4/3] max-w-md p-4">
          <svg viewBox="0 0 100 100" className="absolute inset-0 size-full">
            {pods.map((p, i) => (
              <line
                key={i}
                x1="50"
                y1="48"
                x2={p.x}
                y2={p.y}
                stroke="#a855f7"
                strokeOpacity="0.5"
                strokeWidth="0.5"
                strokeDasharray="2 2"
                className="[animation:dash-flow_3s_linear_infinite]"
              />
            ))}
          </svg>

          {/* control plane */}
          <div className="absolute left-1/2 top-[48%] z-10 -translate-x-1/2 -translate-y-1/2">
            <div className="flex flex-col items-center gap-1">
              <span className="grid size-12 place-items-center rounded-md border border-primary/50 bg-primary/15 mono text-[10px] text-accent">
                API
              </span>
              <span className="mono text-[9px] text-muted-foreground">
                control-plane
              </span>
            </div>
          </div>

          {/* pods */}
          {pods.map((p, i) => (
            <div
              key={i}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
            >
              <span className="grid size-8 place-items-center rounded-sm border border-border bg-card mono text-[9px] text-muted-foreground">
                p{i + 1}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* metrics */}
      <div className="grid grid-cols-3 divide-x divide-border border-t border-border">
        <Metric label="cpu" value={`${cpu}%`} bar={cpu} />
        <Metric label="mem" value={`${mem}%`} bar={mem} />
        <Metric label="req/s" value={rps.toLocaleString()} bar={(rps / 2400) * 100} />
      </div>
    </div>
  )
}

function Metric({
  label,
  value,
  bar,
}: {
  label: string
  value: string
  bar: number
}) {
  return (
    <div className="px-4 py-3.5">
      <div className="mono text-[10px] uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      <div className="mt-1 mono text-base text-foreground">{value}</div>
      <div className="mt-2 h-px w-full bg-border">
        <div
          className="h-px bg-primary transition-all duration-700 ease-out"
          style={{ width: `${bar}%` }}
        />
      </div>
    </div>
  )
}

function rand(min: number, max: number) {
  return Math.round(Math.random() * (max - min) + min)
}
function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v))
}

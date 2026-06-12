import Image from "next/image"
import { ArrowRight, Download } from "lucide-react"
import { ClusterViz } from "@/components/cluster-viz"

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* particle / grid background + ambient purple wash */}
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" />
      <div className="ambient pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-glow/50 to-transparent" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-sm border border-border bg-card px-3 py-1.5">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            <span className="mono text-xs text-muted-foreground">
              available for DevOps &amp; cloud roles
            </span>
          </div>

          <div className="mb-5 flex items-center gap-4">
            <div className="relative size-16 shrink-0 overflow-hidden rounded-md border border-glow/40 [box-shadow:0_0_24px_rgba(168,85,247,0.35)]">
              <Image
                src="/photo_profile.png"
                alt="Portrait of Ageng Putra"
                fill
                sizes="64px"
                className="object-cover"
                priority
              />
            </div>
            <div>
              <p className="mono text-xs text-primary">$ whoami</p>
              <h1 className="glow-text text-balance text-3xl font-bold tracking-tight sm:text-4xl">
                Ageng Putra
              </h1>
            </div>
          </div>

          <p className="mono text-sm text-accent">
            DevOps Engineer · Cloud &amp; Automation
          </p>

          <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-foreground/90">
            Automating Infrastructure, Scaling Reliability, Accelerating
            Delivery.
          </p>
          <p className="mt-3 max-w-md text-pretty leading-relaxed text-muted-foreground">
            Focused on automation, CI/CD, and observability — keeping production
            reliable at scale.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#plan"
              className="group inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:[box-shadow:0_0_24px_rgba(168,85,247,0.45)]"
            >
              View Pipeline
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="https://drive.google.com/file/d/1j4CIawbtJe0onB4EB9cRSAoxWXPU0WZE/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-glow/60 hover:bg-primary/10"
            >
              <Download className="size-4 text-muted-foreground" />
              Download Resume
            </a>
          </div>

          {/* lifecycle preview */}
          <div className="mt-10 flex items-center gap-2 mono text-xs text-muted-foreground">
            {["PLAN", "CODE", "BUILD"].map((s, i) => (
              <span key={s} className="flex items-center gap-2">
                {i > 0 && <span className="text-primary/60">→</span>}
                <span className="rounded-sm border border-border px-2 py-1 text-foreground/80">
                  {s}
                </span>
              </span>
            ))}
            <span className="text-primary/60">→</span>
            <span className="text-muted-foreground/60">…</span>
          </div>
        </div>

        <div>
          <ClusterViz />
        </div>
      </div>
    </section>
  )
}

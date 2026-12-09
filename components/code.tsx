"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { StageHeader } from "@/components/stage-header"

const CODE_LINES = [
  { t: "pipeline {", c: "text-foreground" },
  { t: "  agent { label 'k8s' }", c: "text-muted-foreground" },
  { t: "  stages {", c: "text-foreground" },
  { t: "    stage('Build') {", c: "text-accent" },
  { t: "      steps { sh './scripts/build.sh' }", c: "text-muted-foreground" },
  { t: "    }", c: "text-accent" },
  { t: "    stage('Deploy') {", c: "text-accent" },
  { t: "      steps {", c: "text-muted-foreground" },
  { t: "        sh 'kubectl apply -f k8s/'", c: "text-muted-foreground" },
  { t: "      }", c: "text-muted-foreground" },
  { t: "    }", c: "text-accent" },
  { t: "  }", c: "text-foreground" },
  { t: "}", c: "text-foreground" },
]

const technologies = [
  { name: "Terraform", logo: "/logos/terraform.svg" },
  { name: "Kubernetes", logo: "/logos/kubernetes.svg" },
  { name: "Docker", logo: "/logos/docker.svg" },
  { name: "Jenkins", abbr: "Jk" },
  { name: "GitLab CI", abbr: "GL" },
  { name: "Bash", abbr: "Sh" },
  { name: "Python", abbr: "Py" },
  { name: "Linux", abbr: "Lx" },
  { name: "NGINX", abbr: "Nx" },
]

export function Code() {
  const [typed, setTyped] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  // Start the typing effect only when the code block scrolls into view.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          obs.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    if (typed >= CODE_LINES.length) return
    const id = setTimeout(() => setTyped((n) => n + 1), 280)
    return () => clearTimeout(id)
  }, [started, typed])

  return (
    <section
      id="code"
      className="relative scroll-mt-24 border-y border-border bg-card/30 py-20 sm:py-28"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <StageHeader
          id="code"
          title="Pipelines & Deployment as Code"
          blurb="Delivery logic lives in version control — Jenkinsfiles, GitLab CI, Terraform, Kubernetes manifests, and Bash/Python automation, all reviewed in merge requests. No click-ops, no snowflakes."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Editor */}
          <div ref={ref} className="glow-card overflow-hidden rounded-md">
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-red-400/70" />
                <span className="size-2.5 rounded-full bg-amber-400/70" />
                <span className="size-2.5 rounded-full bg-emerald-400/70" />
              </div>
              <span className="mono text-xs text-muted-foreground">
                Jenkinsfile
              </span>
            </div>
            <pre className="mono overflow-x-auto p-5 text-[13px] leading-relaxed">
              <code>
                {CODE_LINES.slice(0, typed).map((line, i) => (
                  <div key={i} className="flex">
                    <span className="mr-4 select-none text-muted-foreground/40">
                      {String(i + 1).padStart(2, " ")}
                    </span>
                    <span className={line.c}>{line.t || " "}</span>
                  </div>
                ))}
                {typed < CODE_LINES.length && (
                  <div className="flex">
                    <span className="mr-4 select-none text-muted-foreground/40">
                      {String(typed + 1).padStart(2, " ")}
                    </span>
                    <span className="animate-blink text-glow">▋</span>
                  </div>
                )}
              </code>
            </pre>
          </div>

          {/* Tech + git activity */}
          <div className="flex flex-col gap-6">
            <div>
              <p className="mono mb-3 text-xs uppercase tracking-wider text-muted-foreground">
                Tooling
              </p>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {technologies.map((t) => (
                  <li
                    key={t.name}
                    className="glow-card flex items-center gap-3 rounded-md p-3.5"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-sm border border-border bg-background">
                      {t.logo ? (
                        <Image
                          src={t.logo}
                          alt={`${t.name} logo`}
                          width={18}
                          height={18}
                          className="size-[18px] object-contain"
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

            {/* Git commit activity */}
            <div className="glow-card rounded-md p-5">
              <div className="mb-3 flex items-center justify-between">
                <p className="mono text-xs text-muted-foreground">
                  recent commits
                </p>
                <span className="flex items-center gap-1.5 mono text-xs text-emerald-400">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  synced
                </span>
              </div>
              <ul className="space-y-2.5">
                {[
                  { h: "a3f9c1", m: "feat: parameterized Jenkinsfile multi-env" },
                  { h: "8b2e07", m: "feat: gcp iam access via cloud identity groups" },
                  { h: "c41d9a", m: "fix: k8s rollout probes + resource limits" },
                ].map((c) => (
                  <li key={c.h} className="flex items-center gap-3 text-sm">
                    <span className="mono text-xs text-glow">{c.h}</span>
                    <span className="text-muted-foreground">{c.m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

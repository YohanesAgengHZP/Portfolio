"use client"

import { useState } from "react"
import { StageHeader } from "@/components/stage-header"
import { Activity, Bot, Coins, Container, GitBranch, Map, ShieldCheck, Workflow, X } from "lucide-react"
import { cn } from "@/lib/utils"

type Workload = {
  name: string
  icon: typeof Activity
  metric: string
  stack: string[]
  nodes: string[]
  challenge: string
  solution: string
  impact: string
}

const workloads: Workload[] = [
  {
    name: "EC2 → EKS Migration (Core Payment System)",
    icon: Container,
    metric: "status: in design",
    stack: ["AWS EKS", "EC2", "Kubernetes", "Terraform"],
    nodes: ["assess", "design", "migrate", "cutover"],
    challenge: "The core payment service still ran on hand-managed EC2 hosts, making scaling and releases slow and risky.",
    solution: "Designing the move of the core payment system onto EKS, alongside day-to-day EKS and AKS administration: node scheduling, egress and networking troubleshooting.",
    impact: "Payment workloads gain the same deploy, scaling and recovery path as the rest of the platform.",
  },
  {
    name: "Automated Access & IP Allowlisting",
    icon: ShieldCheck,
    metric: "manual access → automated",
    stack: ["Terraform", "Jenkins", "GCP IAM", "AWS Lambda", "NGINX"],
    nodes: ["request", "terraform", "sync", "enforce"],
    challenge: "GCP access requests and nginx allowlists were updated by hand, and Kubernetes node IPs kept changing.",
    solution: "GCP IAM access granted through Terraform, Jenkins and Cloud Identity Groups; an nginx IP allowlist that syncs AWS Kubernetes node IPs via a Lambda webhook.",
    impact: "Access and allowlists stay correct without a DevOps engineer in the loop.",
  },
  {
    name: "Self-Service Deployment Platform",
    icon: GitBranch,
    metric: "devs self-deploy",
    stack: ["n8n", "GitLab CI", "Coolify", "Docker"],
    nodes: ["request", "approve", "deploy", "verify"],
    challenge: "Every release required a DevOps engineer, creating a deployment bottleneck.",
    solution: "Built approval-gated self-service workflows in n8n, plus a GitLab CI build / Coolify deploy pipeline on two self-hosted Coolify instances.",
    impact: "Developers ship independently; operational overhead cut sharply.",
  },
  {
    name: "RUNA — AI Dev Automation",
    icon: Bot,
    metric: "jira ticket → MR",
    stack: ["Slack", "Jira", "LLM", "GitLab"],
    nodes: ["jira", "plan", "code", "merge"],
    challenge: "Routine work from Jira ticket to merge request consumed engineering time on repetitive tasks.",
    solution: "Built RUNA — a Slack-triggered AI agent that reads a Jira ticket, does the work, and opens a merge request for review. Almost no human in the loop.",
    impact: "Engineers review instead of writing boilerplate; a human stays only at the final gate.",
  },
  {
    name: "OpenStreetMap Map Platform",
    icon: Map,
    metric: "self-hosted maps",
    stack: ["OpenStreetMap", "Docker", "Kubernetes", "NGINX"],
    nodes: ["tiles", "render", "cache", "serve"],
    challenge: "Third-party map APIs were costly and constrained product map features.",
    solution: "Self-hosted a custom map stack on OpenStreetMap, tuned to serve live production traffic.",
    impact: "Serves thousands of map requests daily — in-house, fast, and cost-controlled.",
  },
  {
    name: "Observability Platform",
    icon: Activity,
    metric: "SLA 98%",
    stack: ["ELK Stack", "Filebeat", "Prometheus", "Grafana", "Datadog"],
    nodes: ["metrics", "logs", "traces", "alerts"],
    challenge: "Limited production visibility slowed incident diagnosis and response.",
    solution: "ELK for logs (Filebeat/Logstash pipelines, ILM retention policies), Grafana dashboards on Prometheus metrics, and Datadog for metrics and alerting.",
    impact: "Production held at a 98% SLA across AWS, Azure and GCP.",
  },
  {
    name: "Internal Automation Suite",
    icon: Workflow,
    metric: "ops time −70%",
    stack: ["n8n", "Jenkins", "Slack", "GCP"],
    nodes: ["detect", "alert", "action", "report"],
    challenge: "Repetitive ops — stale domains, SLA reports, permission requests, pipeline triggers — drained the team.",
    solution: "Shipped internal services: stale-domain cleanup, monthly traffic reports, SLA-uptime auto-logged to Google Sheets, Slack-triggered Jenkins pipelines, and GCP permission automation.",
    impact: "Daily operational time cut by 70%; the dev team self-serves and ships faster.",
  },
  {
    name: "Cloud Cost Optimization",
    icon: Coins,
    metric: "AWS · Azure · GCP",
    stack: ["AWS", "Azure", "GCP", "Kubernetes", "n8n"],
    nodes: ["audit", "right-size", "autoscale", "track"],
    challenge: "Cloud spend drifting without right-sizing, autoscaling, or commitment tracking.",
    solution: "Automated Reserved-Instance coverage alerts, right-sized workloads, and tuned autoscaling across accounts.",
    impact: "Infrastructure costs reduced while holding performance and reliability.",
  },
]

export function Deploy() {
  return (
    <section
      id="deploy"
      className="relative scroll-mt-24 border-y border-border bg-card/30 py-20 sm:py-28"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <StageHeader
          id="deploy"
          title="Project Showcase"
          blurb="Real projects, presented as the production workloads they are. Hover or tap any workload to inspect the engineering behind it."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {workloads.map((w) => (
            <WorkloadCard key={w.name} workload={w} />
          ))}
        </div>
      </div>
    </section>
  )
}

function WorkloadCard({ workload }: { workload: Workload }) {
  const Icon = workload.icon
  const [open, setOpen] = useState(false)
  return (
    <article
      className="glow-card group relative overflow-hidden rounded-md"
      // Mouse clicks also toggle `open`; close on leave so the overlay doesn't stick.
      // Touch fires pointerleave after every tap, so it's excluded.
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
    >
      {/* Architecture node strip */}
      <div className="blueprint relative h-24 overflow-hidden border-b border-border">
        <div className="flex h-full items-center justify-between gap-1 px-5">
          {workload.nodes.map((n, i) => (
            <div key={n} className="flex flex-1 items-center">
              <div className="flex flex-col items-center gap-1.5 text-center">
                <span
                  className="grid size-7 place-items-center rounded-sm border border-primary/40 bg-primary/10"
                  style={{ animation: "node-pulse 3s ease-in-out infinite", animationDelay: `${i * 0.3}s` }}
                >
                  <span className="size-1.5 rounded-full bg-primary" />
                </span>
                <span className="mono text-xs text-muted-foreground">{n}</span>
              </div>
              {i < workload.nodes.length - 1 && (
                <span className="mx-0.5 h-px flex-1 bg-border" />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="p-5 [@media(hover:none)]:pb-11">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-sm border border-border bg-background">
              <Icon className="size-4 text-accent" />
            </span>
            <h3 className="text-base font-semibold tracking-tight">
              {workload.name}
            </h3>
          </div>
          <span className="mono flex shrink-0 items-center gap-1.5 rounded-sm border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-xs text-emerald-400">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            Healthy
          </span>
        </div>

        <div className="mt-4 flex items-center gap-4 mono text-xs text-muted-foreground">
          <span className="text-foreground">{workload.metric}</span>
        </div>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {workload.stack.map((s) => (
            <li
              key={s}
              className="mono rounded-sm border border-border px-2 py-0.5 text-xs text-muted-foreground"
            >
              {s}
            </li>
          ))}
        </ul>
      </div>

      {/* Tap target — toggles the overlay on touch devices where hover is unavailable */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={`${open ? "Hide" : "Show"} details for ${workload.name}`}
        className="absolute inset-0 z-10 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/60"
      />

      {/* Touch affordance — shown only on coarse-pointer (touch) devices */}
      <span className="mono pointer-events-none absolute bottom-3 right-3 z-20 hidden items-center rounded-sm border border-border bg-background/80 px-1.5 py-0.5 text-xs text-muted-foreground [@media(hover:none)]:inline-flex">
        tap to inspect
      </span>

      {/* Hover / tap reveal overlay — top-anchored & scrollable so long copy never
          overflows the card bounds on small screens. */}
      <div
        className={cn(
          "absolute inset-0 z-20 flex overflow-y-auto overscroll-contain bg-background/95 p-5 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        {open && (
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={`Hide details for ${workload.name}`}
            className="absolute right-2.5 top-2.5 z-30 grid size-7 place-items-center rounded-sm border border-border bg-background/80 text-muted-foreground transition-colors hover:text-foreground [@media(hover:hover)]:hidden"
          >
            <X className="size-3.5" />
          </button>
        )}
        {/* m-auto centers the block when it fits, but yields to scrolling
            (instead of clipping) when the copy is taller than the card. */}
        <div className="m-auto flex w-full flex-col gap-2.5">
          <Detail label="Challenge" value={workload.challenge} />
          <Detail label="Solution" value={workload.solution} />
          <Detail label="Impact" value={workload.impact} highlight />
        </div>
      </div>
    </article>
  )
}

function Detail({
  label,
  value,
  highlight,
}: {
  label: string
  value: string
  highlight?: boolean
}) {
  return (
    <div>
      <p className="mono text-xs uppercase tracking-wider text-glow">
        {label}
      </p>
      <p
        className={
          "mt-0.5 text-sm leading-relaxed " +
          (highlight ? "text-foreground" : "text-muted-foreground")
        }
      >
        {value}
      </p>
    </div>
  )
}

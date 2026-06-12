export type Stage = {
  id: string
  label: string
  title: string
}

// The DevOps lifecycle — primary navigation and storytelling spine of the site.
export const STAGES: Stage[] = [
  { id: "plan", label: "PLAN", title: "Designing Reliable Systems" },
  { id: "code", label: "CODE", title: "Pipelines & Deployment as Code" },
  { id: "build", label: "BUILD", title: "CI/CD Automation" },
  { id: "test", label: "TEST", title: "Quality & Reliability" },
  { id: "release", label: "RELEASE", title: "Production Delivery" },
  { id: "deploy", label: "DEPLOY", title: "Project Showcase" },
  { id: "operate", label: "OPERATE", title: "Real Production Experience" },
  { id: "monitor", label: "MONITOR", title: "Observability Dashboard" },
]

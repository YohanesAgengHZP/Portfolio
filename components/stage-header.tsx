import { STAGES } from "@/lib/stages"

export function StageHeader({
  id,
  title,
  blurb,
}: {
  id: string
  title: string
  blurb?: string
}) {
  const index = STAGES.findIndex((s) => s.id === id)
  const stage = STAGES[index]
  const num = String(index + 1).padStart(2, "0")

  return (
    <div className="mb-10">
      <div className="mb-4 flex items-center gap-3">
        <span className="mono rounded-sm border border-primary/40 bg-primary/10 px-2.5 py-1 text-xs tracking-wider text-primary">
          {num} · {stage?.label}
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-primary/40 to-transparent" />
      </div>
      <h2 className="glow-text text-balance text-2xl font-bold tracking-tight sm:text-3xl">
        {title}
      </h2>
      {blurb && (
        <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
          {blurb}
        </p>
      )}
    </div>
  )
}

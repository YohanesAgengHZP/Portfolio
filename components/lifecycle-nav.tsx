"use client"

import { useEffect, useState } from "react"
import { Check, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { STAGES } from "@/lib/stages"

export function LifecycleNav() {
  const [activeIndex, setActiveIndex] = useState(-1)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const ids = STAGES.map((s) => s.id)

    const onScroll = () => {
      setScrolled(window.scrollY > 8)

      // The active stage is the last section whose top has crossed the
      // viewport's upper third — everything before it is "complete".
      const marker = window.innerHeight * 0.35
      let current = -1
      ids.forEach((id, i) => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= marker) {
          current = i
        }
      })
      setActiveIndex(current)
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled
          ? "border-border bg-background/80 backdrop-blur-md"
          : "border-transparent",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 sm:px-6">
        <a href="#home" className="flex shrink-0 items-center gap-2.5">
          <span className="grid size-7 place-items-center rounded-sm border border-primary/40 bg-primary/10">
            <span className="size-2 rounded-[2px] bg-primary" />
          </span>
          <span className="mono text-sm tracking-tight text-foreground">
            ageng_putra
            <span className="text-muted-foreground">@devops</span>
          </span>
        </a>

        {/* Lifecycle stepper — desktop */}
        <nav
          aria-label="DevOps lifecycle"
          className="hidden flex-1 items-center justify-center lg:flex"
        >
          <ol className="flex items-center">
            {STAGES.map((stage, i) => {
              const done = i < activeIndex
              const active = i === activeIndex
              return (
                <li key={stage.id} className="flex items-center">
                  <a
                    href={`#${stage.id}`}
                    className="group flex flex-col items-center gap-1"
                    aria-current={active ? "true" : undefined}
                  >
                    <span
                      className={cn(
                        "grid size-4 place-items-center rounded-full border transition-colors duration-300",
                        done && "border-primary bg-primary text-primary-foreground",
                        active && "border-glow bg-glow/20",
                        !done && !active && "border-border bg-transparent",
                      )}
                      style={
                        active
                          ? { boxShadow: "0 0 12px rgba(168,85,247,0.6)" }
                          : undefined
                      }
                    >
                      {done ? (
                        <Check className="size-2.5" />
                      ) : (
                        <span
                          className={cn(
                            "size-1.5 rounded-full transition-colors",
                            active ? "bg-glow" : "bg-muted-foreground/50",
                          )}
                        />
                      )}
                    </span>
                    <span
                      className={cn(
                        "mono text-[10px] tracking-wider transition-colors duration-300",
                        active
                          ? "text-foreground"
                          : done
                            ? "text-muted-foreground"
                            : "text-muted-foreground/60 group-hover:text-muted-foreground",
                      )}
                    >
                      {stage.label}
                    </span>
                  </a>
                  {i < STAGES.length - 1 && (
                    <span
                      className={cn(
                        "mx-1.5 mb-4 h-px w-5 transition-colors duration-300 xl:w-8",
                        i < activeIndex ? "bg-primary" : "bg-border",
                      )}
                    />
                  )}
                </li>
              )
            })}
          </ol>
        </nav>

        <a
          href="#contact"
          className="hidden shrink-0 rounded-sm border border-border px-3.5 py-1.5 text-sm text-foreground transition-colors hover:border-glow/60 hover:bg-primary/10 lg:inline-block"
        >
          Hire Me
        </a>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid size-9 place-items-center rounded-sm border border-border text-foreground lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {/* Mobile lifecycle list */}
      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <ol className="mx-auto grid max-w-7xl grid-cols-2 gap-1 px-4 py-3 sm:grid-cols-4 sm:px-6">
            {STAGES.map((stage, i) => {
              const done = i < activeIndex
              const active = i === activeIndex
              return (
                <li key={stage.id}>
                  <a
                    href={`#${stage.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 rounded-sm px-2 py-2"
                  >
                    <span
                      className={cn(
                        "grid size-4 place-items-center rounded-full border",
                        done && "border-primary bg-primary text-primary-foreground",
                        active && "border-glow bg-glow/20",
                        !done && !active && "border-border",
                      )}
                    >
                      {done ? (
                        <Check className="size-2.5" />
                      ) : (
                        <span
                          className={cn(
                            "size-1.5 rounded-full",
                            active ? "bg-glow" : "bg-muted-foreground/50",
                          )}
                        />
                      )}
                    </span>
                    <span
                      className={cn(
                        "mono text-xs tracking-wider",
                        active ? "text-foreground" : "text-muted-foreground",
                      )}
                    >
                      {stage.label}
                    </span>
                  </a>
                </li>
              )
            })}
          </ol>
          <div className="mx-auto max-w-7xl px-4 pb-3 sm:px-6">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="block rounded-sm border border-primary/50 bg-primary/10 px-4 py-2.5 text-center text-sm font-medium text-foreground"
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

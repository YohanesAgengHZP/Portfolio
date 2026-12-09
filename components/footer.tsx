import Image from "next/image"
import { Mail } from "lucide-react"
import { STAGES } from "@/lib/stages"

const socials = [
  { label: "GitHub", href: "https://github.com/YohanesAgengHZP", logo: "/logos/github.svg" },
  { label: "LinkedIn", href: "https://linkedin.com/in/ageng-putra/", logo: "/logos/linkedin.svg" },
  { label: "Email", href: "mailto:ageng3000@gmail.com", logo: null },
]

export function Footer() {
  return (
    <footer className="relative border-t border-border py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="text-center sm:text-left">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="grid size-7 place-items-center rounded-sm border border-primary/40 bg-primary/10">
                <span className="size-2 rounded-[2px] bg-primary" />
              </span>
              <span className="mono text-sm tracking-tight">
                ageng_putra
                <span className="text-muted-foreground">@devops</span>
              </span>
            </a>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Automating software delivery and building reliable platforms that help teams move faster.
            </p>
          </div>

          <nav aria-label="DevOps lifecycle">
            <ul className="flex max-w-xs flex-wrap justify-center gap-x-4 gap-y-2">
              {STAGES.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="mono text-xs text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex items-center gap-2.5">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid size-9 place-items-center rounded-sm border border-border text-muted-foreground transition-colors hover:border-glow/60 hover:text-foreground"
                >
                  {s.logo ? (
                    <Image
                      src={s.logo}
                      alt=""
                      width={16}
                      height={16}
                      className="size-4 object-contain opacity-70 invert"
                    />
                  ) : (
                    <Mail className="size-4" />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mono mt-10 flex flex-col items-center justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <span>© {new Date().getFullYear()} Yohanes Ageng Hendrawan Zhamudra Putra</span>
          <span>built with next.js · deployed on vercel</span>
        </div>
      </div>
    </footer>
  )
}

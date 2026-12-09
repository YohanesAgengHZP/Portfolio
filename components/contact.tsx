import Image from "next/image"
import { Mail, Send, Check } from "lucide-react"
import { STAGES } from "@/lib/stages"
import { CopyEmailButton } from "@/components/copy-email-button"

export function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 border-t border-border py-20 sm:py-28"
    >
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        {/* Pipeline complete banner */}
        <div className="mb-10">
          <div className="mb-4 flex items-center gap-3">
            <span className="mono rounded-sm border border-emerald-400/40 bg-emerald-400/10 px-2.5 py-1 text-xs tracking-wider text-emerald-400">
              PIPELINE COMPLETE
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-emerald-400/40 to-transparent" />
          </div>
          <ul className="flex flex-wrap gap-2">
            {STAGES.map((s) => (
              <li
                key={s.id}
                className="mono flex items-center gap-1.5 rounded-sm border border-border bg-card px-2.5 py-1 text-xs text-muted-foreground"
              >
                <Check className="size-3 text-emerald-400" />
                {s.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="glow-card overflow-hidden rounded-md">
          <div className="grid grid-cols-1 lg:grid-cols-5">
            {/* info */}
            <div className="relative border-b border-border p-8 sm:p-10 lg:col-span-2 lg:border-b-0 lg:border-r">
              <h2 className="text-balance text-2xl font-bold tracking-tight">
                Ready to Build Something Reliable?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Open to DevOps roles, cloud consulting, and infrastructure
                projects. Let&apos;s ship something that stays up.
              </p>

              <ul className="mt-8 space-y-3">
                <ContactLink
                  href="https://linkedin.com/in/ageng-putra/"
                  logo="/logos/linkedin.svg"
                  label="LinkedIn"
                  value="linkedin.com/in/ageng-putra"
                />
                <ContactLink
                  href="https://github.com/YohanesAgengHZP"
                  logo="/logos/github.svg"
                  label="GitHub"
                  value="github.com/YohanesAgengHZP"
                />
                <ContactLink
                  href="mailto:ageng3000@gmail.com"
                  label="Email"
                  value="ageng3000@gmail.com"
                />
              </ul>
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-3">
              <h3 className="text-lg font-semibold">Email is the fastest way to reach me</h3>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground">
                Tell me about the role or the infrastructure you&apos;re running.
                I usually reply within a day.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="https://mail.google.com/mail/?view=cm&to=ageng3000@gmail.com&su=DevOps%20role"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-fit items-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Email me
                  <Send className="size-4" />
                </a>
                <CopyEmailButton email="ageng3000@gmail.com" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactLink({
  href,
  logo,
  label,
  value,
}: {
  href: string
  logo?: string
  label: string
  value: string
}) {
  return (
    <li className="flex items-center gap-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-sm border border-border bg-background">
        {logo ? (
          <Image
            src={logo}
            alt=""
            width={16}
            height={16}
            className="size-4 opacity-70 invert"
          />
        ) : (
          <Mail className="size-4 text-muted-foreground" />
        )}
      </span>
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
        className="mono min-w-0 text-sm wrap-anywhere text-foreground/90 transition-colors hover:text-foreground"
      >
        <span className="sr-only">{label}: </span>
        {value}
      </a>
    </li>
  )
}

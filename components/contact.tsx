"use client"

import type React from "react"
import { useState } from "react"
import Image from "next/image"
import { Mail, Send, Check } from "lucide-react"
import { STAGES } from "@/lib/stages"

export function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 border-t border-border py-20 sm:py-28"
    >
      <div className="ambient pointer-events-none absolute inset-0" />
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
              <h2 className="glow-text text-balance text-2xl font-bold tracking-tight">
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

            {/* form */}
            <div className="p-8 sm:p-10 lg:col-span-3">
              {sent ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <span className="grid size-11 place-items-center rounded-sm border border-primary/50 bg-primary/10">
                    <Check className="size-5 text-primary" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">Message sent</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Thanks for reaching out — I&apos;ll reply within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="name" id="name">
                      <input
                        id="name"
                        name="name"
                        required
                        autoComplete="name"
                        className="input-base"
                        placeholder="Jane Doe"
                      />
                    </Field>
                    <Field label="email" id="email">
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        className="input-base"
                        placeholder="jane@company.com"
                      />
                    </Field>
                  </div>
                  <Field label="subject" id="subject">
                    <input
                      id="subject"
                      name="subject"
                      className="input-base"
                      placeholder="DevOps role / consulting"
                    />
                  </Field>
                  <Field label="message" id="message">
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      className="input-base resize-none"
                      placeholder="Tell me about your infrastructure or role..."
                    />
                  </Field>
                  <button
                    type="submit"
                    className="mt-1 inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:[box-shadow:0_0_24px_rgba(168,85,247,0.45)]"
                  >
                    Send message
                    <Send className="size-4" />
                  </button>
                </form>
              )}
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
        className="mono text-sm text-foreground/90 transition-colors hover:text-foreground"
      >
        <span className="sr-only">{label}: </span>
        {value}
      </a>
    </li>
  )
}

function Field({
  label,
  id,
  children,
}: {
  label: string
  id: string
  children: React.ReactNode
}) {
  return (
    <label htmlFor={id} className="flex flex-col gap-1.5">
      <span className="mono text-xs text-muted-foreground">{label}</span>
      {children}
    </label>
  )
}

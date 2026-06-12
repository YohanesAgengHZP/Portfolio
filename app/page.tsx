import { LifecycleNav } from "@/components/lifecycle-nav"
import { Hero } from "@/components/hero"
import { Plan } from "@/components/plan"
import { Code } from "@/components/code"
import { Build } from "@/components/build"
import { Test } from "@/components/test"
import { Release } from "@/components/release"
import { Deploy } from "@/components/deploy"
import { Operate } from "@/components/operate"
import { Monitor } from "@/components/monitor"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <LifecycleNav />
      <Hero />
      <Plan />
      <Code />
      <Build />
      <Test />
      <Release />
      <Deploy />
      <Operate />
      <Monitor />
      <Contact />
      <Footer />
    </main>
  )
}

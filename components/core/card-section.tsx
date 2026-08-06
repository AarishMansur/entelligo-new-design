import {
  BarChart3,
  Code2,
  Gauge,
  Rocket,
  ShieldCheck,
  Users,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card"

const values = [
  {
    icon: Code2,
    accent: "#084DFD",
    title: "Senior-only engineers",
    description:
      "Every team member ships production-grade code with 8+ years of hands-on experience across the stack.",
  },
  {
    icon: Rocket,
    accent: "#FF7F50",
    title: "Launch in weeks",
    description:
      "Our battle-tested playbooks compress timelines without cutting corners, so you reach market faster.",
  },
  {
    icon: ShieldCheck,
    accent: "#084DFD",
    title: "Quality by default",
    description:
      "Automated testing, code review, and CI guardrails baked into every sprint from day one.",
  },
  {
    icon: Gauge,
    accent: "#FF7F50",
    title: "Performance obsessed",
    description:
      "We architect for scale and tune relentlessly, keeping your product fast as your traffic grows.",
  },
  {
    icon: Users,
    accent: "#084DFD",
    title: "Embedded ownership",
    description:
      "We work inside your team and own outcomes end-to-end, not just tickets handed over the wall.",
  },
  {
    icon: BarChart3,
    accent: "#FF7F50",
    title: "Metrics that matter",
    description:
      "Delivery speed, reliability, and business impact — measured, reported, and improved every week.",
  },
]

export function CardSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <Badge
            variant="outline"
            className="rounded-full border-[#084DFD]/30 text-[#084DFD]"
          >
            Why Entelligo
          </Badge>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">
            The engineering partner{" "}
            <span className="text-[#084DFD]">founders</span> bet on
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From first commit to seamless launch, we pair you with the talent,
            process, and rigor your product deserves.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map(({ icon: Icon, accent, title, description }) => (
            <Card
              key={title}
              className="group p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:ring-[#084DFD]/20"
            >
              <CardContent className="flex flex-col gap-4 py-8">
                <div
                  className="flex size-12 items-center justify-center rounded-xl"
                  style={{
                    color: accent,
                    backgroundColor: `${accent}14`,
                  }}
                >
                  <Icon className="size-6" />
                </div>
                <div className="flex flex-col gap-2">
                  <CardTitle className="text-lg font-semibold">
                    {title}
                  </CardTitle>
                  <CardDescription className="leading-relaxed">
                    {description}
                  </CardDescription>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

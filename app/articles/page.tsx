import Link from "next/link"
import { ArrowRight, CalendarDays, Clock } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import {
  Card,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from "next/image"

const posts = [
  {
    slug: "scaling-from-zero-to-first-million",
    category: "Engineering",
    title: "Scaling from zero to your first million users",
    excerpt:
      "The architecture decisions, data pipelines, and trade-offs that kept our fintech client reliable through 10x traffic growth.",
    date: "May 12, 2026",
    readTime: "8 min read",
    cover: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&h=675&q=80",
    featured: true,
  },
  {
    slug: "five-signals-your-idea-is-mvp-ready",
    category: "Product",
    title: "Five signals your idea is actually MVP-ready",
    excerpt:
      "Most MVPs fail before code is written. Here are the validation signals we look for before committing to a build.",
    date: "Apr 28, 2026",
    readTime: "6 min read",
    cover: "https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?auto=format&fit=crop&w=1200&h=675&q=80",
    featured: false,
  },
  {
    slug: "the-case-for-senior-only-teams",
    category: "People",
    title: "The case for senior-only engineering teams",
    excerpt:
      "Why a lean, senior squad ships faster and cheaper than a large junior team — and how we structure ownership.",
    date: "Apr 15, 2026",
    readTime: "7 min read",
    cover: "https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=1200&h=675&q=80",
    featured: false,
  },
  {
    slug: "ci-cd-without-the-drama",
    category: "Engineering",
    title: "A CI/CD pipeline without the drama",
    excerpt:
      "Battle-tested patterns for automated testing, review, and deploys that stay green — even on a Monday morning.",
    date: "Mar 30, 2026",
    readTime: "5 min read",
    cover: "https://images.unsplash.com/photo-1497493292307-31c376b6e479?auto=format&fit=crop&w=1200&h=675&q=80",
    featured: false,
  },
  {
    slug: "engineering-partner-vs-outsourcing",
    category: "Strategy",
    title: "Engineering partner vs. outsourcing: what's the difference",
    excerpt:
      "More than semantics  how an embedded partner shares risk and ownership in ways an outsourcing vendor never will.",
    date: "Mar 12, 2026",
    readTime: "9 min read",
    cover: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1200&h=675&q=80",
    featured: false,
  },
  {
    slug: "tech-stack-playbook-for-startups",
    category: "Engineering",
    title: "A tech stack playbook for early-stage startups",
    excerpt:
      "Choose boring, boring, boring. Our pragmatic stack recommendations that prioritize shipping speed and hiring ease.",
    date: "Feb 22, 2026",
    readTime: "6 min read",
    cover: "https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1200&h=675&q=80",
    featured: false,
  },
  {
    slug: "launch-without-the-meltdown",
    category: "Operations",
    title: "Launch day without the meltdown",
    excerpt:
      "The runbook we use for every launch  rollbacks, monitoring, and the 30 checklist items that prevent panic.",
    date: "Feb 04, 2026",
    readTime: "10 min read",
    cover: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1200&h=675&q=80",
    featured: false,
  },
]

const featured = posts.find((post) => post.featured) ?? posts[0]
const rest = posts.filter((post) => post !== featured)

export default function CaseStudyPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <Badge
          variant="outline"
          className="rounded-full border-[#084DFD]/30 text-[#084DFD]"
        >
          Our Learnings &amp; insights
        </Badge>
        <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
          Stories from the{" "}
          <span className="text-[#084DFD]">launchpad</span>
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Deep dives into how we take products from idea to production  the
          wins, the trade-offs, and the lessons in between.
        </p>
      </div>

      <Link href={`/case-study/${featured.slug}`} className="group mt-14 block">
        <Card className="overflow-hidden p-0 transition-all duration-300 hover:shadow-lg hover:ring-[#084DFD]/20">
          <div className="relative w-full">
            <AspectRatio ratio={16 / 9}>
              <Image
                src={featured.cover}
                fill
                sizes="(max-width: 1200px) 100vw, 1200px"
                alt={featured.title}
                className="object-cover"
                priority
              />
            </AspectRatio>
          </div>
          <CardHeader className="gap-3 p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-[#084DFD]">Featured</Badge>
              <Badge variant="secondary">{featured.category}</Badge>
            </div>
            <CardTitle className="text-2xl font-semibold leading-snug md:text-3xl">
              {featured.title}
            </CardTitle>
            <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
              {featured.excerpt}
            </p>
          </CardHeader>
          <CardFooter className="gap-6 pt-0 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="size-4" />
              {featured.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4" />
              {featured.readTime}
            </span>
            <span className="inline-flex items-center gap-1 font-medium text-[#084DFD] transition-transform group-hover:translate-x-0.5">
              Read article
              <ArrowRight className="size-4" />
            </span>
          </CardFooter>
        </Card>
      </Link>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((post) => (
          <Link
            key={post.slug}
            href={`/case-study/${post.slug}`}
            className="group flex"
          >
            <Card className="flex w-full flex-col overflow-hidden p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:ring-[#084DFD]/20">
              <div className="relative w-full bg-muted">
                <AspectRatio ratio={16 / 9}>
                  <Image
                    src={post.cover}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </AspectRatio>
              </div>
              <CardHeader className="gap-2.5 p-6">
                <Badge
                  variant="outline"
                  className="w-fit rounded-full text-[#084DFD]"
                >
                  {post.category}
                </Badge>
                <CardTitle className="text-lg font-semibold leading-snug transition-colors group-hover:text-[#084DFD]">
                  {post.title}
                </CardTitle>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>
              </CardHeader>
              <CardFooter className="mt-auto justify-between p-6 pt-0 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="size-3.5" />
                  {post.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-3.5" />
                  {post.readTime}
                </span>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-16 flex flex-col items-center justify-center gap-4 border-t border-border/40 pt-10 sm:flex-row sm:gap-6">
        <Button variant="outline" className="rounded-full" disabled>
          Previous
        </Button>
        <span className="text-sm text-muted-foreground">
          Page 1 of 3
        </span>
        <Button className="rounded-full ">
          <Link className="flex justify-center items-center group" href="#">
            Next
            <ArrowRight className="size-4 group-hover:ml-5 transition-all" />
          </Link>
        </Button>
      </div>
    </div>
  )
}
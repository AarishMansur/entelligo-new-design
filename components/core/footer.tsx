import Image from "next/image"
import Link from "next/link"
import { ArrowRight, AtSign, Globe, Mail, Rss } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"

const columns = [
  {
    title: "Company",
    links: [
      { label: "About us", href: "/" },
      { label: "Articles", href: "/articles" },
      { label: "Careers", href: "/" },
      { label: "Contact", href: "/" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Product engineering", href: "/" },
      { label: "MVP development", href: "/" },
      { label: "Cloud & DevOps", href: "/" },
      { label: "Staff augmentation", href: "/" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/case-study" },
      { label: "Playbooks", href: "/" },
      { label: "Documentation", href: "/" },
      { label: "Changelog", href: "/" },
    ],
  },
]

const socials = [
  { icon: Globe, label: "Website", href: "https://entelligo.com" },
  { icon: AtSign, label: "X", href: "https://twitter.com" },
  { icon: Mail, label: "Email", href: "mailto:hello@entelligo.com" },
  { icon: Rss, label: "RSS", href: "/case-study" },
]

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/40">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.5fr_2fr]">
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center">
              <Image
                width={150}
                height={125}
                src="/Brand_Logo.webp"
                alt="Entelligo"
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Your dedicated engineering partner for scalable code and seamless
              launch execution. Ship faster, scale safely, and support growth.
            </p>
            <div className="flex items-center gap-2">
              {socials.map(({ icon: Icon, label, href }) => (
                <Button
                  key={label}
                  variant="ghost"
                  size="icon"
                  className="rounded-full"
                  render={
                    <Link
                      href={href}
                      aria-label={label}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                >
                  <Icon className="size-4" />
                </Button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title} className="flex flex-col gap-3">
                <h3 className="text-sm font-semibold">{column.title}</h3>
                <ul className="flex flex-col gap-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 rounded-2xl bg-background p-6 ring-1 ring-foreground/10 md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <h3 className="text-lg font-semibold">Stay in the loop</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Get engineering insights and launch tips in your inbox.
            </p>
          </div>
          <form className="flex w-full max-w-sm flex-col gap-3 sm:flex-row">
            <Input
              type="email"
              placeholder="Enter your email"
              aria-label="Email address"
              className="rounded-full"
            />
            <Button type="submit" className="rounded-full px-5">
              Subscribe
              <ArrowRight className="size-4" />
            </Button>
          </form>
        </div>

        <Separator className="mt-12 bg-border/60" />

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-sm text-muted-foreground md:flex-row">
          <p>&copy; {new Date().getFullYear()} Entelligo. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/" className="transition-colors hover:text-foreground">
              Privacy Policy
            </Link>
            <Link href="/" className="transition-colors hover:text-foreground">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

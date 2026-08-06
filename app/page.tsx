import Link from "next/link";
import HeroSvg from "@/components/core/hero-svg";
import {AnimatedTooltipPreview} from "@/components/core/avatar"
import { CardSection } from "@/components/core/card-section";
import { TrustedPartners } from "@/components/core/trusted-partners";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-6rem)]">
          <div className="order-2 ml-4 lg:order-1">
            <HeroSvg />
          </div>
          <div className="order-1 lg:order-2 flex flex-col items-start justify-center">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
Your dedicated engineering partner for scalable code and seamless launch execution.
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              The platform that helps you move from idea to production in record time.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" className="rounded-full px-6">
                Book a call with us
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-6"
                render={<Link href="/case-study" />}
              >
                Explore case studies
              </Button>
            </div>
            <AnimatedTooltipPreview />
            <p className="mt-3 text-sm font-medium text-muted-foreground">
              160+ founders and operators trust Entelligo
            </p>
            <p className="text-sm text-muted-foreground">
              Ship faster, scale safely, and support growth.
            </p>
          </div>
        </div>
      </main>
      <TrustedPartners />
      <CardSection />
    </div>
  );
}
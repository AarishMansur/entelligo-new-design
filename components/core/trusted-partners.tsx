const partners: { name: string; logo: React.ReactNode }[] = [
  {
    name: "Google",
    logo: (
      <span className="text-2xl font-semibold tracking-tight">
        <span className="text-[#4285F4]">G</span>
        <span className="text-[#EA4335]">o</span>
        <span className="text-[#FBBC05]">o</span>
        <span className="text-[#4285F4]">g</span>
        <span className="text-[#34A853]">l</span>
        <span className="text-[#EA4335]">e</span>
      </span>
    ),
  },
  {
    name: "Meta",
    logo: (
      <span className="text-2xl font-bold tracking-tight text-[#0668E1]">
        Meta
      </span>
    ),
  },
  {
    name: "Uber",
    logo: (
      <span className="text-2xl font-bold tracking-tight text-foreground lowercase">
        Uber
      </span>
    ),
  },
  {
    name: "Spotify",
    logo: (
      <span className="flex items-center gap-2 text-2xl font-bold tracking-tight text-[#1DB954]">
        Spotify
      </span>
    ),
  },
  {
    name: "OYO",
    logo: (
      <span className="text-2xl font-extrabold tracking-tight text-[#FF1A4B]">
        OYO
      </span>
    ),
  },
  {
    name: "Zoho",
    logo: (
      <span className="text-2xl font-semibold tracking-tight text-[#F0483E]">
        Zoho
      </span>
    ),
  },
  {
    name: "WhatsApp",
    logo: (
      <span className="flex items-center gap-2 text-2xl font-semibold tracking-tight text-[#25D366]">
        WhatsApp
      </span>
    ),
  },
]

export function TrustedPartners() {
  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-sm font-semibold tracking-[0.2em] text-muted-foreground uppercase">
          Our trusted partners
        </h2>
      </div>
      <div className="relative mt-10 overflow-hidden py-2">
        <div
          className="flex w-max items-center gap-20 pr-20 hover:[animation-play-state:paused]"
          style={{ animation: "marquee-x 35s linear infinite" }}
        >
          {[...partners, ...partners].map((partner, index) => (
            <div key={`${partner.name}-${index}`} className="flex shrink-0 items-center">
              <span className="inline-flex items-center opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0">
                {partner.logo}
              </span>
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-linear-to-r from-background to-transparent md:w-40" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-linear-to-l from-background to-transparent md:w-40" />
      </div>
    </section>
  )
}

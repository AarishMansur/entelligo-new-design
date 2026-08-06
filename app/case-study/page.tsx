import Link from "next/link"
import { ScrollProgress } from "@/components/core/scroll-progress"

const caseStudies = [
  {
    slug: "complete-hr-application",
    title: "Complete HR Application for Employee & Office Management",
    description:
      "Managing employees and office operations has become increasingly complex for organizations due to distributed teams, compliance requirements, and the demand for real time data. Traditional methods such as manual record-keeping or isolated systems often result in inefficiency, errors, and reduced employee engagement.\n\nTo address these challenges, a Complete HR Application was developed  a centralized platform designed to automate HR workflows, streamline communication, and empower employees with self-service tools.",
    date: "17 Sep, 2025",
  },
  {
    slug: "real-time-chat-application",
    title: "Real-time Chat Application (Sockets + Media + Calls)",
    description:
      "A scalable, secure real-time chat application that supports text, images, emojis/stickers, voice & video calls, and presence features using socket-based messaging (e.g., WebSocket or Socket.IO) and peer-to-peer media (WebRTC). The app targets mobile and web clients and provides fast two-way communication, rich media exchange, group conversations, and administrative controls for moderation and analytics.",
    date: "17 Sep, 2025",
  },
  {
    slug: "price-listing-approval-workflow",
    title: "Price Listing & Approval Workflow System",
    description:
      "This is a cloud-based daily price management platform where the admin uploads product price lists region-wise and zonal-area-wise. The prices then move through a multi-level approval workflow that includes Area Managers, Regional Managers, Zonal Heads, and Central Pricing Teams before being published for distributors. The system ensures accuracy, transparency, and timely dissemination of approved prices.",
    date: "15 Sep, 2025",
  },
  {
    slug: "face-recognition-attendance",
    title: "Face Recognition Attendance & Access Control System",
    description:
      "This project is a cloud-based employee management and attendance tracking system that leverages face recognition technology for secure and seamless authentication. The solution integrates an admin web portal for centralized management, mobile and tablet applications for employee attendance, and geo-fencing to ensure attendance is only marked within predefined locations. The system also provides detailed reporting and analytics for HR and management.",
    date: "15 Sep, 2025",
  },
  {
    slug: "digital-agriculture-management",
    title: "Digital Agriculture Management Software",
    description:
      "The DAM (Digital Agriculture Management) platform enables farmers to upload product details and CSV files containing buyer information; the system automatically sends product information to these buyers via email, allowing them to submit bids the highest bid wins the produce.",
    date: "31 Aug, 2025",
  },
  {
    slug: "fundraiser-platform",
    title: "Fundraiser Platform",
    description:
      "The fundraiser platform enabled individuals to upload their products online, making them available for purchase by interested buyers. This direct marketplace model supports fundraising efforts either for personal, charitable, or project-related goals, using product sales as the primary engine for collecting donations or raising funds.",
    date: "30 Aug, 2025",
  },
]

export default function CaseStudiesPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-16 md:py-24">
      <h1 className="text-3xl text-center font-bold tracking-tight text-foreground md:text-4xl">
        Case Studies (copied from Entelligo  :p)
      </h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Explore our collection of case studies showcasing successful implementations and real world impact.
      </p>

      <div className="mt-12 flex flex-col gap-10">
        {caseStudies.map((study) => (
          <Link
            key={study.slug}
            href={`/case-study/${study.slug}`}
            className="group block"
          >
            <h3 className="text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-[#084DFD] md:text-2xl">
              {study.title}
            </h3>
            <div className="mt-3 space-y-4 text-base leading-7 text-muted-foreground">
              {study.description.split("\n\n").map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted-foreground">{study.date}</p>
          </Link>
        ))}
      </div>
      <ScrollProgress />
    </div>
  )
}
import Link from "next/link";
import { FadeIn } from "@/components/ui/FadeIn";

export const metadata = {
  title: "About Us | StocksWay",
  description: "Learn about StocksWay — the intelligent platform for stock discovery and forecasting.",
};

const team = [
  { name: "Santhosh", role: "Founder & CEO", initials: "S" },
  { name: "Yaseen", role: "Co-Founder & Developer", initials: "Y" },
  // { name: "Emily Watson", role: "Chief Product Officer", initials: "EW" },
  // { name: "David Okonkwo", role: "Lead Engineer", initials: "DO" },
];

const values = [
  {
    title: "Transparency",
    description: "We show our confidence levels and methodology so you always know how forecasts are built.",
  },
  {
    title: "Accessibility",
    description: "Complex market data shouldn't require a finance degree. We make insights clear for everyone.",
  },
  {
    title: "Innovation",
    description: "We continuously improve our models with the latest AI techniques and market research.",
  },
];

export default function AboutPage() {
  return (
    <div className="px-6 py-12 md:py-16">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
            About StocksWay
          </p>
          <h1 className="mt-3 text-3xl font-bold text-white md:text-5xl">
            Guiding investors on the path to smarter decisions
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-zinc-400">
            StocksWay was founded with a simple mission: make stock market intelligence
            accessible to everyone. We combine real-time market data with AI-powered
            forecasting to help you discover opportunities and invest with confidence.
          </p>
        </FadeIn>

        <FadeIn delay={100} className="mt-16">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/2 p-8">
              <h2 className="text-xl font-semibold text-white">Our Story</h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                Born from the frustration of scattered financial tools and opaque predictions,
                StocksWay set out to build one platform where investors could browse stocks,
                understand forecasts, and act with clarity. Today, we serve over 50,000
                investors worldwide.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                Our name reflects our philosophy — there are many ways to navigate the market,
                and we help you find yours.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-white/10">
              <div className="absolute inset-0 bg-linear-to-br from-emerald-500/20 to-cyan-500/10" />
              <div className="relative flex h-full min-h-[280px] flex-col items-center justify-center p-8 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-400 to-cyan-500 shadow-xl shadow-emerald-500/20">
                  <svg viewBox="0 0 24 24" className="h-10 w-10 text-white" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 17l6-6 4 4 8-10" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M14 7h7v7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="mt-6 text-2xl font-bold text-white">Founded 2025</p>
                <p className="mt-2 text-sm text-zinc-400">Chennai, India</p>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={200} className="mt-20">
          <h2 className="text-2xl font-bold text-white md:text-3xl">Our Values</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-white/10 bg-white/2 p-6"
              >
                <h3 className="text-lg font-semibold text-emerald-400">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{value.description}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={300} className="mt-20">
          <h2 className="text-2xl font-bold text-white md:text-3xl">Meet the Team</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div
                key={member.name}
                className="rounded-2xl border border-white/10 bg-white/2 p-6 text-center transition-colors hover:border-emerald-500/20"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-linear-to-br from-emerald-500/20 to-cyan-500/20 text-lg font-bold text-emerald-400">
                  {member.initials}
                </div>
                <h3 className="mt-4 font-semibold text-white">{member.name}</h3>
                <p className="mt-1 text-sm text-zinc-500">{member.role}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={400} className="mt-20 text-center">
          <h2 className="text-2xl font-bold text-white">Ready to explore?</h2>
          <p className="mt-3 text-zinc-400">
            Start browsing stocks and forecasts today.
          </p>
          <Link
            href="/stocks"
            className="mt-6 inline-flex rounded-xl bg-linear-to-r from-emerald-500 to-cyan-500 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:brightness-110"
          >
            Browse Stocks
          </Link>
        </FadeIn>
      </div>
    </div>
  );
}

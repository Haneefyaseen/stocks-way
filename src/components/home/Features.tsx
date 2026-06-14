import { FadeIn } from "@/components/ui/FadeIn";

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 3v18h18" strokeLinecap="round" />
        <path d="M7 16l4-8 4 4 6-10" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Smart Forecasts",
    description:
      "AI-powered 6-month price predictions with confidence scores help you see where stocks are heading.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
      </svg>
    ),
    title: "Browse & Filter",
    description:
      "Explore stocks across every sector. Search by symbol, company name, or trend to find opportunities fast.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Secure Platform",
    description:
      "Your data is protected with enterprise-grade security. Trade insights, not personal information.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Real-Time Data",
    description:
      "Live prices and market movements keep you informed the moment things change on the floor.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" strokeLinecap="round" />
      </svg>
    ),
    title: "Built for Everyone",
    description:
      "Whether you're a first-time investor or a seasoned trader, StocksWay makes analysis accessible.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" strokeLinecap="round" />
      </svg>
    ),
    title: "Any Device",
    description:
      "Responsive design means you can check forecasts on desktop, tablet, or mobile — anywhere, anytime.",
  },
];

export function Features() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
            Why StocksWay
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
            Everything you need to invest smarter
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
            From discovery to forecast analysis, we give you the tools to navigate
            the market with confidence.
          </p>
        </FadeIn>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <FadeIn key={feature.title} delay={i * 100}>
              <div className="group h-full rounded-2xl border border-white/10 bg-white/2 p-8 transition-all hover:border-emerald-500/20 hover:bg-white/4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 transition-colors group-hover:bg-emerald-500/20">
                  {feature.icon}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500">{feature.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

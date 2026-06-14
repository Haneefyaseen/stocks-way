import Link from "next/link";
import { FadeIn } from "@/components/ui/FadeIn";

export function CTASection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-linear-to-br from-emerald-500/10 via-transparent to-cyan-500/10 px-8 py-16 text-center md:px-16">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[80px]" />
            </div>

            <div className="relative">
              <h2 className="text-3xl font-bold text-white md:text-4xl">
                Ready to find your way?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-zinc-400">
                Join thousands of investors using StocksWay to discover stocks and
                make data-driven decisions. Create your free account today.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  href="/register"
                  className="rounded-xl bg-linear-to-r from-emerald-500 to-cyan-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all hover:brightness-110"
                >
                  Get Started Free
                </Link>
                <Link
                  href="/stocks"
                  className="rounded-xl border border-white/15 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/5"
                >
                  Browse Stocks
                </Link>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

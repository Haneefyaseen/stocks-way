"use client";

import { useState } from "react";
import { FadeIn } from "@/components/ui/FadeIn";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="px-6 py-12 md:py-16">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
            Contact Us
          </p>
          <h1 className="mt-3 text-3xl font-bold text-white md:text-4xl">
            Get in touch
          </h1>
          <p className="mt-4 text-zinc-400">
            Have questions about StocksWay, our forecasts, or partnership opportunities?
            We&apos;d love to hear from you.
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-12 lg:grid-cols-5">
          <FadeIn delay={100} className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl border border-white/10 bg-white/2 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <path d="M22 6l-10 7L2 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="mt-4 font-semibold text-white">Email</h3>
              {/* <p className="mt-1 text-sm text-zinc-400">hello@stocksway.com</p> */}
              <p className="mt-1 text-sm text-zinc-400">support@stocksway.com</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/2 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <h3 className="mt-4 font-semibold text-white">Office</h3>
              <p className="mt-1 text-sm text-zinc-400">
                {/* 100 Market Street, Suite 300 */}
                <br />
                Chennai, India
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/2 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="mt-4 font-semibold text-white">Business Hours</h3>
              <p className="mt-1 text-sm text-zinc-400">
                Monday - Friday: 9:00 AM - 6:00 PM PST
                <br />
                Saturday - Sunday: Closed
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/2 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="mt-4 font-semibold text-white">Phone</h3>
              <p className="mt-1 text-sm text-zinc-400">...</p>
            </div>
          </FadeIn>

          <FadeIn delay={200} className="lg:col-span-3">
            <div className="rounded-2xl border border-white/10 bg-white/2 p-8">
              {submitted ? (
                <div className="py-12 text-center animate-fade-in">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h2 className="mt-6 text-xl font-semibold text-white">Message sent!</h2>
                  <p className="mt-2 text-sm text-zinc-400">
                    Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-zinc-400">
                        First Name
                      </label>
                      <input
                        id="firstName"
                        name="firstName"
                        required
                        className="mt-2 w-full rounded-xl border border-white/10 bg-white/3 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500/50 focus:outline-none focus:ring-1 focus:ring-emerald-500/30"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-zinc-400">
                        Last Name
                      </label>
                      <input
                        id="lastName"
                        name="lastName"
                        required
                        className="mt-2 w-full rounded-xl border border-white/10 bg-white/3 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500/50 focus:outline-none focus:ring-1 focus:ring-emerald-500/30"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-zinc-400">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="mt-2 w-full rounded-xl border border-white/10 bg-white/3 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500/50 focus:outline-none focus:ring-1 focus:ring-emerald-500/30"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-zinc-400">
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      className="mt-2 w-full rounded-xl border border-white/10 bg-white/3 px-4 py-3 text-sm text-white focus:border-emerald-500/50 focus:outline-none"
                    >
                      <option value="general" className="bg-[#0a1018]">General Inquiry</option>
                      <option value="support" className="bg-[#0a1018]">Technical Support</option>
                      <option value="partnership" className="bg-[#0a1018]">Partnership</option>
                      <option value="press" className="bg-[#0a1018]">Press & Media</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-zinc-400">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/3 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500/50 focus:outline-none focus:ring-1 focus:ring-emerald-500/30"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-linear-to-r from-emerald-500 to-cyan-500 py-3.5 text-sm font-semibold text-white transition-all hover:brightness-110"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}

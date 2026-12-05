import { ArrowDownRight, ArrowRight } from "lucide-react";
import { HeroSchematic } from "./HeroSchematic";

export function Hero() {
  return (
    <section className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-44 lg:pb-36 overflow-hidden border-b border-white/[0.08]">
      {/* Background atmospheric lighting & grid */}
      <div className="pointer-events-none absolute inset-0 bg-engineering-grid opacity-80" />
      <div className="pointer-events-none absolute inset-0 bg-noise" />
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[520px] w-[900px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.14)_0%,rgba(6,6,8,0)_70%)]" />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0C0D10]/90 px-3.5 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#3B82F6]" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#3B82F6]" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-300">
                You bring the idea. We build the rest.
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-[-0.035em] leading-[1.02] text-white">
              YOU HAVE THE IDEA.
              <br />
              <span className="bg-gradient-to-r from-white via-zinc-200 to-[#60A5FA] bg-clip-text text-transparent">
                WE BUILD THE REST.
              </span>
            </h1>

            <p className="text-xl sm:text-2xl font-medium tracking-tight text-zinc-200 max-w-2xl leading-snug">
              Everyone can build a prototype. We engineer products for the real
              world.
            </p>

            <p className="text-base sm:text-lg text-zinc-400 max-w-xl leading-relaxed">
              Software, AI, hardware or something entirely different. Tell us
              what you&apos;re imagining.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href="#build-form"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-4 text-sm sm:text-base font-medium text-[#060608] hover:bg-zinc-200 transition-all shadow-[0_0_40px_-10px_rgba(255,255,255,0.4)]"
              >
                Tell us what you want to build
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href="#process"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-7 py-4 text-sm sm:text-base font-medium text-zinc-200 hover:border-white/30 hover:bg-white/[0.05] transition-all"
              >
                How we work
                <ArrowDownRight className="h-4 w-4 text-zinc-400" />
              </a>
            </div>
          </div>

          {/* Right Experimental Engineering Visual */}
          <div className="lg:col-span-5">
            <HeroSchematic />
          </div>
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight, Mail } from "lucide-react";
import { Reveal } from "./Reveal";

const GMAIL_COMPOSE_URL =
  "https://mail.google.com/mail/?view=cm&fs=1&to=adityamandre133@gmail.com";

export function ConnectSection() {
  return (
    <section
      id="build-form"
      className="relative py-24 sm:py-32 border-b border-white/[0.08] bg-[#08090C]"
    >
      <div className="pointer-events-none absolute inset-0 bg-engineering-grid opacity-40" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[720px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.08)_0%,rgba(6,6,8,0)_70%)]" />

      <div className="relative mx-auto max-w-4xl px-6 sm:px-8">
        <Reveal>
          <div className="space-y-4 mb-10">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#60A5FA]">
              04 // Start A Build
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white">
              Alright. What are we building?
            </h2>
            <p className="text-base sm:text-lg text-zinc-400">
              You don&apos;t need a technical specification. Just tell us
              what&apos;s on your mind.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={100}>
          <div className="rounded-2xl border border-white/[0.09] bg-[#0B0C10]/95 p-6 sm:p-10 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.85)] space-y-5">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
              Connect to
            </div>

            <a
              href={GMAIL_COMPOSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-white/12 bg-[#060608] px-6 py-5 hover:border-[#3B82F6]/60 hover:bg-[#0D111A] transition-all"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0C0D10] text-[#60A5FA] group-hover:border-[#3B82F6]/40 group-hover:bg-[#3B82F6]/10 transition-colors">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                    Gmail
                  </div>
                  <div className="font-display text-lg sm:text-2xl font-semibold text-white truncate">
                    adityamandre133@gmail.com
                  </div>
                </div>
              </div>

              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-xs sm:text-sm font-medium text-zinc-200 group-hover:bg-white group-hover:text-[#060608] group-hover:border-white transition-all w-fit shrink-0">
                Open Gmail
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

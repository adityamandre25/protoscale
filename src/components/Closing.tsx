import { ArrowUpRight, Mail } from "lucide-react";
import { Reveal } from "./Reveal";

export function Closing() {
  return (
    <footer className="relative bg-[#060608] pt-24 pb-14 sm:pt-32 sm:pb-16 overflow-hidden">
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[320px] w-[760px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.1)_0%,rgba(6,6,8,0)_70%)]" />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal>
          <div className="max-w-4xl space-y-8 pb-20 border-b border-white/[0.08]">
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.035em] leading-[1.03] text-white">
              Your next big idea shouldn&apos;t stay an idea.
            </h2>

            <div className="flex flex-col sm:flex-row sm:items-center gap-6 pt-2">
              <a
                href="#build-form"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm sm:text-base font-medium text-[#060608] hover:bg-zinc-200 transition-colors w-fit"
              >
                Build it with us.
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="mailto:adityamandre133@gmail.com"
                className="inline-flex items-center gap-2.5 font-mono text-sm text-zinc-300 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 text-[#60A5FA]" />
                adityamandre133@gmail.com
              </a>
            </div>
          </div>
        </Reveal>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-3">
            <span className="font-display font-semibold text-zinc-300">
              BuildFor<span className="text-[#60A5FA]">ME</span>
            </span>
            <span>·</span>
            <span>You bring the idea. We build the rest.</span>
          </div>
          <div className="font-mono">
            © 2026 BuildForME Engineering Studio
          </div>
        </div>
      </div>
    </footer>
  );
}

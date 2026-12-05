import { Reveal } from "./Reveal";

const CONTRAST_ROWS = [
  {
    dimension: "Scale & Concurrency",
    prototype: "Works for 10 users in a controlled demo.",
    production: "Architected for 1,000+ concurrent users, backpressure, and zero-downtime deploys.",
  },
  {
    dimension: "AI & Intelligence",
    prototype: "Fragile prompt wrappers with unpredictable outputs.",
    production: "Deterministic pipelines, structured evals, fallbacks, and latency budgets.",
  },
  {
    dimension: "Hardware & Physical",
    prototype: "Breadboard wiring that drifts under real conditions.",
    production: "Custom PCBs, firmware watchdogs, thermal/power margins, and OTA fleets.",
  },
  {
    dimension: "Integrations & Ops",
    prototype: "Hardcoded keys, silent failures, no observability.",
    production: "Fault-tolerant queues, telemetry, security boundaries, and clean architecture.",
  },
];

export function Philosophy() {
  return (
    <section
      id="philosophy"
      className="relative py-24 sm:py-32 border-b border-white/[0.08] bg-[#060608]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left: Thesis */}
            <div className="lg:col-span-5 space-y-6">
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#60A5FA]">
                01 // Philosophy
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-white">
                Having an idea is easy. Engineering it is different.
              </h2>
            </div>

            {/* Right: Editorial Narrative */}
            <div className="lg:col-span-7 space-y-6 text-base sm:text-lg text-zinc-400 leading-relaxed">
              <p className="text-zinc-200 text-lg sm:text-xl leading-relaxed">
                In the AI era, anyone can generate a prototype in an afternoon.
                But a prototype is not a product.
              </p>
              <p>
                Software that holds up for ten friends breaks at a thousand real
                users. Hardware, embedded firmware, distributed backends, and
                real-world integrations don&apos;t forgive shortcuts. When things
                hit production, edge cases, latency, power constraints, and
                security become the entire game.
              </p>
              <p>
                We are not another generic website agency or AI wrapper shop.{" "}
                <span className="text-white font-medium">
                  BuildForME is the engineering layer
                </span>{" "}
                that takes your raw idea or early prototype and engineers it
                into a resilient, scalable system built for the real world.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Architectural Comparison Ledger */}
        <Reveal delayMs={120}>
          <div className="mt-16 sm:mt-20 rounded-2xl border border-white/[0.08] bg-[#0B0C10] overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-12 border-b border-white/[0.08] bg-white/[0.02] px-6 py-3.5 font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              <div className="md:col-span-3">Dimension</div>
              <div className="hidden md:block md:col-span-4">
                AI-Generated Prototype
              </div>
              <div className="hidden md:block md:col-span-5 text-[#60A5FA]">
                BuildForME Production Engineering
              </div>
            </div>

            <div className="divide-y divide-white/[0.06]">
              {CONTRAST_ROWS.map((row) => (
                <div
                  key={row.dimension}
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 px-6 py-5 items-start hover:bg-white/[0.015] transition-colors"
                >
                  <div className="md:col-span-3 font-display text-sm font-semibold text-white">
                    {row.dimension}
                  </div>
                  <div className="md:col-span-4 text-sm text-zinc-500">
                    <span className="md:hidden font-mono text-[10px] uppercase tracking-wider text-zinc-600 block mb-1">
                      Prototype
                    </span>
                    {row.prototype}
                  </div>
                  <div className="md:col-span-5 text-sm text-zinc-200 flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#3B82F6] shrink-0" />
                    <span>{row.production}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

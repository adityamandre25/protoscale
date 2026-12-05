import { Reveal } from "./Reveal";

const STEPS = [
  {
    number: "01",
    title: "Tell us",
    description: "Describe your idea, no technical specification needed.",
    note: "Plain language, rough sketches, or a broken prototype — start wherever you are.",
  },
  {
    number: "02",
    title: "We engineer",
    description: "Understand feasibility and design the right solution.",
    note: "We map constraints, architecture, hardware/software boundaries, and realistic milestones.",
  },
  {
    number: "03",
    title: "We build",
    description: "Turn the idea into a working product.",
    note: "Production code, tested hardware, scalable infrastructure, and clean handoff.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="relative py-24 sm:py-32 border-b border-white/[0.08] bg-[#060608]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-4 mb-16 sm:mb-20">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#60A5FA]">
              03 // Process
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white">
              From raw concept to shipped system.
            </h2>
          </div>
        </Reveal>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Desktop horizontal connector line */}
          <div
            className="hidden md:block absolute top-6 left-0 right-0 h-px bg-gradient-to-r from-[#3B82F6]/50 via-white/15 to-transparent"
            aria-hidden="true"
          />

          {STEPS.map((step, idx) => (
            <Reveal key={step.number} delayMs={idx * 100}>
              <div className="relative pt-0 md:pt-14 space-y-4">
                {/* Step Node */}
                <div className="md:absolute md:top-0 md:left-0 inline-flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#0C0D10] font-mono text-sm font-medium text-[#60A5FA] shadow-[0_0_25px_-5px_rgba(59,130,246,0.45)]">
                    {step.number}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  {step.title}
                </h3>
                <p className="text-base sm:text-lg text-zinc-200 leading-snug">
                  {step.description}
                </p>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {step.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

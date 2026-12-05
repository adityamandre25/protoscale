"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

interface Capability {
  index: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  stack: string[];
  code: string;
}

const CAPABILITIES: Capability[] = [
  {
    index: "01",
    title: "Software & Platforms",
    tagline: "Full-stack products engineered for real users, not demos.",
    description:
      "Multi-tenant web platforms, internal operational tools, real-time collaborative apps, and customer-facing products with clean state management, strict type safety, and sub-second responsiveness.",
    deliverables: [
      "Production web & desktop applications",
      "Real-time dashboards & control planes",
      "Auth, billing, permissions & audit trails",
    ],
    stack: ["TypeScript", "Next.js", "React", "Postgres", "WebSockets"],
    code: "SYS-PLT",
  },
  {
    index: "02",
    title: "AI & Intelligent Systems",
    tagline: "Beyond fragile prompt wrappers — reliable, evaluated intelligence.",
    description:
      "Agentic workflows, domain-specific RAG pipelines, computer vision, and automated decision systems built with deterministic guardrails, latency budgets, and measurable accuracy.",
    deliverables: [
      "Multi-step agent & tool orchestration",
      "Hybrid search & knowledge retrieval",
      "Evaluation harnesses & cost/latency routing",
    ],
    stack: ["LLMs", "Python", "Vector DBs", "PyTorch", "Evals"],
    code: "AI-INT",
  },
  {
    index: "03",
    title: "Backend & Infrastructure",
    tagline: "Systems that hold up when traffic jumps from 10 to 10,000+.",
    description:
      "High-throughput APIs, event-driven workers, distributed queues, and fault-tolerant data pipelines designed for observability, horizontal scale, and zero-downtime deployments.",
    deliverables: [
      "Distributed APIs & event pipelines",
      "Queueing, rate limiting & idempotency",
      "CI/CD, telemetry & cloud architecture",
    ],
    stack: ["Go / Rust", "Node.js", "Kafka / Redis", "Docker", "Cloud"],
    code: "BCK-INF",
  },
  {
    index: "04",
    title: "Hardware & Embedded Systems",
    tagline: "From schematic to custom PCB and rock-solid firmware.",
    description:
      "Custom electronics, microcontroller firmware, sensor integration, and power-optimized embedded devices engineered for reliability outside the lab.",
    deliverables: [
      "Schematic capture & multi-layer PCB layout",
      "Bare-metal & RTOS firmware (C/C++/Rust)",
      "Hardware-in-the-loop testing & bring-up",
    ],
    stack: ["STM32 / ESP32", "Embedded C/Rust", "KiCad", "SPI/I2C/CAN"],
    code: "HW-EMB",
  },
  {
    index: "05",
    title: "IoT & Robotics",
    tagline: "Connected machines that sense, decide, and act in the physical world.",
    description:
      "End-to-end connected hardware fleets, motor & actuator control, edge inference, and cloud telemetry with secure over-the-air (OTA) firmware updates.",
    deliverables: [
      "Edge-to-cloud telemetry & fleet management",
      "Closed-loop motion & actuator control",
      "BLE / Wi-Fi / LoRa / Cellular connectivity",
    ],
    stack: ["ROS2", "MQTT", "BLE / LoRa", "Edge AI", "OTA"],
    code: "IOT-RBT",
  },
  {
    index: "06",
    title: "Custom Engineering",
    tagline: "Unconventional problems that don't fit in a standard box.",
    description:
      "Hybrid software-hardware R&D, industrial automation, legacy protocol bridges, and bespoke technical systems. If it's technically hard and doesn't exist yet, we build it.",
    deliverables: [
      "Technical feasibility & architecture spikes",
      "Cross-domain hardware + AI + cloud systems",
      "Bespoke automation & protocol bridges",
    ],
    stack: ["R&D", "System Architecture", "Automation", "Custom Protocols"],
    code: "CST-ENG",
  },
];

export function Capabilities() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = CAPABILITIES[activeIndex];

  return (
    <section
      id="capabilities"
      className="relative py-24 sm:py-32 border-b border-white/[0.08] bg-[#08090C]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-18">
            <div className="space-y-4 max-w-2xl">
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#60A5FA]">
                02 // What We Build
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white">
                Full-spectrum engineering.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-zinc-400 max-w-md">
              Select a discipline to inspect how we take concepts from raw
              architecture to production reality.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Interactive Architectural Index */}
          <div className="lg:col-span-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {CAPABILITIES.map((cap, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <div key={cap.index} className="group">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    aria-expanded={isSelected}
                    className={`w-full text-left py-6 px-3 sm:px-4 transition-all flex items-start justify-between gap-4 ${
                      isSelected ? "bg-white/[0.03]" : "hover:bg-white/[0.015]"
                    }`}
                  >
                    <div className="flex items-start gap-4 sm:gap-6">
                      <span
                        className={`font-mono text-xs pt-1.5 transition-colors ${
                          isSelected ? "text-[#60A5FA]" : "text-zinc-600"
                        }`}
                      >
                        {cap.index}
                      </span>
                      <div className="space-y-1.5">
                        <h3
                          className={`font-display text-xl sm:text-2xl font-semibold tracking-tight transition-colors ${
                            isSelected
                              ? "text-white"
                              : "text-zinc-300 group-hover:text-white"
                          }`}
                        >
                          {cap.title}
                        </h3>
                        <p className="text-sm text-zinc-400 leading-relaxed">
                          {cap.tagline}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`h-5 w-5 shrink-0 mt-1 transition-all ${
                        isSelected
                          ? "text-[#60A5FA] translate-x-0.5 -translate-y-0.5"
                          : "text-zinc-600 group-hover:text-zinc-300"
                      }`}
                    />
                  </button>

                  {/* Mobile-only inline expanded detail */}
                  {isSelected && (
                    <div className="lg:hidden px-4 pb-6 pt-2 space-y-4 bg-white/[0.02]">
                      <p className="text-sm text-zinc-300 leading-relaxed">
                        {cap.description}
                      </p>
                      <ul className="space-y-2">
                        {cap.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 text-xs text-zinc-300"
                          >
                            <span className="h-1 w-1 rounded-full bg-[#3B82F6]" />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {cap.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/10 bg-[#060608] px-2.5 py-1 font-mono text-[11px] text-zinc-400"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: Sticky Desktop Engineering Spec Panel */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative rounded-2xl border border-white/[0.09] bg-[#0B0C10] p-8 overflow-hidden">
              <div className="pointer-events-none absolute inset-0 bg-engineering-grid-fine opacity-50" />
              <div className="pointer-events-none absolute -bottom-24 -right-24 h-60 w-60 rounded-full bg-[#3B82F6]/10 blur-3xl" />

              <div className="relative space-y-6">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <span className="font-mono text-xs text-[#60A5FA] tracking-widest">
                    SPEC // {active.code}
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    DISCIPLINE {active.index}/06
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                    {active.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {active.description}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                    Core Deliverables
                  </div>
                  <ul className="space-y-2.5">
                    {active.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-zinc-200"
                      >
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#3B82F6] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-white/[0.08]">
                  <div className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                    Typical Stack &amp; Domains
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {active.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-[#060608]/90 px-2.5 py-1 font-mono text-xs text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="#build-form"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#60A5FA] hover:text-white transition-colors"
                  >
                    Discuss a {active.title.toLowerCase()} project
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

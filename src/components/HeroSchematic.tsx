"use client";

import { useState } from "react";

interface NodeSpec {
  id: string;
  label: string;
  metric: string;
  detail: string;
}

const SCHEMATIC_NODES: NodeSpec[] = [
  {
    id: "software",
    label: "SYS // SOFTWARE",
    metric: "99.98% UPTIME",
    detail: "Multi-tenant platforms, real-time state, resilient APIs",
  },
  {
    id: "ai",
    label: "AI // INFERENCE",
    metric: "LOW-LATENCY RAG",
    detail: "Deterministic pipelines, evals, production model routing",
  },
  {
    id: "hardware",
    label: "HW // EMBEDDED",
    metric: "CUSTOM PCB + FW",
    detail: "Bare-metal C/Rust, sensor fusion, power & thermal budgets",
  },
  {
    id: "robotics",
    label: "IOT // ROBOTICS",
    metric: "EDGE TELEMETRY",
    detail: "Actuation control, MQTT/BLE mesh, fleet OTA updates",
  },
];

/**
 * Interactive engineering-inspired schematic showing the bridge from
 * fragile prototype to production-grade multi-domain engineering.
 */
export function HeroSchematic() {
  const [activeId, setActiveId] = useState<string>("software");
  const activeNode =
    SCHEMATIC_NODES.find((n) => n.id === activeId) ?? SCHEMATIC_NODES[0];

  return (
    <div className="relative rounded-2xl border border-white/[0.09] bg-[#0B0C10]/90 p-5 sm:p-6 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.9)] overflow-hidden">
      {/* Fine grid backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-engineering-grid-fine opacity-70" />
      <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#3B82F6]/15 blur-3xl" />

      {/* Header Telemetry Bar */}
      <div className="relative flex items-center justify-between border-b border-white/[0.08] pb-3.5 mb-5">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
          <span className="h-2 w-2 rounded-full bg-[#3B82F6] shadow-[0_0_8px_#3B82F6]" />
          ARCHITECTURE // BRIDGE_V2
        </div>
        <span className="font-mono text-[11px] text-zinc-500">
          10 USERS → 1,000+ SCALE
        </span>
      </div>

      {/* SVG Signal Topology */}
      <div className="relative my-2">
        <svg
          viewBox="0 0 460 175"
          className="w-full h-auto overflow-visible"
          role="img"
          aria-label="Engineering bridge schematic from prototype to production"
        >
          <defs>
            <linearGradient id="signalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.9" />
            </linearGradient>
          </defs>

          {/* Left: Prototype Input */}
          <rect
            x="8"
            y="56"
            width="104"
            height="62"
            rx="8"
            fill="#111318"
            stroke="rgba(245, 158, 11, 0.35)"
            strokeDasharray="4 4"
          />
          <text
            x="60"
            y="81"
            textAnchor="middle"
            fill="#F59E0B"
            fontSize="9"
            fontFamily="var(--font-mono)"
            letterSpacing="0.08em"
          >
            RAW IDEA
          </text>
          <text
            x="60"
            y="99"
            textAnchor="middle"
            fill="#A1A1AA"
            fontSize="10"
            fontFamily="var(--font-sans)"
          >
            Prototype
          </text>

          {/* Signal Path 1 */}
          <path
            d="M 112 87 L 170 87"
            stroke="url(#signalGrad)"
            strokeWidth="1.75"
            strokeDasharray="6 6"
            className="animate-dash-flow"
            fill="none"
          />

          {/* Center: ProtoScale Engineering Core */}
          <rect
            x="170"
            y="38"
            width="126"
            height="98"
            rx="10"
            fill="#0F131D"
            stroke="rgba(59, 130, 246, 0.65)"
            strokeWidth="1.5"
          />
          <text
            x="233"
            y="64"
            textAnchor="middle"
            fill="#60A5FA"
            fontSize="9"
            fontFamily="var(--font-mono)"
            letterSpacing="0.1em"
          >
            PROTOSCALE
          </text>
          <text
            x="233"
            y="86"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12"
            fontWeight="600"
            fontFamily="var(--font-display)"
          >
            Engineering
          </text>
          <text
            x="233"
            y="102"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12"
            fontWeight="600"
            fontFamily="var(--font-display)"
          >
            Layer
          </text>
          <text
            x="233"
            y="122"
            textAnchor="middle"
            fill="#71717A"
            fontSize="8.5"
            fontFamily="var(--font-mono)"
          >
            ARCH · HW · SCALE
          </text>

          {/* Fan-out Paths to Production */}
          <path
            d="M 296 64 C 325 64, 325 28, 352 28"
            stroke="rgba(96, 165, 250, 0.5)"
            strokeWidth="1.25"
            fill="none"
          />
          <path
            d="M 296 87 L 352 87"
            stroke="rgba(16, 185, 129, 0.75)"
            strokeWidth="1.5"
            strokeDasharray="5 5"
            className="animate-dash-flow"
            fill="none"
          />
          <path
            d="M 296 110 C 325 110, 325 146, 352 146"
            stroke="rgba(96, 165, 250, 0.5)"
            strokeWidth="1.25"
            fill="none"
          />

          {/* Right Output Nodes */}
          <g>
            <rect
              x="352"
              y="12"
              width="100"
              height="32"
              rx="6"
              fill="#111318"
              stroke="rgba(255,255,255,0.12)"
            />
            <text
              x="402"
              y="32"
              textAnchor="middle"
              fill="#E4E4E7"
              fontSize="9.5"
              fontFamily="var(--font-mono)"
            >
              CLOUD + AI
            </text>
          </g>

          <g>
            <rect
              x="352"
              y="71"
              width="100"
              height="32"
              rx="6"
              fill="#0E1715"
              stroke="rgba(16, 185, 129, 0.45)"
            />
            <text
              x="402"
              y="91"
              textAnchor="middle"
              fill="#34D399"
              fontSize="9.5"
              fontFamily="var(--font-mono)"
            >
              PRODUCTION
            </text>
          </g>

          <g>
            <rect
              x="352"
              y="130"
              width="100"
              height="32"
              rx="6"
              fill="#111318"
              stroke="rgba(255,255,255,0.12)"
            />
            <text
              x="402"
              y="150"
              textAnchor="middle"
              fill="#E4E4E7"
              fontSize="9.5"
              fontFamily="var(--font-mono)"
            >
              HW + ROBOTICS
            </text>
          </g>
        </svg>
      </div>

      {/* Interactive Domain Selector */}
      <div className="relative mt-4 pt-4 border-t border-white/[0.08]">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {SCHEMATIC_NODES.map((node) => {
            const isActive = node.id === activeId;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveId(node.id)}
                onMouseEnter={() => setActiveId(node.id)}
                className={`text-left rounded-lg px-2.5 py-2 border transition-all ${
                  isActive
                    ? "border-[#3B82F6]/60 bg-[#3B82F6]/10 text-white"
                    : "border-white/[0.06] bg-white/[0.02] text-zinc-400 hover:border-white/15 hover:text-zinc-200"
                }`}
              >
                <div className="font-mono text-[10px] tracking-wider truncate">
                  {node.label}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 rounded-lg bg-[#060608]/80 border border-white/[0.06] px-3.5 py-2.5">
          <span className="text-xs text-zinc-300">{activeNode.detail}</span>
          <span className="font-mono text-[10px] text-[#60A5FA] shrink-0">
            {activeNode.metric}
          </span>
        </div>
      </div>
    </div>
  );
}

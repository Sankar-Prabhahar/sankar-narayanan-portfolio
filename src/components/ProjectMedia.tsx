"use client";

import { useState } from "react";
import { ProjectItem, ProjectSlug } from "@/config/projects";
import { AssetSlotFrame } from "@/components/AssetSlotFrame";

interface ProjectMediaProps {
  project: ProjectItem;
  mode?: "summary" | "case-study";
}

function KrishiMitraDiagram() {
  const [activeStep, setActiveStep] = useState(0);
  const stages = [
    {
      step: "01",
      title: "Farmer Input",
      detail: "Regional language text / voice query",
      note: "Built for low-friction phrasing in everyday regional speech.",
    },
    {
      step: "02",
      title: "Mobile Client",
      detail: "Lightweight multilingual UI",
      note: "Readable outdoor contrast and minimal round-trip overhead.",
    },
    {
      step: "03",
      title: "AI Assistance",
      detail: "OpenCV · YOLOv8 crop/soil sensing",
      note: "Rover vision and sensing become structured, actionable farm guidance.",
    },
    {
      step: "04",
      title: "Field Action",
      detail: "Localized guidance across 10+ farms",
      note: "Deployed directly with more than 50 farmers — ThinkNest, co-founded.",
    },
  ];

  return (
    <div className="border border-[#171A18]/18 bg-[#EAE8E0]/55 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
        <span className="font-mono text-[10px] tracking-[0.1em] text-[#777A73]">
          SYSTEM ARCHITECTURE · KRISHIMITRA
        </span>
        <span className="font-mono text-[10px] text-[#3155D9]">
          10+ FARMS · 50+ FARMERS
        </span>
      </div>
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((s, idx) => {
          const isSelected = activeStep === idx;
          return (
            <button
              key={s.step}
              type="button"
              onClick={() => setActiveStep(idx)}
              onMouseEnter={() => setActiveStep(idx)}
              aria-pressed={isSelected}
              className={`border p-3.5 text-left transition-colors ${
                isSelected
                  ? "border-[#3155D9] bg-[#F2F1EB]"
                  : "border-[#171A18]/14 bg-[#F2F1EB]/75 hover:border-[#171A18]/35"
              }`}
            >
              <div className="font-mono text-[10px] text-[#3155D9]">
                {s.step}
              </div>
              <div className="mt-1.5 text-[14px] font-semibold text-[#171A18]">
                {s.title}
              </div>
              <div className="mt-1 text-[12px] leading-snug text-[#5B5E58]">
                {s.detail}
              </div>
            </button>
          );
        })}
      </div>
      <p className="mt-3 font-mono text-[11px] text-[#5B5E58]">
        STAGE {stages[activeStep].step}: {stages[activeStep].note}
      </p>
    </div>
  );
}

function PinnEquationDiagram() {
  const [lambdaWeight, setLambdaWeight] = useState(0.5);

  return (
    <div className="border border-[#171A18]/18 bg-[#111918] p-5 text-[#F2F1EB] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F2F1EB]/12 pb-3">
        <span className="font-mono text-[10px] tracking-[0.1em] text-[#F2F1EB]/65">
          PHYSICS-INFORMED FORMULATION · NSRI ARCHIVE
        </span>
        <span className="font-mono text-[10px] text-[#D96C4C]">
          RESIDUAL-CONSTRAINED TRAINING
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="border border-[#F2F1EB]/12 bg-[#F2F1EB]/[0.03] p-4">
          <div className="font-mono text-[10px] tracking-[0.08em] text-[#F2F1EB]/55">
            COMPOSITE OBJECTIVE (CONCEPTUAL λ WEIGHT)
          </div>
          <p className="mt-3 font-mono text-[13px] leading-relaxed text-[#F2F1EB]">
            L = L<sub className="text-[#4B72FF]">data</sub> +{" "}
            <span className="text-[#D96C4C]">{lambdaWeight.toFixed(2)}</span>·L
            <sub className="text-[#D96C4C]">physics</sub> + L
            <sub>boundary</sub>
          </p>
          <div className="mt-3">
            <label
              htmlFor="pinn-lambda-slider"
              className="flex items-center justify-between font-mono text-[10px] text-[#F2F1EB]/60"
            >
              <span>DATA-DRIVEN</span>
              <span>PHYSICS-CONSTRAINED</span>
            </label>
            <input
              id="pinn-lambda-slider"
              type="range"
              min="0.05"
              max="1.0"
              step="0.05"
              value={lambdaWeight}
              onChange={(e) => setLambdaWeight(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-[#D96C4C]"
            />
          </div>
          <p className="mt-2 text-[12px] leading-relaxed text-[#F2F1EB]/65">
            Conceptual illustration only: higher λ increases physical-residual
            enforcement alongside sparse observations.
          </p>
        </div>

        <div className="border border-[#F2F1EB]/12 bg-[#F2F1EB]/[0.03] p-4">
          <div className="font-mono text-[10px] tracking-[0.08em] text-[#F2F1EB]/55">
            STENOSIS GEOMETRY SCHEMATIC
          </div>
          <svg
            viewBox="0 0 320 110"
            className="mt-2 h-24 w-full"
            role="img"
            aria-label="Schematic of arterial lumen narrowing representing stenosis"
          >
            <path
              d="M 10 22 C 95 22, 125 42, 160 42 C 195 42, 225 22, 310 22"
              fill="none"
              stroke="#F2F1EB"
              strokeOpacity="0.7"
              strokeWidth="1.5"
            />
            <path
              d="M 10 88 C 95 88, 125 68, 160 68 C 195 68, 225 88, 310 88"
              fill="none"
              stroke="#F2F1EB"
              strokeOpacity="0.7"
              strokeWidth="1.5"
            />
            <line
              x1="10"
              y1="55"
              x2="310"
              y2="55"
              stroke="#4B72FF"
              strokeOpacity={0.35 + lambdaWeight * 0.55}
              strokeDasharray="3 4"
              strokeWidth="1.3"
            />
            <line
              x1="160"
              y1="42"
              x2="160"
              y2="68"
              stroke="#D96C4C"
              strokeWidth="1.5"
            />
            <text x="166" y="52" fill="#D96C4C" fontSize="9" fontFamily="monospace">
              d_min
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}

const SLANG_FORMAT_SAMPLES = [
  {
    id: "sample-1",
    input: "No cap, this architecture is lowkey fire.",
    output: "Honestly, this architecture is genuinely impressive.",
    note: "Illustrative example.",
  },
  {
    id: "sample-2",
    input: "Bet, let's lock in and ship before midnight.",
    output: "Agreed, let us focus and deploy before midnight.",
    note: "Illustrative example.",
  },
  {
    id: "sample-3",
    input: "That edge case caught me lacking fr.",
    output: "That edge case caught me unprepared, truly.",
    note: "Illustrative example.",
  },
];

function GenZTranslatorWorkbench() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = SLANG_FORMAT_SAMPLES[selectedIdx];

  return (
    <div className="border border-[#171A18]/20 bg-[#F2F1EB]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-[#EAE8E0]/80 px-4 py-2.5">
        <span className="font-mono text-[10px] tracking-[0.1em] text-[#171A18]">
          GENZ TRANSLATOR · 29.7M PARAM RESEARCH TOOL
        </span>
        <span className="font-mono text-[10px] text-[#D96C4C]">
          11K+ HF DOWNLOADS
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap gap-2">
          {SLANG_FORMAT_SAMPLES.map((sample, idx) => (
            <button
              key={sample.id}
              type="button"
              aria-pressed={selectedIdx === idx}
              onClick={() => setSelectedIdx(idx)}
              className={`border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                selectedIdx === idx
                  ? "border-[#171A18] bg-[#171A18] text-[#F2F1EB]"
                  : "border-[#171A18]/20 bg-transparent text-[#5B5E58] hover:border-[#171A18]/50"
              }`}
            >
              {`Sample 0${idx + 1}`}
            </button>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="border border-hairline bg-[#EAE8E0]/45 p-3.5">
            <div className="font-mono text-[10px] tracking-[0.08em] text-[#777A73]">
              INPUT (SLANG)
            </div>
            <p className="mt-2 text-[14px] leading-relaxed text-[#171A18]">
              “{current.input}”
            </p>
          </div>
          <div className="border border-[#3155D9]/30 bg-[#3155D9]/[0.04] p-3.5">
            <div className="font-mono text-[10px] tracking-[0.08em] text-[#3155D9]">
              OUTPUT (CONVENTIONAL ENGLISH)
            </div>
            <p className="mt-2 text-[14px] leading-relaxed text-[#171A18]">
              “{current.output}”
            </p>
          </div>
        </div>

        <p className="mt-3 font-mono text-[10px] text-[#777A73]">
          {current.note}
        </p>
      </div>
    </div>
  );
}

function DivyaDristiFlow({ compact = false }: { compact?: boolean }) {
  const [activeCode, setActiveCode] = useState("01");
  const steps = [
    {
      code: "01",
      title: "Eyewear Capture",
      desc: "Wearable camera observes forward scene",
    },
    {
      code: "02",
      title: "AI Interpretation",
      desc: "Identifies surroundings & spatial cues",
    },
    {
      code: "03",
      title: "Spoken Audio",
      desc: "Concise guidance delivered via earpiece",
    },
  ];

  return (
    <div className="border border-[#171A18]/18 bg-[#EAE8E0]/55 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-2.5">
        <span className="font-mono text-[10px] tracking-[0.1em] text-[#777A73]">
          INTERACTION FLOW · 2 PROTOTYPES
        </span>
        <span className="font-mono text-[10px] text-[#3155D9]">
          HANDS-FREE AUDIO
        </span>
      </div>
      <div
        className={`mt-4 grid grid-cols-1 gap-2.5 ${
          compact ? "" : "sm:grid-cols-3 sm:gap-3"
        }`}
      >
        {steps.map((st) => {
          const active = activeCode === st.code;
          return (
            <button
              key={st.code}
              type="button"
              onClick={() => setActiveCode(st.code)}
              onMouseEnter={() => setActiveCode(st.code)}
              aria-pressed={active}
              className={`border p-3 text-left transition-colors ${
                active
                  ? "border-[#3155D9] bg-[#F2F1EB]"
                  : "border-[#171A18]/12 bg-[#F2F1EB]/75 hover:border-[#171A18]/35"
              }`}
            >
              <div className="font-mono text-[10px] text-[#3155D9]">
                {st.code}
              </div>
              <div className="mt-1 text-[13px] font-semibold text-[#171A18]">
                {st.title}
              </div>
              <div className="mt-1 text-[12px] text-[#5B5E58]">{st.desc}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function RouteOptimizerDiagram() {
  const [mode, setMode] = useState<"ml" | "usual">("ml");
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const nodes = [
    { x: 36, y: 88, label: "D1", role: "Origin (Silvassa anonymized)" },
    { x: 115, y: 38, label: "D2", role: "ML-weighted corridor node" },
    { x: 128, y: 128, label: "D3", role: "Usual route segment" },
    { x: 215, y: 52, label: "D4", role: "ML-weighted corridor node" },
    { x: 225, y: 118, label: "D5", role: "Usual route segment" },
    { x: 310, y: 42, label: "D6", role: "ML-weighted corridor node" },
    { x: 315, y: 122, label: "D7", role: "Usual route segment" },
    { x: 384, y: 85, label: "D8", role: "Destination (from 10-point test set)" },
  ];

  const activeNodeObj = nodes.find((n) => n.label === hoveredNode);

  return (
    <div className="border border-[#171A18]/18 bg-[#111918] p-5 text-[#F2F1EB]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F2F1EB]/12 pb-3">
        <span className="font-mono text-[10px] tracking-[0.1em] text-[#F2F1EB]/65">
          SILVASSA 10-DESTINATION GRAPH (ANONYMIZED)
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            aria-pressed={mode === "ml"}
            onClick={() => setMode("ml")}
            className={`border px-2.5 py-1 font-mono text-[10px] transition-colors ${
              mode === "ml"
                ? "border-[#3155D9] bg-[#3155D9] text-[#F2F1EB]"
                : "border-[#F2F1EB]/20 text-[#F2F1EB]/70"
            }`}
          >
            ML-Dijkstra (~13% faster)
          </button>
          <button
            type="button"
            aria-pressed={mode === "usual"}
            onClick={() => setMode("usual")}
            className={`border px-2.5 py-1 font-mono text-[10px] transition-colors ${
              mode === "usual"
                ? "border-[#D96C4C] bg-[#D96C4C] text-[#111918]"
                : "border-[#F2F1EB]/20 text-[#F2F1EB]/70"
            }`}
          >
            Usual Route
          </button>
        </div>
      </div>

      <svg
        viewBox="0 0 420 170"
        className="mt-4 h-40 w-full"
        role="img"
        aria-label="Anonymized graph representation comparing ML-assisted Dijkstra path and usual route"
      >
        <g stroke="#F2F1EB" strokeOpacity="0.16" strokeWidth="1">
          <line x1="36" y1="88" x2="115" y2="38" />
          <line x1="36" y1="88" x2="128" y2="128" />
          <line x1="115" y1="38" x2="215" y2="52" />
          <line x1="128" y1="128" x2="225" y2="118" />
          <line x1="115" y1="38" x2="225" y2="118" />
          <line x1="215" y1="52" x2="310" y2="42" />
          <line x1="225" y1="118" x2="315" y2="122" />
          <line x1="215" y1="52" x2="315" y2="122" />
          <line x1="310" y1="42" x2="384" y2="85" />
          <line x1="315" y1="122" x2="384" y2="85" />
        </g>

        {mode === "ml" ? (
          <polyline
            points="36,88 115,38 215,52 310,42 384,85"
            fill="none"
            stroke="#4B72FF"
            strokeWidth="2.5"
          />
        ) : (
          <polyline
            points="36,88 128,128 225,118 315,122 384,85"
            fill="none"
            stroke="#D96C4C"
            strokeWidth="2.2"
            strokeDasharray="4 4"
          />
        )}

        {nodes.map((node) => {
          const isHovered = hoveredNode === node.label;
          return (
            <g
              key={node.label}
              className="cursor-pointer"
              tabIndex={0}
              role="button"
              aria-label={`${node.label}: ${node.role}`}
              onMouseEnter={() => setHoveredNode(node.label)}
              onMouseLeave={() => setHoveredNode(null)}
              onFocus={() => setHoveredNode(node.label)}
              onBlur={() => setHoveredNode(null)}
            >
              <circle
                cx={node.x}
                cy={node.y}
                r={isHovered ? 6 : 4}
                fill={isHovered ? "#D96C4C" : "#F2F1EB"}
              />
              <text
                x={node.x - 6}
                y={node.y - 9}
                fill="#F2F1EB"
                fillOpacity={isHovered ? 1 : 0.65}
                fontSize="8"
                fontFamily="monospace"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-2 font-mono text-[10px] text-[#F2F1EB]/60">
        {activeNodeObj
          ? `${activeNodeObj.label}: ${activeNodeObj.role}`
          : "Hover graph nodes to inspect anonymized Silvassa test stops."}
      </div>
    </div>
  );
}

function EcoCleanLoop({ compact = false }: { compact?: boolean }) {
  return (
    <div className="border border-[#171A18]/18 bg-[#EAE8E0]/55 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-2.5">
        <span className="font-mono text-[10px] tracking-[0.1em] text-[#777A73]">
          6-MONTH SCHOOL TRIAL · XP LOOP
        </span>
        <span className="font-mono text-[10px] text-[#D96C4C]">
          56% TRASH REDUCTION
        </span>
      </div>
      <div
        className={`mt-4 grid grid-cols-1 gap-2.5 ${
          compact ? "" : "sm:grid-cols-3 sm:gap-4"
        }`}
      >
        <div className="border border-[#171A18]/12 bg-[#F2F1EB] p-3">
          <div className="font-mono text-[10px] text-[#777A73]">ACTION</div>
          <div className="mt-1 text-[13px] font-semibold text-[#171A18]">
            Verified Cleanup
          </div>
          <p className="mt-1 text-[12px] text-[#5B5E58]">
            250+ students log campus cleanliness tasks.
          </p>
        </div>
        <div className="border border-[#171A18]/12 bg-[#F2F1EB] p-3">
          <div className="font-mono text-[10px] text-[#3155D9]">FEEDBACK</div>
          <div className="mt-1 text-[13px] font-semibold text-[#171A18]">
            Experience Points (XP)
          </div>
          <p className="mt-1 text-[12px] text-[#5B5E58]">
            Visible progress &amp; monthly reward milestones.
          </p>
        </div>
        <div className="border border-[#171A18]/12 bg-[#F2F1EB] p-3">
          <div className="font-mono text-[10px] text-[#D96C4C]">OUTCOME</div>
          <div className="mt-1 text-[13px] font-semibold text-[#171A18]">
            56% Trash Reduction
          </div>
          <p className="mt-1 text-[12px] text-[#5B5E58]">
            Reported over the six-month trial.
          </p>
        </div>
      </div>
    </div>
  );
}

function QwenInCDiagram({ compact = false }: { compact?: boolean }) {
  const [activeStep, setActiveStep] = useState(0);
  const stages = [
    {
      step: "01",
      title: "GGUF Load",
      detail: "Weights & architecture metadata",
      note: "Loads GGUF models and detects architecture metadata before execution.",
    },
    {
      step: "02",
      title: "Attention",
      detail: "GQA + KV cache",
      note: "Grouped-query attention reuses KV state across generated tokens.",
    },
    {
      step: "03",
      title: "Kernels",
      detail: "Q6_K · AVX2 paths",
      note: "Quantized matrix–vector kernels on AVX2 paths keep the hot loop tight.",
    },
    {
      step: "04",
      title: "MoE Routing",
      detail: "Top-k expert selection",
      note: "Top-k Mixture-of-Experts routing selects expert weights per token.",
    },
  ];

  return (
    <div className="border border-[#171A18]/18 bg-[#111918] p-5 text-[#F2F1EB] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F2F1EB]/12 pb-3">
        <span className="font-mono text-[10px] tracking-[0.1em] text-[#F2F1EB]/65">
          INFERENCE PATH · QWEN-IN-C
        </span>
        <span className="font-mono text-[10px] text-[#D96C4C]">
          C · GGUF · AVX2
        </span>
      </div>
      <div
        className={`mt-5 grid grid-cols-1 gap-3 ${
          compact ? "" : "sm:grid-cols-2 lg:grid-cols-4"
        }`}
      >
        {stages.map((s, idx) => {
          const isSelected = activeStep === idx;
          return (
            <button
              key={s.step}
              type="button"
              onClick={() => setActiveStep(idx)}
              onMouseEnter={() => setActiveStep(idx)}
              aria-pressed={isSelected}
              className={`border p-3.5 text-left transition-colors ${
                isSelected
                  ? "border-[#4B72FF] bg-[#F2F1EB]/10"
                  : "border-[#F2F1EB]/15 hover:border-[#F2F1EB]/40"
              }`}
            >
              <div className="font-mono text-[10px] text-[#7D9BFF]">{s.step}</div>
              <div className="mt-1.5 text-[14px] font-semibold">{s.title}</div>
              <div className="mt-1 text-[12px] leading-snug text-[#F2F1EB]/65">
                {s.detail}
              </div>
            </button>
          );
        })}
      </div>
      <p className="mt-3 font-mono text-[11px] text-[#F2F1EB]/70">
        STAGE {stages[activeStep].step}: {stages[activeStep].note}
      </p>
    </div>
  );
}

function PhysLabDiagram({ compact = false }: { compact?: boolean }) {
  const [activeStep, setActiveStep] = useState(0);
  const stages = [
    {
      step: "01",
      title: "Experiment",
      detail: "Run the mechanics simulation",
      note: "The learner manipulates masses, forces and motion directly in the lab.",
    },
    {
      step: "02",
      title: "Engine Computes",
      detail: "Deterministic physics engine",
      note: "Simulation state comes from the engine — never from the language model.",
    },
    {
      step: "03",
      title: "Tutor Explains",
      detail: "Llama 3.1 8B tutor",
      note: "Personalized explanations and on-demand hints, pitched to the current step.",
    },
    {
      step: "04",
      title: "Feedback Loop",
      detail: "Diagnosis & guided retry",
      note: "Guided feedback diagnoses the misconception behind the error.",
    },
  ];

  return (
    <div className="border border-[#171A18]/18 bg-[#EAE8E0]/55 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
        <span className="font-mono text-[10px] tracking-[0.1em] text-[#777A73]">
          TUTOR + ENGINE · PHYSLAB
        </span>
        <span className="font-mono text-[10px] text-[#3155D9]">
          LLAMA 3.1 8B · DETERMINISTIC
        </span>
      </div>
      <div
        className={`mt-5 grid grid-cols-1 gap-3 ${
          compact ? "" : "sm:grid-cols-2 lg:grid-cols-4"
        }`}
      >
        {stages.map((s, idx) => {
          const isSelected = activeStep === idx;
          return (
            <button
              key={s.step}
              type="button"
              onClick={() => setActiveStep(idx)}
              onMouseEnter={() => setActiveStep(idx)}
              aria-pressed={isSelected}
              className={`border p-3.5 text-left transition-colors ${
                isSelected
                  ? "border-[#3155D9] bg-[#F2F1EB]"
                  : "border-[#171A18]/14 bg-[#F2F1EB]/75 hover:border-[#171A18]/35"
              }`}
            >
              <div className="font-mono text-[10px] text-[#3155D9]">{s.step}</div>
              <div className="mt-1.5 text-[14px] font-semibold text-[#171A18]">
                {s.title}
              </div>
              <div className="mt-1 text-[12px] leading-snug text-[#5B5E58]">
                {s.detail}
              </div>
            </button>
          );
        })}
      </div>
      <p className="mt-3 font-mono text-[11px] text-[#5B5E58]">
        STAGE {stages[activeStep].step}: {stages[activeStep].note}
      </p>
    </div>
  );
}

const SLUG_TO_DIAGRAM: Record<
  ProjectSlug,
  (compact: boolean) => React.ReactNode
> = {
  krishimitra: () => <KrishiMitraDiagram />,
  "pinn-research": () => <PinnEquationDiagram />,
  "genz-translator": () => <GenZTranslatorWorkbench />,
  "divya-dristi": (compact) => <DivyaDristiFlow compact={compact} />,
  "route-optimizer": () => <RouteOptimizerDiagram />,
  ecoclean: (compact) => <EcoCleanLoop compact={compact} />,
  "qwen-in-c": (compact) => <QwenInCDiagram compact={compact} />,
  physlab: (compact) => <PhysLabDiagram compact={compact} />,
};

export function ProjectMedia({ project, mode = "summary" }: ProjectMediaProps) {
  const renderDiagram = SLUG_TO_DIAGRAM[project.slug];
  const isCompact = mode === "summary" && project.featuredTier === "secondary";

  if (mode === "summary") {
    const summaryAsset =
      project.assets.find((a) => a.isAvailable) ?? project.assets[0];
    // Match the slot the asset actually renders in, so browsers don't
    // download a 100vw image into a one-third-width card.
    const summarySizes = isCompact
      ? "(max-width: 1023px) 100vw, 33vw"
      : "(max-width: 1023px) 100vw, 58vw";
    return (
      <div className="space-y-4">
        {renderDiagram(isCompact)}
        {summaryAsset && (
          <AssetSlotFrame asset={summaryAsset} sizes={summarySizes} />
        )}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {renderDiagram(false)}
      <div
        className={`grid grid-cols-1 gap-6 ${
          project.assets.length > 1 ? "md:grid-cols-2" : ""
        }`}
      >
        {project.assets.map((asset, idx) => (
          <AssetSlotFrame
            key={asset.id}
            asset={asset}
            priority={idx === 0}
            sizes={
              project.assets.length > 1
                ? "(max-width: 767px) 100vw, 50vw"
                : "100vw"
            }
          />
        ))}
      </div>
    </div>
  );
}

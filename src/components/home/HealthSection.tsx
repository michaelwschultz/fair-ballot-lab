import { motion } from "framer-motion";
import { Scale, ShieldCheck, Zap } from "lucide-react";

import { GOVERNANCE_MODES } from "./data";
import { ProgressBar } from "./ProgressBar";
import type { GovernanceModeId } from "./types";

export interface HealthSectionProps {
  activeMode: GovernanceModeId;
  setActiveMode: (mode: GovernanceModeId) => void;
}

export function HealthSection({
  activeMode,
  setActiveMode,
}: HealthSectionProps) {
  const mode = GOVERNANCE_MODES[activeMode];

  return (
    <motion.div
      key="health"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-4 lg:space-y-6"
    >
      <div className="flex flex-col gap-3 md:grid md:grid-cols-2 md:gap-4 lg:gap-5">
        <button
          type="button"
          onClick={() => setActiveMode("safe")}
          className={`flex items-center gap-4 rounded-2xl border-2 p-5 text-left transition-all sm:p-6 ${
            activeMode === "safe"
              ? "border-blue-600 bg-white shadow-md"
              : "border-transparent bg-white/50 opacity-60"
          }`}
        >
          <div
            className={`rounded-xl p-3 ${
              activeMode === "safe"
                ? "bg-blue-100 text-blue-600"
                : "bg-slate-100 text-slate-400"
            }`}
          >
            <ShieldCheck size={24} aria-hidden />
          </div>
          <div>
            <div className="text-xs font-black uppercase tracking-wider text-slate-400">
              Governance Model
            </div>
            <div className="text-sm font-bold text-slate-800 sm:text-base">
              Safe State Environment
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveMode("swing")}
          className={`flex items-center gap-4 rounded-2xl border-2 p-5 text-left transition-all sm:p-6 ${
            activeMode === "swing"
              ? "border-orange-500 bg-white shadow-md"
              : "border-transparent bg-white/50 opacity-60"
          }`}
        >
          <div
            className={`rounded-xl p-3 ${
              activeMode === "swing"
                ? "bg-orange-100 text-orange-500"
                : "bg-slate-100 text-slate-400"
            }`}
          >
            <Zap size={24} aria-hidden />
          </div>
          <div>
            <div className="text-xs font-black uppercase tracking-wider text-slate-400">
              Governance Model
            </div>
            <div className="text-sm font-bold text-slate-800 sm:text-base">
              Swing State Environment
            </div>
          </div>
        </button>
      </div>

      <motion.div
        key={activeMode}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10"
      >
        <h3 className="mb-1 text-lg font-black text-slate-800 sm:text-xl lg:text-2xl">
          {mode.title}
        </h3>
        <p className="mb-6 text-xs font-medium leading-relaxed text-slate-400 sm:text-sm lg:mb-8 lg:max-w-3xl lg:text-base">
          {mode.narrative}
        </p>

        <ProgressBar
          label="Long-term Stability"
          value={mode.metrics.stability}
          colorClassName="bg-blue-500"
        />
        <ProgressBar
          label="Accountability to Voters"
          value={mode.metrics.competition}
          colorClassName="bg-orange-500"
        />
        <ProgressBar
          label="Responsiveness"
          value={mode.metrics.responsiveness}
          colorClassName="bg-green-500"
        />
      </motion.div>

      <div className="rounded-[32px] bg-slate-900 p-6 text-white sm:p-8 lg:p-10">
        <h4 className="mb-2 flex items-center gap-2 text-xs font-bold uppercase text-blue-400 sm:text-sm">
          <Scale className="size-4 shrink-0 sm:size-[18px]" aria-hidden />{" "}
          Balancing the Scales
        </h4>
        <p className="text-sm leading-relaxed text-slate-400 sm:text-base lg:max-w-3xl lg:text-lg">
          Ranked Choice Voting moves us away from &apos;safe vs swing&apos;
          extremes. We get leaders who can plan for the long-term but must remain
          accountable to their constituents.
        </p>
      </div>
    </motion.div>
  );
}

import { motion } from "framer-motion";
import { ArrowRight, Map as MapIcon, ShieldCheck } from "lucide-react";

export interface GeographySectionProps {
  onContinueToHealth: () => void;
}

export function GeographySection({
  onContinueToHealth,
}: GeographySectionProps) {
  return (
    <motion.div
      key="geo"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-8 lg:items-stretch"
    >
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 p-6 text-center text-white sm:p-8 lg:flex lg:min-h-[280px] lg:flex-col lg:justify-center lg:p-10 lg:text-left">
        <MapIcon
          className="pointer-events-none absolute -left-4 -top-4 text-blue-500 opacity-20 sm:-left-6 sm:-top-6 lg:left-auto lg:right-0 lg:top-1/2 lg:size-48 lg:-translate-y-1/2 lg:opacity-[0.12]"
          size={120}
          aria-hidden
        />
        <h3 className="relative z-10 mb-2 text-2xl font-black sm:text-3xl lg:text-4xl">
          Safe vs. Swing
        </h3>
        <p className="relative z-10 text-sm text-slate-400 sm:text-base lg:max-w-md lg:text-lg">
          Why your zip code shouldn&apos;t determine your voice.
        </p>
      </div>

      <div className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
        <div className="mb-4 flex items-center gap-2 text-blue-600">
          <ShieldCheck className="size-6 shrink-0" aria-hidden />
          <h4 className="text-base font-bold text-slate-800 sm:text-lg">
            The &apos;Safe State&apos; Trap
          </h4>
        </div>
        <p className="mb-4 text-sm leading-relaxed text-slate-600 sm:text-base lg:mb-6 lg:flex-1 lg:text-lg lg:leading-relaxed">
          In a &apos;Safe State&apos;, one party is so dominant that the outcome
          is decided before anyone votes. This makes millions of individual votes
          mathematically irrelevant.
        </p>
        <div className="rounded-2xl bg-slate-50 p-4 sm:p-5">
          <p className="mb-2 text-xs font-bold uppercase text-slate-400">
            The Result:
          </p>
          <p className="text-[11px] leading-normal text-slate-500 sm:text-sm">
            Candidates ignore you. They don&apos;t campaign on your local issues
            because they know the state result is already locked in.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onContinueToHealth}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 py-4 font-black text-white shadow-xl transition hover:bg-blue-700 sm:py-5 sm:text-base lg:col-span-2 lg:max-w-md lg:mx-auto lg:rounded-3xl lg:py-5"
      >
        See Better Results <ArrowRight size={20} />
      </button>
    </motion.div>
  );
}

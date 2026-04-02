import { motion } from "framer-motion";

import type { ProgressBarColorClass } from "./types";

export interface ProgressBarProps {
  label: string;
  value: number;
  colorClassName: ProgressBarColorClass;
}

export function ProgressBar({
  label,
  value,
  colorClassName,
}: ProgressBarProps) {
  return (
    <div className="mb-3 md:mb-4">
      <div className="mb-1 flex justify-between text-[10px] font-bold uppercase text-slate-400 md:text-xs">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 md:h-2">
        <motion.div
          initial={false}
          animate={{ width: `${value}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
          className={`h-full ${colorClassName}`}
        />
      </div>
    </div>
  );
}

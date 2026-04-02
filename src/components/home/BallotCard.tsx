import { CANDIDATES } from "./data";
import type { BallotKind, CandidateId } from "./types";

export interface BallotCardProps {
  kind: BallotKind;
}

const RCV_DEMO_FIRST_RANK_CANDIDATE: CandidateId = "triangle";

export function BallotCard({ kind }: BallotCardProps) {
  const isRCV = kind === "rcv";
  return (
    <div
      className={`flex-1 rounded-2xl border-2 p-4 shadow-sm sm:p-5 lg:rounded-3xl lg:p-6 ${
        isRCV
          ? "border-blue-100 bg-white shadow-blue-50"
          : "border-slate-200 bg-white shadow-slate-50"
      }`}
    >
      <div
        className={`mb-4 border-b pb-2 text-center sm:mb-5 sm:pb-3 ${
          isRCV ? "border-blue-50" : "border-slate-100"
        }`}
      >
        <p
          className={`text-[9px] font-black uppercase tracking-tighter sm:text-[10px] lg:text-xs ${
            isRCV ? "text-blue-500" : "text-slate-400"
          }`}
        >
          {isRCV ? "Ranked Choice" : "Current Style"}
        </p>
        <p className="text-[10px] font-bold text-slate-800 sm:text-xs lg:text-sm">
          {isRCV ? "Rank Favorites" : "Vote for ONE"}
        </p>
      </div>
      <div className="space-y-2 sm:space-y-2.5">
        {isRCV ? (
          <>
            <div className="mb-1 grid grid-cols-4 gap-1 sm:gap-1.5">
              <div className="col-span-1" />
              <div className="text-center text-[7px] font-bold uppercase text-slate-400 sm:text-[8px] lg:text-[10px]">
                1st
              </div>
              <div className="text-center text-[7px] font-bold uppercase text-slate-400 sm:text-[8px] lg:text-[10px]">
                2nd
              </div>
              <div className="text-center text-[7px] font-bold uppercase text-slate-400 sm:text-[8px] lg:text-[10px]">
                3rd
              </div>
            </div>
            {CANDIDATES.map((c) => (
              <div
                key={c.id}
                className="grid grid-cols-4 items-center gap-1 sm:gap-1.5"
              >
                <span className="truncate text-[8px] font-bold text-slate-600 sm:text-[9px] lg:text-xs">
                  {c.name}
                </span>
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`mx-auto h-3.5 w-3.5 rounded border sm:h-4 sm:w-4 lg:h-[18px] lg:w-[18px] ${
                      c.id === RCV_DEMO_FIRST_RANK_CANDIDATE && i === 1
                        ? "border-blue-500 bg-blue-500"
                        : "border-slate-200"
                    }`}
                  />
                ))}
              </div>
            ))}
          </>
        ) : (
          CANDIDATES.map((c) => (
            <div key={c.id} className="flex items-center gap-2 py-1 sm:gap-2.5 sm:py-1.5">
              <div className="h-4 w-4 shrink-0 rounded-full border border-slate-300 sm:h-[18px] sm:w-[18px]" />
              <span className="text-[9px] font-medium text-slate-600 sm:text-[10px] lg:text-xs">
                {c.name}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

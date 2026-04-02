import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { BallotCard } from "./BallotCard";
import { CANDIDATES, VOTER_COUNT, WINNER_VOTE_TOTAL } from "./data";
import type { Dispatch, SetStateAction } from "react";

import type { CandidateId, LogicStepIndex, VoteCounts } from "./types";

export interface LogicWalkthroughProps {
  logicStep: LogicStepIndex;
  setLogicStep: Dispatch<SetStateAction<LogicStepIndex>>;
  currentVotes: VoteCounts;
  onGoToGeography: () => void;
}

const LOGIC_STEPS: readonly LogicStepIndex[] = [0, 1, 2];

const ELIMINATED_CANDIDATE_ID: CandidateId = "triangle";

export function LogicWalkthrough({
  logicStep,
  setLogicStep,
  currentVotes,
  onGoToGeography,
}: LogicWalkthroughProps) {
  return (
    <motion.div
      key="logic-walkthrough"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col gap-6 lg:gap-8"
    >
      {/* First in the walkthrough so position is stable as step content grows. */}
      <div className="grid shrink-0 grid-cols-2 gap-3 sm:gap-4 lg:mx-auto lg:max-w-2xl">
        {logicStep > 0 ? (
          <button
            type="button"
            onClick={() => setLogicStep((logicStep - 1) as LogicStepIndex)}
            className="flex min-h-13 w-full min-w-0 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-2 py-4 font-bold transition hover:bg-slate-50 sm:min-h-14 sm:text-base lg:rounded-3xl lg:px-3 lg:py-5"
          >
            <ChevronLeft className="size-5 shrink-0" /> Back
          </button>
        ) : (
          <div className="min-h-13 sm:min-h-14" aria-hidden />
        )}
        {logicStep < 2 ? (
          <button
            type="button"
            onClick={() => setLogicStep((logicStep + 1) as LogicStepIndex)}
            className="flex min-h-13 w-full min-w-0 items-center justify-center gap-2 rounded-2xl bg-blue-600 px-3 py-4 text-center font-black text-white shadow-xl transition hover:bg-blue-700 sm:min-h-14 sm:text-base lg:rounded-3xl lg:py-5"
          >
            <span className="whitespace-nowrap">Next Step</span>
            <ChevronRight className="size-5 shrink-0" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onGoToGeography}
            className="flex min-h-13 w-full min-w-0 items-center justify-center gap-2 rounded-2xl bg-slate-900 px-2 py-4 text-center text-sm font-black text-white shadow-xl transition hover:bg-slate-800 sm:min-h-14 sm:px-3 sm:text-base lg:rounded-3xl lg:py-5"
          >
            <span className="text-balance leading-snug">
              Where current voting fails
            </span>
            <ArrowRight className="size-5 shrink-0" />
          </button>
        )}
      </div>

      <div className="flex shrink-0 items-center justify-between px-2 sm:px-4 lg:mx-auto lg:max-w-2xl">
        {LOGIC_STEPS.map((s) => (
          <div key={s} className="flex flex-1 items-center">
            <div
              className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-black sm:h-7 sm:w-7 sm:text-xs lg:h-9 lg:w-9 lg:text-sm ${
                logicStep >= s
                  ? "bg-blue-600 text-white"
                  : "bg-slate-200 text-slate-400"
              }`}
            >
              {s + 1}
            </div>
            {s < 2 && (
              <div
                className={`mx-2 h-1 flex-1 rounded sm:mx-3 lg:mx-4 lg:h-1.5 ${
                  logicStep > s ? "bg-blue-600" : "bg-slate-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <div
        className="min-w-0 shrink-0"
        role="region"
        aria-label="How ranked choice voting works"
      >
        {logicStep === 0 && (
          <motion.div
            initial={false}
            animate={{ opacity: 1 }}
            className="space-y-6 lg:space-y-8"
          >
            <div className="text-center">
              <h2 className="mb-2 text-xl font-black sm:text-2xl lg:text-3xl">
                Step 1: The Ballot
              </h2>
              <p className="text-sm text-slate-500 sm:text-base">
                How do voters express themselves?
              </p>
            </div>
            <div className="flex gap-3 sm:gap-5 lg:mx-auto lg:max-w-4xl lg:gap-8">
              <BallotCard kind="plurality" />
              <BallotCard kind="rcv" />
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 lg:p-8">
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base lg:mx-auto lg:max-w-3xl lg:text-lg lg:leading-relaxed">
                Currently, you can only pick <b>one</b> person. In{" "}
                <b>Ranked Choice Voting</b>, you list candidates in order (1st,
                2nd, 3rd). This simple change captures your backup plans if your
                favorite doesn&apos;t win.
              </p>
            </div>
          </motion.div>
        )}

        {logicStep === 1 && (
          <motion.div
            initial={false}
            animate={{ opacity: 1 }}
            className="space-y-6 lg:space-y-8"
          >
            <div className="text-center">
              <h2 className="mb-2 text-xl font-black sm:text-2xl lg:text-3xl">
                Step 2: The First Count
              </h2>
              <p className="text-sm text-slate-500 sm:text-base">
                {VOTER_COUNT} voters cast their 1st choice votes.
              </p>
            </div>
            <div className="space-y-3 md:grid md:grid-cols-3 md:gap-4 md:space-y-0 lg:gap-6">
              {CANDIDATES.map((c) => {
                const count = currentVotes[c.id];
                return (
                  <div
                    key={c.id}
                    className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5"
                  >
                    <div className="mb-2 flex items-center justify-between text-sm font-bold sm:text-base">
                      <div className="flex items-center gap-2">
                        <div
                          className="flex h-6 w-6 items-center justify-center rounded text-white"
                          style={{ backgroundColor: c.color }}
                        >
                          {c.icon}
                        </div>
                        {c.name}
                      </div>
                      <span>{count} votes</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 md:h-2">
                      <div
                        className="h-full"
                        style={{
                          width: `${(count / VOTER_COUNT) * 100}%`,
                          backgroundColor: c.color,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="rounded-3xl border border-amber-100 bg-amber-50 p-5 text-sm leading-relaxed text-amber-900 sm:p-6 sm:text-base lg:p-8">
              <b>The Problem:</b> No one has a majority (over 50%). Traditional
              and Reformist are tied. In our current system, this often leads to
              messy runoffs or &quot;luck of the draw.&quot;
            </div>
          </motion.div>
        )}

        {logicStep === 2 && (
          <motion.div
            initial={false}
            animate={{ opacity: 1 }}
            className="space-y-6 lg:space-y-8"
          >
            <div className="text-center">
              <h2 className="mb-2 text-xl font-black sm:text-2xl lg:text-3xl">
                Step 3: The Result
              </h2>
              <p className="text-sm text-slate-500 sm:text-base">
                How Ranked Choice finds the winner.
              </p>
            </div>
            <div className="space-y-3 md:grid md:grid-cols-3 md:gap-4 md:space-y-0 lg:gap-6">
              {CANDIDATES.map((c) => {
                const votes = currentVotes[c.id];
                const isWinner = votes === WINNER_VOTE_TOTAL;
                const isEliminated = c.id === ELIMINATED_CANDIDATE_ID;
                return (
                  <div
                    key={c.id}
                    className={`rounded-2xl border-2 p-4 transition-all sm:p-5 ${
                      isWinner
                        ? "border-yellow-400 bg-white shadow-lg ring-2 ring-yellow-100"
                        : isEliminated
                          ? "border-slate-100 bg-white opacity-30 grayscale"
                          : "border-transparent bg-white"
                    }`}
                  >
                    <div className="mb-1 flex items-center justify-between text-sm font-bold sm:text-base">
                      <div className="flex items-center gap-2">
                        {c.name} {isWinner ? "🏆" : null}
                      </div>
                      <span>{votes} votes</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 md:h-2">
                      <motion.div
                        initial={false}
                        animate={{ width: `${(votes / VOTER_COUNT) * 100}%` }}
                        transition={{
                          type: "spring",
                          stiffness: 120,
                          damping: 20,
                        }}
                        className="h-full"
                        style={{ backgroundColor: c.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="rounded-3xl bg-blue-600 p-5 text-white shadow-lg sm:p-6 lg:p-8">
              <h4 className="mb-2 flex items-center gap-2 text-xs font-black uppercase sm:text-sm">
                <CheckCircle2 className="size-3.5 shrink-0 sm:size-4" /> Why this
                is better
              </h4>
              <p className="text-sm leading-relaxed opacity-90 sm:text-base lg:max-w-3xl lg:text-lg">
                The Independent candidate was eliminated, but their voters&apos;
                2nd choices were counted. 2 went to Reformist, 1 to Traditional.
                Every voter&apos;s preference mattered, and we found a winner
                with <b>true majority support (60%)</b>.
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

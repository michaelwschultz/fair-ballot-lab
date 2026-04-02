import { AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";

import { GeographySection } from "./GeographySection";
import { HealthSection } from "./HealthSection";
import { HomeBranding } from "./HomeBranding";
import { HomeResources } from "./HomeResources";
import { HomeTabNav } from "./HomeTabNav";
import { LogicWalkthrough } from "./LogicWalkthrough";
import type { GovernanceModeId, HomeTabId, LogicStepIndex, VoteCounts } from "./types";

const INITIAL_VOTES: VoteCounts = {
  circle: 4,
  square: 4,
  triangle: 3,
};

const FINAL_VOTES: VoteCounts = {
  circle: 5,
  square: 6,
  triangle: 0,
};

function votesForLogicStep(logicStep: LogicStepIndex): VoteCounts {
  return logicStep === 2 ? FINAL_VOTES : INITIAL_VOTES;
}

export function HomePage() {
  const [tab, setTab] = useState<HomeTabId>("logic");
  const [logicStep, setLogicStep] = useState<LogicStepIndex>(0);
  const [activeMode, setActiveMode] = useState<GovernanceModeId>("safe");

  const currentVotes = useMemo(
    () => votesForLogicStep(logicStep),
    [logicStep],
  );

  function handleTabChange(next: HomeTabId) {
    setTab(next);
    setLogicStep(0);
  }

  function handleReset() {
    setTab("logic");
    setLogicStep(0);
  }

  function handleGoToGeography() {
    setTab("geography");
    setLogicStep(0);
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-slate-50 pb-8 font-sans text-slate-900 sm:pb-10 lg:pb-12">
      <div className="mx-auto w-full max-w-md px-4 pt-8 sm:px-6 sm:pt-10 lg:max-w-5xl lg:px-10 lg:pt-12 xl:max-w-6xl xl:px-12">
        <HomeBranding />
        <HomeTabNav tab={tab} onTabChange={handleTabChange} />

        <AnimatePresence mode="wait">
          {tab === "logic" && (
            <LogicWalkthrough
              logicStep={logicStep}
              setLogicStep={setLogicStep}
              currentVotes={currentVotes}
              onGoToGeography={handleGoToGeography}
            />
          )}
          {tab === "geography" && (
            <GeographySection
              onContinueToHealth={() => setTab("health")}
            />
          )}
          {tab === "health" && (
            <HealthSection
              activeMode={activeMode}
              setActiveMode={setActiveMode}
            />
          )}
        </AnimatePresence>

        <HomeResources onReset={handleReset} />
      </div>
    </div>
  );
}

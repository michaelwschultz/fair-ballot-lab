import type { LucideIcon } from "lucide-react";

export type CandidateId = "circle" | "square" | "triangle";

export type BallotKind = "plurality" | "rcv";

export type HomeTabId = "logic" | "geography" | "health";

/** Step index inside the “How it Works” walkthrough (ballots → first count → result). */
export type LogicStepIndex = 0 | 1 | 2;

export type GovernanceModeId = "safe" | "swing";

export interface Candidate {
  id: CandidateId;
  name: string;
  color: string;
  icon: string;
}

export interface GovernanceMetrics {
  stability: number;
  competition: number;
  responsiveness: number;
}

export interface GovernanceMode {
  title: string;
  metrics: GovernanceMetrics;
  narrative: string;
}

export type VoteCounts = Record<CandidateId, number>;

export type ProgressBarColorClass =
  | "bg-blue-500"
  | "bg-orange-500"
  | "bg-green-500";

export interface HomeTabNavItem {
  id: HomeTabId;
  label: string;
  icon: LucideIcon;
}

export interface ResourceLink {
  href: string;
  title: string;
  description: string;
}

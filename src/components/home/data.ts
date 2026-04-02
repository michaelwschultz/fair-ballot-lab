import { Activity, Map as MapIcon, Users } from "lucide-react";

import type {
  Candidate,
  GovernanceMode,
  GovernanceModeId,
  HomeTabNavItem,
  ResourceLink,
} from "./types";

export const VOTER_COUNT = 11;

export const WINNER_VOTE_TOTAL = 6;

export const CANDIDATES = [
  { id: "circle", name: "Traditional", color: "#3b82f6", icon: "●" },
  { id: "square", name: "Reformist", color: "#10b981", icon: "■" },
  { id: "triangle", name: "Independent", color: "#f59e0b", icon: "▲" },
] as const satisfies readonly Candidate[];

export const GOVERNANCE_MODES: Record<GovernanceModeId, GovernanceMode> = {
  safe: {
    title: "The 'Safe' State",
    metrics: { stability: 95, competition: 15, responsiveness: 30 },
    narrative:
      "In safe states, the same party stays in power for decades. While things are stable, leaders often stop listening to new ideas because they don't fear losing.",
  },
  swing: {
    title: "The 'Swing' State",
    metrics: { stability: 25, competition: 98, responsiveness: 85 },
    narrative:
      "In swing states, every vote counts, but policies flip-flop every 4 years. This 'whiplash' makes it hard to solve big, long-term problems.",
  },
};

export const HOME_TAB_NAV_ITEMS: readonly HomeTabNavItem[] = [
  { id: "logic", label: "How it Works", icon: Users },
  { id: "geography", label: "Where it Fails", icon: MapIcon },
  { id: "health", label: "Better Results", icon: Activity },
];

export const RESOURCE_LINKS: readonly ResourceLink[] = [
  {
    href: "https://fairvote.org",
    title: "FairVote.org",
    description:
      "National advocacy group for Ranked Choice Voting in the US.",
  },
  {
    href: "https://www.portland.gov/charter-commission",
    title: "Portland City Charter",
    description:
      "In 2024, Portland adopted RCV for better city-wide representation.",
  },
  {
    href: "https://www.cambridgema.gov/Departments/ElectionCommission",
    title: "Cambridge, MA Elections",
    description: "Successfully using ranked voting in the US since 1941.",
  },
];

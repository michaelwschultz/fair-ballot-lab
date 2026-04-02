import { Link } from "@tanstack/react-router";

import ThemeToggle from "./ThemeToggle";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-0 shrink-0 border-t border-slate-200 bg-slate-50 px-4 pb-12 pt-10 text-slate-600 sm:px-6 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-400 lg:px-10">
      <div className="page-wrap mx-auto flex w-full max-w-3xl flex-col gap-8 lg:max-w-5xl xl:max-w-6xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="m-0 text-base font-black tracking-tight text-slate-900 dark:text-slate-100">
              FAIR<span className="text-blue-600 dark:text-blue-400">BALLOT</span>
              <span className="ml-1 font-light text-slate-400 dark:text-slate-500">
                LAB
              </span>
            </p>
            <p className="mt-1 m-0 max-w-sm text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              A visual guide to voter reform—how ranked choice voting works and why
              it matters.
            </p>
          </div>
          <nav
            aria-label="Footer"
            className="flex flex-col gap-3 text-sm font-semibold sm:items-end"
          >
            <Link
              to="/"
              className="nav-link"
              activeProps={{ className: "nav-link is-active" }}
            >
              Home
            </Link>
            <a
              href="https://fairvote.org"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
            >
              FairVote.org
            </a>
          </nav>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row dark:border-slate-700">
          <p className="m-0 text-center text-xs text-slate-500 sm:text-left dark:text-slate-500">
            &copy; {year} Fair Ballot Lab. Educational use.
          </p>
          <ThemeToggle />
        </div>
      </div>
    </footer>
  );
}

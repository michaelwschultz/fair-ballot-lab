import { BookOpen, ExternalLink, RotateCcw } from "lucide-react";

import { RESOURCE_LINKS } from "./data";

export interface HomeResourcesProps {
  onReset: () => void;
}

export function HomeResources({ onReset }: HomeResourcesProps) {
  return (
    <footer className="mt-12 space-y-8 lg:mt-16">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
        <h4 className="mb-4 flex items-center gap-2 text-xs font-black uppercase text-slate-400 sm:mb-6 sm:text-sm">
          <BookOpen className="size-3.5 shrink-0 sm:size-4" aria-hidden />
          Resources & Further Reading
        </h4>
        <ul className="space-y-4 md:grid md:grid-cols-3 md:gap-6 md:space-y-0 lg:gap-8">
          {RESOURCE_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-start gap-3 rounded-2xl border border-transparent p-3 transition-colors hover:border-slate-100 hover:bg-slate-50/80 md:flex-col md:gap-4 md:p-4"
              >
                <div className="rounded-lg bg-slate-50 p-2 transition-colors group-hover:bg-blue-50">
                  <ExternalLink
                    className="size-3.5 text-slate-400 transition-colors group-hover:text-blue-600 sm:size-4"
                    aria-hidden
                  />
                </div>
                <div>
                  <p className="text-sm font-bold transition-colors group-hover:text-blue-600 sm:text-base">
                    {link.title}
                  </p>
                  <p className="text-[11px] leading-tight text-slate-500 sm:text-xs sm:leading-snug lg:text-sm">
                    {link.description}
                  </p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="text-center">
        <button
          type="button"
          onClick={onReset}
          className="mx-auto flex items-center justify-center gap-2 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400 transition hover:text-slate-600 sm:text-xs"
        >
          <RotateCcw size={12} aria-hidden />
          Reset Experience
        </button>
      </div>
    </footer>
  );
}

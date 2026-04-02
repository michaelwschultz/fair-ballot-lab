import { HOME_TAB_NAV_ITEMS } from "./data";
import type { HomeTabId } from "./types";

export interface HomeTabNavProps {
  tab: HomeTabId;
  onTabChange: (tab: HomeTabId) => void;
}

export function HomeTabNav({ tab, onTabChange }: HomeTabNavProps) {
  return (
    <nav className="sticky top-4 z-50 mb-8 flex rounded-2xl border border-slate-200 bg-white p-1 shadow-lg sm:p-1.5 lg:top-6 lg:mb-10 lg:rounded-3xl lg:p-2">
      {HOME_TAB_NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = tab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onTabChange(item.id)}
            className={`flex flex-1 flex-col items-center rounded-xl py-2.5 transition-all md:flex-row md:justify-center md:gap-2.5 md:py-3.5 md:px-3 lg:gap-3 lg:rounded-2xl lg:py-4 ${
              isActive
                ? "bg-blue-600 text-white shadow-md"
                : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
            }`}
          >
            <Icon
              className="size-5 shrink-0 lg:size-6"
              strokeWidth={2}
              aria-hidden
            />
            <span className="mt-1 text-center text-[10px] font-black uppercase tracking-tighter md:mt-0 md:text-xs lg:text-sm">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

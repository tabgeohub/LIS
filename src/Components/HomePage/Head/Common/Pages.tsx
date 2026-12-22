import { useAuth } from "hooks/zustand/ui";
import { pages } from "../constants";
import Users from "../Users";
import Search from "../Search";
import { usePageSelection } from "./usePageSelection";
import { classNames } from "helpers/dom/classNames";
import { nextPageIndex } from "./pageTabKeyboard";

export default function Pages() {
  const { user } = useAuth();
  const { selectedPage, selectPage } = usePageSelection();
  const canSelectPage = user.user_id !== 0 && user.role !== undefined;
  const selectedIndex = Math.max(
    0,
    pages.findIndex((tab) => tab.value === selectedPage)
  );

  return (
    <div className="lis-page-header flex h-11 w-full items-center justify-between border-b border-shell-border bg-white">
      <div
        className="flex min-w-0 items-stretch gap-x-1 overflow-x-auto px-2"
        role="tablist"
        aria-label="Hoofdnavigatie"
        onKeyDown={(event) => {
          if (!canSelectPage) return;
          const next = nextPageIndex(selectedIndex, event.key, pages.length);
          if (next == null) return;
          event.preventDefault();
          const tab = pages[next];
          selectPage(tab.value, tab.label);
          document.getElementById(`lis-page-tab-${tab.value}`)?.focus();
        }}
      >
        {pages.map((tab) => {
          const isActive = canSelectPage && selectedPage === tab.value;

          return (
            <button
              type="button"
              role="tab"
              id={`lis-page-tab-${tab.value}`}
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              aria-controls="lis-ribbon"
              disabled={!canSelectPage}
              key={tab.value}
              onClick={() => selectPage(tab.value, tab.label)}
              className={classNames(
                "relative inline-flex h-11 shrink-0 items-center border-b-2 px-2 lg:px-4 text-sm font-medium leading-5 transition-colors duration-[120ms] motion-reduce:transition-none",
                "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0D2E73]",
                "disabled:cursor-not-allowed disabled:text-shell-disabled",
                isActive
                  ? "border-primary bg-shell-selected font-semibold text-shell-selected-text"
                  : "border-transparent text-shell-caption hover:bg-shell-ribbon"
              )}
            >
              {tab.new && (
                <span className="pointer-events-none absolute -top-1.5 right-0 z-10 rounded-full bg-primary px-1.5 py-px text-[8px] font-bold uppercase leading-tight text-white">
                  new
                </span>
              )}
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="flex shrink-0 items-center gap-x-3 px-2 py-1.5">
        <Search />
        <Users />
      </div>
    </div>
  );
}

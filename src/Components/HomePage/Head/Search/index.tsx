import { useOpeSideBarState } from "hooks/zustand/ui";
import { useSearchKeyword } from "hooks/zustand/ui";
import { useSelectedBottomTabState } from "hooks/zustand/ui";
import { useOpenSearchedTab } from "hooks/zustand/ui";
import useLogAction from "hooks/useLogAction";
import { FiSearch } from "react-icons/fi";
import type { FormEvent } from "react";

export default function Search() {
  const logAction = useLogAction();

  const { searchKeyword, setSearchKeyword } = useSearchKeyword();
  const { setSelectedBottomTab } = useSelectedBottomTabState();
  const { setOpenSideBar } = useOpeSideBarState();
  const { setOpenSearchedTab } = useOpenSearchedTab();

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    setSelectedBottomTab("searched");
    setOpenSideBar(true);
    setOpenSearchedTab(true);

    logAction({
      message: "User clicked 'Search' button",
      newData: {
        searchKeyword: searchKeyword,
      },
    });
  }

  return (
    <form onSubmit={handleSearch} className="w-48 min-w-0 max-w-sm">
      <div className="relative w-full max-w-sm">
        <label htmlFor="lis-header-search" className="sr-only">
          Zoeken
        </label>
        <input
          id="lis-header-search"
          type="text"
          placeholder="Zoeken..."
          className="w-full rounded-control border border-shell-border bg-white py-1.5 pl-3 pr-10 text-sm text-shell-text placeholder:text-shell-caption transition-colors duration-[140ms] motion-reduce:transition-none hover:border-primary hover:bg-shell-hover focus:border-primary focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#0D2E73]"
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
        />

        <button
          type="submit"
          aria-label="Zoeken"
          className="absolute right-1.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-control text-shell-label transition-colors duration-[140ms] motion-reduce:transition-none hover:bg-shell-hover hover:text-shell-selected-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D2E73]"
        >
          <FiSearch className="size-4" aria-hidden />
        </button>
      </div>
    </form>
  );
}

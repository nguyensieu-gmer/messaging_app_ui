import { Search, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export function SearchBar({ setSearchedUsers, setIsSearch }) {
  const [search, setSearch] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const searchRef = useRef(null);
  const urlApi = import.meta.env.VITE_API_URL || "?";

  useEffect(() => {
    const keyword = search.trim();

    if (keyword === "") {
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`${urlApi}/api/user/search`, {
          method: "post",
          credentials: "include",
          signal: controller.signal,
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            search: keyword,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || "Fail to search user");
        }
        setSearchedUsers(data.users);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search, urlApi, setSearchedUsers]);

  return (
    <div className="px-3 py-3">
      <div
        className={`flex items-center gap-3 h-11 px-3 rounded-xl bg-[#f1f1f1] transition-colors ${
          isFocused ? "bg-[#ededed]" : ""
        }`}
      >
        {/* Search icon */}
        <Search
          size={23}
          strokeWidth={1.7}
          className="text-gray-400 shrink-0"
        />

        {/* Input */}
        <input
          ref={searchRef}
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onFocus={() => {
            (setIsFocused(true), setIsSearch(true));
          }}
          onBlur={() => {
            (setIsFocused(false), setIsSearch(false), setSearchedUsers([]));
          }}
          placeholder="Search"
          className="flex-1 min-w-0 bg-transparent text-[15px] text-gray-800 placeholder:text-gray-400 outline-none border-none"
        />

        {/* Clear button */}
        {isFocused && (
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              setSearch("");
              searchRef.current?.blur();
            }}
            className="shrink-0 w-6 h-6 rounded-full bg-[#a6a6a6] hover:bg-[#888888] flex items-center justify-center transition-colors"
            aria-label="Clear search"
          >
            <X size={15} strokeWidth={2.5} className="text-white" />
          </button>
        )}
      </div>
    </div>
  );
}

export function SearchItem({ searchedUser, onClick }) {
  return (
    <button
      type="button"
      onClick={() => onClick(searchedUser)}
      className="w-full border-b-2 border-gray-100 flex items-center gap-3 px-3 py-3 text-left hover:bg-gray-50 transition"
    >
      {/* Avatar */}
      <div className="w-12 h-12 shrink-0 rounded-full bg-blue-500 flex items-center justify-center text-white text-lg font-semibold">
        {searchedUser.name?.[0]?.toUpperCase() || "?"}
      </div>

      {/* User information */}
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-gray-800 truncate text-sm">
          {searchedUser.email}
        </h3>

        <p className="text-sm text-gray-500 truncate mt-1">
          @{searchedUser.name}
        </p>
      </div>
    </button>
  );
}

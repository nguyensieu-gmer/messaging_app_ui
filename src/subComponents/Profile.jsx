import { Outlet, useOutletContext } from "react-router";

export function Profile() {
  const { user, setUser } = useOutletContext();

  return (
    <div className="flex-1 min-w-0 h-full bg-[#f4f6f8] overflow-y-auto">
      {/* Header */}
      <div className="h-16 bg-white border-b border-gray-200 px-6 flex items-center">
        <h1 className="text-lg font-semibold text-gray-800">Profile</h1>
      </div>

      <Outlet context={{ user, setUser }} />
    </div>
  );
}

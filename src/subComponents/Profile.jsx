import { ChevronLeft } from "lucide-react";
import { Outlet, useNavigate, useOutletContext } from "react-router";

export function Profile() {
  const { user, setUser } = useOutletContext();
  const navigate = useNavigate();

  return (
    <div className="flex-1 min-w-0 h-full bg-[#f4f6f8] overflow-y-auto">
      {/* Header */}
      <div className="h-16 bg-white border-b border-gray-200 px-6 flex items-center">
        <button
          type="button"
          onClick={() => {
            navigate("/");
          }}
          className="w-10 h-10 shrink-0 rounded-full bg-blue-100 hover:bg-blue-200 flex items-center justify-center transition-colors"
        >
          <ChevronLeft size={20} className="text-blue-600" />
        </button>
        <h1 className="text-lg font-semibold text-gray-800 ml-5">Profile</h1>
      </div>

      <Outlet context={{ user, setUser }} />
    </div>
  );
}

import { ChevronRight, LogOut, Mail, UserRound } from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate, useOutletContext } from "react-router";

export function Profile() {
  const { user, setUser } = useOutletContext();
  const urlApi = import.meta.env.VITE_API_URL || "?";
  const navigate = useNavigate();

  const handleLogOut = async () => {
    try {
      const res = await fetch(`${urlApi}/api/auth/log-out`, {
        method: "post",
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Fail to log out. Please Try again.");
      }
      setUser(null);
      navigate("/log-in");
    } catch (error) {
      toast.error(error.message || "Fail to log out. Please Try again.");
      console.log(error);
    }
  };
  return (
    <div className="flex-1 min-w-0 h-full bg-[#f4f6f8] overflow-y-auto">
      {/* Header */}
      <div className="h-[64px] bg-white border-b border-gray-200 px-6 flex items-center">
        <h1 className="text-lg font-semibold text-gray-800">Profile</h1>
      </div>

      <div className="max-w-[600px] mx-auto px-5 py-8">
        {/* Profile card */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {/* Avatar section */}
          <div className="flex flex-col items-center py-8 border-b border-gray-100">
            <div className="w-24 h-24 rounded-full bg-[#3390ec] flex items-center justify-center text-white text-4xl font-semibold shadow-sm">
              {user?.name?.[0]?.toUpperCase() || "?"}
            </div>

            <h2 className="mt-4 text-xl font-semibold text-gray-800">
              {user?.name || "Unknown user"}
            </h2>

            <p className="text-sm text-gray-400 mt-1">
              {user?.email || "No email"}
            </p>

            <span className="mt-3 text-xs text-[#3390ec] bg-blue-50 px-3 py-1 rounded-full">
              My account
            </span>
          </div>

          {/* Account information */}
          <div className="p-2">
            <p className="px-4 pt-3 pb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Account information
            </p>

            {/* Username */}
            <div className="flex items-center gap-4 px-4 py-4 hover:bg-gray-50 rounded-lg transition cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                <UserRound size={20} className="text-[#3390ec]" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-800 font-medium">Username</p>
                <p className="text-sm text-gray-400 truncate">
                  {user?.name || "Not provided"}
                </p>
              </div>

              <ChevronRight size={18} className="text-gray-300" />
            </div>

            {/* Email */}
            <div className="flex items-center gap-4 px-4 py-4 hover:bg-gray-50 rounded-lg transition cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                <Mail size={20} className="text-[#3390ec]" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-800 font-medium">Email</p>
                <p className="text-sm text-gray-400 truncate">
                  {user?.email || "Not provided"}
                </p>
              </div>

              <ChevronRight size={18} className="text-gray-300" />
            </div>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogOut}
          type="button"
          className="w-full mt-4 bg-white rounded-xl shadow-sm px-5 py-4 flex items-center gap-4 hover:bg-red-50 transition group"
        >
          <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
            <LogOut size={20} className="text-red-500" />
          </div>

          <span className="flex-1 text-left text-sm font-medium text-red-500">
            Log out
          </span>

          <ChevronRight
            size={18}
            className="text-gray-300 group-hover:text-red-400"
          />
        </button>
      </div>
    </div>
  );
}

import { ChevronLeft } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { useOutletContext, Link, useNavigate } from "react-router";

export function UserEmailChange() {
  const { user, setUser } = useOutletContext();
  const [userEmail, setUserEmail] = useState(user ? user.email : "");
  const urlApi = import.meta.env.VITE_API_URL || "?";
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (userEmail === "" || userEmail === user.email) {
      toast("Useremail have not change.");
      return navigate("/profile");
    }
    try {
      const res = await fetch(`${urlApi}/api/user/email`, {
        method: "post",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userEmail,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(
          data.message || "Fail to update email. Please try again.",
        );
      }
      setUser(data.user);
      navigate("/profile");
    } catch (error) {
      toast.error(error.message || "Fail to update email. Please try again.");
      console.error(error);
    }
  };
  return (
    <div className="min-h-screen bg-[#f4f4f5]">
      {/* Navbar */}
      <div className="flex items-center justify-between bg-white px-4 py-3 border-b border-gray-100">
        <Link
          to="/profile"
          className="flex items-center gap-1 text-[#229ED9] font-medium"
        >
          <ChevronLeft size={22} />
          Back
        </Link>

        <h1 className="text-lg font-semibold text-gray-900">Email</h1>

        <button
          type="submit"
          form="email-form"
          className="text-[#229ED9] font-semibold hover:opacity-70 transition"
        >
          Done
        </button>
      </div>

      {/* Form */}
      <div className="px-4 py-5">
        <form onSubmit={handleSubmit} id="email-form" className="space-y-3">
          <div className="bg-white rounded-xl px-4 py-3 shadow-sm">
            <input
              id="email"
              type="email"
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
              placeholder="Enter your email"
              autoComplete="email"
              className="w-full outline-none text-[16px] text-gray-900 placeholder:text-gray-400"
            />
          </div>

          <p className="text-xs text-gray-500 px-1">
            Your email address is used to identify your account and recover
            access to it.
          </p>
        </form>
      </div>
    </div>
  );
}

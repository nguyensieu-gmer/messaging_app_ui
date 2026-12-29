import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate, useOutletContext } from "react-router";

export function SignUp() {
  const { setUser } = useOutletContext();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [messages, setMessages] = useState([]);
  const apiUrl = import.meta.env.VITE_API_URL || "?";
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMessages([
        { msg: "Confirm password need to same with password field." },
      ]);
      toast.error("Bad request!");
      return;
    }
    try {
      const res = await fetch(`${apiUrl}/api/auth/sign-up`, {
        method: "post",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          confirm_password: confirmPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.errors) setMessages(data.errors);
        throw new Error(data.message || "Fail to sign up");
      }
      setUser(data.user);
      setMessages([]);
      toast.success("Sign up successful");
      navigate("/", { replace: true });
    } catch (error) {
      if (error.name !== "AbortError") {
        toast.error(error.message);
      }
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-gray-50 to-gray-200 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-gradient-to-br from-[#FFAA85] to-[#B3315F] p-8 text-white shadow-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white">Create Account</h1>
          <p className="mt-2 text-sm text-white/80">
            Create your account to start chatting
          </p>
        </div>

        {messages.length > 0 && (
          <ul className="mb-5 space-y-2">
            {messages.map((message, index) => (
              <li
                key={`${message.path}-${index}`}
                className="rounded-lg bg-[#FA8072] px-4 py-2 text-sm font-medium text-white shadow-sm"
              >
                • {message.msg}
              </li>
            ))}
          </ul>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-white"
            >
              Email <span className="text-white">*</span>
            </label>
            <input
              type="email"
              name="email"
              id="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              placeholder="example@email.com"
              className="w-full rounded-lg border border-white/30 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:ring-2 focus:ring-white/50"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-white"
            >
              Password <span className="text-white">*</span>
            </label>
            <input
              type="password"
              name="password"
              id="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              placeholder="Enter your password"
              className="w-full rounded-lg border border-white/30 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:ring-2 focus:ring-white/50"
            />
          </div>

          <div>
            <label
              htmlFor="confirmpassword"
              className="mb-2 block text-sm font-medium text-white"
            >
              Confirm password <span className="text-white">*</span>
            </label>
            <input
              type="password"
              name="confirmpassword"
              id="confirmpassword"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              placeholder="Confirm your password"
              className="w-full rounded-lg border border-white/30 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:ring-2 focus:ring-white/50"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-500 py-3 font-bold text-white shadow-lg shadow-[#5151E5]/30 transition-all duration-300 hover:brightness-110 hover:shadow-xl active:scale-[0.98]"
          >
            Sign Up
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-white/80">
          Already have an account?
          <Link
            to="/log-in"
            className="ml-1 font-semibold text-white underline underline-offset-4 hover:text-white/70"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}

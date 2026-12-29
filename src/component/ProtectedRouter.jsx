import { Outlet, useNavigate, useOutletContext } from "react-router";

export function ProtectedRouter() {
  const { user, setUser, authLoading } = useOutletContext();
  const navigate = useNavigate();

  if (authLoading) {
    return <p>Checking authentication...</p>;
  }

  if (!user) {
    return navigate("/log-in");
  }

  return <Outlet context={{ user, setUser }} />;
}

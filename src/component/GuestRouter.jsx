import { Outlet, useNavigate, useOutletContext } from "react-router";

export function GuestRouter() {
  const { user, setUser, authLoading } = useOutletContext();
  const navigate = useNavigate();

  if (authLoading) {
    return <p>Checking authentication...</p>;
  }

  if (user) {
    return navigate("/");
  }

  return <Outlet context={{ setUser }} />;
}

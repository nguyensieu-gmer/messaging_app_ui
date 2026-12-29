import { useEffect, useState } from "react";
import "./App.css";
import { Toaster } from "react-hot-toast";
import { Outlet } from "react-router";

function App() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const apiUrl = import.meta.env.VITE_API_URL || "?";

  useEffect(() => {
    const controller = new AbortController();
    const fetchData = async () => {
      try {
        const res = await fetch(`${apiUrl}/api/auth/isMe`, {
          method: "get",
          credentials: "include",
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(
            data.message || "Fail to identify user throgh user's session",
          );
        }

        if (data.success) {
          setUser(data.user);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.log(error);
        }
      } finally {
        setAuthLoading(false);
      }
    };
    fetchData();
    return () => controller.abort();
  }, [apiUrl]);

  return (
    <>
      <Toaster />
      <Outlet context={{ user, setUser, authLoading }} />
    </>
  );
}

export default App;

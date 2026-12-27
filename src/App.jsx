import { useEffect, useState } from "react";
import "./App.css";
import { Toaster } from "react-hot-toast";
import { LogIn } from "./subComponents/LogIn";
import { Conversation } from "./subComponents/Conversation";
import { Dashboard } from "./component/Dashboard";

function App() {
  const [user, setUser] = useState(null);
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
        setUser(data.user);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.log(error);
        }
      }
    };
    fetchData();
    return () => controller.abort();
  }, [apiUrl]);
  return (
    <>
      <Toaster />
      {user && <h1>Hello {user.name}</h1>}
      {/* <LogIn setUser={setUser} /> */}
      <Dashboard />
    </>
  );
}

export default App;

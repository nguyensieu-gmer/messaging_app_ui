import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export function Conversation({ setMessages }) {
  const [conversations, setConversations] = useState([]);
  const apiUrl = import.meta.env.VITE_API_URL || "?";

  const handleOnclick = async (conversationId) => {
    try {
      const res = await fetch(
        `${apiUrl}/api/conversation/${conversationId}/message`,
        {
          method: "GET",
          credentials: "include",
        },
      );
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Fail to received messages");
      }
      setMessages(data.messages);
    } catch (error) {
      toast.error(error.message || "Fail to received messages");
      console.error(error);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    const fetchData = async () => {
      try {
        const res = await fetch(`${apiUrl}/api/conversation`, {
          method: "get",
          signal: controller.signal,
          credentials: "include",
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || "Fail to load resources");
        }
        setConversations(data.conversations);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
          toast.error(error.message || "Fail to load resources");
        }
      }
    };
    fetchData();
    return () => controller.abort();
  }, [apiUrl]);
  return (
    <>
      <div>
        {conversations.map((conversation) => {
          return (
            <button
              onClick={() => {
                handleOnclick(conversation.id);
              }}
              className="p-5 block border"
              key={conversation.id}
            >
              {conversation.name}
            </button>
          );
        })}
      </div>
    </>
  );
}

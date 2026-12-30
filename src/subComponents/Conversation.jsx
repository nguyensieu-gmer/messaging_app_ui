import { CircleX, Menu, UsersRound } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

export function Conversation({
  setMessages,
  currentConversation,
  setCurrentConversation,
  user,
}) {
  const [conversations, setConversations] = useState([]);
  const apiUrl = import.meta.env.VITE_API_URL || "?";
  const navigate = useNavigate();
  const dialogRef = useRef(null);

  const handleOnclick = async (conversation) => {
    try {
      const res = await fetch(
        `${apiUrl}/api/conversation/${conversation.id}/message`,
        {
          method: "GET",
          credentials: "include",
        },
      );
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Fail to received messages");
      }
      setCurrentConversation(conversation);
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

  const handleToggleDialog = () => {
    if (dialogRef.current.open) {
      dialogRef.current.close();
      return;
    }
    dialogRef.current.show();
  };

  const handleCloseDialog = () => {
    dialogRef.current.close();
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="h-16 relative shrink-0 px-4 flex justify-between items-center gap-3 border-b border-gray-100">
        {/* Profile button */}
        <button
          type="button"
          onClick={() => navigate("/profile")}
          className="flex items-center gap-3 min-w-0 rounded-lg p-2 -ml-2 hover:bg-gray-100 transition-colors text-left"
        >
          <div className="w-10 h-10 shrink-0 rounded-full bg-blue-500 flex items-center justify-center text-white text-lg font-semibold">
            {user.name?.[0]?.toUpperCase() || "?"}
          </div>

          <h3 className="font-semibold text-gray-800 truncate text-sm">
            {user.name}
          </h3>
        </button>

        {/* Menu button */}

        <button
          type="button"
          onClick={handleToggleDialog}
          className="w-10 h-10 shrink-0 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
        >
          <Menu size={20} className="text-gray-600" />
        </button>
        <dialog
          ref={dialogRef}
          className="absolute top-14 right-0 left-auto m-0 rounded-lg border shadow-2xl border-gray-100 p-2"
        >
          <div className="w-full">
            <button
              onClick={handleCloseDialog}
              className="ml-auto rounded-full flex w-fit p-1.3 mb-1  bg-red-100 hover:text-red-400"
            >
              <CircleX />
            </button>
          </div>
          <button className=" flex gap-2 w-full text-left px-4 py-2 rounded-md hover:bg-gray-100">
            <UsersRound /> <p>Create Group</p>
          </button>
        </dialog>
      </div>

      {/* Search */}
      <div className="px-3 py-3">
        <input
          type="text"
          placeholder="Search"
          className="w-full bg-gray-100 rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Conversation list */}
      <div className="flex-1 overflow-y-auto">
        {conversations.map((conversation) => {
          const isActive = currentConversation?.id === conversation.id;

          return (
            <button
              type="button"
              onClick={() => handleOnclick(conversation)}
              key={conversation.id}
              className={`w-full flex items-center gap-3 px-3 py-3 text-left transition ${
                isActive ? "bg-[#e5f1fb]" : "hover:bg-gray-50"
              }`}
            >
              {/* Avatar */}
              <div className="w-12 h-12 shrink-0 rounded-full bg-blue-500 flex items-center justify-center text-white text-lg font-semibold">
                {conversation.name?.[0]?.toUpperCase() || "?"}
              </div>

              {/* Conversation information */}
              <div className="flex-1 min-w-0 border-b border-gray-100 pb-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-gray-800 truncate text-sm">
                    {conversation.name}
                  </h3>

                  <span className="text-[11px] text-gray-400 shrink-0">
                    {/* Last message time */}
                  </span>
                </div>

                <p className="text-sm text-gray-500 truncate mt-1">
                  {/* Last message preview */}
                  Tap to open conversation
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

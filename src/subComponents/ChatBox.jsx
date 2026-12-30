import { useEffect, useRef, useState } from "react";
import { Loading } from "./LoadSendMessage";
import { useOutletContext } from "react-router";

export function ChatBox() {
  const { messages, currentConversation, user, setMessages } =
    useOutletContext();
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [currentConversation?.id, messages]);

  const handleAddMessage = () => {
    setMessages((prev) => [
      ...prev,
      {
        id: prev.length > 0 ? prev[prev.length - 1].id + 1 : 0,
        content,
        added: Date.now(),
        senderId: user.id,
        conversationId: currentConversation.id,
      },
    ]);
    setContent("");
  };

  const handleSubmit = async (conversationId) => {
    const apiUrl = import.meta.env.VITE_API_URL || "?";
    try {
      const res = await fetch(
        `${apiUrl}/api/conversation/${conversationId}/message`,
        {
          method: "post",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            content,
          }),
        },
      );
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(
          data.message || "Fail to send message. Please try again.",
        );
      }
      setMessages((prev) => {
        const newMsg = prev.slice(undefined, -1);
        newMsg.push(data.newMessage);
        return newMsg;
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <div className="h-full w-full flex flex-col bg-linear-to-br from-[#F6EA41] via-[#F5A46A] to-[#F048C6]">
        {currentConversation ? (
          <>
            {/* Header */}
            <div className="h-16 shrink-0 bg-white border-b border-gray-200 px-5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">
                {currentConversation?.name?.[0] || "C"}
              </div>

              <div>
                <h2 className="font-semibold text-gray-800">
                  {currentConversation?.name || "Conversation"}
                </h2>
                <p className="text-xs text-gray-500">Chat</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="flex flex-col gap-3">
                {messages?.map((msg) => {
                  const isMine = msg.senderId === user.id;

                  return (
                    <li
                      key={msg.id}
                      className={`flex ${isMine ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[70%] px-4 py-2 rounded-2xl shadow-sm ${
                          isMine
                            ? "bg-[#d9fdd3] rounded-br-sm"
                            : "bg-white rounded-bl-sm"
                        }`}
                      >
                        <p className="text-sm text-gray-800 wrap-break-word">
                          {msg.content}
                        </p>

                        <p className="text-[10px] text-gray-400 text-right mt-1">
                          {msg.added
                            ? new Date(msg.added).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })
                            : ""}
                        </p>
                      </div>
                    </li>
                  );
                })}
                {loading && <Loading />}
                <li ref={bottomRef}></li>
              </ul>
            </div>

            {/* Message input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setLoading(true);
                handleAddMessage();
                handleSubmit(currentConversation.id);
              }}
              className="shrink-0 bg-white border-t border-gray-200 px-4 py-3 flex items-center gap-3"
            >
              <input
                className="flex-1 bg-gray-100 rounded-full px-5 py-3 outline-none focus:ring-2 focus:ring-blue-400 text-sm"
                type="text"
                placeholder="Write a message..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />

              <button
                type="submit"
                disabled={!content.trim()}
                className="bg-[#3390ec] hover:bg-blue-600 disabled:opacity-50 text-white rounded-full px-5 py-3 font-medium text-sm transition"
              >
                Send
              </button>
            </form>
          </>
        ) : (
          <>
            <div className="mx-auto my-auto px-4 py-2 rounded-full bg-amber-700">
              <h3 className="text-white">Select a chat to start messaging</h3>
            </div>
          </>
        )}
      </div>
    </>
  );
}

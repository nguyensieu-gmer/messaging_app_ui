import { useState } from "react";
import { Conversation } from "../subComponents/Conversation";
import { Outlet, useOutletContext } from "react-router";

export function Dashboard() {
  const { user, setUser } = useOutletContext();
  const [messages, setMessages] = useState([]);
  const [currentConversation, setCurrentConversation] = useState(null);
  return (
    <div className="w-screen h-screen bg-[#e7ebf0] flex justify-center items-center p-4">
      <div className="flex w-full max-w-300 h-full max-h-212.5 bg-white rounded-xl overflow-hidden shadow-xl border border-gray-200">
        {/* Sidebar */}
        <div className="w-87.5 shrink-0 border-r border-gray-200">
          <Conversation
            setMessages={setMessages}
            setCurrentConversation={setCurrentConversation}
            currentConversation={currentConversation}
            user={user}
          />
        </div>

        <Outlet
          context={{
            messages,
            currentConversation,
            setMessages,
            user,
            setUser,
          }}
        />
      </div>
    </div>
  );
}

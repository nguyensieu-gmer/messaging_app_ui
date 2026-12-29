import { useState } from "react";
import { Conversation } from "../subComponents/Conversation";
import { Outlet, useOutletContext } from "react-router";

export function Dashboard() {
  const { user, setUser } = useOutletContext();
  const [messages, setMessages] = useState([]);
  const [currentConversation, setCurrentConversation] = useState(null);
  return (
    <div className="w-screen h-screen bg-[#e7ebf0] flex justify-center items-center p-4">
      <div className="flex w-full max-w-[1200px] h-full max-h-[850px] bg-white rounded-xl overflow-hidden shadow-xl border border-gray-200">
        {/* Sidebar */}
        <div className="w-[350px] shrink-0 border-r border-gray-200">
          <Conversation
            setMessages={setMessages}
            setCurrentConversation={setCurrentConversation}
            currentConversation={currentConversation}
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

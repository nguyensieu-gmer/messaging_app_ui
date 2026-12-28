import { useState } from "react";
import { Conversation } from "../subComponents/Conversation";
import { ChatBox } from "../subComponents/ChatBox";

export function Dashboard({ user }) {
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

        {/* Chat area */}
        <div className="flex-1 min-w-0">
          {currentConversation && (
            <ChatBox
              key={currentConversation.id}
              messages={messages}
              currentConversation={currentConversation}
              user={user}
              setMessages={setMessages}
            />
          )}
        </div>
      </div>
    </div>
  );
}

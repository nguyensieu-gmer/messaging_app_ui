import { useState } from "react";
import { Conversation } from "../subComponents/Conversation";
import { ChatBox } from "../subComponents/ChatBox";

export function Dashboard() {
  const [messages, setMessages] = useState([]);
  console.log(messages);
  return (
    <div className="flex gap-10">
      <Conversation setMessages={setMessages} />
      <ChatBox messages={messages} />
    </div>
  );
}

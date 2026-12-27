export function ChatBox({ messages }) {
  return (
    <>
      {messages?.length > 0 && (
        <ul>
          {messages.map((msg) => {
            return (
              <li>
                <p>senderId: {msg.senderId}</p>
                <p>content: {msg.content}</p>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

export function ConversationItem({ conversation, isActive, onClick }) {
  return (
    <button
      type="button"
      onClick={() => onClick(conversation)}
      className={`w-full border-b-2 border-gray-100 flex items-center gap-3 px-3 py-3 text-left transition ${
        isActive ? "bg-[#e5f1fb]" : "hover:bg-gray-50"
      }`}
    >
      {/* Avatar */}
      <div className="w-12 h-12 shrink-0 rounded-full bg-blue-500 flex items-center justify-center text-white text-lg font-semibold">
        {conversation.name?.[0]?.toUpperCase() || "?"}
      </div>

      {/* Conversation information */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-semibold text-gray-800 truncate text-sm">
            {conversation.name}
          </h3>

          <span className="text-[11px] text-gray-400 shrink-0">
            {conversation.lastMessageTime || ""}
          </span>
        </div>

        <p className="text-sm text-gray-500 truncate mt-1">
          {conversation.lastMessage || "Tap to open conversation"}
        </p>
      </div>
    </button>
  );
}

import ConversationSidebar from "./conversation-sidebar";
import ConversationWindow from "./conversation-window";

export default function ConversationView() {
  return (
    <div className="bg-[#f1f5fd] h-[calc(100vh-48px)] flex gap-4">
      <ConversationSidebar />
      <ConversationWindow />
    </div>
  );
}

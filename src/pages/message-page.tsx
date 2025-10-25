import { useEffect } from "react";
// import { ChatWidget } from "chat-widget";

export default function MessagePage() {
  useEffect(() => {
    document.title = "Messages - TCOM";
  }, []);
  return (
    <div className="flex flex-col gap-6" id="message-page">
      {/* <ChatWidget scope="external" /> */}
    </div>
  );
}

import { useParams } from "react-router-dom";
import ConversationHeaderWindow from "./conversation-header-window";
import ConversationInput from "./conversation-input";
import MessageItem from "./message-item";
import Logo from "../../assets/images/logo.svg";
import { useAuth } from "../../hooks/auth/use-auth";
import { useEffect, useRef, useState } from "react";
import { useAppProvider } from "../../providers/app-provider";
import { SocketType } from "../../constants/socket.constaints";
import { useInView } from "react-intersection-observer";
import { useConversations } from "../../hooks/conversation/use-conversations";
import { ConversationAPI, type TMessage } from "../../api/conversation-api";
export default function ConversationWindow() {
  const { id } = useParams();
  const { user } = useAuth();
  const { socket } = useAppProvider();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [hasPrevious, setHasPrevious] = useState(false);
  const [cursor, setCursor] = useState("");
  const [isFetchingPrev, setIsFetchingPrev] = useState(false);
  const { ref, inView } = useInView();
  const {
    updateConversation,
    detailQuery: { data },
  } = useConversations({ mode: "normal", selectedId: id });
  const IS_UPDATE_POSISION = true;
  const MESSAGE_SIZE_DEFAULT = 10;

  const fetchMessages = async ({
    direction = "prev",
    chatId,
    reset = false,
  }: {
    direction: "prev";
    chatId: string;
    reset?: boolean;
  }) => {
    setIsFetchingPrev(true);
    try {
      const params = {
        chatId,
        direction,
        cursor: reset ? "" : cursor,
        size: MESSAGE_SIZE_DEFAULT,
      };
      const response = await ConversationAPI.getListMessages(params);
      const { messages, cursors, hasMore } = response;
      setHasPrevious(hasMore?.prev);
      setCursor(cursors?.last);
      setMessages((prev) => (reset ? messages : [...prev, ...messages]));
    } catch (error) {
    } finally {
      setIsFetchingPrev(false);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
    if (id) {
      fetchMessages({
        chatId: id,
        direction: "prev",
        reset: true,
      });
    }
    socket.emit(SocketType.JOIN_CHAT, {
      userId: user.sub,
      chatId: id,
      messageIds: [],
    });
    const handleResponseMessage = (data: any) => {
      const newMessage = data.data.message;
      setMessages((prev) => [newMessage, ...prev]);
      const updateConv = {
        id,
        lastMessage: newMessage,
      };
      updateConversation(updateConv, IS_UPDATE_POSISION);
    };
    const handleChatNotification = (data: any) => {
      const { chatId, unreadCount, unreadMessages = [] } = data.data;
      const lastMessage = unreadMessages.length > 0 && unreadMessages[0];
      const updateConv = {
        id: chatId,
        lastMessage,
        countUnread: unreadCount,
      };
      updateConversation(updateConv, IS_UPDATE_POSISION);
    };
    socket.on(SocketType.RESPONSE_MESSAGE, handleResponseMessage);
    socket.on(SocketType.CHAT_NOTIFICATION, handleChatNotification);
    return () => {
      socket.off(SocketType.RESPONSE_MESSAGE, handleResponseMessage);
      socket.off(SocketType.CHAT_NOTIFICATION, handleChatNotification);
    };
  }, [id]);

  useEffect(() => {
    if (inView && !isFetchingPrev && hasPrevious && id) {
      fetchMessages({
        chatId: id,
        direction: "prev",
      });
    }
  }, [inView, hasPrevious, isFetchingPrev, fetchMessages]);

  if (!id) {
    return (
      <div className="h-full relative border-1 flex items-center justify-center w-full rounded border-gray-300 bg-white">
        <div>
          <img src={Logo} alt="tcom logo" className="w-40 mb-3" />
          <h5 className="font-medium text-2xl">TCOM conversation</h5>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full relative border-1 flex flex-col w-full rounded border-gray-300 bg-white">
      <ConversationHeaderWindow />
      <div
        ref={scrollRef}
        className="h-full w-full px-4 overflow-y-auto py-5 flex flex-col-reverse hidden-scrollbar"
      >
        {messages.length > 0 && (
          <>
            {messages.map((msg: TMessage) => (
              <MessageItem
                key={msg.id}
                sender={data?.data.receiver?.fullname || ""}
                isRead={false}
                content={msg.content}
                createdAt={msg.createdAt}
                isOwn={msg.createdByUserId === user.sub || !msg.createdByUserId}
              />
            ))}
            <div ref={ref} className="flex mb-3 mx-auto">
              {hasPrevious && isFetchingPrev && (
                <span className="flex space-x-1">
                  <span className="w-2 h-2 bg-gray-500 rounded-full animate-pulse"></span>
                  <span className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-200"></span>
                  <span className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-400"></span>
                </span>
              )}
            </div>
          </>
        )}
      </div>
      <ConversationInput />
    </div>
  );
}

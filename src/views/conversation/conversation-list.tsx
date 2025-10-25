import { Fragment } from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import ConversationItem from "./conversation-item";
import { useNavigate } from "react-router-dom";
import { useConversations } from "../../hooks/conversation/use-conversations";
import type { TConversation } from "../../api/conversation-api";
import URLS from "../../constants/urls";
import ConversationListSkeleton from "./skeleton/conversation-list-skeleton";
interface ConversationListProps {
  data: any;
  isLoading: boolean;
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  isFetching?: boolean;
  fetchNextPage: () => void;
  refObserver: (node?: Element | null) => void;
  activeId?: string;
}

export default function ConversationList({
  data,
  isLoading,
  hasNextPage,
  isFetchingNextPage,
  isFetching,
  fetchNextPage,
  refObserver,
  activeId,
}: ConversationListProps) {
  const navigate = useNavigate();
  const { updateConversation } = useConversations({});
  const IS_UPDATE_POSISION = false;
  const handleClick = (conversation: TConversation) => {
    const updateConv = {
      ...conversation,
      countUnread: 0,
    };
    updateConversation(updateConv, IS_UPDATE_POSISION);
    navigate(`${URLS.CONVERSATIONS}/${conversation.id}`);
  };

  return (
    <div className="h-full w-full overflow-y-auto">
      {data?.pages &&
        !isLoading &&
        data.pages.length > 0 &&
        data.pages.map((page: any, i: number) => (
          <Fragment key={i}>
            {page?.data &&
              page.data.length > 0 &&
              page.data.map((item: TConversation) => (
                <ConversationItem
                  onClick={() => handleClick(item)}
                  key={item.id}
                  countUnread={item?.countUnread}
                  isSelected={activeId === item.id}
                  sender={{
                    id: item?.receiver?.id || "",
                    fullname: item?.receiver?.fullname || "",
                  }}
                  title={item.title}
                  lastMessage={{
                    content: item.lastMessage?.content,
                    createdAt: item.lastMessage?.createdAt,
                  }}
                />
              ))}
          </Fragment>
        ))}

      <div className="text-center py-2 text-sm text-gray-500 z-10">
        {isFetching && !isFetchingNextPage && <ConversationListSkeleton />}
      </div>
      <div className="text-center py-3">
        <button
          ref={refObserver as any}
          onClick={() => fetchNextPage()}
          disabled={!hasNextPage || isFetchingNextPage}
          className="flex items-center justify-center gap-2 mx-auto"
        >
          {isFetchingNextPage && (
            <>
              <AiOutlineLoading3Quarters className="animate-spin" />
              Loading...
            </>
          )}

          {!isFetchingNextPage &&
            !hasNextPage &&
            data?.pages?.length > 0 &&
            data?.pages[0].data.length > 0 && <>Nothing more to load</>}

          {!isFetchingNextPage &&
            !isFetching &&
            (!data?.pages ||
              (data.pages.length === 1 && data.pages[0].data.length === 0)) && (
              <>No conversations</>
            )}

          {!isFetchingNextPage && hasNextPage && <>Load more</>}
        </button>
      </div>
    </div>
  );
}

import { useParams } from "react-router-dom";
import ConversationSearchBar from "./conversation-search-bar";
import ConversationTabsFilter from "./conversation-tabs-filter";
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { useConversations } from "../../hooks/conversation/use-conversations";
import ConversationList from "./conversation-list";
import { ConversationTabsConstrant } from "../../constants/conversation-tabs.constrant";

export default function ConversationSidebar() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState(ConversationTabsConstrant[0].key);
  const conversationsQuery = useConversations({ mode: "normal" });
  const pendingQuery = useConversations({ mode: "pending" });
  const query =
    activeTab === ConversationTabsConstrant[0].key
      ? conversationsQuery
      : pendingQuery;
  const { ref, inView } = useInView();
  const {
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    isLoading,
    data,
    isFetching,
  } = query;

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  return (
    <div className="w-[500px] h-full flex flex-col">
      <div className="w-full mb-3">
        <ConversationSearchBar />
        <ConversationTabsFilter activeTab={activeTab} onChange={setActiveTab} />
      </div>
      <ConversationList
        data={data}
        isLoading={isLoading}
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
        isFetching={isFetching}
        fetchNextPage={fetchNextPage}
        refObserver={ref}
        activeId={id}
      />
    </div>
  );
}

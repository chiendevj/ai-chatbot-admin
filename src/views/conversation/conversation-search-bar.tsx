import { IoSearch } from "react-icons/io5";
import { useConversations } from "../../hooks/conversation/use-conversations";
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import ConversationList from "./conversation-list";

export default function ConversationSearchBar() {
  const [searchKeyword, setSearchKeyWord] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const conversationsQuery = useConversations({
    mode: "search",
    searchKeyword: searchKeyword,
  });
  const { ref, inView } = useInView();
  const {
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    isLoading,
    data,
    isFetching,
  } = conversationsQuery;

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);
  const showWrapper = isFocused || searchKeyword.length > 0;
  return (
    <div className="bg-white relative w-full mb-3 h-10 rounded flex items-center p-2 border border-gray-300">
      <IoSearch size={20} className="mr-2 text-gray-500" />
      <input
        className="w-full outline-0"
        placeholder="Search"
        value={searchKeyword}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onChange={(e) => setSearchKeyWord(e.target.value)}
      />
      {showWrapper && (
        <button
          className="cursor-pointer text-sm py-1"
          onClick={() => setSearchKeyWord("")}
        >
          Đóng
        </button>
      )}

      {showWrapper && (
        <div className="absolute h-[calc(100vh-4.25rem)] bg-[#f1f5fd] top-full -left-1 z-10 right-0 mt-1">
          {searchKeyword && (
            <ConversationList
              data={data}
              isLoading={isLoading}
              hasNextPage={hasNextPage}
              isFetchingNextPage={isFetchingNextPage}
              isFetching={isFetching}
              fetchNextPage={fetchNextPage}
              refObserver={ref}
            />
          )}
        </div>
      )}
    </div>
  );
}

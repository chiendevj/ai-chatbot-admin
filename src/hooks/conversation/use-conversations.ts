import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  ConversationAPI,
  type TConversation,
} from "../../api/conversation-api";
interface UseConversationsOptions {
  mode?: "normal" | "pending" | "search";
  selectedId?: string;
  searchKeyword?: string;
}
export function useConversations({
  mode = "normal",
  selectedId,
  searchKeyword,
}: UseConversationsOptions) {
  const queryClient = useQueryClient();

  const queryKey =
    mode === "pending"
      ? ["conversations-pending"]
      : mode === "search"
        ? ["conversations-search", searchKeyword]
        : ["conversations"];

  const query = useInfiniteQuery({
    queryKey,
    queryFn: async ({ pageParam = 1 }) => {
      let response;
      if (mode === "pending") {
        response = await ConversationAPI.getPendingConversations({
          page: pageParam,
        });
      } else if (mode === "search") {
        if (!searchKeyword) {
          return {
            data: [],
            currentPage: 1,
            totalPages: 1,
          };
        }
        response = await ConversationAPI.getAllConversations({
          page: pageParam,
          searchKeyword,
        });
      } else {
        response = await ConversationAPI.getAllConversations({
          page: pageParam,
        });
      }
      const data = response.data.data;
      const currentPage = response.data.page;
      const totalPages = response.data.totalPage;
      return {
        data: data || [],
        currentPage,
        totalPages,
      };
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.currentPage < lastPage.totalPages) {
        return lastPage.currentPage + 1;
      }
      return undefined;
    },

    getPreviousPageParam: (firstPage) => {
      if (firstPage.currentPage > 1) {
        return firstPage.currentPage - 1;
      }
      return undefined;
    },
  });

  const updateConversation = (conversation: any, isUpdatePosision = true) => {
    queryClient.setQueryData(["conversations"], (oldData: any) => {
      if (!oldData) return oldData;
      return {
        ...oldData,
        pages: oldData.pages.map((page: any) => {
          const conversations = page.data ?? [];
          const index = conversations.findIndex(
            (conv: any) => conv.id === conversation.id,
          );

          console.log("index---", index);
          if (index === -1) return page;
          const updatedConv = {
            ...conversations[index],
            ...conversation,
          };
          let newData: TConversation[];
          if (isUpdatePosision) {
            newData = [
              updatedConv,
              ...conversations.filter(
                (_: TConversation, i: number) => i !== index,
              ),
            ];
          } else {
            newData = conversations.map((conv: TConversation, i: number) =>
              i === index ? updatedConv : conv,
            );
          }
          return {
            ...page,
            data: newData,
          };
        }),
      };
    });
  };

  const removeConversation = (conversationId: string, queryKey: string) => {
    queryClient.setQueryData([queryKey], (oldData: any) => {
      if (!oldData) return oldData;

      return {
        ...oldData,
        pages: oldData.pages.map((page: any) => ({
          ...page,
          data: page.data.filter((c: any) => c.id !== conversationId),
        })),
      };
    });
  };

  const addNewConversation = (
    conversation: TConversation,
    queryKey: string,
  ) => {
    queryClient.setQueryData([queryKey], (oldData: any) => {
      if (!oldData) {
        return {
          pageParams: [1],
          pages: [
            {
              data: [conversation],
              nextId: null,
              previousId: null,
            },
          ],
        };
      }

      return {
        ...oldData,
        pages: oldData.pages.map((page: any, i: number) => {
          if (i === 0) {
            return {
              ...page,
              data: [conversation, ...page.data], // prepend vào đầu
            };
          }
          return page;
        }),
      };
    });
  };

  const detailQuery = useQuery({
    queryKey: ["conversation", selectedId],
    queryFn: () => ConversationAPI.getDetailConversation(selectedId!),
    enabled: !!selectedId,
  });

  const joinConversationMutation = useMutation({
    mutationFn: ({
      conversationId,
      contentMessage,
    }: {
      conversationId: string;
      contentMessage: string;
    }) => ConversationAPI.joinConversation(conversationId, contentMessage),
    onSuccess: (conversation, { conversationId }) => {
      removeConversation(conversationId, "conversations-pending");
      addNewConversation(conversation.data, "conversations");
    },
  });

  return {
    ...query,
    updateConversation,
    joinConversation: joinConversationMutation.mutate,
    detailQuery,
  };
}

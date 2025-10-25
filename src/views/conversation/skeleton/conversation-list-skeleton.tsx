import ConversationItemSkeleton from "./conversation-item-skeleton";

interface IConversationListSkeletonProps {
  count?: number;
}
export default function ConversationListSkeleton({
  count = 10,
}: IConversationListSkeletonProps) {
  return (
    <>
      {Array(count)
        .fill(null)
        .map((_, index) => (
          <ConversationItemSkeleton key={index} />
        ))}
    </>
  );
}

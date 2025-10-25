import { useChunkDetail } from "../../../hooks/document/use-detail";

function ChunkDetail({ chunkId }: { chunkId: string }) {
  const { data, isLoading, error } = useChunkDetail(chunkId);

  if (isLoading) {
    return (
      <div className="px-4 py-3 text-sm text-gray-500">Loading content...</div>
    );
  }

  if (error) {
    return (
      <div className="px-4 py-3 text-sm text-red-500">
        Failed to load content
      </div>
    );
  }

  const content = data?.data ?? "No content";

  return (
    <div className="px-4 py-3 bg-gray-50 text-sm text-gray-700 whitespace-pre-line">
      {content}
    </div>
  );
}

export default ChunkDetail;

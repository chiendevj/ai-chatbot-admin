import { useQuery } from "@tanstack/react-query";
import type { ApiResponse } from "../../models/api-response";
import type { PaginatedResponse } from "../../models/pagination";
import {
  getDetail,
  getDocumentChunks,
  type TChunkResponse,
} from "../../api/chunk-api";

export function useDocumentChunks(documentId: string, page = 1, size = 10) {
  return useQuery<PaginatedResponse<TChunkResponse>>({
    queryKey: ["document-chunks", documentId, page, size],
    queryFn: () => getDocumentChunks(documentId, page, size),
    enabled: !!documentId,
  });
}

export function useChunkDetail(chunkId: string) {
  return useQuery<ApiResponse<string>>({
    queryKey: ["chunk-detail", chunkId],
    queryFn: () => getDetail(chunkId),
    enabled: !!chunkId,
  });
}

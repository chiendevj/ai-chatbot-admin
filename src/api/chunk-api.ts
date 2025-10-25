import { API_END_POINTS } from "../constants/end-points";
import api from "../lib/api";
import type { ApiResponse } from "../models/api-response";
import type { PaginatedResponse } from "../models/pagination";

export type TChunkResponse = {
  id: string;
  content: string;
  createdAt: string;
};

export async function getDocumentChunks(
  documentId: string,
  page = 1,
  size = 10,
): Promise<PaginatedResponse<TChunkResponse>> {
  const response = await api.get<PaginatedResponse<TChunkResponse>>(
    API_END_POINTS.DOCUMENT_CHUNK.GET_CHUNKS(documentId),
    {
      params: { page, size },
    },
  );
  return response.data;
}

export async function getDetail(chunkId: string): Promise<ApiResponse<string>> {
  const response = await api.get<ApiResponse<string>>(
    API_END_POINTS.DOCUMENT_CHUNK.DETAIL(chunkId),
  );
  return response.data;
}

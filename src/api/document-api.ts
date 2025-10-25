import { API_END_POINTS } from "../constants/end-points";
import type { DocumentStatus } from "../constants/enum";
import api from "../lib/api";
import type { ApiResponse } from "../models/api-response";
import type { PaginatedResponse } from "../models/pagination";

export type TCreateDocument = {
  title: string;
  description?: string;
  filePath: string;
};

export type TQuantityLatestDocument = {
  month: number;
  pending: number;
  progressing: number;
  done: number;
};

export type DocumentResponseData = {
  id: string;
  title: string;
  description: string;
  filePath: string;
  size: number;
  status: DocumentStatus;
  progress: number;
  createdAt: string;
  updatedAt: string;
  createdByUserId: string;
  author?: string;
};

export async function getAllDocument(
  page = 1,
  size = 10,
  searchTitleKeyword = "",
): Promise<PaginatedResponse<DocumentResponseData>> {
  const response = await api.get<PaginatedResponse<DocumentResponseData>>(
    API_END_POINTS.DOCUMENT.GET_ALL,
    {
      params: { page, size, searchTitleKeyword },
    },
  );
  return response.data;
}

export async function getQuatityLatesDocuments(): Promise<
  TQuantityLatestDocument[]
> {
  const response = await api.get<ApiResponse<TQuantityLatestDocument[]>>(
    API_END_POINTS.DOCUMENT.GET_QUANTITY,
  );
  return response.data.data;
}

export async function createDocument(
  dto: TCreateDocument,
): Promise<ApiResponse<DocumentResponseData>> {
  const response = await api.post<ApiResponse<DocumentResponseData>>(
    API_END_POINTS.DOCUMENT.CREATE,
    dto,
  );
  return response.data;
}

export async function updateDocument(
  id: string,
  dto: Partial<TCreateDocument>,
) {
  const response = await api.put<ApiResponse<DocumentResponseData>>(
    API_END_POINTS.DOCUMENT.UPDATED(id),
    dto,
  );
  return response.data;
}

export async function deleteDocument(id: string): Promise<boolean> {
  const response = await api.delete<boolean>(
    API_END_POINTS.DOCUMENT.DELETED(id),
  );
  return response.data;
}

export async function getDetailedDocument(
  id: string,
): Promise<ApiResponse<DocumentResponseData>> {
  const response = await api.get<ApiResponse<DocumentResponseData>>(
    API_END_POINTS.DOCUMENT.DETAIL(id),
  );
  return response.data;
}

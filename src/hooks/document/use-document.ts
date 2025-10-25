import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createDocument,
  deleteDocument,
  getAllDocument,
  getDetailedDocument,
  getQuatityLatesDocuments,
  updateDocument,
  type TCreateDocument,
} from "../../api/document-api";
import { toast } from "react-toastify";
import type { AxiosError } from "axios";
import type { ApiResponse } from "../../models/api-response";

export const useDocuments = (
  page: number,
  size: number,
  searchTitleKeyword: string,
) => {
  return useQuery({
    queryKey: ["documents", page, size, searchTitleKeyword],
    queryFn: () => getAllDocument(page, size, searchTitleKeyword),
  });
};

export const useGetQuatityLatesDocuments = () => {
  return useQuery({
    queryKey: ["documents"],
    queryFn: () => getQuatityLatesDocuments(),
  });
};

export const useCreateDocument = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: TCreateDocument) => createDocument(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["documents"] });
      queryClient.invalidateQueries({ queryKey: ["files"] });
      toast.success("Create new document successfully!");
    },
    onError: (error: AxiosError<ApiResponse>) => {
      error.response?.data?.message.forEach((msg, idx) =>
        toast.error(msg, {
          toastId: idx,
        }),
      );
    },
  });
};

export function useUpdateDocument() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: { id: string; payload: Partial<TCreateDocument> }) =>
      updateDocument(params.id, params.payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["documents"] });
    },
    onError: (error: AxiosError<ApiResponse>) => {
      error.response?.data?.message.forEach((msg, idx) =>
        toast.error(msg, {
          toastId: idx,
        }),
      );
    },
  });
}

export const useDeleteDocument = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteDocument(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["documents"] });
      toast.success("Delete document successfully!");
    },
    onError: (error: AxiosError<ApiResponse>) => {
      error.response?.data?.message.forEach((msg, idx) =>
        toast.error(msg, {
          toastId: idx,
        }),
      );
    },
  });
};

export const useDetailDocument = (id: string) => {
  return useQuery({
    queryKey: ["document", id],
    queryFn: () => getDetailedDocument(id),
    enabled: !!id,
  });
};

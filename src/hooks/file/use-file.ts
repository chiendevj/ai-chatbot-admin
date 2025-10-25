import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteFile, getAllFiles, renameFile } from "../../api/file-api";
import { toast } from "react-toastify";
import type { AxiosError } from "axios";
import type { ApiResponse } from "../../models/api-response";

export const useFiles = (page: number, size: number) => {
  return useQuery({
    queryKey: ["files", page, size],
    queryFn: () => getAllFiles(page, size),
  });
};

export function useRenameFile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      filePath,
      fileName,
    }: {
      filePath: string;
      fileName: string;
    }) => renameFile(filePath, fileName),
    onSuccess: () => {
      toast.success("File renamed successfully!");
      queryClient.invalidateQueries({ queryKey: ["files"] });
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

export const useDeleteFile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (filePath: string) => deleteFile(filePath),
    onSuccess: () => {
      toast.success("File deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["files"] });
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

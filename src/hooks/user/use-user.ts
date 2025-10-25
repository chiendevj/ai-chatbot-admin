import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import type { ApiResponse } from "../../models/api-response";
import { toast } from "react-toastify";
import {
  createUser,
  deleteUser,
  getAllUsers,
  updateUser,
  type TUserPayload,
} from "../../api/user-api";

export const useUsers = (
  page: number,
  size: number,
  search: string,
  status: string,
  role: string,
) => {
  return useQuery({
    queryKey: ["users", page, size, search, status, role],
    queryFn: () => getAllUsers(page, size, search, status, role),
  });
};

export const useCreateUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: TUserPayload) => createUser(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("Create new user successfully!");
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

export const useUpdateUser = (
  page: number,
  size: number,
  search: string,
  status: string,
  role: string,
) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ payload }: { payload: TUserPayload }) => updateUser(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users", page, size, search, status, role],
      });
      toast.success("Update user successfully!");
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

export const useBlockUser = () => {
  const queryClient = useQueryClient();

  const blockMutation = useMutation({
    mutationFn: (userId: string) => updateUser({ userId, status: 0 }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("User has been blocked successfully!");
    },
    onError: (error: AxiosError<ApiResponse>) => {
      error.response?.data?.message.forEach((msg, idx) =>
        toast.error(msg, {
          toastId: idx,
        }),
      );
    },
  });
  const unblockMutation = useMutation({
    mutationFn: (userId: string) => updateUser({ userId, status: 1 }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("User has been unblocked successfully!");
    },
    onError: (error: AxiosError<ApiResponse>) => {
      error.response?.data?.message.forEach((msg, idx) =>
        toast.error(msg, {
          toastId: idx,
        }),
      );
    },
  });

  return {
    blockUser: (userId: string) => blockMutation.mutate(userId),
    unblockUser: (userId: string) => unblockMutation.mutate(userId),
    isLoading: blockMutation.isPending || unblockMutation.isPending,
  };
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("Delete user successfully!");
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

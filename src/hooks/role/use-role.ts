import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createRole,
  deleteRole,
  getAllRole,
  getUsersCountInRoles,
  updateRole,
  type TRolePayload,
} from "../../api/role-api";
import type { AxiosError } from "axios";
import type { ApiResponse } from "../../models/api-response";
import { toast } from "react-toastify";

export const useRoles = (page: number, size: number, search: string) => {
  return useQuery({
    queryKey: ["roles", page, size, search],
    queryFn: () => getAllRole(page, size, search),
  });
};

export const useGetUsersCountInRoles = (size: number) => {
  return useQuery({
    queryKey: ["roles", size],
    queryFn: () => getUsersCountInRoles(size),
  });
};

export const useCreateRole = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: TRolePayload) => createRole(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["roles"] });
      toast.success("Create new role successfully!");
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

export const useUpdateRole = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      roleId,
      payload,
    }: {
      roleId: string;
      payload: TRolePayload;
    }) => updateRole(roleId, payload),
    onSuccess: (_, variable) => {
      queryClient.invalidateQueries({ queryKey: ["roles"] });
      queryClient.invalidateQueries({
        queryKey: ["permissions", variable.roleId],
      });
      toast.success("Update role successfully!");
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

export const useDeleteRole = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteRole(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["roles"] });
      toast.success("Delete role successfully!");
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

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import type { ApiResponse } from "../../models/api-response";
import { toast } from "react-toastify";
import {
  getAllSettings,
  updateSetting,
  type TSettingPayload,
} from "../../api/setting-api";

export const useSettings = (page: number, size: number, search: string) => {
  const { data, isLoading } = useQuery({
    queryKey: ["settings", page, size, search],
    queryFn: () => getAllSettings(page, size, search),
  });

  return { result: data?.data, isLoading };
};

export const useUpdateSetting = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ payload }: { payload: TSettingPayload }) =>
      updateSetting(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["settings"] });
      toast.success("Update setting successfully!");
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

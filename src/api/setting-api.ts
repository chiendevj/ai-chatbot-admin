import { API_END_POINTS } from "../constants/end-points";
import api from "../lib/api";
import type { ApiResponse } from "../models/api-response";
import type { PaginatedResponse } from "../models/pagination";

export type TSetting = {
  id: string;
  key: string;
  value: string;
  type: string;
  description: string;
  updatedAt: Date;
};

export type TAllowedSetting = string | number | boolean;

export type TSettingPayload = {
  id: string;
  value: TAllowedSetting;
  description: string;
};

export async function getAllSettings(
  page = 1,
  size = 10,
  search = "",
): Promise<PaginatedResponse<TSetting>> {
  const response = await api.get<PaginatedResponse<TSetting>>(
    API_END_POINTS.SETTING.GET,
    {
      params: { page, size, search, sortBy: "updatedAt", sortOrder: "DESC" },
    },
  );
  return response.data;
}

export async function updateSetting(payload: TSettingPayload) {
  const { id, ...rest } = payload;
  const res = await api.put<ApiResponse<TSetting>>(
    API_END_POINTS.SETTING.UPDATE(id),
    rest,
  );
  return res.data;
}

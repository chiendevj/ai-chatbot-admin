import { API_END_POINTS } from "../constants/end-points";
import api from "../lib/api";
import type { ApiResponse } from "../models/api-response";
import type { TPermission } from "./role-api";

export async function getAllPermissions(): Promise<
  ApiResponse<Record<string, TPermission[]>>
> {
  const response = await api.get<ApiResponse<Record<string, TPermission[]>>>(
    API_END_POINTS.PERMISSION.GET,
  );
  return response.data;
}

export async function getPermissionByRole(
  role_id: string,
): Promise<ApiResponse<TPermission[]>> {
  const response = await api.get<ApiResponse<TPermission[]>>(
    API_END_POINTS.PERMISSION.BY_ROLE(role_id),
  );
  return response.data;
}

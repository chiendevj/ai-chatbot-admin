import { API_END_POINTS } from "../constants/end-points";
import api from "../lib/api";
import type { ApiResponse } from "../models/api-response";
import type { PaginatedResponse } from "../models/pagination";
import type { Role } from "../models/role";

export type TUser = {
  id: string;
  email: string;
  fullname: string;
  password: string;
  status: number;
  role: Role;
  createdByUserId: string;
  updatedByUserId: string;
};

export type TUserPayload = {
  email?: string;
  password?: string;
  fullname?: string;
  roleId?: string;
  status?: number;
  userId?: string;
};

export async function getAllUsers(
  page = 1,
  size = 10,
  search = "",
  status = "",
  role = "",
): Promise<PaginatedResponse<TUser>> {
  const response = await api.get<PaginatedResponse<TUser>>(
    API_END_POINTS.USER.GET,
    {
      params: { page, size, search, status, role },
    },
  );
  return response.data;
}

export async function createUser(payload: TUserPayload) {
  const res = await api.post<ApiResponse<TUser>>(
    API_END_POINTS.USER.CREATE,
    payload,
  );
  return res.data;
}

export async function updateUser(payload: TUserPayload) {
  const res = await api.put<ApiResponse<TUser>>(
    API_END_POINTS.USER.UPDATE,
    payload,
  );
  return res.data;
}

export async function deleteUser(id: string) {
  const res = await api.delete<ApiResponse<null>>(
    API_END_POINTS.USER.DELETE(id),
  );
  return res.data;
}

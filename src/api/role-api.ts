import { API_END_POINTS } from "../constants/end-points";
import api from "../lib/api";
import type { ApiResponse } from "../models/api-response";
import type { PaginatedResponse } from "../models/pagination";

export type TPermission = {
  id: string;
  name: string;
  code: string;
};

export type TRole = {
  id: string;
  name: string;
  code: string;
  status: string;
};

export type TUsersCountInRole = {
  role: string;
  usersCount: number;
};

export type TRolePayload = {
  name: string;
  code: string;
  permissions: string[];
};

export async function getRolesWithoutPagination(): Promise<
  ApiResponse<TRole[]>
> {
  const response = await api.get<ApiResponse<TRole[]>>(
    API_END_POINTS.ROLE.GET_NO_PAGINATION,
  );
  return response.data;
}

export async function getAllRole(
  page = 1,
  size = 10,
  search = "",
): Promise<PaginatedResponse<TRole>> {
  const response = await api.get<PaginatedResponse<TRole>>(
    API_END_POINTS.ROLE.GET,
    {
      params: { page, size, search },
    },
  );
  return response.data;
}

export async function getUsersCountInRoles(
  size = 5,
): Promise<TUsersCountInRole[]> {
  const response = await api.get<ApiResponse<TUsersCountInRole[]>>(
    API_END_POINTS.ROLE.GET_COUNT,
    {
      params: { size },
    },
  );
  return response.data.data;
}

export async function createRole(
  payload: TRolePayload,
): Promise<ApiResponse<TRole>> {
  const response = await api.post<ApiResponse<TRole>>(
    API_END_POINTS.ROLE.CREATE,
    payload,
  );
  return response.data;
}

export async function updateRole(
  id: string,
  payload: Partial<TRolePayload>,
): Promise<ApiResponse<TRole>> {
  const response = await api.put<ApiResponse<TRole>>(
    `${API_END_POINTS.ROLE.UPDATE(id)}`,
    payload,
  );

  return response.data;
}

export async function deleteRole(id: string): Promise<ApiResponse<boolean>> {
  const response = await api.delete<ApiResponse<boolean>>(
    `${API_END_POINTS.ROLE.DELETE(id)}`,
  );
  return response.data;
}

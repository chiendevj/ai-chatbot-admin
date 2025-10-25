import type { ApiResponse } from "./api-response";

export interface Pagination<T = any> {
  data: T[];
  size: number;
  page: number;
  total: number;
  totalInPage: number;
  totalPage: number;
}

export type PaginatedResponse<T> = ApiResponse<Pagination<T>>;

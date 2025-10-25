import type { Role } from "./role";

export interface User {
  id: string;
  email: string;
  fullname: string;
  password: string;
  status: number; // 1: active, 0: blocked
  role: Role;
  createdAt: string;
  createdByUserId: string;
  updatedAt: string;
  updatedByUserId: string;
  deletedAt: string;
}

export type CreateUserDto = {
  email: string;
  password: string;
  fullname: string;
  roleId: string;
  userId?: string;
  status?: number;
};

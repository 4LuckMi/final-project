export type roleAdmin = "super_admin" | "admin";

export interface User {
  username: string;
  role: roleAdmin;
  name: string;
}

export interface AdminAccount {
  id: string;
  username: string;
  password: string; // In a real app, never store plain text
  name: string;
  role: roleAdmin;
  lastLogin: string;
}

export interface LoginRequest {
  usernameOrEmail: string;
  password: string;
}

export type role_admin = "ROLE_SUPERADMIN" | "ROLE_ADMIN"

export interface LoginPayload{
    id: number;
    username: string;
    role: role_admin;
    token: string;
}

export interface ApiResponse<T> {
  status: number;
  httpMessage: string;
  message: string;
  data: T;
  paging: null;
}
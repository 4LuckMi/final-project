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
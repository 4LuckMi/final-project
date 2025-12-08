import type { AdminAccount } from "../store/types/userAdmin";

export const INITIAL_ADMINS: AdminAccount[] = [
  {
    id: '1',
    username: 'super',
    password: 'super123', // Demo purpose only
    name: 'Super Administrator',
    role: 'super_admin',
    lastLogin: '2023-10-27 10:00'
  },
  {
    id: '2',
    username: 'admin',
    password: 'admin123',
    name: 'Staff Admin',
    role: 'admin',
    lastLogin: '2023-10-26 14:30'
  }
];
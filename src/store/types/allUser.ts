import type { role_admin } from "./userAdmin";

export interface AllDataUser {
    id: number;
    username: string;
    email: string;
    phoneNumber: number;
    role: role_admin;
    deleted: boolean;
    profileResponse: null,
    orders: null;
    createdAt: string;
    updatedAt: string;
}


export interface AccountAdminRequest {
    userName: string;
    email: string;
    phoneNumber: string;
    password: string;
    role: role_admin;
    profileRequest: null;
}
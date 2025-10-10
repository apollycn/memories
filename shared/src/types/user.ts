import { Roles } from "../constants";

export interface User {
    id: string;
    email: string;
    password: string;
    username: string;
    role: Roles;
    createdAt: Date;
    updatedAt: Date;
}

export type SafeUser = Omit<User, "password">;

export interface CreateUserDto {
    email: string;
    password: string;
    username: string;
}

export interface LoginDto {
    emailOrUsername: string;
    password: string;
}

export interface UpdateUserDto {
    email?: string;
    password?: string;
    username?: string;
}

export interface AuthResponse {
    token: string;
    user: SafeUser;
}

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import {
    AuthResponse,
    CreateUserDto,
    SafeUser,
    User,
} from "@solvyrn-memories/shared";
import prisma from "../config/prisma";
import { BadRequestError, UnauthorizedError } from "../middleware/errors";
import env from "../config/env";
import { JWTDateValue } from "../types/jwt-date";

export class UserService {
    static async createUser(data: CreateUserDto): Promise<AuthResponse> {
        const { email, password, username } = data;

        const existingUserWithEmail = await prisma.user.findUnique({
            where: { email },
            select: { id: true },
        });

        if (existingUserWithEmail) {
            throw new BadRequestError("User with this email already exists");
        }

        const existingUserWithUsername = await prisma.user.findUnique({
            where: { username },
            select: { id: true },
        });

        if (existingUserWithUsername) {
            throw new BadRequestError("User with this username already exists");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                username,
            },
            select: {
                id: true,
                email: true,
                username: true,
                role: true,
                createdAt: true,
                updatedAt: true,
            },
        });

        const token = this.generateToken(user as User);

        return { token, user } as AuthResponse;
    }

    static async login(
        emailOrUsername: string,
        password: string
    ): Promise<AuthResponse> {
        const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailOrUsername);

        const user = await prisma.user.findUniqueOrThrow({
            where: isEmail
                ? { email: emailOrUsername }
                : { username: emailOrUsername },
        });

        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            throw new UnauthorizedError("Invalid email or password");
        }

        const token = this.generateToken(user as User);
        const publicUser = this.toPublicUser(user as User);

        return { token, user: publicUser } as AuthResponse;
    }

    static async getUserById(id: string): Promise<SafeUser> {
        const user = await prisma.user.findUniqueOrThrow({
            where: { id },
        });

        return this.toPublicUser(user as User);
    }

    static async getAllUsers(): Promise<SafeUser[]> {
        const users = (await prisma.user.findMany({
            orderBy: { createdAt: "desc" },
        })) as User[];

        return users.map(this.toPublicUser);
    }

    private static toPublicUser(user: User): SafeUser {
        const { password, ...publicData } = user;
        return publicData;
    }

    private static generateToken(user: SafeUser): string {
        return jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            env.JWT_SECRET,
            { expiresIn: env.JWT_EXPIRES_IN as JWTDateValue }
        );
    }
}

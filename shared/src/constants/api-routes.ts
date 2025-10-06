export const API_ROUTES = {
    AUTH: {
        LOGIN: "/auth/login",
        REGISTER: "/auth/register",
        FORGOT: "/auth/forgot",
        LOGOUT: "/auth/logout",
        ME: "/auth/me",
    },
    USERS: {
        BASE: "/users",
        BY_ID: (id: string) => `/users/${id}`,
    },
} as const;

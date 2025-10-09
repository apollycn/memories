export interface PaginationParams<T> {
    cursor?: T;
    limit?: number;
}

export interface PaginatedResponse<T, K> {
    data: K[];
    pagination: {
        nextCursor?: T;
        limit: number;
        hasMore: boolean;
    };
}

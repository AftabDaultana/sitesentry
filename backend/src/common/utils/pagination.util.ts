export interface PaginationQuery {
  page?: string | number;
  limit?: string | number;
}

export interface PaginationParams {
  page: number;
  limit: number;
  skip: number;
  take: number;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface PaginatedResult<T, K extends string = 'items'> {
  pagination: PaginationMeta;
  [key: string]: T[] | PaginationMeta | undefined;
}

export function getPaginationParams(
  query?: PaginationQuery,
  defaults = { page: 1, limit: 10, maxLimit: 100 },
): PaginationParams {
  const rawPage = Number.parseInt(String(query?.page ?? defaults.page), 10);
  const rawLimit = Number.parseInt(String(query?.limit ?? defaults.limit), 10);

  const page = Number.isNaN(rawPage) || rawPage < 1 ? defaults.page : rawPage;
  const limit =
    Number.isNaN(rawLimit) || rawLimit < 1
      ? defaults.limit
      : Math.min(rawLimit, defaults.maxLimit);

  return {
    page,
    limit,
    skip: (page - 1) * limit,
    take: limit,
  };
}

export function buildPaginatedResponse<T, K extends string>(
  key: K,
  items: T[],
  total: number,
  page: number,
  limit: number,
): Record<K, T[]> & { pagination: PaginationMeta } {
  const totalPages = Math.max(1, Math.ceil(total / limit));

  return {
    [key]: items,
    pagination: {
      page,
      limit,
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
  } as Record<K, T[]> & { pagination: PaginationMeta };
}

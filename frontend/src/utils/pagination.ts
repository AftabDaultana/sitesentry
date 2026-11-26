export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface PaginationQueryParams {
  page?: number;
  limit?: number;
}

export function normalizePaginationParams(
  params?: PaginationQueryParams,
  defaults = { page: 1, limit: 10 },
): { page: number; limit: number } {
  const page =
    params?.page && params.page > 0 ? Math.floor(params.page) : defaults.page;
  const limit =
    params?.limit && params.limit > 0
      ? Math.floor(params.limit)
      : defaults.limit;

  return { page, limit };
}

export function getNextPage(currentPage: number, totalPages: number): number {
  return Math.min(totalPages, currentPage + 1);
}

export function getPrevPage(currentPage: number): number {
  return Math.max(1, currentPage - 1);
}

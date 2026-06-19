export type PaginationOptions = {
  page?: number;
  pageSize?: number;
  skip?: number;
  take?: number;
};

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 12;
const MAX_PAGE_SIZE = 100;

function toPositiveInteger(value: number | undefined, fallback: number) {
  if (!Number.isFinite(value) || value === undefined) {
    return fallback;
  }

  return Math.max(1, Math.floor(value));
}

export function resolvePagination(options: PaginationOptions = {}) {
  if (options.skip !== undefined || options.take !== undefined) {
    return {
      skip: Math.max(0, Math.floor(options.skip ?? 0)),
      take: Math.min(
        MAX_PAGE_SIZE,
        toPositiveInteger(options.take, DEFAULT_PAGE_SIZE),
      ),
    };
  }

  const page = toPositiveInteger(options.page, DEFAULT_PAGE);
  const pageSize = Math.min(
    MAX_PAGE_SIZE,
    toPositiveInteger(options.pageSize, DEFAULT_PAGE_SIZE),
  );

  return {
    skip: (page - 1) * pageSize,
    take: pageSize,
  };
}

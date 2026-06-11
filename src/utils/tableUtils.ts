export const PAGE_SIZE = 10;

export function filterData<T>(data: T[], query: string): T[] {
  const trimmed = query.trim();
  if (!trimmed) return data;

  const lower = trimmed.toLowerCase();

  return data.filter((row) =>
    Object.values(row as Record<string, unknown>).some((val) =>
      String(val).toLowerCase().includes(lower)
    )
  );
}

export function paginateData<T>(data: T[], currentPage: number, pageSize: number): T[] {
  const startIndex = (currentPage - 1) * pageSize;
  return data.slice(startIndex, startIndex + pageSize);
}

export function getTotalPages(totalItems: number, pageSize: number): number {
  return Math.max(1, Math.ceil(totalItems / pageSize));
}

export function clampPage(page: number, totalPages: number): number {
  return Math.min(Math.max(1, page), totalPages);
}

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

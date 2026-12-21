export function getPageWindow(current: number, totalPages: number, size = 5): number[] {
  if (totalPages <= 0) return [];

  const length = Math.min(size, totalPages);
  const centeredStart = current - Math.floor(length / 2);
  const start = Math.min(Math.max(centeredStart, 0), totalPages - length);
  return Array.from({ length }, (_, index) => start + index);
}

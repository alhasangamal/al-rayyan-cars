export function formatPrice(value: number | string | null | undefined) {
  const numericValue = Number(value || 0);

  if (!Number.isFinite(numericValue)) {
    return '0';
  }

  return Math.round(numericValue)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

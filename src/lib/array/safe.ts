/** Safe array aggregations — always provide initial values to avoid reduce crashes on empty arrays. */

export const sum = (arr: number[]): number => arr.reduce((a, b) => a + b, 0);

export const max = (arr: number[]): number | null => (arr.length === 0 ? null : Math.max(...arr));

export const min = (arr: number[]): number | null => (arr.length === 0 ? null : Math.min(...arr));

export const avg = (arr: number[]): number | null =>
  arr.length === 0 ? null : sum(arr) / arr.length;

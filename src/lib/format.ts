/** Compact dollars: 1_200_000_000 → "$1.2B", 874_000_000 → "$874M". */
export function formatMoney(amount: number, maxDecimals = 1): string {
  const units: [number, string][] = [
    [1e9, 'B'],
    [1e6, 'M'],
    [1e3, 'K'],
  ];
  for (const [size, suffix] of units) {
    if (Math.abs(amount) >= size) {
      const n = amount / size;
      return `$${trim(n, maxDecimals)}${suffix}`;
    }
  }
  return `$${trim(amount, maxDecimals)}`;
}

/** Fraction to percent label: 0.02 → "2%". */
export function formatPercent(fraction: number): string {
  return `${trim(fraction * 100, 1)}%`;
}

/** "2026-12-18" → "Dec 18, 2026". Parsed as UTC so the day never shifts. */
export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatCount(n: number): string {
  return n.toLocaleString('en-US');
}

function trim(n: number, maxDecimals: number): string {
  return Number(n.toFixed(maxDecimals)).toString();
}

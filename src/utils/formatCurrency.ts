/** Compact Naira formatting for chart axes and dense UI (K / M / B / T). */

export type CompactScale = {
    divisor: number;
    suffix: string;
};

export function getCompactScale(maxAbs: number): CompactScale {
    const abs = Math.abs(maxAbs);
    if (abs >= 1_000_000_000_000) return { divisor: 1_000_000_000_000, suffix: 'T' };
    if (abs >= 1_000_000_000) return { divisor: 1_000_000_000, suffix: 'B' };
    if (abs >= 1_000_000) return { divisor: 1_000_000, suffix: 'M' };
    if (abs >= 1_000) return { divisor: 1_000, suffix: 'K' };
    return { divisor: 1, suffix: '' };
}

/** Format a value using a shared axis scale so all ticks stay consistent. */
export function formatCompactNaira(value: number, scale?: CompactScale, digits = 1): string {
    const resolved = scale ?? getCompactScale(value);
    const scaled = value / resolved.divisor;
    const formatted = resolved.suffix
        ? scaled.toFixed(digits)
        : Math.round(scaled).toLocaleString();
    return `₦${formatted}${resolved.suffix}`;
}

/** Format a single value with its own best unit (tooltips, summaries). */
export function formatCompactNairaAuto(value: number, digits = 1): string {
    return formatCompactNaira(value, getCompactScale(value), digits);
}

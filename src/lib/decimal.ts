/**
 * Parse a non-negative decimal typed by a person. Accepts "." or "," as the
 * decimal separator (German keyboards type a comma), and an unfinished
 * number like "1." or "1,". Returns null for anything else, including "".
 */
export const parseDecimal = (text: string): number | null => {
    const normalized = text.trim().replace(",", ".");
    if (!/^(\d+\.?\d*|\.\d+)$/.test(normalized)) return null;
    const value = Number(normalized);
    return Number.isFinite(value) ? value : null;
};

/** Format a number for an input, with the decimal separator of `language`. */
export const formatDecimal = (value: number, language: string): string => {
    if (!Number.isFinite(value)) return "";
    const separator = new Intl.NumberFormat(language)
        .formatToParts(1.5)
        .find((part) => part.type === "decimal")?.value;
    return String(value).replace(".", separator ?? ".");
};

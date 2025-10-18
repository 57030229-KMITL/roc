// Centralized number & currency formatting utilities used by both new modules and legacy scripts.
export const DEFAULT_CONFIG = {
    currencySymbol: '฿', // default currency symbol (Thai baht)
    useThaiDigits: false,  // set true to convert digits to Thai numerals; default false => Arabic (Western) digits
    gdpShortFormat: true   // use short scale (K/M/B) for very large GDP values when requested
};

const THAI_DIGITS = ['๐','๑','๒','๓','๔','๕','๖','๗','๘','๙'];

function toThaiDigits(str) {
    return String(str).replace(/[0-9]/g, d => THAI_DIGITS[Number(d)]);
}

function applyThaiOption(s, opts) {
    if (opts && opts.useThaiDigits) return toThaiDigits(s);
    return s;
}

function shortScale(n) {
    const abs = Math.abs(n);
    if (abs >= 1e12) return (n / 1e12).toFixed(2) + 'T';
    if (abs >= 1e9) return (n / 1e9).toFixed(2) + 'B';
    if (abs >= 1e6) return (n / 1e6).toFixed(2) + 'M';
    if (abs >= 1e3) return (n / 1e3).toFixed(2) + 'K';
    return String(n);
}

export function formatNumber(n, opts = {}) {
    const cfg = { ...DEFAULT_CONFIG, ...(opts.config||{}) };
    if (n === undefined || n === null || isNaN(Number(n))) return applyThaiOption('0', cfg);
    const num = Number(n);
    if (opts && opts.short && cfg.gdpShortFormat) {
        return applyThaiOption(shortScale(num), cfg);
    }
    // Default: integer formatting with thousand separators
    const rounded = Math.floor(num);
    const s = rounded.toLocaleString();
    return applyThaiOption(s, cfg);
}

export function formatCurrency(n, opts = {}) {
    const cfg = { ...DEFAULT_CONFIG, ...(opts.config||{}) };
    const numStr = formatNumber(n, opts);
    return `${cfg.currencySymbol}${numStr}`;
}

export default { formatNumber, formatCurrency, DEFAULT_CONFIG };

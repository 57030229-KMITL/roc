// Runs after boot and formats numeric UI spans using window.__FORMAT when available.
import format from '../utils/format.js';

function tryFormatId(id, value, opts) {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__FORMAT && window.__FORMAT.formatNumber) {
        el.textContent = window.__FORMAT.formatNumber(value, opts);
    } else {
        el.textContent = (Math.floor(value) || 0).toLocaleString();
    }
}

export function formatAll(state) {
    tryFormatId('cashValue', state.cash, { config: { currencySymbol: '฿' } });
    tryFormatId('netWorthValue', state.netWorth, { config: { currencySymbol: '฿' } });
    tryFormatId('gdpValue', state.government ? state.government.gdp : state.gdp, { config: { currencySymbol: '฿' }, short: true });
    tryFormatId('govSummaryGdp', state.government ? state.government.gdp : state.gdp, { config: { currencySymbol: '฿' }, short: true });
    // budget and other fields are handled in main.js as well; keep this lightweight.
}

export default { formatAll };

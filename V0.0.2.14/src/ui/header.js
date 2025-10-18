import dom from './domUtils.js';
import format from '../utils/format.js';

let _intervalId = null;

export function renderHeader(state) {
    try {
        const cash = state && state.cash != null ? state.cash : (window.state && window.state.cash);
        const netWorth = state && state.netWorth != null ? state.netWorth : (window.state && window.state.netWorth);
        // GDP may live under state.government.gdp in legacy state
        const gdp = (state && state.government && state.government.gdp != null) ? state.government.gdp : (state && state.gdp != null ? state.gdp : (window.state && window.state.government && window.state.government.gdp));
        const date = state && state.date != null ? state.date : (window.state && window.state.date);

    // Note: HTML template already renders a leading currency symbol ("$") around these spans.
    // Write only the numeric portion into the span to avoid duplicate symbols.
    // use central formatter; header HTML already contains the currency symbol
    // use central formatter (default config uses ฿ and Thai digits)
    dom.setText('cashValue', format.formatNumber(cash));
    dom.setText('netWorthValue', format.formatNumber(netWorth));
    // GDP: use short format for readability when large
    dom.setText('gdpValue', format.formatNumber(gdp, { short: true }));

        // Date can be an object like {day, year} or a string. Format accordingly.
        let dateText = '';
        if (date) {
            if (typeof date === 'string') {
                // Sanitize string input to prevent XSS
                dateText = String(date).replace(/[<>"'&]/g, '');
            } else if (typeof date === 'object') {
                // prefer day/year fields
                const day = date.day != null ? Number(date.day) : Number(date.Day || date.d);
                const year = date.year != null ? Number(date.year) : Number(date.Year || date.y);
                if (!isNaN(day) && !isNaN(year)) {
                    dateText = `วัน ${day}, ปี ${year}`;
                } else {
                    dateText = 'Invalid date';
                }
            } else {
                dateText = String(date).replace(/[<>"'&]/g, '');
            }
        }
        dom.setText('date', dateText);
    } catch (e) {
        console.warn('renderHeader failed', e);
    }
}

// Indicate that this header module is responsible for updating the small header widgets
// so legacy code can avoid writing the same DOM nodes and causing flicker.
try { window.__HEADER_OWNS = true; } catch (e) { /* ignore in non-browser env */ }

export function startHeaderAutoUpdate(intervalMs = 1000) {
    stopHeaderAutoUpdate();
    // Try to import state module dynamically so this file doesn't hard-require it at load time
    try {
        import('../state.js').then(mod => {
            _intervalId = setInterval(() => {
                try {
                    // Avoid flicker while nextDay processes; wait until it's finished
                    if (window.nextDayInProgress) return;
                    const s = mod.getState ? mod.getState() : window.state;
                    renderHeader(s);
                } catch (err) {
                    console.warn('Header update error', err);
                }
            }, intervalMs);
        }).catch(err => console.warn('Could not load state module for header', err));
    } catch (e) {
        console.warn('startHeaderAutoUpdate error', e);
    }
}

export function stopHeaderAutoUpdate() {
    if (_intervalId) {
        clearInterval(_intervalId);
        _intervalId = null;
    }
}

export default { renderHeader, startHeaderAutoUpdate, stopHeaderAutoUpdate };

// Small DOM utility helpers that work with the bridge created in src/ui/bridgeDom.js
// They use window.UI (populated by the bridge) when available, falling back to standard DOM lookups.

const _cache = new Map();

function resolve(idOrEl) {
    if (!idOrEl) return null;
    if (idOrEl instanceof Element) return idOrEl;
    if (typeof idOrEl === 'string') {
        if (_cache.has(idOrEl)) return _cache.get(idOrEl);
        const el = (window.UI && window.UI[idOrEl]) || document.getElementById(idOrEl) || null;
        if (el) _cache.set(idOrEl, el);
        return el;
    }
    return null;
}

export function setText(idOrEl, value) {
    const el = resolve(idOrEl);
    if (!el) return false;
    const newText = (value !== undefined && value !== null) ? String(value) : '';
    if (el.textContent === newText) return true; // avoid unnecessary DOM write
    el.textContent = newText;
    return true;
}

function sanitizeHTML(html) {
    if (!html) return '';
    // Create a temporary element to safely parse HTML
    const temp = document.createElement('div');
    temp.textContent = html; // This escapes all HTML entities
    return temp.innerHTML;
}

export function setHTML(idOrEl, html) {
    const el = resolve(idOrEl);
    if (!el) return false;
    // For safety, use textContent instead of innerHTML for user content
    const sanitized = sanitizeHTML(html || '');
    if (el.innerHTML === sanitized) return true;
    el.innerHTML = sanitized;
    return true;
}

export function setVisible(idOrEl, visible = true) {
    const el = resolve(idOrEl);
    if (!el) return false;
    el.style.display = visible ? '' : 'none';
    return true;
}

export function onClick(idOrEl, handler) {
    const el = resolve(idOrEl);
    if (!el) return false;
    el.addEventListener('click', handler);
    return true;
}

export default {
    resolve, setText, setHTML, setVisible, onClick
};

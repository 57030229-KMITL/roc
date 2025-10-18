import { loadScriptsInOrder } from './loader.js';
import * as devTools from './devTools.js';

import * as uiCore from './ui/core.js';

// Expose dev tools globally for use in onclick attributes and console
for (const key in devTools) {
    if (typeof devTools[key] === 'function') {
        window[key] = devTools[key];
    }
}

// Expose core UI functions globally for legacy code
for (const key in uiCore) {
    if (typeof uiCore[key] === 'function') {
        window[key] = uiCore[key];
    }
}

// Expose formatting utilities globally so legacy scripts can use a single canonical formatter.
import('./utils/format.js').then(mod => { window.__FORMAT = mod.default || mod; }).catch(() => {});

// This module bootstraps the legacy non-module scripts in proper order.
// It keeps existing files unchanged while allowing future refactors into ES modules.

// Legacy files live in the parent folder; reference them with ../ so we don't attempt
// to load the ES module entry file (`src/bootstrap.js`) as a legacy script.
const scripts = [
    '../legacy/MINISTER_CANDIDATES.js',
    '../legacy/employees.js',
    '../legacy/businesses.js',
    '../legacy/gameData.js',
    '../legacy-main.js'
];

window.appBoot = async function bootLegacy() {
    try {
        await loadScriptsInOrder(scripts);
        // after legacy scripts are loaded, import bridge module to collect data
        const [{ default: GAME_DATA }, stateModule] = await Promise.all([
            import('./data/bridgeGameData.js'),
            import('./state.js')
        ]);

        window.GAME_DATA = window.GAME_DATA || GAME_DATA;

        // If legacy scripts defined `state`, bind it into our state module
        if (typeof window.state !== 'undefined') {
            stateModule.setState(window.state);
        }

        if (typeof init === 'function') init();

        // If any inline onclicks were invoked before legacy scripts defined their functions,
        // we queued them in window.__deferredCalls by the lightweight stubs placed in index.html.
        // Now flush them against the real implementations (if present).
        try {
            if (Array.isArray(window.__deferredCalls) && window.__deferredCalls.length) {
                const calls = window.__deferredCalls.slice();
                window.__deferredCalls.length = 0;
                for (const c of calls) {
                    try {
                        const fn = window[c.name];
                        if (typeof fn === 'function' && !fn.__isProxy) {
                            fn.apply(c.context || window, c.args || []);
                        } else {
                            // If still a proxy, re-queue so another module can handle it later
                            window.__deferredCalls.push(c);
                        }
                    } catch (e) {
                        console.warn('Failed to flush deferred call', c.name, e);
                    }
                }
            }
        } catch (e) { /* ignore */ }
        console.info('Legacy scripts loaded, GAME_DATA bridged, state bound, and init() called.');
    } catch (err) {
        console.error('Boot error:', err);
    }
    
        // wire DOM bridge so new modules can access common elements via window.UI
        try {
            await import('./ui/bridgeDom.js');
            // run optional formatting bridge if present
            import('./ui/formatBridge.js').then(mod => {
                import('./state.js').then(sm => {
                    try {
                        const s = sm.getState ? sm.getState() : window.state;
                        mod.formatAll(s);
                    } catch (e) { /* ignore */ }
                }).catch(() => {
                    try { mod.formatAll(window.state); } catch (e) { /* ignore */ }
                });
            }).catch(() => {});
        } catch (e) {
            console.warn('UI bridge failed to load', e);
        }

        // Initialize UI modules (tabs, etc.)
        try {
            const tabsModule = await import('./ui/tabs.js');
            if (tabsModule && tabsModule.initTabs) tabsModule.initTabs();
        } catch (e) {
            console.warn('Tabs module failed to initialize', e);
        }

        // After boot, start header updater if available
        try {
            import('./ui/header.js').then(h => {
                if (h && h.startHeaderAutoUpdate) h.startHeaderAutoUpdate(1000);
            }).catch(() => {});
        } catch (e) {
            // ignore
        }
};

// Auto-boot after DOMContentLoaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { window.appBoot(); });
} else {
    window.appBoot();
}

// Expose a helper to enable a debug cash watcher from the console: call enableCashWatcher()
window.enableCashWatcher = async function enableCashWatcher() {
    try {
        const mod = await import('./debug/cashWatcher.js');
        if (mod && mod.enableCashWatcher) {
            mod.enableCashWatcher(window.state);
            console.log('cashWatcher enabled — writes to state.cash will be traced in console');
        }
    } catch (e) {
        console.error('Failed to enable cashWatcher', e);
    }
}

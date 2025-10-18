// Temporary debug helper: wrap the global state in a Proxy that logs any writes to `cash`.
export function enableCashWatcher(stateObj) {
    if (!stateObj || stateObj.__isCashWatched) return stateObj;

    const handler = {
        set(target, prop, value) {
            if (prop === 'cash') {
                try {
                    console.groupCollapsed('[cashWatcher] state.cash change');
                    console.log('old:', target.cash, 'new:', value);
                    console.trace();
                    console.groupEnd();
                } catch (e) {
                    console.warn('cashWatcher error', e);
                }
            }
            target[prop] = value;
            return true;
        }
    };

    const proxy = new Proxy(stateObj, handler);
    // mark it so we don't wrap twice
    proxy.__isCashWatched = true;
    // replace global reference
    if (typeof window !== 'undefined') window.state = proxy;
    return proxy;
}

export default { enableCashWatcher };

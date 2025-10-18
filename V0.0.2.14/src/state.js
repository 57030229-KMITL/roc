// State accessors for modules. Legacy code stores state in a global variable (in the legacy script scope).
// This module provides a safe runtime accessor to that global state.

export function getState() {
    return typeof window !== 'undefined' ? window.state : undefined;
}

export function setState(newState) {
    if (typeof window !== 'undefined') {
        window.state = newState;
    }
    return getState();
}

export default {
    getState,
    setState
};

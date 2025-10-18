// Lightweight loader to wrap existing non-module scripts into a promise-based loader.
function isValidPath(path) {
    if (typeof path !== 'string' || path.length === 0) return false;
    
    // Prevent XSS by blocking dangerous characters and patterns
    const dangerousPatterns = [/<|>|javascript:|data:|vbscript:|on\w+=/i];
    if (dangerousPatterns.some(pattern => pattern.test(path))) return false;
    
    // Only allow .js and .mjs files
    return path.endsWith('.js') || path.endsWith('.mjs');
}

function sanitizePath(path) {
    // Remove any potential XSS vectors
    return path.replace(/[<>"']/g, '');
}

export function loadScript(path) {
    return new Promise((resolve, reject) => {
        if (!isValidPath(path)) {
            reject(new Error('Invalid script path'));
            return;
        }
        
        const sanitizedPath = sanitizePath(path);
        const s = document.createElement('script');
        s.src = sanitizedPath;
        s.defer = true;
        s.onload = () => resolve(sanitizedPath);
        s.onerror = (e) => reject(new Error(`Failed to load ${sanitizedPath}`));
        document.head.appendChild(s);
    });
}

export async function loadScriptsInOrder(paths) {
    for (const p of paths) {
        await loadScript(p);
    }
}

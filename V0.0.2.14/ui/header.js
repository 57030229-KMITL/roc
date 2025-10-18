// Fallback wrapper so legacy dynamic imports that reference '/ui/header.js'
// will work. Re-exports the real module implemented under src/ui/header.js
export * from '../src/ui/header.js';
export { default } from '../src/ui/header.js';

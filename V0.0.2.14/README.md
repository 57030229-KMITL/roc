Project refactor notes

What I did:
- Added `src/loader.js` and `src/bootstrap.js` to bootstrap existing legacy scripts as a first step toward modularization.
- Loader provides `loadScript` and `loadScriptsInOrder` to preserve order-dependent globals while enabling incremental refactors.

Note: the ES bootstrap was created as `src/bootstrap.js` to avoid a filename collision with the legacy `main.js` at project root. The legacy runtime file has been copied to `legacy-main.js` and `src/bootstrap.js` now loads that file.

Next steps you can take:
- Gradually convert `gameData.js`, `legacy-main.js`, `businesses.js`, etc. into ES modules under `src/` and replace references in `src/bootstrap.js`.
- Remove global DOM lookups from `main.js` and move them into a UI module that imports state from a core module.
- Add linting (ESLint) and a lightweight bundler (Vite) if you want module hot-reload.

How to run in the browser:
- Open `index.html` in a modern browser (no server needed). The new `src/bootstrap.js` module loads legacy scripts (including `legacy-main.js`) automatically.

Notes:
- I intentionally didn't change the large JS files yet to avoid introducing regressions. I'll follow up by splitting them into logical modules if you want.

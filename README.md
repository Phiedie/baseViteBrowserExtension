# Base Vite Browser Extension

Minimal Vite + JavaScript starter for Manifest V3 extensions.

## Quick start

1. Install deps

```bash
npm install
```

2. Build once (outputs `dist/`)

```bash
npm run build
```

3. Load the unpacked extension

- Chrome/Edge: `chrome://extensions` or `edge://extensions`
- Enable Developer Mode
- Click "Load unpacked" and select the `dist` folder

4. Watch mode during development

```bash
npm run dev
```

Reload the extension after rebuilds.

## Project layout

- `public/manifest.json` - Manifest V3
- `src/background.js` - Service worker
- `src/content.js` - Content script
- `src/popup/` - Popup UI
- `src/options/` - Options page
- `src/styles.css` - Shared styles

## Notes

- Output filenames are stable (`background.js`, `content.js`, `popup.html`, `options.html`) so the manifest stays simple.
- Add icons under `public/` and reference them in the manifest when ready.

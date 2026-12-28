# Banner recipe

`banner.png` (2560×640) is rendered from `banner.html` (1280×320 logical pixels at 2× device scale).

```bash
node assets/banner/render.mjs
```

- `render.mjs` launches a local Chromium-based browser (Edge or Chrome, override with `BROWSER_BIN`) in headless mode and writes `banner.png` at the repository root.
- `manifest.json` records the pixel size, byte count, SHA-256 and the palette.
- Fonts are resolved from the local system: **Bahnschrift SemiCondensed** (display), **Segoe UI** (body), **Cascadia Mono** (labels). Text may reflow slightly on machines without those fonts; re-check the rendered PNG before committing.
- Edit copy, layout and colours in `banner.html`, re-render, then look at the PNG before committing.

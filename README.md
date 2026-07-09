# public/

Static assets served at the site root. Files here are copied verbatim into the
build output (`dist/`).

## Required icons (TODO before first real deploy)

The PWA manifest in `vite.config.ts` references these files. They are **not
yet generated** — the build will warn until they exist:

| File                          | Size       | Purpose                              |
|-------------------------------|------------|--------------------------------------|
| `favicon.svg`                 | scalable   | Browser tab icon                     |
| `apple-touch-icon.png`        | 180×180    | iOS home screen icon                 |
| `pwa-192x192.png`             | 192×192    | Android home screen icon             |
| `pwa-512x512.png`             | 512×512    | Android splash + install prompt      |
| `pwa-maskable-512x512.png`    | 512×512    | Android adaptive icon (safe zone)    |

Generate these from the final Lumière mark (`design/aurore-mat/mark.jsx`)
when the visual-identity PR (PR 3) lands. Until then, the app works but the
Add-to-Home-Screen experience uses browser defaults.

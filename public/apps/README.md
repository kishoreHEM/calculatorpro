# HK Apps — Application Assets Guide

This directory stores real, verified visual assets for each HK Apps Android application.

## Folder Structure

Each application has its own folder matching its `slug` in `src/data/apps.ts`:

```text
public/apps/
├── calculator-pro/
│   ├── icon.png                  # Optional: 512x512 PNG app icon
│   ├── feature-graphic.png       # Optional: 1024x500 PNG Google Play banner
│   └── screenshots/
│       ├── 01.png                # Optional: Genuine Android screenshots (e.g. 1080x1920 or 1080x2400)
│       └── 02.png
├── cam-docscanner/
├── india-govt-jobs-alerts/
├── to-do-pro/
├── tetris-pro/
└── wipetext/
```

## How to Publish Real Assets & Play Store Details

1. Place verified images inside the app's folder under `public/apps/<slug>/`.
2. Update the matching entry in `src/data/app-assets.ts`:
   - `icon`: `"/apps/<slug>/icon.png"`
   - `featureGraphic`: `{ src: "/apps/<slug>/feature-graphic.png", alt: "..." }`
   - `screenshots`: `[{ src: "/apps/<slug>/screenshots/01.png", alt: "...", caption: "..." }]`
   - `googlePlay`: `{ url: "https://play.google.com/store/apps/details?id=...", verified: true }`
   - `release`: `{ version: "1.0.0", releaseDate: "2026-01-15", minAndroid: "Android 8.0+" }`
3. Update `availability` in `src/data/apps.ts` to `"available"` once the Google Play listing is live.

Missing or broken image paths automatically fall back to branded UI placeholders. Download buttons appear only when `googlePlay.verified` is `true` and a valid `googlePlay.url` is provided.

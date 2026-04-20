# Workshop hero illustrations (Freepik)

Add exported images here so each section can show a hero illustration. The app reads paths from [`src/content/sectionIllustrations.ts`](../../src/content/sectionIllustrations.ts).

## Required filenames

| File | Section |
|------|---------|
| `section-1-icebreaker.webp` | Icebreaker |
| `section-2-fundamentals.webp` | Fundamentals |
| `section-3-sonic-audit.webp` | Sonic Audit |
| `section-4-creative.webp` | Creative Challenge |
| `section-5-share.webp` | Share-Back |
| `section-6-resources.webp` | Resources |

Use **WebP** or **PNG**; if you use PNG, update the `src` values in `sectionIllustrations.ts` to `.png`.

## Freepik workflow

1. Search [Freepik](https://www.freepik.com/) for illustrations that match each workshop theme (sound, audio, UX, teamwork, etc.).
2. Download under the license that applies to your account (Premium, Free with attribution, etc.).
3. Rename exports to match the table above and place them in this folder.
4. Update `creditLine` in `sectionIllustrations.ts` with the exact attribution text Freepik requires (often **“Designed by … / Freepik”** with a link).

Until files exist, the presentation shows a **Material-style placeholder** so nothing breaks.

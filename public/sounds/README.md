# Sound Files

Workshop audio lives in this folder as **WAV** files (generated placeholders, royalty-free synthesis).

## Bundled files

| File | Used in |
|------|-----------|
| `slack-notification.wav` | Section 1 — icebreaker |
| `netflix-tadum.mp3` | Section 1 — **Quick Sounds** clip ([Netflix tou doum](https://quicksounds.com/sound/26795/netflix-tou-doum)); follow their [license terms](https://quicksounds.com/) for your use case |
| `vinyl-crackle.wav` | Section 1 |
| `error-buzz.wav` | Section 1 |
| `swoosh.wav` | Section 1 |
| `success.wav` | Section 2 |
| `notification.wav` | Section 2 |

## Regenerate

From the repo root:

```bash
node scripts/generate-workshop-sounds.mjs
```

Or: `npm run generate:sounds` (if defined in `package.json`).

## Replace with your own

You can swap in real MP3/WAV recordings (watch copyright for brand sounds like Netflix/Slack). Keep the same filenames **or** update paths in `Section1_Icebreaker.tsx` and `Section2_Fundamentals.tsx`.

## Testing

After adding or regenerating files, refresh the app and use each **Play** button; if a file is missing, the player shows an error line under the control.

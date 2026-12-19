# A Little World For You — For Jaanu

An intimate, vintage-inspired personal sanctuary built with React, TypeScript, Tailwind CSS, Framer Motion, HTML Canvas, Web Audio API, and Python (Pillow + NumPy).

## Central Configuration

All text, letters, contact details, countdown date, Polaroid captions, and audio source settings live in:
- `src/content/worldContent.ts`

## Organized Asset Directories

- `public/assets/textures` — Pillow/NumPy-generated paper grain, antique desk wood, and M. atmospheric textures
- `public/assets/flowers` — Typographic bouquet stem & foliage artwork
- `public/assets/music` — Place your legitimate `m.mp3` file here and set `musicExperience.localAudioUrl: "./assets/music/m.mp3"`
- `public/assets/photographs` — Place your Polaroid photographs here and reference them in `memoriesGallery.items`

## Scripts

```bash
npm run dev
npm run build
```

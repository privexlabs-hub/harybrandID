# Using the Hary asset files

## Which logo file?
- Website, app, email, slides → **SVG** (sharp at every size). Use PNG only where SVG isn't accepted.
- Office documents (Word, PowerPoint) → **PNG 1600px** transparent, or SVG in current Office versions.
- Professional print → **SVG** or a PDF/EPS converted from it. Never use PNG for print.
- Light grounds → Charcoal files. Dark grounds → Ivory files. Photos → whichever passes 4.5:1, placed on a calm area of the image.

## Which configuration?
- **Horizontal**: the default.
- **Stacked**: square or tall spaces (cover pages, signage, merchandise).
- **Symbol alone**: only where Hary is already identified (app icon, favicon, social avatar, watermark, pattern of use), or at sizes below 72 px wide.

## Small sizes
The symbol has no gaps or thin parts, so the same artwork works from 16 px up. There is intentionally **no** small-size variant. Minimum sizes: symbol 12 px / 4 mm; horizontal logo 72 px / 20 mm wide.

## Favicon snippet
```html
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
```

## Making a PDF from a template
Open the .dc.html file → Print → Save as PDF. Each page is already sized correctly.

## Updating the brand
1. Save the changed asset as a new version (v02).
2. Get approval from the brand owner.
3. Rename the approved file FINAL, move the old one to 16_ARCHIVE as SUPERSEDED, and update the asset index.

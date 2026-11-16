# 01 Website assets

| Folder | Contents |
|---|---|
| Header_Logo | Horizontal logo, Charcoal and Ivory. Display height 24–28 px |
| Footer_Logo | Horizontal logo, Charcoal and Ivory, plus the symbol alone for compact footers. Display height 20–24 px |
| Favicon | SVG favicon (switches with dark mode) plus 16/32/48 px PNG, apple-touch-icon and Android icons |
| Website_Banners | Hero banners for site builders that need an image, plus the default share (Open Graph) image |
| Website_Backgrounds | Section backgrounds with the Crop; solid colours come from the CSS tokens |
| Website_Icons | The 20 brand line icons (copies of 05/03) |
| Section_Graphics | Ground Line (Charcoal, Ivory) and Symbol Frame mask |
| Website_Illustrations | Not used, by design (see 05_BRAND_VISUAL_ELEMENTS/04_ILLUSTRATIONS) |

**Prefer live text.** Hero headlines should be HTML text in Instrument Sans, not baked into images, so they stay accessible, translatable and sharp. Use the banner PNGs only where a platform forces an image.

```html
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:image" content="https://hary.com/HARY_Web_Share_Image_1200x630_v01.png">
```

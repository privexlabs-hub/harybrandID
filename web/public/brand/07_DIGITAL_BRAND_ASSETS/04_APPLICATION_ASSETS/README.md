# 04 Application assets

| Folder | Contents |
|---|---|
| App_Icons | Icon master 1024 (Charcoal and Ivory) plus 1024/512/180 px PNG. The OS applies the corner mask; never pre-round |
| Splash_Screens | iOS 1290 × 2796 and Android 1080 × 2400: Ivory symbol centred on Charcoal |
| Interface_Icons | The 20-icon SVG sprite. Use `<svg><use href="#hary-icon-check"/></svg>`; colour follows CSS currentColor |
| App_Branding | Google Play feature graphic 1024 × 500, colour and font tokens (CSS) |

## Splash screens
- Charcoal background, symbol at 24% of the width, centred. No wordmark, no tagline
- Android 12+ uses the system splash API: supply the symbol as the adaptive icon and set the background to #171A19

## Interface
- Text Charcoal on White or Ivory; secondary text Graphite #3D413F
- Interactive elements Charcoal; sharp corners or a 2 px radius at most
- Touch targets at least 44 × 44 px

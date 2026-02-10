# Kasana Favicon System

This directory contains all favicon and app icon files for the Kasana application.

## Files Overview

### Source File

- **favicon.svg** - SVG source file with 'K' monogram and gradient background (indigo to purple)

### Generated Files (DO NOT EDIT MANUALLY)

All PNG and ICO files are generated from `favicon.svg` using the `npm run favicons` script:

- **favicon.ico** - Legacy browsers (32x32 PNG format)
- **favicon-16x16.png** - Small size for browser tabs
- **favicon-32x32.png** - Standard size for browser tabs
- **favicon-48x48.png** - High DPI browser tabs
- **apple-touch-icon.png** - iOS home screen icon (180x180)
- **android-chrome-192x192.png** - Android home screen (192x192)
- **android-chrome-512x512.png** - PWA splash screen (512x512)

### Manifest

- **site.webmanifest** - PWA manifest for installable web app support

## Regenerating Favicons

If you update `favicon.svg`, regenerate all favicon files:

```bash
npm run favicons
```

This will:

1. Read `public/favicon.svg`
2. Generate PNG files at various sizes (16x16, 32x32, 48x48, 180x180, 192x192, 512x512)
3. Create `favicon.ico` from the 32x32 PNG
4. Preserve `site.webmanifest`

## How It Works

The generation script (`scripts/generate-favicons.js`) uses [Sharp](https://sharp.pixelplumbing.com/) to:

- Convert SVG to PNG at different resolutions
- Maintain crisp rendering at all sizes
- Generate legacy ICO format for older browsers

## Browser Support

| File                  | Purpose                  | Browsers                           |
| --------------------- | ------------------------ | ---------------------------------- |
| favicon.svg           | Modern browsers (vector) | Chrome 80+, Firefox 41+, Safari 9+ |
| favicon.ico           | Legacy browsers          | IE, old Chrome/Firefox             |
| favicon-16x16.png     | Small tabs               | All browsers                       |
| favicon-32x32.png     | Standard tabs            | All browsers                       |
| apple-touch-icon.png  | iOS home screen          | Safari iOS                         |
| android-chrome-\*.png | Android home screen      | Chrome Android                     |

## PWA Support

The `site.webmanifest` file enables:

- Add to home screen on mobile devices
- Standalone app mode (no browser UI)
- Custom splash screen on Android
- Theme color customization

## HTML Integration

All favicon links are declared in `resources/views/app.blade.php`:

```html
<!-- Favicons for different browsers and devices -->
<link rel="icon" href="/favicon.ico" sizes="32x32" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<link rel="manifest" href="/site.webmanifest" />
<meta name="theme-color" content="#dc7046" />
```

## Design Details

### Colors (Kasana Brand)

- **Background**: #dc7046 (Terracotta 500 - Solid color)
- **Letter**: White (#FFFFFF)
- **Theme Color**: #dc7046 (Terracotta)
- **PWA Background**: #fafaf9 (Stone 50 - Light theme)

### Typography

- Letter: 'K' in custom vector path
- Style: Bold, modern, sans-serif inspired
- Positioning: Centered, optimized for small sizes

## Customization

To change the favicon design:

1. Edit `public/favicon.svg` with your preferred vector editor or code editor
2. Keep the 32x32 viewBox for consistency
3. Run `npm run favicons` to regenerate all sizes
4. Verify changes in browser (may need hard refresh: Cmd+Shift+R / Ctrl+Shift+R)

## Testing

After regenerating, verify favicons display correctly:

1. **Browser tabs**: Clear cache and reload (Cmd+Shift+R / Ctrl+Shift+R)
2. **Bookmarks**: Create a new bookmark to see the favicon
3. **iOS**: Add to home screen and check the icon
4. **Android**: Add to home screen and check the icon
5. **PWA**: Install as app and check splash screen

## Dependencies

- **sharp** (npm package): Image processing library for PNG generation
- Node.js: Required to run the generation script

## Troubleshooting

### Favicon not updating in browser

- Hard refresh: Cmd+Shift+R (Mac) / Ctrl+Shift+R (Windows/Linux)
- Clear browser cache
- Check DevTools Network tab to ensure new file is loaded

### Generation script fails

- Ensure `sharp` is installed: `npm install`
- Check Node.js version: `node --version` (should be 18+)
- Verify `public/favicon.svg` exists and is valid SVG

### Icons look blurry on high DPI screens

- The PNG files are optimized for standard DPI
- Modern browsers should use the SVG version automatically
- Consider regenerating with higher resolution multipliers if needed

## File Sizes

Approximate file sizes:

- favicon.svg: ~1 KB
- favicon.ico: ~1 KB
- favicon-16x16.png: ~500 B
- favicon-32x32.png: ~1 KB
- favicon-48x48.png: ~1.5 KB
- apple-touch-icon.png: ~5.5 KB
- android-chrome-192x192.png: ~6 KB
- android-chrome-512x512.png: ~21 KB
- site.webmanifest: ~350 B

**Total**: ~37 KB for complete favicon support across all platforms

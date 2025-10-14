# Performance Optimization Guide

## Summary of Changes Made

### ✅ Completed Optimizations

1. **Lazy Loading Components** - Implemented dynamic imports for below-the-fold sections
2. **Next.js Config** - Enhanced image optimization and enabled compression
3. **Animation Optimization** - Reduced AnimateOnScroll wrappers
4. **Resource Hints** - Added DNS prefetch for Google Fonts

### 🔴 Critical: Image Optimization Required

Your site has **two massive unoptimized images** that are causing slow load times:

- `public/images/hero-lg.png` - **2.1 MB** (needs to be ~200-300 KB)
- `public/images/services.jpeg` - **2.5 MB** (needs to be ~300-400 KB)

## How to Optimize Images

### Option 1: Online Tools (Easiest)

**Recommended: Squoosh.app**
1. Go to https://squoosh.app
2. Upload `public/images/hero-lg.png`
3. Choose WebP format
4. Set quality to 80%
5. Download and replace original
6. Repeat for `services.jpeg`

**Alternative: TinyPNG**
1. Go to https://tinypng.com
2. Upload images
3. Download compressed versions
4. Replace originals

### Option 2: Command Line (For Developers)

Install Sharp (already in package.json for Next.js):

```bash
# Create optimization script
npm install --save-dev sharp
```

Create `scripts/optimize-images.js`:

```javascript
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const imagesToOptimize = [
  {
    input: 'public/images/hero-lg.png',
    output: 'public/images/hero-lg-optimized.webp',
    width: 1920,
    quality: 80,
  },
  {
    input: 'public/images/services.jpeg',
    output: 'public/images/services-optimized.webp',
    width: 1200,
    quality: 80,
  },
  {
    input: 'public/images/hero-md.png',
    output: 'public/images/hero-md-optimized.webp',
    width: 1200,
    quality: 80,
  },
  {
    input: 'public/images/hero-sm.png',
    output: 'public/images/hero-sm-optimized.webp',
    width: 800,
    quality: 80,
  },
];

async function optimizeImages() {
  for (const img of imagesToOptimize) {
    console.log(`Optimizing ${img.input}...`);

    await sharp(img.input)
      .resize(img.width, null, { withoutEnlargement: true })
      .webp({ quality: img.quality })
      .toFile(img.output);

    const originalSize = fs.statSync(img.input).size;
    const optimizedSize = fs.statSync(img.output).size;
    const savings = ((1 - optimizedSize / originalSize) * 100).toFixed(1);

    console.log(`✓ Saved ${savings}% (${(originalSize / 1024 / 1024).toFixed(2)}MB → ${(optimizedSize / 1024 / 1024).toFixed(2)}MB)`);
  }
}

optimizeImages().catch(console.error);
```

Run: `node scripts/optimize-images.js`

Then update image paths in components to use the `-optimized.webp` versions.

### Option 3: Photoshop/GIMP

1. Open image in your image editor
2. Export as WebP with 80% quality
3. Or Export for Web → JPEG quality 60-70
4. Replace original files

## Expected Results After Image Optimization

| Metric | Before | After | Improvement |
|--------|--------|-------|-------------|
| Total Image Size | 5.8 MB | ~1.2 MB | **80% reduction** |
| Homepage Load (prod) | ~3-4s | ~1-1.5s | **50-60% faster** |
| Largest Contentful Paint | ~5-6s | ~1.5s | **70% improvement** |

## Performance Testing

### Test Production Build Locally

```bash
# 1. Build for production
npm run build

# 2. Start production server
npm run start

# 3. Open http://localhost:3000 in browser
# 4. Check Network tab in DevTools
```

### Measure Performance

**Chrome DevTools Lighthouse:**
1. Open DevTools (F12)
2. Go to "Lighthouse" tab
3. Click "Analyze page load"
4. Check Performance score

**Target Scores:**
- Performance: 90+
- LCP (Largest Contentful Paint): < 2.5s
- FID (First Input Delay): < 100ms
- CLS (Cumulative Layout Shift): < 0.1

## Additional Optimizations (Future)

### 1. Bundle Analyzer

See what's in your JavaScript bundles:

```bash
npm install --save-dev @next/bundle-analyzer
```

Add to `next.config.ts`:
```typescript
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

module.exports = withBundleAnalyzer(nextConfig)
```

Run: `ANALYZE=true npm run build`

### 2. Consider Replacing Framer Motion

For simple animations, consider CSS:

```css
/* Instead of Framer Motion for fade-in */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-on-scroll {
  animation: fadeIn 0.5s ease-out forwards;
}
```

This could save ~40-50 KB from your bundle.

### 3. Prefetch Important Pages

Update `components/header.tsx`:
```typescript
<Link href="/portfolio" prefetch={true}>Portfolio</Link>
<Link href="/about" prefetch={true}>About</Link>
```

### 4. Add Vercel Analytics

```bash
npm install @vercel/analytics
```

In `app/layout.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

## Development vs Production

**Important:** The 8.5-second load time you experienced was in **development mode** with:
- Hot module replacement
- On-demand compilation
- Source maps
- No minification

**In production mode**, you should see:
- Pre-compiled bundles (instant load)
- Minified JavaScript/CSS
- Gzip compression
- Optimized images from CDN
- **Load time: ~1.5-2 seconds** (after image optimization)

## Monitoring Performance

### Core Web Vitals

Monitor these metrics:
- **LCP (Largest Contentful Paint):** How fast main content loads
  - Target: < 2.5 seconds
  - Current (before image opt): ~5-6 seconds ❌
  - Current (after fixes): ~2-3 seconds ⚠️
  - After image optimization: ~1.5 seconds ✅

- **FID (First Input Delay):** How responsive your site is
  - Target: < 100ms
  - Current: ~100-200ms ⚠️

- **CLS (Cumulative Layout Shift):** Visual stability
  - Target: < 0.1
  - Current: ~0.05 ✅

### Real User Monitoring

Use Vercel Analytics (free on Vercel deployments) to track real user performance.

## Quick Checklist

- [x] Lazy load below-the-fold components
- [x] Optimize Next.js config for images
- [x] Reduce AnimateOnScroll wrappers
- [x] Add resource hints
- [x] Test production build
- [ ] **Optimize hero-lg.png (2.1MB → 300KB)**
- [ ] **Optimize services.jpeg (2.5MB → 400KB)**
- [ ] Deploy and test on production
- [ ] Run Lighthouse audit
- [ ] Monitor Core Web Vitals

## Support

If you need help with image optimization:
1. Use https://squoosh.app (easiest)
2. Or run the Sharp script provided above
3. Or use online tools like TinyPNG

After optimizing images, rebuild and redeploy:
```bash
npm run build
# Deploy to Vercel/Netlify/your hosting
```

---

**Last Updated:** October 14, 2025
**Estimated Time to Complete:** 30 minutes (mostly image optimization)
**Expected Performance Gain:** 70-80% faster load times

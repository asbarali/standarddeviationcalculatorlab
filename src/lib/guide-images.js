// Display sizes for guide card and featured images.
// The 1200x630 PNGs in public/images/guides stay the OG, sitemap and JSON-LD source.
// scripts/responsive-guides.mjs writes the width variants these helpers point at.

export const GUIDE_WIDTH = 1200;
export const GUIDE_HEIGHT = 630;
// Slot widths a phone card (~336 CSS px, ~1.75–3x) and a featured image (up to 760 CSS px) actually need.
export const GUIDE_WIDTHS = [480, 640, 800, 960, 1200];
export const GUIDE_FORMATS = ['avif', 'webp'];

// .card-grid is auto-fill, minmax(250px, 1fr), gap 16px, inside .wrap (20px gutters) with 18px card padding.
export const CARD_SIZES = '(max-width: 560px) calc(100vw - 76px), (max-width: 820px) calc(50vw - 64px), (max-width: 1080px) calc(33.33vw - 52px), 240px';
// Featured image sits in .read (max 760px) inside the same wrap.
export const FEATURED_SIZES = '(max-width: 800px) calc(100vw - 40px), 760px';

export function guideHeight(width) {
  return Math.round((width * GUIDE_HEIGHT) / GUIDE_WIDTH);
}

export function guideVariantPath(id, width, ext) {
  return `/images/guides/${id}-${width}.${ext}`;
}

export function guideSrcset(id, ext) {
  return GUIDE_WIDTHS.map((w) => `${guideVariantPath(id, w, ext)} ${w}w`).join(', ');
}

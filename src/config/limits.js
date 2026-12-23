export const LIMITS = {
  MIN_DIMENSION: 1,
  MAX_DIMENSION: 4000,
  DEFAULT_WIDTH: 600,
  DEFAULT_HEIGHT: 400,
  MAX_TEXT_LENGTH: 200,
  MAX_LINES: 20,
  MIN_FONT_SIZE: 6,
  MAX_FONT_SIZE: 500,
  MIN_FONT_WEIGHT: 100,
  MAX_FONT_WEIGHT: 900,
  MAX_RADIUS: 2000,
  CACHE_MAX_AGE: 31536000,
  DOCS_MAX_AGE: 300,
};

export const DEFAULTS = {
  bg: '#E5E7EB',
  fg: null, // auto contrast
  text: null, // defaults to "{w} × {h}"
  font: 'sans',
  weight: 600,
  fontSize: null, // auto
  lines: null,
  pattern: null,
  radius: 0,
  transparent: false,
  align: 'center',
  fit: 'cover', // reserved for future; currently informational
};

export const FONTS = {
  sans: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  serif: "Georgia, 'Times New Roman', Times, serif",
  mono: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
};

export const PATTERNS = ['dots', 'grid', 'diagonal', 'cross', 'checker'];
export const ALIGNS = ['left', 'center', 'right'];

export const PRESETS = [
  { id: 'avatar', label: 'Avatar', w: 256, h: 256, text: 'Avatar' },
  { id: 'profile', label: 'Profile image', w: 512, h: 512, text: 'Profile' },
  { id: 'thumbnail', label: 'Thumbnail', w: 320, h: 180, text: 'Thumbnail' },
  { id: 'blog', label: 'Blog image', w: 1200, h: 675, text: 'Blog Image' },
  { id: 'product', label: 'Product image', w: 800, h: 800, text: 'Product' },
  { id: 'banner', label: 'E-commerce banner', w: 1600, h: 500, text: 'Banner' },
  { id: 'hero', label: 'Website hero', w: 1600, h: 900, text: 'Hero Image' },
  { id: 'og', label: 'Social / OG', w: 1200, h: 630, text: 'Social Preview' },
  { id: 'video', label: 'Video thumbnail', w: 1280, h: 720, text: 'Video' },
  { id: 'logo', label: 'Logo placeholder', w: 400, h: 120, text: 'Logo' },
];

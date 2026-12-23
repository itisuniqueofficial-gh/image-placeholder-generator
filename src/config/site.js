export const SITE = {
  name: 'Image Placeholder Generator',
  shortName: 'Image Placeholder',
  domain: 'img.itisuniqueofficial.com',
  origin: 'https://img.itisuniqueofficial.com',
  description:
    'Free, fast, open-source image placeholder generator and SVG API for developers. Create custom placeholder images by URL with size, text, colors, fonts, and presets.',
  locale: 'en_US',
  github: 'https://github.com/itisuniqueofficial-gh/image-placeholder-generator',
  org: 'itisuniqueofficial-gh',
  twitter: '',
};

export function absoluteUrl(path = '/') {
  const p = path.startsWith('/') ? path : `/${path}`;
  return new URL(p, SITE.origin).toString();
}

import { FONTS } from '../config/limits.js';
import { escapeXml, escapeSvgText } from '../utils/escape.js';
import { layoutText } from './text.js';

function fmt(n) {
  const r = Math.round(n * 100) / 100;
  return Number.isInteger(r) ? String(r) : String(r);
}

function patternDef(pattern, fg) {
  if (!pattern) return null;
  const id = `p-${pattern}`;
  const c = escapeXml(fg);
  switch (pattern) {
    case 'dots':
      return { id, def: `<pattern id="${id}" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="${c}" fill-opacity="0.18"/></pattern>`, el: `<rect width="100%" height="100%" fill="url(#${id})"/>` };
    case 'grid':
      return { id, def: `<pattern id="${id}" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M 24 0 L 0 0 0 24" fill="none" stroke="${c}" stroke-opacity="0.14" stroke-width="1"/></pattern>`, el: `<rect width="100%" height="100%" fill="url(#${id})"/>` };
    case 'diagonal':
      return { id, def: `<pattern id="${id}" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="16" stroke="${c}" stroke-opacity="0.12" stroke-width="8"/></pattern>`, el: `<rect width="100%" height="100%" fill="url(#${id})"/>` };
    case 'cross':
      return { id, def: `<pattern id="${id}" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0v24" fill="none" stroke="${c}" stroke-opacity="0.10" stroke-width="1"/><path d="M0 0l24 24M24 0 0 24" fill="none" stroke="${c}" stroke-opacity="0.06" stroke-width="1"/></pattern>`, el: `<rect width="100%" height="100%" fill="url(#${id})"/>` };
    case 'checker':
      return { id, def: `<pattern id="${id}" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="${c}" fill-opacity="0.05"/><rect x="10" y="10" width="10" height="10" fill="${c}" fill-opacity="0.05"/></pattern>`, el: `<rect width="100%" height="100%" fill="url(#${id})"/>` };
    default:
      return null;
  }
}

function labelFor(text, w, h) {
  const normalized = String(text).replace(/\s+/g, ' ').trim();
  if (normalized === `${w} × ${h}`) return `Placeholder image: ${w} by ${h} pixels`;
  return `Placeholder image: ${normalized}`;
}

export function generateSvg(options) {
  const { width: w, height: h, bg, fg, text, font, weight, fontSize: preferred, lines: maxLines, pattern, radius, transparent, align } = options;
  const fontFamily = FONTS[font] || FONTS.sans;
  const layout = layoutText({ text, width: w, height: h, preferredFontSize: preferred, minFontSize: 6, maxLines: maxLines || undefined });
  const { lines, fontSize, lineHeight } = layout;
  const label = escapeXml(labelFor(text, w, h));

  const totalH = lines.length * lineHeight;
  const firstBaseline = (h - totalH) / 2 + fontSize * 0.82;
  const anchor = align === 'left' ? 'start' : align === 'right' ? 'end' : 'middle';
  const x = align === 'left' ? Math.max(8, Math.round(w * 0.08)) : align === 'right' ? w - Math.max(8, Math.round(w * 0.08)) : w / 2;

  const tspans = lines.map((line, i) => {
    const safe = escapeSvgText(line === '' ? ' ' : line);
    if (i === 0) return `      <tspan x="${fmt(x)}" y="${fmt(firstBaseline)}">${safe}</tspan>`;
    return `      <tspan x="${fmt(x)}" dy="${fmt(lineHeight)}">${safe}</tspan>`;
  }).join('\n');

  const pat = patternDef(pattern, fg);
  const r = Math.max(0, Math.min(Number(radius) || 0, Math.min(w, h) / 2));
  const clip = r > 0 ? `\n    <clipPath id="clip-r"><rect width="${w}" height="${h}" rx="${fmt(r)}" ry="${fmt(r)}"/></clipPath>` : '';
  const defs = (pat || clip) ? `  <defs>${pat ? pat.def : ''}${clip}\n  </defs>\n` : '';
  const bgFill = transparent ? 'none' : escapeXml(bg);
  const patEl = pat ? `    ${pat.el}\n` : '';
  const clipAttr = r > 0 ? ' clip-path="url(#clip-r)"' : '';

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">
  <title>${label}</title>
${defs}  <g${clipAttr}>
    <rect width="100%" height="100%" fill="${bgFill}"/>
${patEl}    <text x="${fmt(x)}" text-anchor="${anchor}" font-family="${escapeXml(fontFamily)}" font-size="${fmt(fontSize)}" font-weight="${escapeXml(String(weight))}" fill="${escapeXml(fg)}" dominant-baseline="alphabetic">
${tspans}
    </text>
  </g>
</svg>`;
}

export function generateFaviconSvg() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" role="img" aria-label="Image Placeholder Generator icon">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2563EB"/><stop offset="100%" stop-color="#1D4ED8"/></linearGradient>
  </defs>
  <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#g)"/>
  <rect x="14" y="18" width="36" height="28" rx="4" fill="none" stroke="#FFF" stroke-width="2.5"/>
  <circle cx="24" cy="27" r="3" fill="#FFF"/>
  <path d="M18 41 L28 31 L34 36 L39 29 L46 41 Z" fill="#FFF"/>
</svg>`;
}

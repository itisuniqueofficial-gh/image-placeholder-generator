const HEX_RE = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;

export function normalizeHex(input) {
  if (typeof input !== 'string') return null;
  let v = input.trim();
  if (!v) return null;
  if (!v.startsWith('#')) v = `#${v}`;
  if (!HEX_RE.test(v)) return null;
  const h = v.slice(1).toLowerCase();
  if (h.length === 3) return `#${h[0]}${h[0]}${h[1]}${h[1]}${h[2]}${h[2]}`.toUpperCase();
  if (h.length === 4) return `#${h[0]}${h[0]}${h[1]}${h[1]}${h[2]}${h[2]}${h[3]}${h[3]}`.toUpperCase();
  if (h.length === 6) return `#${h.toUpperCase()}`;
  return `#${h.toUpperCase()}`; // 8-digit (rgba)
}

export function hexToRgb(hex) {
  const n = normalizeHex(hex);
  if (!n) return null;
  const h = n.slice(1);
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16),
    a: h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1,
  };
}

function luminance({ r, g, b }) {
  const [rs, gs, bs] = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

export function pickForeground(bgHex) {
  const rgb = hexToRgb(bgHex);
  if (!rgb) return '#1F2937';
  // Blend alpha over white for contrast decision.
  const blended = {
    r: Math.round(rgb.r * rgb.a + 255 * (1 - rgb.a)),
    g: Math.round(rgb.g * rgb.a + 255 * (1 - rgb.a)),
    b: Math.round(rgb.b * rgb.a + 255 * (1 - rgb.a)),
  };
  const lum = luminance(blended);
  return lum > 0.179 ? '#1F2937' : '#F9FAFB';
}

export function parseColor(value, name) {
  const n = normalizeHex(value);
  if (!n) return { ok: false, error: `Invalid ${name} color. Use 3, 4, 6, or 8 hex digits (e.g. eee, #334155).` };
  return { ok: true, value: n };
}

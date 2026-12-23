import { LIMITS, DEFAULTS, FONTS, PATTERNS, ALIGNS } from '../config/limits.js';
import { parseColor, pickForeground } from './color.js';

function toInt(value) {
  if (value === null || value === undefined || value === '') return null;
  const s = String(value).trim();
  if (!/^[+-]?\d+$/.test(s)) return NaN;
  return Number.parseInt(s, 10);
}
function toFloat(value) {
  if (value === null || value === undefined || value === '') return null;
  const s = String(value).trim();
  if (!/^[+-]?\d+(\.\d+)?$/.test(s)) return NaN;
  return Number.parseFloat(s);
}
const ok = (value) => ({ ok: true, value });
const fail = (error) => ({ ok: false, error });

function parseDimension(value, name) {
  const n = toInt(value);
  if (n === null) return fail(`Missing ${name}.`);
  if (!Number.isFinite(n) || Number.isNaN(n)) return fail(`Invalid ${name}: must be an integer.`);
  if (n < LIMITS.MIN_DIMENSION || n > LIMITS.MAX_DIMENSION) {
    return fail(`${name} must be between ${LIMITS.MIN_DIMENSION} and ${LIMITS.MAX_DIMENSION}.`);
  }
  return ok(n);
}

function parseFontSize(value, w, h) {
  if (value === null || value === undefined || value === '') {
    const auto = Math.round(Math.min(w, h) * 0.18);
    return ok(Math.max(LIMITS.MIN_FONT_SIZE, Math.min(LIMITS.MAX_FONT_SIZE, auto)));
  }
  const n = toFloat(value);
  if (!Number.isFinite(n) || Number.isNaN(n)) return fail('Invalid font size.');
  if (n < LIMITS.MIN_FONT_SIZE || n > LIMITS.MAX_FONT_SIZE) {
    return fail(`Font size must be between ${LIMITS.MIN_FONT_SIZE} and ${LIMITS.MAX_FONT_SIZE}.`);
  }
  return ok(Math.round(n * 100) / 100);
}

function parseWeight(value) {
  if (value === null || value === undefined || value === '') return ok(DEFAULTS.weight);
  const n = toInt(value);
  if (n === null || !Number.isFinite(n) || Number.isNaN(n)) {
    const kw = String(value).trim().toLowerCase();
    if (['normal', 'bold', 'bolder', 'lighter'].includes(kw)) return ok(kw);
    return fail('Invalid font weight. Use 100-900 or normal/bold.');
  }
  if (n < LIMITS.MIN_FONT_WEIGHT || n > LIMITS.MAX_FONT_WEIGHT) return fail(`Font weight must be between ${LIMITS.MIN_FONT_WEIGHT} and ${LIMITS.MAX_FONT_WEIGHT}.`);
  return ok(n);
}

function parseFont(value) {
  if (value === null || value === undefined || value === '') return ok(DEFAULTS.font);
  const v = String(value).trim().toLowerCase();
  if (!Object.prototype.hasOwnProperty.call(FONTS, v)) return fail(`Invalid font. Allowed: ${Object.keys(FONTS).join(', ')}.`);
  return ok(v);
}

function parseLines(value) {
  if (value === null || value === undefined || value === '') return ok(null);
  const n = toInt(value);
  if (n === null || !Number.isFinite(n) || Number.isNaN(n)) return fail('Invalid lines value.');
  if (n < 1 || n > LIMITS.MAX_LINES) return fail(`Lines must be between 1 and ${LIMITS.MAX_LINES}.`);
  return ok(n);
}

function parsePattern(value) {
  if (value === null || value === undefined || value === '') return ok(null);
  const v = String(value).trim().toLowerCase();
  if (['', '0', 'false', 'none', 'off'].includes(v)) return ok(null);
  if (['1', 'true', 'on'].includes(v)) return ok('dots');
  if (!PATTERNS.includes(v)) return fail(`Invalid pattern. Allowed: ${PATTERNS.join(', ')}.`);
  return ok(v);
}

function parseBool(value, defaultValue = false) {
  if (value === null || value === undefined || value === '') return ok(defaultValue);
  const v = String(value).trim().toLowerCase();
  if (['1', 'true', 'yes', 'on'].includes(v)) return ok(true);
  if (['0', 'false', 'no', 'off'].includes(v)) return ok(false);
  return fail('Invalid boolean value. Use true/false or 1/0.');
}

function parseAlign(value) {
  if (value === null || value === undefined || value === '') return ok(DEFAULTS.align);
  const v = String(value).trim().toLowerCase();
  if (!ALIGNS.includes(v)) return fail(`Invalid align. Allowed: ${ALIGNS.join(', ')}.`);
  return ok(v);
}

function parseRadius(value) {
  if (value === null || value === undefined || value === '') return ok(0);
  const n = toInt(value);
  if (n === null || !Number.isFinite(n) || Number.isNaN(n)) return fail('Invalid radius.');
  if (n < 0 || n > LIMITS.MAX_RADIUS) return fail(`Radius must be between 0 and ${LIMITS.MAX_RADIUS}.`);
  return ok(n);
}

function parseText(value, w, h) {
  if (value === null || value === undefined) return ok(`${w} × ${h}`);
  const s = String(value).replace(/\r\n?/g, '\n');
  if (s.length === 0) return ok(`${w} × ${h}`);
  if (s.length > LIMITS.MAX_TEXT_LENGTH) return fail(`Text is too long. Maximum length is ${LIMITS.MAX_TEXT_LENGTH} characters.`);
  return ok(s);
}

function parseFormat(value) {
  if (value === null || value === undefined || value === '') return ok('svg');
  const v = String(value).trim().toLowerCase();
  if (v !== 'svg') return fail('Invalid format. Only "svg" is supported.');
  return ok(v);
}

export function parseImageOptions(raw) {
  const wRes = parseDimension(raw.w ?? raw.width, 'width');
  if (!wRes.ok) return wRes;
  const hRes = parseDimension(raw.h ?? raw.height, 'height');
  if (!hRes.ok) return hRes;
  const width = wRes.value;
  const height = hRes.value;

  const bgRes = (raw.bg === undefined || raw.bg === '') ? ok(DEFAULTS.bg) : parseColor(raw.bg, 'background');
  if (!bgRes.ok) return bgRes;

  const explicitFg = !(raw.fg === undefined || raw.fg === null || String(raw.fg).trim() === '');
  const fgRes = explicitFg ? parseColor(raw.fg, 'foreground') : ok(pickForeground(bgRes.value));
  if (!fgRes.ok) return fgRes;

  const textRes = parseText(raw.text ?? raw.label ?? raw.txt, width, height);
  if (!textRes.ok) return textRes;
  const fontRes = parseFont(raw.font);
  if (!fontRes.ok) return fontRes;
  const weightRes = parseWeight(raw.weight ?? raw.fw);
  if (!weightRes.ok) return weightRes;
  const fsRaw = raw.fs ?? raw.fontSize ?? raw.size;
  const fsRes = parseFontSize(fsRaw, width, height);
  if (!fsRes.ok) return fsRes;
  const linesRes = parseLines(raw.lines);
  if (!linesRes.ok) return linesRes;
  const patternRes = parsePattern(raw.pattern);
  if (!patternRes.ok) return patternRes;
  const radiusRes = parseRadius(raw.radius ?? raw.r);
  if (!radiusRes.ok) return radiusRes;
  const alignRes = parseAlign(raw.align);
  if (!alignRes.ok) return alignRes;
  const transparentRes = parseBool(raw.transparent ?? raw.tp, false);
  if (!transparentRes.ok) return transparentRes;
  const formatRes = parseFormat(raw.format ?? raw.fmt);
  if (!formatRes.ok) return formatRes;
  const nocacheRes = parseBool(raw.nocache, false);
  if (!nocacheRes.ok) return nocacheRes;

  return ok({
    width,
    height,
    bg: bgRes.value,
    fg: fgRes.value,
    text: textRes.value,
    font: fontRes.value,
    weight: weightRes.value,
    fontSize: fsRes.value,
    lines: linesRes.value,
    pattern: patternRes.value,
    radius: radiusRes.value,
    align: alignRes.value,
    transparent: transparentRes.value,
    format: formatRes.value,
    nocache: nocacheRes.value,
    _explicitFg: explicitFg,
    _explicitFontSize: !(fsRaw === undefined || fsRaw === null || String(fsRaw).trim() === ''),
  });
}

export function parseDimensionPath(pathname) {
  const m = pathname.match(/^\/(\d{1,5})x(\d{1,5})$/i);
  if (!m) return null;
  return { w: m[1], h: m[2] };
}

export function parseSquarePath(pathname) {
  const m = pathname.match(/^\/(\d{1,5})$/);
  if (!m) return null;
  return { w: m[1], h: m[1] };
}

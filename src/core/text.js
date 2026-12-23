const AVG_CHAR_WIDTH_RATIO = 0.58;
const LINE_HEIGHT_RATIO = 1.25;

function normalize(text) {
  return String(text).replace(/\r\n?/g, '\n');
}

function tokenize(text) {
  const tokens = [];
  const lines = normalize(text).split('\n');
  for (let i = 0; i < lines.length; i++) {
    const words = lines[i].split(/\s+/).filter(Boolean);
    for (let j = 0; j < words.length; j++) tokens.push(words[j]);
    if (i < lines.length - 1) tokens.push('\n');
  }
  return tokens;
}

function breakWord(word, maxChars) {
  if (word.length <= maxChars) return [word];
  const parts = [];
  for (let i = 0; i < word.length; i += maxChars) parts.push(word.slice(i, i + maxChars));
  return parts;
}

function ellipsize(line, maxChars) {
  const t = line.trimEnd();
  if (maxChars <= 1) return '…';
  if (t.length <= maxChars - 1) return `${t}…`;
  return `${t.slice(0, Math.max(1, maxChars - 1)).trimEnd()}…`;
}

export function wrapText(text, { maxWidth, fontSize, maxLines }) {
  const safeWidth = Math.max(1, maxWidth);
  const safeFont = Math.max(1, fontSize);
  const maxChars = Math.max(1, Math.floor(safeWidth / (safeFont * AVG_CHAR_WIDTH_RATIO)));
  const limit = Math.max(1, maxLines || 1);
  const tokens = tokenize(text);
  if (tokens.length === 0) return [''];

  const lines = [];
  let current = '';

  const push = (line) => { lines.push(line); };

  for (let i = 0; i < tokens.length && lines.length < limit; i++) {
    const token = tokens[i];
    if (token === '\n') {
      push(current);
      current = '';
      continue;
    }
    const parts = breakWord(token, maxChars);
    for (let p = 0; p < parts.length && lines.length < limit; p++) {
      const part = parts[p];
      if (current === '') { current = part; continue; }
      const candidate = `${current} ${part}`;
      if (candidate.length <= maxChars) current = candidate;
      else { push(current); current = part; }
    }
  }

  if (lines.length < limit && current !== '') push(current);

  const rendered = lines.join(' ').length;
  const source = normalize(text).replace(/\s+/g, ' ').trim().length;
  if (lines.length >= limit && rendered < source) {
    lines[limit - 1] = ellipsize(lines[limit - 1] || '', maxChars);
  }

  return lines.slice(0, limit).map((l) => l.trimEnd());
}

export function layoutText({ text, width, height, preferredFontSize, minFontSize = 6, maxLines, paddingRatio = 0.1 }) {
  const padX = Math.max(8, Math.round(width * paddingRatio));
  const padY = Math.max(8, Math.round(height * paddingRatio));
  const maxWidth = Math.max(1, width - padX * 2);
  const maxHeight = Math.max(1, height - padY * 2);

  let fontSize = Math.max(minFontSize, preferredFontSize);
  let lines = wrapText(text, { maxWidth, fontSize, maxLines: maxLines || 99 });

  while (fontSize > minFontSize) {
    const lineHeight = fontSize * LINE_HEIGHT_RATIO;
    const totalH = lines.length * lineHeight;
    const longest = lines.reduce((m, l) => Math.max(m, l.length), 0);
    const estW = longest * fontSize * AVG_CHAR_WIDTH_RATIO;
    if (totalH <= maxHeight && estW <= maxWidth) break;
    fontSize -= 1;
    lines = wrapText(text, { maxWidth, fontSize, maxLines: maxLines || 99 });
  }

  if (maxLines && lines.length > maxLines) {
    lines = wrapText(text, { maxWidth, fontSize, maxLines });
  }

  const lineHeight = fontSize * LINE_HEIGHT_RATIO;
  const maxFit = Math.max(1, Math.floor(maxHeight / lineHeight));
  if (lines.length > maxFit) {
    const trimmed = lines.slice(0, maxFit);
    const maxChars = Math.max(1, Math.floor(maxWidth / (fontSize * AVG_CHAR_WIDTH_RATIO)));
    trimmed[trimmed.length - 1] = ellipsize(trimmed[trimmed.length - 1] || '', maxChars);
    lines = trimmed;
  }

  return { lines, fontSize, lineHeight, padX, padY };
}

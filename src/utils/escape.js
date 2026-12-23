const XML_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' };
const XML_RE = /[&<>"']/g;

export function escapeXml(value) {
  return String(value).replace(XML_RE, (ch) => XML_MAP[ch]);
}

export function escapeHtml(value) {
  return escapeXml(value);
}

export function escapeSvgText(value) {
  // Remove control chars except newline/tab; then XML-escape.
  const cleaned = String(value).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
  return escapeXml(cleaned);
}

import worker from '../src/index.js';

export async function req(path, options = {}) {
  const url = path.startsWith('http') ? path : `https://img.itisuniqueofficial.com${path}`;
  return worker.fetch(new Request(url, options), {}, {});
}

export async function reqText(path, options = {}) {
  const res = await req(path, options);
  const body = await res.text();
  return { res, body };
}

export function h(res, name) {
  return res.headers.get(name);
}

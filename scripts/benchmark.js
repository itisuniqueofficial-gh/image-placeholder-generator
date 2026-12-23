import { performance } from 'node:perf_hooks';
import { generateSvg } from '../src/core/svg.js';
import { parseImageOptions } from '../src/core/validate.js';
import { parseQuery } from '../src/utils/url.js';
import { makeEtag } from '../src/utils/cache.js';

function bench(name, fn, n=5000){ for(let i=0;i<200;i++) fn(i); const s=performance.now(); for(let i=0;i<n;i++) fn(i); const t=performance.now()-s; console.log(`${name}: ${Math.round(n/(t/1000))} ops/sec (${(t/n).toFixed(4)} ms/op, n=${n})`); }
async function benchAsync(name, fn, n=1000){ for(let i=0;i<50;i++) await fn(i); const s=performance.now(); for(let i=0;i<n;i++) await fn(i); const t=performance.now()-s; console.log(`${name}: ${Math.round(n/(t/1000))} ops/sec (${(t/n).toFixed(4)} ms/op, n=${n})`); }

const sample = { width:1200,height:630,bg:'#0F172A',fg:'#FFFFFF',text:'Benchmark placeholder text',font:'sans',weight:700,fontSize:64,lines:null,pattern:'grid',radius:16,transparent:false,align:'center' };
const svg = generateSvg(sample);
bench('parseImageOptions', ()=>parseImageOptions({w:'1200',h:'630',text:'Hello',bg:'0f172a',fg:'fff'}));
bench('parseQuery', ()=>parseQuery(new URL('https://img.itisuniqueofficial.com/1200x630?text=Hello&bg=0f172a&fg=fff&pattern=grid')));
bench('generateSvg', ()=>generateSvg(sample));
await benchAsync('makeEtag(SHA-256)', ()=>makeEtag(svg));
console.log('svg bytes:', new TextEncoder().encode(svg).length);

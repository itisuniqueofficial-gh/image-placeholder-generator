import { SITE } from '../config/site.js';
import { PRESETS } from '../config/limits.js';
import { escapeHtml } from '../utils/escape.js';
import { layout } from './layout.js';

export function renderHome(origin = SITE.origin) {
  const canonical = `${SITE.origin}/`;
  const sample = `${origin}/1200x630?text=Image+Placeholder&bg=2563EB&fg=FFFFFF&font=sans&weight=700`;
  const presetOptions = PRESETS.map((p) => `<option value="${p.id}" data-w="${p.w}" data-h="${p.h}" data-text="${escapeHtml(p.text)}">${escapeHtml(p.label)} (${p.w}×${p.h})</option>`).join('');

  const body = `
    <section class="hero">
      <div class="container">
        <p class="eyebrow">Open source · Cloudflare Workers · SVG API</p>
        <h1>Image Placeholder Generator for developers</h1>
        <p class="lead">Generate custom placeholder images by URL. Set dimensions, text, colors, fonts, patterns, and presets. Fast SVG output, stable caching, and a simple API you can use in HTML, CSS, and apps.</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#generator">Open generator</a>
          <a class="btn btn-secondary" href="/docs">Read docs</a>
          <a class="btn btn-secondary" href="${escapeHtml(SITE.github)}" rel="noopener noreferrer">View on GitHub</a>
        </div>
        <p class="muted">Example: <code>${escapeHtml(origin)}/800x450?text=Hello+World&amp;bg=0f172a&amp;fg=ffffff</code></p>
      </div>
    </section>

    <section class="section section-muted" id="generator">
      <div class="container">
        <div class="section-header">
          <h2>Generate a placeholder image</h2>
          <p>Adjust the settings and the preview, URL, and code snippets update in real time using the actual API.</p>
        </div>
        <div class="playground">
          <form class="panel" id="gen-form" aria-label="Image placeholder generator">
            <div class="form-grid">
              <div class="field field-full">
                <label for="preset">Preset</label>
                <select id="preset" name="preset">
                  <option value="">Custom size</option>
                  ${presetOptions}
                </select>
              </div>
              <div class="field"><label for="width">Width (px)</label><input id="width" name="width" type="number" min="1" max="4000" value="1200" inputmode="numeric"></div>
              <div class="field"><label for="height">Height (px)</label><input id="height" name="height" type="number" min="1" max="4000" value="630" inputmode="numeric"></div>
              <div class="field field-full"><label for="text">Text</label><input id="text" name="text" type="text" maxlength="200" value="Image Placeholder" placeholder="Leave empty for dimensions"><span class="hint">Max 200 characters. Leave blank to show dimensions.</span></div>
              <div class="field"><label for="bgText">Background</label><div class="color-row"><input id="bgColor" type="color" value="#e5e7eb" aria-label="Background color picker"><input id="bgText" type="text" value="e5e7eb" maxlength="8" autocomplete="off"></div></div>
              <div class="field"><label for="fgText">Foreground</label><div class="color-row"><input id="fgColor" type="color" value="#374151" aria-label="Foreground color picker"><input id="fgText" type="text" value="374151" maxlength="8" autocomplete="off" placeholder="auto"></div><span class="hint">Leave blank for automatic contrast.</span></div>
              <div class="field"><label for="font">Font</label><select id="font"><option value="sans" selected>Sans</option><option value="serif">Serif</option><option value="mono">Mono</option></select></div>
              <div class="field"><label for="weight">Font weight</label><select id="weight"><option value="400">400</option><option value="500">500</option><option value="600" selected>600</option><option value="700">700</option><option value="800">800</option></select></div>
              <div class="field"><label for="fontSize">Font size (px)</label><input id="fontSize" type="number" min="6" max="500" placeholder="Auto" inputmode="numeric"></div>
              <div class="field"><label for="lines">Max lines</label><input id="lines" type="number" min="1" max="20" placeholder="Auto" inputmode="numeric"></div>
              <div class="field"><label for="radius">Radius (px)</label><input id="radius" type="number" min="0" max="2000" value="0" inputmode="numeric"></div>
              <div class="field"><label for="align">Text align</label><select id="align"><option value="center" selected>Center</option><option value="left">Left</option><option value="right">Right</option></select></div>
              <div class="field"><label for="pattern">Pattern</label><select id="pattern"><option value="" selected>None</option><option value="dots">Dots</option><option value="grid">Grid</option><option value="diagonal">Diagonal</option><option value="cross">Cross</option><option value="checker">Checker</option></select></div>
              <div class="field"><label for="transparent">Background</label><select id="transparent"><option value="0" selected>Solid color</option><option value="1">Transparent</option></select></div>
            </div>
            <div class="actions">
              <button type="button" class="btn btn-secondary btn-sm" id="resetBtn">Reset</button>
              <a class="btn btn-secondary btn-sm" id="openImage" href="${escapeHtml(sample)}" target="_blank" rel="noopener">Open image</a>
            </div>
          </form>

          <div class="panel preview-sticky" aria-live="polite">
            <div class="example-head"><h3>Live preview</h3><span class="muted" id="meta">1200 × 630 · SVG</span></div>
            <div class="preview-frame">
              <img id="preview" src="${escapeHtml(sample)}" alt="Generated image placeholder preview" width="1200" height="630" loading="eager">
            </div>
            <div class="mt-16">
              <label for="urlOut" style="font-size:.82rem;font-weight:600;color:var(--text-muted)">Image URL</label>
              <div class="url-row">
                <input id="urlOut" type="text" readonly value="${escapeHtml(sample)}">
                <button type="button" class="btn btn-secondary btn-sm" id="copyUrl">Copy URL</button>
              </div>
              <span class="copy-status" id="status" role="status" aria-live="polite"></span>
            </div>
            <div class="actions">
              <button type="button" class="btn btn-secondary btn-sm" id="copyHtml">Copy HTML</button>
              <button type="button" class="btn btn-secondary btn-sm" id="copyMd">Copy Markdown</button>
              <button type="button" class="btn btn-secondary btn-sm" id="copySvg">Copy SVG</button>
              <button type="button" class="btn btn-secondary btn-sm" id="downloadSvg">Download SVG</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <h2>Built for real developer workflows</h2>
          <p>Use it for layouts, mockups, prototypes, CMS placeholders, social previews, and API-driven image generation.</p>
        </div>
        <div class="grid-3">
          <div class="card"><h3>Simple URL API</h3><p>Generate images with <code>/1200x630</code> or query endpoints like <code>/api/v1/generate</code>. Works in any stack that can load an image.</p></div>
          <div class="card"><h3>Deterministic & cacheable</h3><p>Same parameters produce the same SVG. Responses include ETags and long-lived cache headers for fast edge delivery.</p></div>
          <div class="card"><h3>Safe by default</h3><p>Strict validation, escaped SVG/XML output, safe URL parsing, and no executable SVG content from user input.</p></div>
        </div>
      </div>
    </section>

    <section class="section section-muted">
      <div class="container">
        <div class="section-header">
          <h2>Common use cases</h2>
          <p>Practical presets and examples for the placeholder images developers actually need.</p>
        </div>
        <div class="grid-3">
          <div class="card"><h3>Avatars & profiles</h3><p><code>/256x256?text=Avatar&amp;radius=128</code></p></div>
          <div class="card"><h3>Blog & article images</h3><p><code>/1200x675?text=Blog+Image</code></p></div>
          <div class="card"><h3>Social / Open Graph</h3><p><code>/1200x630?text=Social+Preview</code></p></div>
          <div class="card"><h3>E-commerce</h3><p><code>/800x800?text=Product</code></p></div>
          <div class="card"><h3>Hero banners</h3><p><code>/1600x900?text=Hero+Image</code></p></div>
          <div class="card"><h3>Video thumbnails</h3><p><code>/1280x720?text=Video</code></p></div>
        </div>
        <p class="mt-24"><a href="/presets">Browse all presets →</a></p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <h2>Quick integration</h2>
          <p>Copy and paste into your project.</p>
        </div>
        <div class="example-block">
          <div class="example-head"><h3>HTML</h3></div>
          <pre><code>&lt;img src="${escapeHtml(origin)}/800x450?text=Hero+Image" alt="Hero image placeholder" width="800" height="450" loading="lazy"&gt;</code></pre>
        </div>
        <div class="example-block">
          <div class="example-head"><h3>CSS</h3></div>
          <pre><code>.hero {
  background-image: url("${escapeHtml(origin)}/1600x900?text=Banner&amp;bg=1e293b&amp;fg=ffffff");
  background-size: cover;
  background-position: center;
}</code></pre>
        </div>
        <div class="example-block">
          <div class="example-head"><h3>JavaScript</h3></div>
          <pre><code>const url = "${escapeHtml(origin)}/api/v1/generate?w=600&amp;h=400&amp;text=Dynamic";
const img = document.querySelector('img');
img.src = url;</code></pre>
        </div>
      </div>
    </section>

    <script>${HOME_SCRIPT}</script>`;

  return layout({
    title: 'Image Placeholder Generator – Free SVG Placeholder Image API',
    description: SITE.description,
    canonical,
    path: '/',
    body,
    ogImage: sample,
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE.name,
        url: SITE.origin + '/',
        description: SITE.description,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: SITE.name,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        url: SITE.origin + '/',
        description: SITE.description,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: SITE.org,
        url: 'https://github.com/itisuniqueofficial-gh',
      },
    ],
  });
}

const HOME_SCRIPT = String.raw`(function(){
  function byId(id){return document.getElementById(id)}
  var form=byId('gen-form'); if(!form) return;
  var preview=byId('preview'), urlOut=byId('urlOut'), meta=byId('meta'), status=byId('status'), openImage=byId('openImage');
  function v(id){var el=byId(id); return el?String(el.value).trim():''}
  function set(id,val){var el=byId(id); if(el) el.value=val}
  function normHex(s){s=String(s||'').trim(); if(!s) return ''; if(s[0]!=='#') s='#'+s; return s}
  function show(msg,err){if(!status)return; status.textContent=msg; status.style.color=err?'#b91c1c':'#166534'}
  function clear(){if(status)status.textContent=''}
  function build(){
    var origin=window.location.origin;
    var w=v('width')||'600', h=v('height')||'400';
    var text=v('text'), bg=normHex(v('bgText')), fg=normHex(v('fgText'));
    var font=v('font'), weight=v('weight'), fs=v('fontSize'), lines=v('lines');
    var radius=v('radius'), align=v('align'), pattern=v('pattern'), transparent=v('transparent');
    var p=new URLSearchParams();
    if(bg) p.set('bg', bg.replace('#',''));
    if(fg) p.set('fg', fg.replace('#',''));
    if(text) p.set('text', text);
    if(font && font!=='sans') p.set('font', font);
    if(weight && weight!=='600') p.set('weight', weight);
    if(fs) p.set('fs', fs);
    if(lines) p.set('lines', lines);
    if(radius && radius!=='0') p.set('radius', radius);
    if(align && align!=='center') p.set('align', align);
    if(pattern) p.set('pattern', pattern);
    if(transparent==='1') p.set('transparent','1');
    var qs=p.toString();
    return origin + '/' + encodeURIComponent(w) + 'x' + encodeURIComponent(h) + (qs?'?'+qs:'');
  }
  function update(){
    var url=build(), w=v('width')||'600', h=v('height')||'400';
    preview.src=url; preview.width=Math.min(parseInt(w,10)||600,1200); preview.height=Math.min(parseInt(h,10)||400,1200);
    preview.alt='Generated image placeholder preview '+w+' by '+h;
    urlOut.value=url; if(openImage) openImage.href=url; if(meta) meta.textContent=w+' × '+h+' · SVG'; clear();
  }
  async function copy(text,label){
    try{ if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(text)} else {var ta=document.createElement('textarea'); ta.value=text; ta.style.position='absolute'; ta.style.left='-9999px'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);} show(label+' copied.', false); }
    catch(e){ show('Could not copy. Please copy manually.', true); }
  }
  function sync(colorId,textId){
    var c=byId(colorId), t=byId(textId); if(!c||!t) return;
    c.addEventListener('input', function(){ t.value=c.value.replace('#',''); update(); });
    t.addEventListener('input', function(){ var nv=normHex(t.value); if(/^#[0-9a-fA-F]{6}$/.test(nv)) c.value=nv; update(); });
  }
  var inputs=form.querySelectorAll('input,select');
  for(var i=0;i<inputs.length;i++){ (function(el){ if(el.id==='bgColor'||el.id==='bgText'||el.id==='fgColor'||el.id==='fgText') return; el.addEventListener('input', update); el.addEventListener('change', update); })(inputs[i]); }
  sync('bgColor','bgText'); sync('fgColor','fgText');
  byId('preset').addEventListener('change', function(){
    var opt=this.options[this.selectedIndex]; if(!opt||!opt.value) return;
    set('width', opt.getAttribute('data-w')); set('height', opt.getAttribute('data-h')); set('text', opt.getAttribute('data-text')); update();
  });
  byId('copyUrl').addEventListener('click', function(){ copy(urlOut.value,'URL'); });
  byId('copyHtml').addEventListener('click', function(){ var w=v('width')||'600',h=v('height')||'400',alt=v('text')||('Placeholder '+w+' by '+h); copy('<img src="'+urlOut.value+'" alt="'+alt.replace(/"/g,'&quot;')+'" width="'+w+'" height="'+h+'" loading="lazy">','HTML'); });
  byId('copyMd').addEventListener('click', function(){ var alt=v('text')||'Placeholder image'; copy('!['+alt.replace(/[\[\]]/g,'')+']('+urlOut.value+')','Markdown'); });
  byId('copySvg').addEventListener('click', async function(){ try{ var r=await fetch(urlOut.value); var t=await r.text(); copy(t,'SVG'); } catch(e){ show('Could not fetch SVG.', true);} });
  byId('downloadSvg').addEventListener('click', async function(){ try{ var r=await fetch(urlOut.value); var t=await r.text(); var blob=new Blob([t],{type:'image/svg+xml'}); var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='placeholder-'+(v('width')||'600')+'x'+(v('height')||'400')+'.svg'; document.body.appendChild(a); a.click(); document.body.removeChild(a); setTimeout(function(){URL.revokeObjectURL(a.href)},1000); } catch(e){ show('Could not download SVG.', true);} });
  byId('resetBtn').addEventListener('click', function(){ set('preset',''); set('width','1200'); set('height','630'); set('text','Image Placeholder'); set('bgColor','#e5e7eb'); set('bgText','e5e7eb'); set('fgColor','#374151'); set('fgText','374151'); set('font','sans'); set('weight','600'); set('fontSize',''); set('lines',''); set('radius','0'); set('align','center'); set('pattern',''); set('transparent','0'); update(); });
  update();
})();`;

// Renders the share image (static/og.png, 1200x630) from live icons.
// Needs the dev server on :5197 (for the font and the MCP endpoint).
// Usage: node scripts/gen-og.mjs [out=static/og.png]
import { chromium } from 'playwright';

const ORIGIN = 'http://localhost:5197';
const out = process.argv[2] || 'static/og.png';
const bells = ['Bell', 'BellDash', 'BellFlat', 'BellKnob', 'BellRim', 'BellTilted', 'BellWide'];

async function svg(name) {
  const r = await fetch(`${ORIGIN}/mcp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'get_icon', arguments: { name, format: 'svg' } } })
  });
  const m = (await r.json()).result.content[0].text.match(/<svg[\s\S]*?<\/svg>/);
  if (!m) throw new Error('no svg for ' + name);
  return m[0];
}

const icons = (await Promise.all(bells.map(svg))).map((s) => `<span class="ic">${s}</span>`).join('');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Pirilampo;src:url(${ORIGIN}/fonts/PirilampoVF.woff2) format('woff2');font-weight:300 700}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;background:#0900FF;color:#fff;font-family:Pirilampo,sans-serif;position:relative}
.mark{position:absolute;top:74px;left:80px;font-size:24px;font-weight:600}
.url{position:absolute;top:77px;right:80px;font-size:21px;opacity:.75}
h1{position:absolute;top:140px;left:80px;font-size:84px;line-height:1.02;font-weight:600;letter-spacing:-.03em}
.row{position:absolute;left:80px;right:80px;bottom:76px;display:flex;justify-content:space-between}
.ic{width:84px;height:84px}.ic svg{width:100%;height:100%;display:block}
.ic svg *{vector-effect:non-scaling-stroke;stroke-width:3}
</style></head><body>
<div class="mark">Ibaldo Icons</div><div class="url">icons.ibald.ooo</div>
<h1>Icons are opinions.<br>Pick yours.</h1>
<div class="row">${icons}</div>
</body></html>`;

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: out });
await browser.close();
console.log('wrote', out);

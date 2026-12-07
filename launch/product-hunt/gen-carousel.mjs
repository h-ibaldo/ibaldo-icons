// Renders the Product Hunt carousel (1270x760 at 2x) from live icons.
// Needs the dev server on :5197. Usage: node gen-carousel.mjs [frame ids, e.g. f1 f3]; no ids = all.
import { chromium } from 'playwright';
import fs from 'fs';
const ORIGIN = 'http://localhost:5197';
const cache = {};
async function svg(name) {
  if (cache[name]) return cache[name];
  const r = await fetch(`${ORIGIN}/mcp`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'get_icon', arguments: { name, format: 'svg' } } }) });
  const t = (await r.json()).result.content[0].text; const m = t.match(/<svg[\s\S]*?<\/svg>/); if (!m) throw new Error('no svg ' + name);
  return (cache[name] = m[0]);
}
const ic = async (n, cls = '') => `<span class="ic ${cls}">${await svg(n)}</span>`;
const row = async (ns, cls) => (await Promise.all(ns.map(n => ic(n, cls)))).join('');
const bells = ['Bell','BellDash','BellFlat','BellKnob','BellRim','BellTilted','BellWide'];
const faces = ['AvatarFaceAfro','AvatarFaceLongBraids','AvatarFaceBald','AvatarFaceSpaceBuns','AvatarFaceMohawk','AvatarFaceCurlyBob','AvatarFaceTopKnot','AvatarFacePompadour','AvatarFaceTexturedPuffs','AvatarFaceLongWavy','AvatarFaceSpiky','AvatarFaceWavyBob','AvatarFaceTexturedPonytail','AvatarFaceFlatTop','AvatarFaceLongBangs','AvatarFaceCurly','AvatarFaceSidePartBob','AvatarFaceSwoop','AvatarFaceTexturedShort','AvatarFaceLongCenterPart','AvatarFaceBowlCut','AvatarFaceSweptBangs','AvatarFaceCurlyTop','AvatarFaceShortFringe'];
const gears = ['Gear','GearAngled','GearHex','GearRound','GearSpokes','GearWavy'];
const chats = ['Chat','ChatBoxy','ChatPointed','ChatRound','ChatSlant','ChatWide'];
const trash = ['Trash','TrashBasket','TrashDome','TrashLid','TrashNarrow','TrashTapered'];
const snooze = ['BellSnooze','BellSnoozeDash','BellSnoozeFlat','BellSnoozeKnob','BellSnoozeWide'];
const top = `<div class="mark">Ibaldo Icons</div><div class="url">icons.ibald.ooo</div>`;
const html = `<!doctype html><html><head><meta charset="utf-8"><title>PH carousel</title><style>
@font-face{font-family:Pirilampo;src:url(${ORIGIN}/fonts/PirilampoVF.woff2) format('woff2');font-weight:300 700}
*{box-sizing:border-box;margin:0}
body{background:#777;font-family:Pirilampo,sans-serif;padding:24px;display:flex;flex-direction:column;gap:24px;align-items:center}
.f{width:1270px;height:760px;position:relative;overflow:hidden;flex:none;background:#0900FF;color:#fff;padding:72px 84px}
.mark{font-size:26px;font-weight:600;position:absolute;top:60px;left:84px}
.url{font-size:22px;opacity:.75;position:absolute;top:63px;right:84px}
h1{font-size:76px;line-height:1.04;font-weight:600;letter-spacing:-.03em;margin-top:70px;white-space:nowrap}
h2{font-size:64px;line-height:1.05;font-weight:600;letter-spacing:-.03em;margin-top:70px}
p.sub{font-size:28px;line-height:1.35;opacity:.85;margin-top:18px;max-width:1100px}
.ic{display:inline-block}.ic svg{width:100%;height:100%;display:block}
.ic svg *{vector-effect:non-scaling-stroke;stroke-width:2.4}
#f1 .row{position:absolute;left:84px;right:84px;bottom:80px;display:flex;justify-content:space-between}
#f1 .ic{width:104px;height:104px}
#f2 .grid{position:absolute;left:84px;right:84px;bottom:70px;display:grid;grid-template-columns:repeat(12,1fr);row-gap:34px;justify-items:center}
#f2 .ic{width:64px;height:64px}
#f3 .rows{position:absolute;left:84px;right:84px;bottom:56px;display:grid;grid-template-columns:200px repeat(6,1fr);row-gap:30px;align-items:center;justify-items:center}
#f3 .lab{justify-self:start;font-size:22px;opacity:.8}
#f3 .ic{width:70px;height:70px}
.term{position:absolute;left:84px;right:84px;bottom:80px;background:#05008a;border-radius:14px;padding:30px 36px;font-family:'Geist Mono',ui-monospace,Menlo,monospace;font-size:20px;line-height:1.7;color:#dcdcff}
.term .y{color:#fff}.term .d{opacity:.6}
.term .res{display:flex;gap:26px;margin:10px 0 12px}
.term .res div{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:15px;color:#fff}
.term .ic{width:44px;height:44px}
.term .ic svg *{stroke-width:2}
.cards{position:absolute;left:84px;right:84px;bottom:64px;display:grid;grid-template-columns:1fr;gap:14px}
.card{background:#05008a;border-radius:14px;padding:20px 28px;font-family:'Geist Mono',ui-monospace,Menlo,monospace;font-size:21px;color:#dcdcff;display:flex;align-items:center;gap:24px}
.card b{font-family:Pirilampo,sans-serif;font-weight:600;color:#fff;font-size:22px;width:150px;flex:none}
#f6 .shot{position:absolute;left:84px;right:84px;top:290px;height:520px;border-radius:14px 14px 0 0;overflow:hidden;background:#fff;box-shadow:0 20px 60px rgba(0,0,0,.35)}
#f6 .shot img{width:100%;display:block}
</style></head><body>
<div class="f" id="f1">${top}<h1>Icons are opinions.<br>Pick yours.</h1><div class="row">${await row(bells)}</div></div>
<div class="f" id="f2">${top}<h2>No default person.</h2><p class="sub">36 hand-drawn faces. Let your users pick one that looks like them, not one grey silhouette for everyone.</p><div class="grid">${await row(faces)}</div></div>
<div class="f" id="f3">${top}<h2>Options, not defaults.</h2><p class="sub">Many ideas come in several designs. Pick the one that fits your product.</p><div class="rows"><div class="lab">Gear · 6 of 33</div>${await row(gears)}<div class="lab">Chat · 6 of 866</div>${await row(chats)}<div class="lab">Trash · 6 of 37</div>${await row(trash)}</div></div>
<div class="f" id="f4">${top}<h2>Your agent finds the exact icon.</h2><p class="sub">A free MCP server. No account, no key. Real search_icons output:</p>
<div class="term"><div class="d">$ claude mcp add --transport http ibaldo-icons https://icons.ibald.ooo/mcp</div><div class="y">› Add a snooze option to the notification menu</div><div>search_icons("notification bell snooze") → 5 results</div><div class="res">${(await Promise.all(snooze.map(async n=>`<div>${await ic(n)}${n}</div>`))).join('')}</div><div class="y">import { BellSnooze } from '@ibaldo/icons-react';</div></div></div>
<div class="f" id="f5">${top}<h2>Same names in every framework.</h2><p class="sub">Tree-shakeable, typed, MIT. Or copy the plain SVG.</p><div class="cards">
<div class="card"><b>React</b>import { BellSnooze } from '@ibaldo/icons-react';</div>
<div class="card"><b>Svelte</b>import { BellSnooze } from '@ibaldo/icons-svelte';</div>
<div class="card"><b>Vue</b>import { BellSnooze } from '@ibaldo/icons-vue';</div>
<div class="card"><b>React Native</b>import { BellSnooze } from '@ibaldo/icons-react-native';</div></div></div>
<div class="f" id="f6">${top}<h2>Over 6,000 icons. Free. MIT.</h2><p class="sub">Drawn by one designer. Missing one? Request it. I draw new icons from requests.</p><div class="shot"><img src="data:image/png;base64,${fs.readFileSync(new URL('./ph-site.png', import.meta.url)).toString('base64')}"></div></div>
<script>document.fonts.ready.then(()=>document.body.dataset.ready=1)</script>
</body></html>`;
const only = process.argv.slice(2);
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1320, height: 900 }, deviceScaleFactor: 2 });
await page.setContent(html, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
for (const id of ['f1','f2','f3','f4','f5','f6']) {
  if (only.length && !only.includes(id)) continue;
  await page.locator('#' + id).screenshot({ path: `ph-${id.slice(1)}.png` });
  console.log('wrote', `ph-${id.slice(1)}.png`);
}
await browser.close();

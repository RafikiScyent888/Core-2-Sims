// drive2.mjs SITE: on a phone and a desk, Easier reading off and on: Malware Incident Response's close cross shuts the report, and Neighboring Routers' Back link leaves the page (13 December 2026: both were under the Easier reading button or bar on a phone).
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const [ROOT] = process.argv.slice(2);
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.PNG': 'image/png', '.jpg': 'image/jpeg' };
const srv = http.createServer((q, r) => { const rel = decodeURIComponent(q.url.split('?')[0]).slice(1) || 'index.html'; fs.readFile(path.join(ROOT, rel), (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': T[path.extname(rel)] || 'application/octet-stream' }); r.end(e ? '' : b); }); }).listen(0);
const base = 'http://127.0.0.1:' + srv.address().port + '/';
const pw = await import('/opt/node22/lib/node_modules/playwright/index.mjs'); const { chromium } = pw.default || pw;
const B = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--headless=new', '--no-sandbox'] }); let bad = 0;
for (const [w, h] of [[390, 844], [1400, 900]]) for (const easier of [false, true]) {
  const ctx = await B.newContext({ viewport: { width: w, height: h } }); await ctx.addInitScript(on => { try { localStorage.setItem('cwp-easier-reading', on ? '1' : '0'); } catch (e) {} }, easier);
  let p = await ctx.newPage(); await p.goto(base + encodeURIComponent('Malware Incident Response.html')); await p.waitForTimeout(600);
  const x = await p.locator('.close-modal').boundingBox(); await p.mouse.click(x.x + x.width / 2, x.y + x.height / 2); await p.waitForTimeout(400);
  const open = await p.evaluate(() => getComputedStyle(document.getElementById('scenarioModal')).display !== 'none');
  console.log(`${open ? 'FAIL' : 'ok  '} ${w}${easier ? ' easier' : ''} Malware: the cross ${open ? 'did not close' : 'closes'} the report`); if (open) bad++;
  p = await ctx.newPage(); await p.goto(base + 'Router%20Configuration/' + encodeURIComponent('Neighoring Routers.html')); await p.waitForTimeout(600);
  const a = await p.locator('#simhub-bar a.simhub-back').boundingBox(); await Promise.all([p.waitForNavigation({ timeout: 4000 }).catch(() => null), p.mouse.click(a.x + a.width / 2, a.y + a.height / 2)]);
  const left = !/Neighoring/.test(decodeURIComponent(p.url())); console.log(`${left ? 'ok  ' : 'FAIL'} ${w}${easier ? ' easier' : ''} Neighboring Routers: Back ${left ? 'leaves for ' + decodeURIComponent(p.url()).replace(base, '/') : 'did nothing'}`); if (!left) bad++;
  await ctx.close(); }
console.log('DRIVE2 FAILURES', bad); await B.close(); srv.close();

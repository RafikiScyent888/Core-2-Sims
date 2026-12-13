// nrdrive.mjs SITE: Neighboring Routers' Save and Submit (13 December 2026: both threw whenever Router 3's form wasn't open, and Submit
// then gave no score). Submit before opening anything gives a score; Save on Router 1 closes the window; Router 3 set correctly, saved,
// then replaced by Router 1's settings, scores 6/6; one wrong setting scores 5/6. No page errors anywhere.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const ROOT = process.argv[2];
const T = { '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const rel = decodeURIComponent(q.url.split('?')[0]).slice(1); fs.readFile(path.join(ROOT, rel), (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': T[path.extname(rel)] || 'application/octet-stream' }); r.end(e ? '' : b); }); }).listen(0);
const pw = await import('/opt/node22/lib/node_modules/playwright/index.mjs'); const { chromium } = pw.default || pw;
const B = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--headless=new', '--no-sandbox'] }); let bad = 0;
const ok = (c, m) => { console.log(`${c ? 'ok  ' : 'FAIL'} ${m}`); if (!c) bad++; };
const page = async () => { const ctx = await B.newContext({ viewport: { width: 1400, height: 900 } }); const p = await ctx.newPage(); const st = { alerts: [], errors: [] };
  p.on('dialog', d => { st.alerts.push(d.message()); d.dismiss().catch(() => {}); }); p.on('pageerror', e => st.errors.push(e.message));
  await p.goto('http://127.0.0.1:' + srv.address().port + '/Router%20Configuration/Neighoring%20Routers.html'); await p.waitForTimeout(400); return { p, st, ctx }; };
const submit = p => p.evaluate(() => submitAllConfigurations()).catch(() => {});
const setR3 = (p, ch) => p.evaluate(ch => { showSettings(3); const v = { ssid3: 'HomeWiFi', password3: 'MyCCR0ck2!', securityMode3: 'WPA3', channelWidth3: '20MHz', macFiltering3: 'Enabled', channelSelect: ch };
  for (const [id, x] of Object.entries(v)) { const el = document.getElementById(id); if (el) el.value = x; } saveConfiguration(); }, ch).catch(() => {});
{ const { p, st, ctx } = await page(); await submit(p); ok(st.errors.length === 0 && /score is 0\/6/.test(st.alerts.join()), `Submit before opening a router: ${st.alerts[0] || 'no message'}${st.errors.length ? ' / error: ' + st.errors[0] : ''}`); await ctx.close(); }
{ const { p, st, ctx } = await page(); await p.evaluate(() => { showSettings(1); saveConfiguration(); }).catch(() => {}); const shut = await p.evaluate(() => getComputedStyle(document.getElementById('settingsModal')).display === 'none');
  ok(st.errors.length === 0 && shut, `Save on Router 1 closes the window${st.errors.length ? ' / error: ' + st.errors[0] : ''}`); await ctx.close(); }
for (const [ch, want] of [['11', '6/6'], ['6', '5/6']]) { const { p, st, ctx } = await page(); await setR3(p, ch); await p.evaluate(() => { showSettings(1); closeModal(); }).catch(() => {}); await submit(p);
  ok(st.errors.length === 0 && st.alerts.join().includes('score is ' + want), `Router 3 on channel ${ch}, saved, then Router 1 opened: ${st.alerts[0] || 'no message'}${st.errors.length ? ' / error: ' + st.errors[0] : ''}`); await ctx.close(); }
console.log('NR DRIVE FAILURES', bad); await B.close(); srv.close(); process.exit(bad ? 1 : 0);

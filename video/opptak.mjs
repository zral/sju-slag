// Tar opp en LIVE kjøring av verkstedet i 1920×1080 med Playwright.
// Serveren må kjøre (cd node && npm run server). Skriver ut/opptak-<kunde>.webm
// og ut/opptak-<kunde>.tider.json: når de viktige hendelsene kom, i sekunder fra
// opptaket startet, så monteringen kan legge stemmen der det skjer.
//
//   node opptak.mjs glitreheim
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const kunde = process.argv[2] ?? 'glitreheim';
const ADR = process.env.ADR ?? 'http://localhost:4242';
const UT = path.join(import.meta.dirname, 'ut');
fs.mkdirSync(UT, { recursive: true });

const nettleser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
const kontekst = await nettleser.newContext({
  viewport: { width: 1920, height: 1080 },
  recordVideo: { dir: UT, size: { width: 1920, height: 1080 } },
});
const t0 = Date.now();
const sek = () => Number(((Date.now() - t0) / 1000).toFixed(2));
const tider = [];

// Lytter på de samme hendelsene som siden, for tidslinjen.
const svar = await fetch(`${ADR}/hendelser`);
const leser = svar.body.getReader();
let startet = false;
(async () => {
  let buffer = '';
  for (;;) {
    const { value, done } = await leser.read();
    if (done) break;
    buffer += new TextDecoder().decode(value);
    let i;
    while ((i = buffer.indexOf('\n\n')) >= 0) {
      const blokk = buffer.slice(0, i);
      buffer = buffer.slice(i + 2);
      const data = blokk.split('\n').filter((l) => l.startsWith('data:')).map((l) => l.slice(5)).join('');
      if (!data) continue;
      const h = JSON.parse(data);
      if (h.type === 'start' && h.niva === 0) startet = true;
      if (!startet) continue; // avspilling av forrige kjøring
      const merke = { t: sek(), type: h.type, agent: h.agent, til: h.til, dom: h.dom, pa: h.pa };
      tider.push(merke);
      if (['oppdrag', 'venter', 'ferdig'].includes(h.type) || h.dom) console.log(`${merke.t}s ${h.type} ${h.agent}${h.til ? ' → ' + h.til : ''}${h.dom ? ' ' + h.dom : ''}`);
    }
  }
})().catch(() => {});

const side = await kontekst.newPage();
side.on('console', (m) => m.type() === 'error' && console.error('konsoll:', m.text()));
await side.goto(`${ADR}/?kunde=${kunde}&start=1`);
console.log(`${sek()}s siden lastet`);

const frist = Date.now() + 8 * 60 * 1000;
while (Date.now() < frist) {
  if (await side.evaluate(() => window.verkstedFerdig === true).catch(() => false)) break;
  await side.waitForTimeout(1000);
}
console.log(`${sek()}s ferdig, lar julebrevet stå`);
tider.push({ t: sek(), type: 'vist' });
await side.waitForTimeout(Number(process.env.ETTER_MS ?? 25000));
tider.push({ t: sek(), type: 'slutt' });

const video = side.video();
await kontekst.close();
await nettleser.close();
const fil = path.join(UT, `opptak-${kunde}.webm`);
fs.renameSync(await video.path(), fil);
fs.writeFileSync(path.join(UT, `opptak-${kunde}.tider.json`), JSON.stringify(tider, null, 1));
console.log(`🎥 ${fil}`);
process.exit(0);

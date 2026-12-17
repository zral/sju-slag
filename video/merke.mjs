// Lager et lite merke (PNG med gjennomsiktig bakgrunn) til hjørnet av opptaket: node merke.mjs "tekst" ut.png
import { chromium } from 'playwright';
const [tekst, ut] = process.argv.slice(2);
const b = await chromium.launch();
const s = await b.newPage({ viewport: { width: 520, height: 90 } });
await s.setContent(`<link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap" rel="stylesheet">
<body style="margin:0;background:transparent;display:flex;justify-content:flex-end;align-items:center;height:90px">
<div style="font-family:'Press Start 2P',monospace;font-size:24px;color:#fff4dc;background:rgba(14,26,43,.85);border:4px solid #f2c14e;padding:14px 18px">${tekst}</div></body>`);
await s.waitForLoadState('networkidle');
await s.evaluate(() => document.fonts.ready);
await s.screenshot({ path: ut, omitBackground: true });
await b.close();

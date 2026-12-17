// Tar skjermbilde av hvert lysbilde i lysbilder.html → ut/bilder/<id>.png (1920×1080).
import path from 'node:path';
import fs from 'node:fs';
import { chromium } from 'playwright';

const BILDER = process.argv.slice(2).length ? process.argv.slice(2) : ['tittel', 'problem', 'losning', 'arkitektur', 'feller', 'kostnad', 'neste'];
const ut = path.join(import.meta.dirname, 'ut', 'bilder');
fs.mkdirSync(ut, { recursive: true });

const nettleser = await chromium.launch();
const side = await nettleser.newPage({ viewport: { width: 1920, height: 1080 } });
side.on('console', (m) => m.type() === 'error' && console.error('konsoll:', m.text()));
for (const id of BILDER) {
  await side.goto(`file://${path.join(import.meta.dirname, 'lysbilder.html')}?s=${id}`);
  await side.waitForLoadState('networkidle');
  await side.evaluate(() => document.fonts.ready);
  await side.screenshot({ path: path.join(ut, `${id}.png`) });
  console.log('✓', id);
}
await nettleser.close();

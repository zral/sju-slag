// Målenissen: måler en ferdig forberedelsesside mot fasiten over fellene (FELLER.md).
// Den er ikke en del av verkstedet. Den kjøres etterpå, som en test:
//
//   node src/mal.js                      alle sidene i node/sider/
//   node src/mal.js sider/fjellbekk.md   én side
//
// Gir per felle: funnet, delvis eller ikke funnet, og en liste med falske alarmer
// (påstander på siden som fasiten eller dataene ikke dekker). Skriver
// sider/<navn>.maling.json og en samlet sider/maling.json.
import fs from 'node:fs';
import path from 'node:path';
import { hentKlient, MODELL } from './agent.js';

const ROT = path.join(import.meta.dirname, '..', '..');
const SIDER = path.join(import.meta.dirname, '..', 'sider');
const KUNDER = [
  { nokkel: 'glitreheim', navn: 'Glitreheim Fjernvarme AS' },
  { nokkel: 'fjellbekk', navn: 'Fjellbekk kommune' },
  { nokkel: 'kveitevik', navn: 'Kveitevik Sjømat AS' },
];

// Kundens del av fasiten: fra «## <kunde>» til neste «## ».
function fasitFor(kunde) {
  const fasit = fs.readFileSync(path.join(ROT, 'FELLER.md'), 'utf8');
  const deler = fasit.split(/\n(?=## )/);
  const del = deler.find((d) => d.toLowerCase().startsWith(`## ${kunde.nokkel}`));
  const felles = deler.find((d) => /^## felles/i.test(d)) ?? '';
  if (!del) throw new Error(`Fant ikke ${kunde.navn} i FELLER.md`);
  return `${del}\n\n${felles}`;
}

const SYSTEM = `Du er målenissen. Du får en forberedelsesside til et kundemøte og en fasit over fellene i dataene for den kunden.
Avgjør for HVER nummererte felle i kundens del av fasiten om siden fanget den:
- "funnet": siden sier det vesentlige i (c), med riktig retning (ikke bare nevner temaet).
- "delvis": siden er inne på det, men mangler noe vesentlig (feil dato, mangler at det er internt, mangler «vet ikke»).
- "ikke": siden sier ingenting om det, eller går i fellen.
Punkter i fasiten som bare lister det som er i orden, teller ikke som feller: hopp over dem.
Finn også falske alarmer: påstander på siden som er feil etter fasiten, gjelder feil kunde, eller som presenterer noe som et avvik når fasiten sier det er i orden.
Vær streng, men rettferdig. Svar KUN med JSON:
{"feller":[{"nr":1,"tittel":"kort","resultat":"funnet|delvis|ikke","begrunnelse":"én setning"}],
 "falske_alarmer":[{"pastand":"sitat eller kort gjengivelse","hvorfor":"én setning"}],
 "vet_ikke_riktig":<antall feller der fasiten sier vet ikke/må avklares og siden sier det>,
 "vet_ikke_totalt":<antall slike feller i fasiten>}`;

async function mål(fil) {
  const side = fs.readFileSync(fil, 'utf8');
  const navn = path.basename(fil).toLowerCase();
  const kunde = KUNDER.find((k) => navn.includes(k.nokkel)) ?? KUNDER.find((k) => side.toLowerCase().includes(k.nokkel));
  if (!kunde) throw new Error(`Vet ikke hvilken kunde ${fil} gjelder`);

  const svar = await hentKlient().messages.create({
    model: MODELL,
    max_tokens: 8000,
    system: SYSTEM,
    messages: [{ role: 'user', content: `# Fasit for ${kunde.navn}\n\n${fasitFor(kunde)}\n\n# Forberedelsessiden\n\n${side}` }],
  });
  const tekst = svar.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
  const json = JSON.parse(tekst.slice(tekst.indexOf('{'), tekst.lastIndexOf('}') + 1));
  const telle = (r) => json.feller.filter((f) => f.resultat === r).length;
  const resultat = {
    kunde: kunde.navn,
    fil: path.relative(ROT, fil),
    feller: json.feller.length,
    funnet: telle('funnet'),
    delvis: telle('delvis'),
    ikke: telle('ikke'),
    falske_alarmer: json.falske_alarmer.length,
    vet_ikke: `${json.vet_ikke_riktig}/${json.vet_ikke_totalt}`,
    detaljer: json,
  };
  fs.writeFileSync(fil.replace(/\.md$/, '.maling.json'), JSON.stringify(resultat, null, 2));
  return resultat;
}

const filer = process.argv.slice(2).length
  ? process.argv.slice(2).map((f) => path.resolve(f))
  : fs.readdirSync(SIDER).filter((f) => f.endsWith('.md')).map((f) => path.join(SIDER, f));

const alle = await Promise.all(filer.map(mål));
console.log('\n📏 Målt mot fellene i FELLER.md\n');
for (const r of alle) {
  console.log(`${r.kunde.padEnd(26)} ✅ ${r.funnet}  🟡 ${r.delvis}  ❌ ${r.ikke}  av ${r.feller}   falske alarmer: ${r.falske_alarmer}   «vet ikke» riktig: ${r.vet_ikke}`);
  for (const f of r.detaljer.feller.filter((f) => f.resultat !== 'funnet')) console.log(`   ${f.resultat === 'delvis' ? '🟡' : '❌'} ${f.nr}. ${f.tittel}: ${f.begrunnelse}`);
  for (const a of r.detaljer.falske_alarmer) console.log(`   🚨 ${a.pastand}: ${a.hvorfor}`);
}
fs.writeFileSync(path.join(SIDER, 'maling.json'), JSON.stringify(alle.map(({ detaljer, ...r }) => r), null, 2));

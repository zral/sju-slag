// Én kjøring av verkstedet: verksmesteren får oppgaven, og når den er ferdig
// lagres siden og hendelsene per kunde i node/sider/. Brukes av både
// index.js (terminalen) og server.js (nettsiden).
import fs from 'node:fs';
import path from 'node:path';
import { kjørAgent } from './agent.js';
import { verksmester } from './verksted.js';
import { hentHendelser } from './hendelser.js';

export const SIDER = path.join(import.meta.dirname, '..', 'sider');

// De tre ferdige scenariene fra README.
export const KUNDER = [
  {
    kunde: 'Glitreheim Fjernvarme AS',
    slug: 'glitreheim',
    oppgave:
      'Jeg har møte med Glitreheim Fjernvarme klokken 14 i dag. Temaet er status på kundeportalen og planen for 2027. Lag forberedelsessiden.',
  },
  {
    kunde: 'Fjellbekk kommune',
    slug: 'fjellbekk',
    oppgave:
      'Jeg har møte med Fjellbekk kommune klokken 10 i dag om søknadsperioden for skoleskyss som åpner 1. februar. Lag forberedelsessiden.',
  },
  {
    kunde: 'Kveitevik Sjømat AS',
    slug: 'kveitevik',
    oppgave:
      'Jeg har møte med Kveitevik Sjømat klokken 13 i dag om juleeksporten og det som gjenstår. Lag forberedelsessiden.',
  },
];

// Hvilken kunde oppgaven gjelder, ut fra navnet i teksten.
export function slugFor(oppgave) {
  const t = String(oppgave ?? '').toLowerCase();
  const treff = KUNDER.find((k) => t.includes(k.slug));
  return treff?.slug ?? 'ukjent';
}

let pågår = false;
export const kjørerNå = () => pågår;

export async function kjørVerksted(oppgave) {
  if (pågår) throw new Error('En kjøring pågår allerede.');
  pågår = true;
  const slug = slugFor(oppgave);
  let svar;
  try {
    svar = await kjørAgent({ ...verksmester, oppgave });
    return svar;
  } finally {
    pågår = false;
    try {
      fs.mkdirSync(SIDER, { recursive: true });
      if (svar?.tekst) fs.writeFileSync(path.join(SIDER, `${slug}.md`), `${svar.tekst}\n`);
      fs.writeFileSync(path.join(SIDER, `${slug}.hendelser.json`), JSON.stringify(hentHendelser(), null, 1));
    } catch (e) {
      console.error(`Klarte ikke å lagre siden: ${e.message}`);
    }
  }
}

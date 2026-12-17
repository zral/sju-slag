// Hendelsesfilen. Alt agentene gjør, skrives også som én linje per hendelse til
// logg/verksted.js i roten av repoet:
//
//   verksted({"n":1,"ms":0,"type":"start","agent":"verksmesteren",...});
//
// verkstedet.html leser filen hvert sekund og viser verkstedet mens det jobber:
// hvem som jobber, oppdrag som går mellom nissene, og tokens. Filen startes på
// nytt hver gang verksmesteren starter. VERKSTED_LOGG=0 i .env slår det av.
// Skrivingen skal aldri stoppe agenten, så feil her ignoreres.
import fs from 'node:fs';
import path from 'node:path';

const FIL = path.join(import.meta.dirname, '..', '..', 'logg', 'verksted.js');

let n = 0;
let start = Date.now();

// Hendelsene fra pågående eller siste kjøring, i minnet. Serveren spiller dem
// av for nye tilkoblinger, og kjøringen lagrer dem per kunde når den er ferdig.
// Slik blandes ikke kjøringer, selv om logg/verksted.js deles.
let kjøringen = [];

// Lyttere (f.eks. SSE-tilkoblinger i serveren) får hver hendelse så snart den skjer.
const lyttere = new Set();

const av = () => (process.env.VERKSTED_LOGG ?? '').trim() === '0';

// Når verksmesteren starter: tom fil, tom liste, løpenummer og klokke fra null.
export function nyHendelsesfil() {
  n = 0;
  start = Date.now();
  kjøringen = [];
  if (av()) return;
  try {
    fs.mkdirSync(path.dirname(FIL), { recursive: true });
    fs.writeFileSync(FIL, '');
  } catch {
    // Ingen fil, ingen visning. Agenten kjører som før.
  }
}

// Feltene skrives i den rekkefølgen de står, likt i alle fem språk.
export function hendelse(type, felt) {
  n += 1;
  const linje = { n, ms: Date.now() - start, type, ...felt };
  kjøringen.push(linje);
  for (const lytter of lyttere) {
    try {
      lytter(linje);
    } catch {
      // En lytter som feiler, skal ikke stoppe agenten.
    }
  }
  if (av()) return;
  try {
    fs.appendFileSync(FIL, `verksted(${JSON.stringify(linje)});\n`);
  } catch {
    // Som over.
  }
}

// Alle hendelsene fra pågående eller siste kjøring.
export function hentHendelser() {
  return kjøringen.slice();
}

// Legg inn hendelser fra fil (f.eks. siste lagrede kjøring når serveren starter).
export function settHendelser(liste) {
  kjøringen = Array.isArray(liste) ? liste.slice() : [];
}

// Lytt på hendelsene. Gir tilbake en funksjon som slutter å lytte.
export function lytt(fn) {
  lyttere.add(fn);
  return () => lyttere.delete(fn);
}

// Kutter til høyst maks tegn (kodepunkter, så alle språkene teller likt).
export function kutt(tekst, maks) {
  const tegn = Array.from(String(tekst ?? ''));
  return tegn.length > maks ? `${tegn.slice(0, maks - 1).join('')}…` : tegn.join('');
}

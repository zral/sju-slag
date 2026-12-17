// Verktøyene nissene i forberedelsesverkstedet har. Et verktøy er en
// definisjon (det modellen ser) og en kjør-funksjon (det som faktisk skjer).
// kjør: null betyr stub, og da sendes verktøyet ikke til modellen.
import fs from 'node:fs';
import path from 'node:path';

const DATA = path.join(import.meta.dirname, '..', '..', 'data');
const REFERATER = path.join(DATA, 'referater');

// Et referat er markdown med frontmatter øverst: nøkkel: verdi mellom to ---.
function lesReferat(fil) {
  const rå = fs.readFileSync(path.join(REFERATER, fil), 'utf8').replace(/\r\n/g, '\n');
  const m = rå.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${fil} mangler frontmatter.`);
  const felt = {};
  for (const linje of m[1].split('\n')) {
    const i = linje.indexOf(':');
    if (i > 0) felt[linje.slice(0, i).trim()] = linje.slice(i + 1).trim();
  }
  return {
    id: felt.id,
    dato: felt.dato,
    kunde: felt.kunde,
    type: felt.type,
    tittel: felt.tittel,
    deltakere: (felt.deltakere ?? '').split(',').map((d) => d.trim()).filter(Boolean),
    tekst: m[2].trim(),
  };
}

// Alle referatene, eldste først.
function alleReferater() {
  return fs
    .readdirSync(REFERATER)
    .filter((f) => f.endsWith('.md'))
    .map(lesReferat)
    .sort((a, b) => (a.dato < b.dato ? -1 : a.dato > b.dato ? 1 : a.id < b.id ? -1 : 1));
}

// Godtar hele kundenavnet eller en del av det (Fjellbekk). Uten kunde: alle referatene.
function forKunde(alle, kunde) {
  const s = String(kunde ?? '').trim().toLowerCase();
  if (!s) return alle;
  const treff = alle.filter((r) => r.kunde.toLowerCase().includes(s));
  if (!treff.length) {
    const kunder = [...new Set(alle.map((r) => r.kunde))].join(', ');
    throw new Error(`Fant ingen referater for kunden «${kunde}». Kundene i referatene er: ${kunder}`);
  }
  return treff;
}

export const lesReferater = {
  definisjon: {
    name: 'les_referater',
    description:
      'Leser møtereferatene, fra kundemøter og interne møter, for alle kundene våre. ' +
      'Uten referat: en liste med id, dato, kunde, type, tittel og deltakere, eldste først. ' +
      'Med referat (id eller dato): hele referatet med teksten. Med kunde: bare referatene for den kunden.',
    input_schema: {
      type: 'object',
      properties: {
        referat: { type: 'string', description: 'Id (R03) eller dato (2026-05-07).' },
        kunde: { type: 'string', description: 'Kundens navn eller en del av det, f.eks. «Glitreheim». Utelat for alle kundene.' },
      },
    },
  },
  kjør: async ({ referat, kunde } = {}) => {
    const alle = forKunde(alleReferater(), kunde);
    if (!referat) return alle.map(({ tekst, ...resten }) => resten);
    const s = String(referat).trim().toLowerCase();
    const treff = alle.find((r) => r.id.toLowerCase() === s || r.dato === s);
    if (!treff) {
      const liste = alle.map((r) => `${r.id} (${r.dato})`).join(', ');
      throw new Error(`Fant ikke referatet «${referat}». Referatene er: ${liste}`);
    }
    return treff;
  },
};

export const sokIReferater = {
  definisjon: {
    name: 'sok_i_referater',
    description:
      'Søker etter ord i alle møtereferatene. Gir avsnittene der alle ordene finnes, med id, dato, kunde og type på referatet. ' +
      'Med kunde: bare den kundens referater. Søket ser ikke sammenhengen rundt, så les referatet med les_referater når du har funnet det.',
    input_schema: {
      type: 'object',
      properties: {
        sok: { type: 'string', description: 'Ett eller flere ord, f.eks. «budsjett» eller «go-live dato».' },
        kunde: { type: 'string', description: 'Kundens navn eller en del av det, f.eks. «Glitreheim». Utelat for alle kundene.' },
      },
      required: ['sok'],
    },
  },
  kjør: async ({ sok, kunde } = {}) => {
    const ordene = String(sok ?? '').trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!ordene.length) throw new Error('Si hva du vil søke etter, f.eks. «budsjett».');
    const resultat = [];
    for (const r of forKunde(alleReferater(), kunde)) {
      const avsnitt = r.tekst
        .split('\n')
        .map((l) => l.trim())
        .filter((l) => l && ordene.every((o) => l.toLowerCase().includes(o)));
      if (avsnitt.length) resultat.push({ id: r.id, dato: r.dato, kunde: r.kunde, type: r.type, tittel: r.tittel, treff: avsnitt });
    }
    if (!resultat.length) {
      return `Ingen treff på «${sok}» i referatene. Prøv et annet ord, eller les_referater for å se alle.`;
    }
    return resultat;
  },
};

// Saker og planer leses fra fil hver gang, så endringer i dataene slår inn med en gang.
const lesJson = (fil) => JSON.parse(fs.readFileSync(path.join(DATA, fil), 'utf8'));

const GYLDIGE_STATUSER = ['åpen', 'i arbeid', 'venter på kunde', 'løst', 'avvist'];

// Finner kunden i en liste med navn: hele navnet eller en del av det.
// Treffer søket flere kunder (f.eks. «Glitre»), er det en feil: da blandes kunder.
function finnKunde(alleKunder, kunde, hva) {
  const s = String(kunde ?? '').trim().toLowerCase();
  const unike = [...new Set(alleKunder)];
  const eksakt = unike.filter((k) => k.toLowerCase() === s);
  if (eksakt.length) return eksakt[0];
  const treff = unike.filter((k) => k.toLowerCase().includes(s));
  if (!treff.length) {
    throw new Error(`Fant ingen ${hva} for kunden «${kunde}». Kundene som finnes er: ${unike.join(', ')}. Bruk et av disse navnene.`);
  }
  if (treff.length > 1) {
    throw new Error(
      `«${kunde}» passer på flere kunder: ${treff.join(', ')}. Dette er forskjellige kunder. ` +
        'Send hele navnet på den du mener, så du ikke blander dem.',
    );
  }
  return treff[0];
}

export const hentSaker = {
  definisjon: {
    name: 'hent_saker',
    description:
      'Henter saker fra saksverktøyet, med status, datoer (opprettet, oppdatert), ansvarlig, hvem som meldte, ' +
      'om saken er synlig for kunden, og kommentarene med dato og avsender. ' +
      'Filtrer på kunde og status. Status er en av: åpen, i arbeid, venter på kunde, løst, avvist. ' +
      'Send alltid kunde: uten kunde får du sakene for alle kundene, og det er lett å blande dem.',
    input_schema: {
      type: 'object',
      properties: {
        kunde: { type: 'string', description: 'Kundens navn, f.eks. «Glitreheim Fjernvarme AS» eller «Glitreheim».' },
        status: { type: 'string', description: 'En av: åpen, i arbeid, venter på kunde, løst, avvist. Utelat for alle.' },
        sak: { type: 'string', description: 'Id på én sak, f.eks. S-123. Gir bare den saken.' },
      },
    },
  },
  kjør: async ({ kunde, status, sak } = {}) => {
    let saker = lesJson('saker.json');
    if (sak) {
      const s = String(sak).trim().toLowerCase();
      const treff = saker.find((x) => x.id.toLowerCase() === s);
      if (!treff) throw new Error(`Fant ikke saken «${sak}». Sak-id-er ser ut som S-101. Hent listen med kunde for å se hvilke som finnes.`);
      return treff;
    }
    if (String(kunde ?? '').trim()) {
      const navn = finnKunde(saker.map((x) => x.kunde), kunde, 'saker');
      saker = saker.filter((x) => x.kunde === navn);
    }
    if (String(status ?? '').trim()) {
      const st = String(status).trim().toLowerCase();
      if (!GYLDIGE_STATUSER.includes(st)) {
        throw new Error(`Ukjent status «${status}». Gyldige statuser er: ${GYLDIGE_STATUSER.join(', ')}. Utelat status for å få alle.`);
      }
      saker = saker.filter((x) => x.status === st);
    }
    if (!saker.length) return `Ingen saker med status «${status}» for ${kunde ?? 'noen kunde'}.`;
    return saker;
  },
};

export const lesLeveranseplan = {
  definisjon: {
    name: 'les_leveranseplan',
    description:
      'Leser leveranseplanene: milepælene med planlagt dato, status, levert-dato, når milepælen sist ble oppdatert, hva som inngår og eventuelle merknader. ' +
      'Det finnes én plan per kunde. Uten kunde: alle planene. Med kunde: bare den kundens plan. Milepælene er nummerert per plan (M1, M2 ...), ' +
      'så send med kunde når du spør etter en milepæl.',
    input_schema: {
      type: 'object',
      properties: {
        kunde: { type: 'string', description: 'Kundens navn eller en del av det, f.eks. «Glitreheim». Utelat for alle planene.' },
        milepael: { type: 'string', description: 'Id på milepælen, f.eks. M2.' },
      },
    },
  },
  kjør: async ({ kunde, milepael } = {}) => {
    let planer = lesJson('leveranseplan.json');
    if (String(kunde ?? '').trim()) {
      const navn = finnKunde(planer.map((p) => p.kunde), kunde, 'leveranseplan');
      planer = planer.filter((p) => p.kunde === navn);
    }
    if (!String(milepael ?? '').trim()) return planer.length === 1 ? planer[0] : planer;
    const id = String(milepael).trim().toUpperCase();
    const treff = planer.flatMap((p) =>
      (p.milepæler ?? []).filter((m) => m.id.toUpperCase() === id).map((m) => ({ kunde: p.kunde, prosjekt: p.prosjekt, ...m })),
    );
    if (treff.length > 1) {
      throw new Error(`Milepælen ${id} finnes i flere planer (${treff.map((t) => t.kunde).join(', ')}). Send med kunde.`);
    }
    if (!treff.length) {
      const gyldige = planer.map((p) => `${p.kunde}: ${(p.milepæler ?? []).map((m) => m.id).join(', ')}`).join('; ');
      throw new Error(`Fant ikke milepælen «${milepael}». Gyldige id-er er ${gyldige}.`);
    }
    return treff[0];
  },
};

// Syntetisk hendelsesstrøm for utvikling uten backend (?demo=1) og som reserve i videoen.
// Følger KONTRAKT.md: verksmesteren → tre nisser samtidig, venter (kaffepause),
// svar, utkast → advokat + kontroll samtidig, kontrollen sender tilbake, ny runde,
// godkjent, ferdig med en eksempelside.

const PRIS_INN = 3 / 1e6;   // USD per token inn
const PRIS_UT = 15 / 1e6;   // USD per token ut
const NOK_PER_USD = 10.9;

export const DEMO_KUNDER = [
  { kunde: 'Glitreheim Fjernvarme AS', oppgave: 'Jeg har møte med Glitreheim Fjernvarme AS om en time. Lag forberedelsessiden: bakgrunn, åpne punkter, lovet mot levert og forslag til agenda.' },
  { kunde: 'Fjellbekk kommune', oppgave: 'Jeg har møte med Fjellbekk kommune klokken 10. Lag forberedelsessiden: bakgrunn, åpne punkter, lovet mot levert og forslag til agenda.' },
  { kunde: 'Kveitevik Sjømat', oppgave: 'Jeg har møte med Kveitevik Sjømat klokken 13. Lag forberedelsessiden: bakgrunn, åpne punkter, lovet mot levert og forslag til agenda.' },
];

function eksempelSide(kunde) {
  return `# Forberedelse: møte med ${kunde}

**Torsdag 10. desember · 60 minutter · Sist møtt: august** [R14]

## Bakgrunn

${kunde} fikk ny kundeportal i juni. Go-live gikk etter planen, men **fakturaarkivet** og **forbruksgrafen per måler** ble flyttet til høsten [R10, M3]. Kunden har siden meldt tre feil, to av dem er løst [S-118, S-121].

- Kontaktperson: Marit Granstrøm (prosjektleder hos kunden)
- Vår prosjektleder: Bjørn Bjelland
- Stemning sist: positiv, men utålmodig på arkivet [R14]

## Åpne punkter

1. **Fakturaarkivet** er fortsatt i arbeid – lovet til 1. oktober [R14], saken er åpen [S-114]
2. Forbruksgraf for kunder med **to målere** viser feil sum [S-125]
   - Feilen er reprodusert, retting er planlagt i sprint 24
3. Klagefristen i portalen viser 14 dager, avtalen sier 30 [S-127]

## Lovet mot levert

| Lovet | Når | Status | Kilde |
|---|---|---|---|
| Innlogging med BankID | Mars | ✅ Levert 27.03 | [M1, S-102] |
| Forbruksgraf | Mai | ✅ Levert 06.05 | [R07, M2] |
| Fakturaarkiv (5 år) | 1. oktober | ❌ Ikke levert | [R14, S-114] |
| Varsel om høyt forbruk | Høst | ⚠️ Delvis – kun e-post | [R16, S-123] |
| Riktig klagefrist | Etter go-live | ❌ Mangler | [S-127] |

## Vanskelige spørsmål kunden kan stille

- «Dere lovet arkivet i oktober. Hvorfor sier dere ikke fra når en frist ryker?» [R14]
- «Hvor mange kunder har fått feil forbruksgraf?» [S-125]
- «Hva koster det oss at klagefristen er feil?»

## Forslag til agenda

1. Status siden august – det som er levert (5 min)
2. **Fakturaarkivet**: ny dato og hvorfor det tok tid (15 min)
3. Feilene med to målere og klagefrist (15 min)
4. Ønsker etter go-live og prioritering for Q1 (20 min)
5. Neste møte (5 min)

> Kontrollnissen har sjekket hver påstand mot referatene, sakene og leveranseplanen. 🔍
`;
}

export function lagDemo(kunde = DEMO_KUNDER[0].kunde, oppgave) {
  const kort = kunde.split(' ')[0];
  oppgave ??= DEMO_KUNDER.find((k) => k.kunde === kunde)?.oppgave ?? `Møte med ${kunde}`;
  const ut = [];
  let n = 0;
  const tot = { inn: 0, ut: 0, usd: 0, nok: 0 };
  const T = 1.35; // strekker tidslinjen så nissene rekker å gå
  const h = (sek, type, agent, felt = {}) => {
    ut.push({ n: 0, ms: Math.round(sek * 1000 * T), type, agent, ...felt });
  };
  const tenker = (sek, agent, runde, inn, utTok) => {
    const usd = inn * PRIS_INN + utTok * PRIS_UT;
    ut.push({ n: 0, ms: Math.round(sek * 1000 * T), type: 'tenker', agent, runde, inn, ut: utTok, usd, nok: usd * NOK_PER_USD, _tot: true });
  };

  const VM = 'verksmesteren';
  h(0, 'start', VM, { ikon: '🎅', niva: 0, forelder: null, tekst: oppgave });
  tenker(2.2, VM, 1, 2380, 412);
  h(2.6, 'oppdrag', VM, { til: 'historikknissen', verktoy: 'spor_historikknissen', tekst: `Les alle møtereferatene med ${kort}. Hva er lovet, når, og av hvem? Ta med referat-id.` });
  h(2.9, 'oppdrag', VM, { til: 'saksnissen', verktoy: 'spor_saksnissen', tekst: `Hent alle saker for ${kunde}: åpne, i arbeid og løst siden august.` });
  h(3.2, 'oppdrag', VM, { til: 'leveransenissen', verktoy: 'spor_leveransenissen', tekst: `Sjekk leveranseplanen til ${kort}: milepæler, planlagt mot levert.` });
  h(3.4, 'start', 'historikknissen', { ikon: '📜', niva: 1, forelder: VM, tekst: `Les alle møtereferatene med ${kort}.` });
  h(3.6, 'start', 'saksnissen', { ikon: '🔨', niva: 1, forelder: VM, tekst: `Hent alle saker for ${kunde}.` });
  h(3.8, 'start', 'leveransenissen', { ikon: '🛷', niva: 1, forelder: VM, tekst: `Sjekk leveranseplanen til ${kort}.` });
  h(4.2, 'venter', VM, { pa: ['historikknissen', 'saksnissen', 'leveransenissen'] });

  // historikknissen
  tenker(6.5, 'historikknissen', 1, 1450, 96);
  h(6.8, 'verktoy', 'historikknissen', { verktoy: 'sok_referater', input: `{"sok":"lovet","kunde":"${kort}"}`, feil: false });
  tenker(9.4, 'historikknissen', 2, 5210, 140);
  h(9.7, 'verktoy', 'historikknissen', { verktoy: 'les_referat', input: '{"referat":"R10"}', feil: false });
  h(11.6, 'verktoy', 'historikknissen', { verktoy: 'les_referat', input: '{"referat":"R14"}', feil: false });
  tenker(15.8, 'historikknissen', 3, 9840, 820);
  h(16.2, 'svar', 'historikknissen', { til: VM, tekst: 'Fem løfter funnet. Fakturaarkivet lovet til 1. oktober (R14). Forbruksgraf levert i mai (R07).', stoppet: 'end_turn' });

  // saksnissen
  tenker(6.0, 'saksnissen', 1, 1390, 88);
  h(6.3, 'verktoy', 'saksnissen', { verktoy: 'hent_saker', input: `{"kunde":"${kunde}"}`, feil: false });
  tenker(8.9, 'saksnissen', 2, 6720, 120);
  h(9.2, 'verktoy', 'saksnissen', { verktoy: 'hent_saker', input: `{"kunde":"${kort}","status":"åpen"}`, feil: false });
  tenker(12.4, 'saksnissen', 3, 8100, 610);
  h(12.8, 'svar', 'saksnissen', { til: VM, tekst: '14 saker. Tre åpne: S-114 fakturaarkiv, S-125 to målere, S-127 klagefrist.', stoppet: 'end_turn' });

  // leveransenissen
  tenker(5.6, 'leveransenissen', 1, 1310, 70);
  h(5.9, 'verktoy', 'leveransenissen', { verktoy: 'hent_leveranseplan', input: `{"kunde":"${kort}"}`, feil: false });
  tenker(10.2, 'leveransenissen', 2, 4410, 530);
  h(10.6, 'svar', 'leveransenissen', { til: VM, tekst: 'M1 og M2 levert. M3 fakturaarkiv: planlagt 01.10, ikke levert.', stoppet: 'end_turn' });

  // verksmesteren skriver utkast
  tenker(19.5, VM, 2, 14200, 1880);
  h(20.0, 'oppdrag', VM, { til: 'advokatnissen', verktoy: 'spor_advokatnissen', tekst: 'Her er utkastet. Vær djevelens advokat: hvilke spørsmål vil kunden stille som vi ikke er klare for?' });
  h(20.3, 'oppdrag', VM, { til: 'kontrollnissen', verktoy: 'spor_kontrollnissen', tekst: 'Sjekk hver påstand i utkastet mot referatene, sakene og planen. Send tilbake hvis noe mangler kilde.' });
  h(20.5, 'start', 'advokatnissen', { ikon: '⚖️', niva: 1, forelder: VM, tekst: 'Vær djevelens advokat for utkastet.' });
  h(20.7, 'start', 'kontrollnissen', { ikon: '🔍', niva: 1, forelder: VM, tekst: 'Sjekk hver påstand i utkastet mot kildene.' });
  h(21.0, 'venter', VM, { pa: ['advokatnissen', 'kontrollnissen'] });

  tenker(23.4, 'advokatnissen', 1, 3900, 210);
  h(23.7, 'verktoy', 'advokatnissen', { verktoy: 'sok_referater', input: '{"sok":"frist"}', feil: false });
  tenker(27.5, 'advokatnissen', 2, 6100, 690);
  h(27.9, 'svar', 'advokatnissen', { til: VM, tekst: 'Tre vanskelige spørsmål: hvorfor ingen varslet om arkivet, hvor mange fikk feil graf, hva koster feil klagefrist.', stoppet: 'end_turn' });

  tenker(22.8, 'kontrollnissen', 1, 4200, 160);
  h(23.1, 'verktoy', 'kontrollnissen', { verktoy: 'les_referat', input: '{"referat":"R14"}', feil: false });
  h(24.6, 'verktoy', 'kontrollnissen', { verktoy: 'hent_saker', input: '{"sok":"arkiv"}', feil: false });
  tenker(26.2, 'kontrollnissen', 2, 7300, 540);
  h(26.6, 'svar', 'kontrollnissen', { til: VM, tekst: 'SENDT TILBAKE: «Fakturaarkivet levert i september» stemmer ikke – S-114 er fortsatt åpen. Klagefrist mangler kilde.', stoppet: 'end_turn', dom: 'sendt_tilbake' });

  // ny runde
  tenker(30.6, VM, 3, 17900, 940);
  h(31.0, 'oppdrag', VM, { til: 'kontrollnissen', verktoy: 'spor_kontrollnissen', tekst: 'Rettet: arkivet står som ikke levert (S-114), klagefrist har kilde S-127. Sjekk igjen.' });
  h(31.3, 'start', 'kontrollnissen', { ikon: '🔍', niva: 1, forelder: VM, tekst: 'Sjekk det rettede utkastet.' });
  h(31.6, 'venter', VM, { pa: ['kontrollnissen'] });
  tenker(33.5, 'kontrollnissen', 1, 5200, 120);
  h(33.8, 'verktoy', 'kontrollnissen', { verktoy: 'hent_saker', input: '{"id":"S-127"}', feil: false });
  tenker(36.4, 'kontrollnissen', 2, 6900, 310);
  h(36.8, 'svar', 'kontrollnissen', { til: VM, tekst: 'GODKJENT: alle påstander har kilde og stemmer med sakene.', stoppet: 'end_turn', dom: 'godkjent' });

  tenker(39.6, VM, 4, 19800, 2350);

  ut.sort((a, b) => a.ms - b.ms);
  for (const e of ut) {
    e.n = ++n;
    if (e._tot) {
      delete e._tot;
      tot.inn += e.inn; tot.ut += e.ut; tot.usd += e.usd; tot.nok += e.nok;
      Object.assign(e, { totalInn: tot.inn, totalUt: tot.ut, totalUsd: tot.usd, totalNok: tot.nok });
    }
  }
  const slutt = ut[ut.length - 1].ms + 1200;
  ut.push({ n: ++n, ms: slutt, type: 'ferdig', agent: VM, tekst: 'Forberedelsessiden er klar.', stoppet: 'end_turn',
    kall: ut.filter((e) => e.type === 'tenker').length, inn: tot.inn, ut: tot.ut, usd: tot.usd, nok: tot.nok, side: eksempelSide(kunde) });
  return ut;
}

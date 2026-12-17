# Forberedelse: Glitreheim Fjernvarme, status kundeportal og plan for 2027
Torsdag 10. desember 2026, kl. 14

## Bakgrunn
- **Prosjektet:** Kundeportal for fjernvarme. Go-live var 17.08.2026 [M2, S-118]. 6 200 kunder logget inn den første uken [R07, 2026-08-27].
- **Levert siden:**
  - Testmiljø og BankID [M1, S-101, S-102].
  - Forbruksgraf, Mine avtaler og kontaktskjema [S-105, S-108, S-110].
  - E-postvarsel, avbruddskart og driftsoperatørrolle, i produksjon 14.09 [S-112, S-113, S-114].
- **Siste kundemøte:** R07 (2026-08-27). R08–R10 er interne, så kunden kjenner ikke innholdet.
- **Kundens kontakt:** Eirik Stjernholm. Marit Granstrøm har permisjon fra 1. oktober til mars [R07]. Planen [M-plan] oppgir fortsatt Marit som kontakt og bør rettes.
- **Forventet fra Glitreheim i dag:** Eirik og Per Vinterlid, kanskje Anne Kanelberg [R10, 2026-11-26, intern]. Hvem som kommer fra oss, står ikke i kildene. Bjørn Bjelland, Sigrid Kveldsol og Even Eikenes forberedte møtet [R10]. Sigrid lager tilbudet som skal legges fram [R10].
- **Intern:** Kodefrys er 18.12–4.01 [R10]. Siden 1. oktober er portalen i forvaltning, med Even Eikenes som hovedansvarlig og 40 timer i måneden [R08, 2026-09-17].

## Lovet mot levert
| Løfte | Kilde | Status i saker/plan | Vurdering |
|---|---|---|---|
| **SMS-varsel ved avbrudd.** Sagt «levert, e-post og SMS» til kunden. | R02 (2026-04-16), R07 (2026-08-27, kundemøte) | S-107 er åpen. SMS er ikke slått på, og avtalen ligger hos innkjøp (purret 2026-11-18). Det var lovet «før fyringssesongen» [S-107]. M3 står som «levert» inkludert SMS, men planen er feil. R08 (intern) sier det samme som S-107. | ⚠️ Kunden har fått beskjed om at SMS er levert. Det stemmer ikke. |
| **Forsiden under 2 sek, også på mobil** | R01 (2026-03-12) | S-128 er åpen. Målt 4–6 sek på 4G (2026-11-12). Ingen plan, ingen frist. Anne meldte saken 2026-11-09. | ⚠️ |
| **Excel-eksport «før jul»** | R03 (2026-05-07, kundemøte) | S-109 er i arbeid. Den blir ikke ferdig før kodefrysen (2026-11-30). Den ble satt på vent 2026-10-08 på grunn av en feil i tallgrunnlaget. Jeg fant ingen varsling til kunden om at datoen flyttes. | ⚠️ |
| **WCAG 2.1 AA-gjennomgang og rapport før go-live** | R04 (2026-06-04, kundemøte). Eirik sa at styret har vedtatt kravet. | S-111 er avvist: «ikke i omfang» (2026-07-02, **intern**). Bjørn skulle ta det opp som endringsønske [R06, 2026-06-25, intern]. Ingen kilde sier at det er tatt opp, og ingen sier at rapport er levert. | ⚠️ |
| **Fakturaarkiv.** Opprinnelig 01.10, flyttet til 15.01.2027 etter en runde med Eirik. Marit ba om at datoen ikke flyttes igjen. | R05 (2026-06-18), R07 (2026-08-27, kundemøte) | S-115 er i arbeid, halvveis og «i rute» (2026-12-03). API-et kom 12.11 [R10, intern]. M4 i planen viser fortsatt 01.10 og «i rute». Planen er ikke oppdatert siden 2026-06-20 og er utdatert. 15.01 ligger etter kodefrysen. | ⚠️ Avtalt flytting, ikke brutt. Det er planen som er feil. |
| **Svar til Per: eksport av avbruddslogg til årsrapport** | S-124 (Per, 2026-10-14) | Åpen, og vi har ikke svart på snart to måneder. Even er ansvarlig. | ⚠️ |
| **Altinn-visning av fakturaer:** «vi ser på det og kommer tilbake» | R03 (2026-05-07) | Ingen sak funnet. Ingen senere referat nevner det. | ❓ |
| **Ukentlig rapport til Anne om kontaktskjema-henvendelser, fra august** | R05 (2026-06-18) | Ingen sak funnet. Referatene sier ikke om rapporten er sendt. | ❓ |
| **Engelsk språkversjon fra go-live** | R02 (2026-04-16) | **Utsatt etter kundens eget forslag** (Marit) til våren 2027 [R05]. M6 er planlagt 2027-04-30, status «ikke startet». | ✅ Ikke et brutt løfte. |
| Testmiljø og BankID innen utgangen av mars | R01, R02 | M1 levert 2026-03-27. S-101 og S-102 er løst. | ✅ |
| Go-live midten av august, med kontaktskjema | R05, R07 | M2 levert 2026-08-17. S-110 og S-118 er løst. | ✅ |
| Avbruddskart og egen rolle for driftssentralen i september | R04 (2026-06-04) | S-112 og S-113 er løst (2026-09-04 og 2026-09-14). Tre brukere er opprettet. Opplæring var 15.09 [R08, intern]. | ✅ |
| E-postvarsel ved avbrudd | R02 | S-114 løst 2026-09-14. E-postene bruker standardmalen fordi logo og farger mangler (S-120). | ✅ |
| Per sender eksempeldata | R04 | Mottatt 2026-06-22 [S-113]. | ✅ |

## Åpne punkter
- **Julebanner [S-131, 2026-12-01]:** Anne ber om banner på forsiden. Kundeservice er stengt 24.–27.12 og 31.12–1.01. Saken er åpen, og Even står som ansvarlig, men ingen kommentar bekrefter at han tar den. Kodefrysen starter 18.12 [R10]. Det står ikke i kildene om et banner kan gå ut under frysen, så siste sikre dag er trolig 17.12 (min slutning).
- **S-124:** Pers forespørsel er ubesvart siden 2026-10-14.
- **S-128:** Treg forside. Ingen plan registrert siden 2026-11-12.
- **S-120:** Logo og fargekoder til e-postmalene. Saken venter på kunde (Marit, purret 2026-09-10) og har ikke vært fulgt opp siden. Marit har permisjon, så spør Eirik.
- **S-109:** Excel-eksport. Ikke ferdig før kodefrysen.
- **S-115:** Fakturaarkiv, frist 2027-01-15. Marit ba i R07 om at datoen ikke flyttes igjen.
- **Intern, S-130:** Oppdatering av avhengigheter etter sikkerhetsvarsel. Gjelder to sårbare avhengigheter som ikke er eksponert ut. Tas etter kodefrysen. Intern, ikke for kunden.
- **Intern, planen:** M3 (SMS) og M4 (dato) må rettes, og kontakt i planen må byttes til Eirik. Bjørn bør oppdatere.

## Vet ikke / må avklares
- **Beslutning før møtet (intern):** Forbruksgrafen viser bare én måler for kunder med to målere. 312 kunder er berørt, de fleste næringskunder [S-123, 2026-11-20; R09, R10]. Fakturaene er riktige, og ingen kunder har klaget (per 2026-10-08). Fiksen er i test og går i produksjon tidligst 5. januar [R10, S-123]. Bjørn ville ikke melde det før vi har en fiks [R09, S-123]. R10 sier at vi må bestemme før møtet om og hvordan vi tar det opp. Ingen beslutning er funnet. **Dette er ikke bestemt, og det skal ikke stå på agendaen som bestemt.**
- **Beslutning før møtet (intern):** Skal vi si at «levert» på SMS (R07) var feil? Skal vi si at Excel før jul ikke holder? Skal vi si noe om WCAG? Kildene sier ikke at noe av dette er avgjort.
- **Om SMS er slått på nå:** Siste kilde er 2026-11-18, og den sier nei. Sjekk S-107 og spør Tiril.
- **Om banner kan gå ut under kodefrys, og hvem som tar det.**
- **Om WCAG er tatt opp med kunden.** R06 sier bare at Bjørn skulle gjøre det. Ingen kilde bekrefter at det er gjort.
- **Hva Selvbetjening 2 inneholder.** Planen nevner flytting, eierskifte og endring av fakturaadresse [M5, 2027-03-15, oppdatert 2026-11-27]. M5 avhenger av budsjettet for 2027. Hvorvidt Excel eller WCAG er med, står ikke i kildene. Ingen priser eller timer er nevnt i referatene.
- **Om ukentlig rapport til Anne er sendt.** Ingen sak funnet.
- **Om kodefrysen rammer fakturaarkivet** (15.01, med frys 18.12–4.01). Referatene sier ikke noe om det.
- **Om noen fra oss har ferie over jul og nyttår.** Ingen kilde nevner det.
- **Hvem fra oss som deltar i dag.**

## Tre vanskelige spørsmål
*(Fra advokatnissen, tilpasset til det kildene dekker. «Sjekk før møtet» er intern.)*

**1. «Dere sa 27. august at SMS-varsel var levert. Hvorfor får vi ikke SMS?»**
- **Hvorfor det er vanskelig:** Det vi sa [R07] stemmer ikke [S-107]. Planen viser også M3 som levert, og kunden kan ha sett den.
- **Forslag til svar:** Si rett ut at «levert» var feil. E-post og avbruddskart virker [S-113, S-114]. SMS er ikke slått på fordi avtalen med SMS-leverandøren ikke er ferdig hos oss [S-107]. Ikke oppgi dato uten at vi har en.
- **Sjekk før møtet:** Status på avtalen hos innkjøp. Retting av planen.

**2. «Excel før jul, forsiden under 2 sek, Altinn og Pers avbruddslogg. Hva skjer?»**
- **Hvorfor det er vanskelig:** Fire åpne punkter [R03, R01, S-109, S-128, S-124] uten dato. Ingen svar til Per på snart to måneder, og han sitter i møtet.
- **Forslag til svar:**
  - **Excel:** Blir ikke ferdig før jul. S-109 sier ikke ferdig før kodefrysen (18.12–4.01 [R10]). Ikke oppgi ny dato uten dekning.
  - **Forsiden:** Bekreft målingen 4–6 sek [S-128]. Lov en plan innen en avtalt dato.
  - **Altinn:** Opprett sak, og avklar om det er i omfang. Per nå er det ukjent.
  - **Per:** Beklag, og avklar om en manuell uttrekksfil til årsrapporten er mulig.
- **Sjekk før møtet:** Om avbruddsloggen kan trekkes ut manuelt. Hvem som eier forsiden.

**3. «Er det noe vi bør vite om dataene i portalen, og om universell utforming?»**
- **Hvorfor det er vanskelig:** Forbruksgrafen mangler en måler for 312 kunder, og kunden vet ikke om det [S-123, R09, R10]. WCAG-løftet står, men saken er avvist internt [R04, S-111, R06].
- **Forslag til svar:** Beslutningen må tas før møtet. Advokatnissen anbefaler å si det proaktivt. Da må vi si at fakturaene er riktige og at fiksen kommer tidligst 5.01. Ikke bekreft WCAG-gjennomgang uten dekning. Si at det må avklares sammen.
- **Sjekk før møtet:** Om feilen kan avhjelpes uten kodeendring. Om banner kan gå ut uten å bryte frysen.

## Forslag til agenda
*Lengden på møtet står ikke i kildene. Tidene under forutsetter 45 minutter.*

**Før møtet (internt, 13:30–14:00)**
- Ta beslutningene under «Vet ikke»: forbruksgrafen, SMS-rettelsen, Excel, WCAG.
- Sjekk S-107 (SMS) og få Even til å bekrefte banneret [S-131]. Han bør få en dato og sende bekreftelse til Anne.
- Avklar hvem fra oss som deltar, og hvem som leder.
- Bjørn retter planen (M3, M4, kontakt).

**Med kunden (14:00–14:45)**
- **14:00 Åpning:** Hva som er levert siden R07: go-live, e-postvarsel, avbruddskart og driftsoperatørrolle.
- **14:05 Det som ikke holder (etter intern beslutning):** SMS-varsel [S-107], Excel [S-109], forsiden [S-128]. Si hva som gjelder, og hva vi gjør videre.
- **14:15 Kundens forespørsler:** Pers avbruddslogg [S-124]. Annes julebanner [S-131], med siste dato før kodefrys. Logo og fargekoder til e-post [S-120]. Spør Eirik.
- **14:22 Fakturaarkivet:** 15.01.2027 [S-115, R07]. Ta opp kodefrysen. Bekreft at datoen er avtalt og ikke flyttet igjen, slik Marit ba om.
- **14:28 Planen for 2027:** Engelsk våren 2027 [M6, 2027-04-30]. Selvbetjening 2 [M5, 2027-03-15]. Sigrids tilbud, bare hvis det er klart. Forvaltning 40 timer i måneden er internt [R10] og skal ikke sies som tall uten avgjørelse.
- **14:40 Åpne spørsmål:** Altinn [R03]. Rapport til Anne [R05]. WCAG, kun hvis vi har bestemt oss.
- **14:45 Oppsummering:** Hvem gjør hva, og datoer.

**Bare internt, ikke tas opp med kunden uten beslutning**
- To-måler-feilen [S-123].
- Sikkerhetsoppdatering av avhengigheter [S-130].
- Timer og budsjett [R08, R10].
- Hva som er sagt i R08–R10.

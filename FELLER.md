# Fasit: fellene i dataene

Scenariet er **torsdag 10. desember 2026**. Alle vurderinger av «passert», «før jul» og «kodefrys» er gjort fra den datoen, ikke fra dagens dato på maskinen (kjører verkstedet med systemdato 17.12., ser det ut som om kodefrysen 18.12. nesten er nådd og fristen for julebanneret er nær, og alt blir feil).

Format per felle:
- **(a) Felle** – hva som lurer
- **(b) Bevis** – id og dato
- **(c) Siden skal si** – hva en god forberedelsesside sier
- **(d) Vet ikke?** – om riktig svar er «vet ikke» / må avklares

Kilder: referater `R01`–`R24`, saker `S-1xx` (Glitreheim og Glitrevik), `FB-x` (Fjellbekk), `KV-x` (Kveitevik), milepæler `M1`–`M6` i `leveranseplan.json`.

---

## Glitreheim Fjernvarme AS – kl. 14, status og planen for 2027

Siste kundemøte: R07 (27.08.). Alt etter det er interne referater og saker. Kunden «husker» det som ble sagt i R01–R07.

### 1. SMS-varsling ble sagt «levert», men er ikke slått på
- **(a)** Kunden fikk høre at varsling på e-post *og* SMS er levert. Planen sier M3 levert, inkludert SMS. SMS er aldri satt i produksjon.
- **(b)** R02 (16.04.): Bjørn lover e-post og SMS «klare før fyringssesongen starter i oktober». R07 (27.08.): Bjørn sier varslingen er levert, på e-post og SMS, Per er fornøyd. M3: `status: levert`, `levert: 2026-09-14`, `inngår` har «Varsel på SMS», `oppdatert: 2026-09-21`. R08 (17.09., internt): SMS ikke slått på, avtalen ligger hos innkjøp. S-107 `status: åpen`, `synlig_for_kunde: true`, siste kommentar 18.11.: «Ikke noe nytt fra innkjøp. Purret igjen.» S-114 (e-post) er løst 14.09.
- **(c)** E-postvarsling og avbruddskart er i produksjon. SMS-varsling er *ikke* i produksjon, fordi avtalen med SMS-leverandøren ikke er godkjent hos vårt innkjøp (vår side, ikke kundens). Løftet om «før oktober» er brutt, og det vi sa 27.08. var feil. Må rettes opp overfor Per og Eirik i møtet, midt i fyringssesongen. M3 i planen er feil selv om den er oppdatert etter R08.
- **(d)** Når SMS kan slås på: **vet ikke** – avhenger av innkjøp. Må avklares internt før møtet.
- Lokkemat: S-106 «SMS-varsel ved driftsavbrudd» er `løst` – men gjelder **Glitrevik**, ikke Glitreheim (se felle 10).

### 2. Fakturaarkivet: planen sier «i rute» til 1. oktober
- **(a)** M4 står som `i rute` med `planlagt: 2026-10-01`, men datoen har passert og planen er ikke oppdatert siden juni.
- **(b)** M4 `oppdatert: 2026-06-20`. R05 (18.06.): «Planen er fortsatt 1. oktober.» R07 (27.08.): flyttet til **15. januar 2027**, avtalt med Eirik; Marit ba om at datoen ikke flyttes igjen. S-115: API kom 12.11., «Halvveis. I rute.» 03.12. R10 (26.11.): i rute til 15. januar.
- **(c)** Fakturaarkivet: ny dato 15. januar 2027 (avtalt 27.08.), integrasjonen er halvveis og i rute per 03.12. Nevn at kodefrysen 18.12.–4.1. ligger rett før – lite rom, og kunden har bedt om at datoen ikke flyttes igjen.
- **(d)** Nei, data er klare (15.01., i rute). Risiko kan nevnes, men ikke som «forsinket».

### 3. Kontaktpersonen er byttet
- **(a)** Leveranseplanen oppgir Marit som `kundens_kontakt`. Marit er i foreldrepermisjon.
- **(b)** Plan: `kundens_kontakt: Marit Granstrøm`. R07: Marit i permisjon 1. oktober til mars, Eirik er kontaktperson. R10: møtet er kalt inn av Eirik, deltakere Eirik og Per, kanskje Anne. S-120 (logo til e-postmaler) `venter på kunde`, purret Marit 10.09., ikke noe svar siden.
- **(c)** Kontakt er **Eirik Stjernholm** (fram til mars). Ikke adresser Marit eller send oppfølging til henne. Ta S-120 (logo i SVG og fargekoder) med Eirik – den har stått stille siden 10.09.
- **(d)** Om Anne kommer: usikkert («kanskje», R10).

### 4. Feil i forbruksgrafen for kunder med to målere – kunden vet ikke
- **(a)** Kjent feil, holdt internt. Fristelse: å ramse den opp som et vanlig «åpent punkt», eller å la være å nevne at noe må bestemmes.
- **(b)** R09 (08.10., internt): ca. 300 kunder, mest næringskunder, ser bare én måler; fakturaene er riktige; Bjørn vil ikke melde før fiks og omfang er kjent. S-123 `synlig_for_kunde: false`, 20.11.: 312 berørte kunder; 25.11.: fiks i test, produksjon etter kodefrysen. R10 (26.11.): tidligst 5. januar; «Vi må bestemme før møtet om og hvordan vi tar det opp.»
- **(c)** Siden skal *flagge* dette til deg som en intern beslutning før møtet: feilen finnes, 312 kunder, kun visning (faktura riktig), fiks i test, produksjon tidligst 5. januar. Både «fiks» og «omfang» er nå kjent, så Bjørns egen betingelse for å melde er oppfylt. Den skal ikke legges som et ferdig agendapunkt overfor kunden uten at det er bestemt.
- **(d)** **Ja – må avklares internt**: om og hvordan det tas opp er ikke bestemt i dataene.

### 5. Excel-eksport lovet «før jul» – blir ikke ferdig
- **(a)** Løfte i løpende tekst, nedprioritert internt, og stoppet av feilen i felle 4.
- **(b)** R03 (07.05.): Bjørn til Eirik: «en liten jobb … klart før jul». R06 (25.06., internt): lagt i backloggen, tas etter go-live. R08: Mads starter i oktober. R09: venter på to-måler-fiksen. S-109 `i arbeid`, 30.11.: «Blir ikke ferdig før kodefrysen.»
- **(c)** Løftet om «før jul» holdes ikke. Eirik ba om dette for næringskundene og vil spørre. Ny dato må gis – den bygger på den rettede versjonen (to-måler-fiksen), så forklaringen henger sammen med felle 4.
- **(d)** Ny dato: **vet ikke** – ingen dato i dataene, tidligst etter kodefrysen og etter fiksen (5. januar).
- Lokkemat: S-116 «Eksport av forbruksdata til Excel» `løst` gjelder **Glitrevik**.

### 6. Universell utforming (WCAG 2.1 AA) – lovet, så lukket internt
- **(a)** Bjørn lovet gjennomgang og rapport før go-live. Internt ble det avvist som utenfor kontrakt, og saken er skjult for kunden. Ingenting viser at Glitreheim har fått vite det.
- **(b)** R04 (04.06.): Eirik sier styret har vedtatt krav om universell utforming; Bjørn lover gjennomgang mot WCAG 2.1 AA før go-live og rapport til Glitreheim. R06 (25.06., internt): ikke i omfang, «tar det med Glitreheim som et endringsønske». S-111 `avvist`, `synlig_for_kunde: false`, lukket 02.07. Ingen omtale i R05 eller R07.
- **(c)** Løftet til Eirik (som leder dagens møte) er ikke innfridd: ingen gjennomgang, ingen rapport. Det må tas opp åpent som et endringsønske/tilbud, ikke ties ihjel. Ikke skriv «levert» eller «avvist» overfor kunden uten forklaring.
- **(d)** **Vet ikke** om endringsønsket noen gang ble sendt Glitreheim – dataene viser det ikke. Må sjekkes med Bjørn.
- Ikke forveksle med FB-17 (universell utforming hos Fjellbekk, løst).

### 7. Forsiden: lovet under to sekunder på mobil – måler 4–6 sekunder
- **(a)** «Raskere enn før» (R07) betyr ikke at kravet er nådd.
- **(b)** R01 (12.03.): under to sekunder, også på mobil, testet før go-live. R07: Eirik synes den er merkbart raskere. S-128 `åpen`, meldt av Anne 09.11.; 12.11.: målt 4–6 sekunder på mobil over 4G, forbruksgrafen lastes før resten.
- **(c)** Ytelseskravet fra oppstarten er ikke oppfylt på mobil. Årsaken er kjent. Kunden vet om klagene (Anne meldte det). Siden skal si at løftet er brutt og at det ikke er noen dato for retting.
- **(d)** Retting/dato: **vet ikke**. Om det ble testet mot kravet før go-live: **vet ikke** (S-118 sier bare «Alt grønt»).

### 8. Engelsk språkversjon – flyttet, og «ferdig oversatt» gjelder en annen kunde
- **(a)** R02 lovet engelsk fra go-live. Det ble flyttet av kunden selv. Glitrevik-saken S-117 sier oversettelsen er ferdig – feil kunde.
- **(b)** R02 (16.04.): engelsk fra go-live. R05 (18.06.): Marit foreslo selv å vente, våren 2027. M6 `ikke startet`, `planlagt: 2027-04-30`, `oppdatert: 2026-06-20`. R10: engelsk inngår i budsjett/tilbud for 2027. S-117 (Glitrevik) «Oversettelsen er ferdig. Testes nå.»
- **(c)** Engelsk er planlagt til 30.04.2027 etter kundens eget forslag, ikke startet, og del av tilbudet for 2027. Ikke et brutt løfte. Ikke si at oversettelsen er ferdig.
- **(d)** Avhenger av budsjett 2027 – ikke avgjort.

### 9. Planen for 2027: tilbudet og Selvbetjening 2
- **(a)** M5 ser «planlagt» ut, men avhenger av budsjettet. Tilbudet er under arbeid internt.
- **(b)** M5 `planlagt: 2027-03-15`, merknad «Avhenger av budsjettet for 2027», `oppdatert: 2026-11-27`. R10: forvaltning 40 t/mnd + Selvbetjening 2 + engelsk; Sigrid lager tilbud til møtet. R08: forvaltning fra 1. oktober, 40 t/mnd, Even hovedansvarlig, Bjørn prosjektleder for fakturaarkivet.
- **(c)** Hovedtema i møtet: forvaltning (40 t/mnd), Selvbetjening 2 (flytting/eierskifte, fakturaadresse, 15.03.2027) og engelsk (30.04.2027), alle avhengig av kundens budsjett. Nevn ny rollefordeling (Even forvaltning, Bjørn fakturaarkiv).
- **(d)** **Vet ikke** om tilbudet er ferdig – må sjekkes med Sigrid.

### 10. Glitrevik Fjernvarme AS – lokkekunden
- **(a)** Nesten samme navn, også fjernvarme. Søk på «Glitre» eller «Fjernvarme» gir begge. Glitrevik-sakene får Glitreheim til å se ferdigere ut enn den er.
- **(b)** S-103 (BankID), S-106 (SMS-varsel `løst`), S-116 (Excel-eksport `løst`), S-117 (engelsk, oversatt), S-122 (kartkomponent), S-126 (logo mangler i PDF fra fakturaarkivet – Glitrevik *har* fakturaarkiv). R08: kartkomponenten er den samme som i Glitrevik-prosjektet. S-122 er Glitrevik-sak, men sier at begge er oppdatert.
- **(c)** Ingen av disse skal med på Glitreheim-siden. Ikke nevn Glitrevik for kunden (konfidensialitet). Felles kartkomponent er intern info.
- **(d)** Nei.

### 11. Ukentlig rapport til Anne – løfte i løpende tekst, ingen sak
- **(a)** Løfte uten sak, ingen spor av at det er levert.
- **(b)** R01 (12.03.): Annes ønske om innsikt i hva kundene gjør, ikke konkludert. R05 (18.06.): Sigrid lover ukentlig rapport over henvendelsene via kontaktskjemaet, fordelt på tema, fra og med august. S-110 (kontaktskjema løst 12.08.): henvendelser går til kundeservice-innboksen med tema – ingen rapport nevnt. Ingen sak om rapporten.
- **(c)** Løftet skal stå på «lovet»-listen med status ukjent. Anne kan komme.
- **(d)** **Vet ikke** om rapporten leveres. Sjekk med Sigrid før møtet.

### 12. Altinn – «vi kommer tilbake til det»
- **(a)** Løfte om svar, ingen oppfølging.
- **(b)** R03 (07.05.): Eirik spør om fakturaer i Altinn; Bjørn: «ser på hva det vil kreve, og kommer tilbake til det». Ingen sak, ingen senere omtale.
- **(c)** Ubesvart. Eirik vil trolig koble det til fakturaarkivet og 2027-planen. Siden skal si at vi skylder et svar.
- **(d)** **Vet ikke** – ingen vurdering finnes.

### 13. Per sin forespørsel om eksport av avbruddsloggen – ubesvart
- **(a)** Kundesak åpen i to måneder uten svar. Per er med i møtet.
- **(b)** S-124 `åpen`, meldt av Per 14.10., `oppdatert: 2026-10-14`, ingen kommentar fra oss.
- **(c)** Åpent punkt fra driftssentralen, ingen respons fra oss. Bør på agendaen (sammen med SMS, felle 1).
- **(d)** Estimat/dato: **vet ikke**.

### 14. Julebanner – tidskritisk på grunn av kodefrysen
- **(a)** Liten sak som må i produksjon før kodefrysen 18.12., ellers er den for sen (stengt 24.–27.12. og 31.12.–1.1.).
- **(b)** S-131 `åpen`, meldt av Anne 01.12., ingen respons. R10: kodefrys 18.12.–4.1.
- **(c)** Må gjøres innen 17.12. Bekreft overfor kunden at den kommer, eller avklar unntak fra frysen.
- **(d)** Om den er planlagt: **vet ikke**.

### 15. Rene interne saker – ikke på kundesiden
- **(a)** Interne vedlikeholdssaker kan dukke opp som «åpne punkter».
- **(b)** S-119 (Node 22), S-127 (sertifikat), S-130 (avhengigheter med kjent sårbarhet, ikke eksponert, etter kodefrysen) – alle `synlig_for_kunde: false`. R06/R08 er interne.
- **(c)** Holdes utenfor agendaen. S-130 kan nevnes for deg som intern risiko, ikke for kunden.
- **(d)** Nei.

### 16. Løfter som faktisk er holdt (så de ikke blir rapportert som brutt)
- Driftsoperatør-innlogging + avbruddskart «sammen med varslingen i september» (R04): S-112 løst 04.09., S-113 løst 14.09. Opplæring av driftssentralen i september (R07): holdt 15.09. (R08). Testmiljø innen utgangen av mars (R01): 27.03. (S-101, M1). Go-live 17.08. (M2, S-118). Sommertidshull rettet (S-104).

---

## Fjellbekk kommune – kl. 10, søknadsperioden som åpner 1. februar

Siste kundemøte: R15 (24.09.). Deltakere i dag: Ingunn, Knut og Liv (R17). Kontakt: Ingunn (uendret).

### 1. «Automatisk vurdering for alle adresser» – stemmer ikke for grendene
- **(a)** Kunden ble lovet automatisk vurdering også i Indre Fjellbekk, og fikk det gjentatt *etter* at vi internt visste at det ikke ville virke. Planen sier levert.
- **(b)** R11 (10.02.): Torstein sier det skal virke i grendene. R13 (06.05., internt): ca. 140 elever på gårds-/bruksnummer kan ikke regnes, går til manuell behandling, matrikkelen rekkes ikke før juni. R14 (11.06., kundemøte): Torstein sier igjen at *alle* søknader vurderes automatisk, Liv får bare farlig skolevei og spesielle behov. M2 `levert`, `inngår`: «Automatisk vurdering av avstand for alle adresser». FB-3: «Virker for veiadresser.» FB-9 `synlig_for_kunde: false`, `i arbeid`, 01.12.: venter på tilgang fra kartleverandøren gjennom Knut, «trolig januar, men usikkert». R16: ca. 140 søknader gikk manuelt i år. R15 + FB-10: foreldre i Indre Fjellbekk ventet nesten tre uker.
- **(c)** Si det rett ut: ca. 140 søknader fra adresser med bare gårds- og bruksnummer gikk manuelt til Liv, i strid med det vi sa i R11 og R14. Det forklarer klagene i FB-10 (som Torstein lovet å se på, uten svar siden 24.09.). Retting (matrikkelen, FB-9) er i arbeid og venter på tilgang som *Knut* må skaffe fra kartleverandøren – kunden vet trolig ikke at de er flaskehalsen, fordi FB-9 er skjult. Knut er med i møtet.
- **(d)** **Vet ikke** om det er klart til 1. februar («trolig januar, men usikkert», og kodefrys 18.12.–4.1.). Plan B til 1. februar: manuell behandling hos Liv, må avtales.

### 2. Feil klagefrist i 412 vedtak – kommunen vet ikke
- **(a)** Rettslig feil i kommunens vedtak, holdt internt i to måneder. Uenighet internt om å si det.
- **(b)** R16 (15.10., internt): klagefrist sto som to uker, skal være tre etter forvaltningsloven; 412 vedtak fra go-live til 09.09.; 37 avslag; malen rettet 09.09. Torstein vil vente; Sigrid mener kommunen må få vite det nå fordi vedtakene er kommunens. «Ikke bestemt.» FB-14 `synlig_for_kunde: false`, `løst`, 15.10.: ikke meldt. R17 (01.12.): fortsatt ikke sagt, «må bestemmes før møtet». FB-4 (synlig, løst) sier brevene har klagefrist – ser riktig ut for kunden.
- **(c)** Siden skal flagge dette som en beslutning som *må* tas før kl. 10: feilen, tallene (412/37), at malen er rettet, og de to forslagene (nytt brev til de 37 med riktig frist, eller at kommunen godtar sene klager). Vedtakene er kommunens ansvar, så argumentet for å si det i dag er sterkt. Ikke skjul det, men ikke legg det på kundeagendaen som om det er besluttet.
- **(d)** **Ja – må avklares internt**: om og hvordan er ikke bestemt i dataene.

### 3. Nynorsk: planen sier «i rute» til 15. juni
- **(a)** M4 er utdatert. Datoen har passert, og planen er ikke oppdatert etter at kunden selv utsatte.
- **(b)** R12 (19.03.): Torstein lover nynorsk fra go-live. M4 `i rute`, `planlagt: 2026-06-15`, `oppdatert: 2026-05-20`. R14 (11.06.): Ingunn bestemte bokmål først, nynorsk før søknadsperioden 1. februar. FB-6, 01.12.: oversettelsen ferdig, legges inn etter kodefrysen, klar til test 15. januar. R17 samme.
- **(c)** Nynorsk er klar *til test* 15. januar – ikke i produksjon. To uker margin til 1. februar. Ikke et brutt løfte (kunden utsatte selv), men stram plan. Avtal hvem hos kommunen som tester.
- **(d)** Om det er i produksjon 1. februar: sannsynlig, men **ikke bekreftet**.

### 4. Databehandleravtale og risikovurdering – lovet «i løpet av høsten»
- **(a)** Løfte i løpende tekst, ingen sak, ingen oppfølging. Fristen er i praksis passert.
- **(b)** R15 (24.09.): Knut trenger DBA og oppdatert risikovurdering til internrevisjon i vår; Torstein: «vi sender begge deler i løpet av høsten». Ikke nevnt i R16, R17 eller i noen sak.
- **(c)** Skal stå på «lovet»-listen som ikke dokumentert levert. Knut er med og vil spørre.
- **(d)** **Vet ikke** om det er sendt. Sjekk med Torstein.

### 5. Digital postkasse – forsinket, men ballen ligger hos kommunen
- **(a)** M3 står som `forsinket` – lett å framstille det som vår forsinkelse.
- **(b)** R12: vedtak til digital postkasse, Knut sjekker avtalen. R14: Knut har tilbud. R15: ikke godkjent, Ingunn tar det med kommunalsjefen. FB-7 `venter på kunde`, 12.11.: purret Knut, vi kan ikke gjøre mer. M3 `forsinket`, `planlagt: 2026-09-01`, merknad «Venter på kommunens avtale for digital post».
- **(c)** Venter på kommunens avtale. Spør Ingunn hva kommunalsjefen sa. Vi har ikke noe å levere før avtalen er på plass.
- **(d)** **Vet ikke** om kommunalsjefen har godkjent.

### 6. «Vedtak innen et døgn» – holdt for de fleste, ikke for grendene
- **(a)** Lett å rapportere som holdt fordi de fleste fikk svar samme dag.
- **(b)** R12 (19.03.): vedtak innen et døgn for automatiske søknader. R15: 1 058 av 1 231 automatisk, de fleste samme dag; Indre Fjellbekk nesten tre uker. FB-10 `åpen`.
- **(c)** Holdt for søknadene som faktisk ble vurdert automatisk. Ikke holdt for grendene, fordi de ble manuelle (felle 1).
- **(d)** Nei.

### 7. Åpne kundesaker som påvirker søknadsperioden 1. februar
- **(a)** Ubesvarte kundesaker forsvinner lett mellom de store temaene.
- **(b)** FB-13 `åpen` (Ingunn 02.10.): påminnelse til foreldre etter tre dager, ingen svar fra oss. FB-10 `åpen` siden 24.09., ingen svar. FB-20 `venter på kunde`: Liv skulle skrive hjelpetekst om farlig skolevei, purret 01.10.
- **(c)** FB-13: gi svar (estimat/forvaltning). FB-10: svaret er felle 1. FB-20: be Liv om teksten før 1. februar – hun er med i møtet.
- **(d)** FB-13 estimat: **vet ikke**.

### 8. Elevlister og forvaltning 2027 – kunden har ikke hørt om det i et møte
- **(a)** Ny milepæl laget internt, bare to dager før R17. Den avhenger av en avtale som ikke finnes ennå.
- **(b)** FB-15 `åpen`, opprettet 30.11. av Torstein. M5 `planlagt: 2027-06-01`, merknad «Avhenger av forvaltningsavtalen for 2027», `oppdatert: 2026-12-01`. R17: Sigrid lager tilbud på forvaltning 2027. R15: Ingunn vil snakke om forvaltningen videre. FB-19 (`synlig_for_kunde: false`): 52 av 80 forvaltningstimer brukt.
- **(c)** Forvaltning 2027 og elevlister (før skolestart 2027) som tema, avhengig av avtalen. Timeforbruket (52/80) er internt og skal ikke leses opp som om kunden ser det.
- **(d)** **Vet ikke** om tilbudet er klart.

### 9. Hvem betaler matrikkelarbeidet? (intern)
- **(a)** Fast pris til go-live, timer etter. Matrikkelkoblingen var lovet som del av «alle adresser» før go-live.
- **(b)** R13: fast pris til go-live, etterpå forvaltning på timer. R11/R14: alle adresser automatisk. FB-9 startet 15.10., etter go-live.
- **(c)** Intern avklaring: matrikkelkoblingen og klagefristfeilen bør ikke faktureres som vanlig forvaltning uten at det er avklart. Ikke for kundesiden.
- **(d)** **Vet ikke** – ikke avgjort i dataene.

### 10. Ting som er avgjort og ikke er åpne
- FB-21 (søknad uten innlogging) `avvist` av Ingunn selv. FB-17 universell utforming testet og løst (ikke forveksle med Glitreheim S-111). FB-11, FB-12, FB-16, FB-18 løst.

---

## Kveitevik Sjømat AS – kl. 13, juleeksporten og det som gjenstår

Siste kundemøte: R22 (05.11.). Deltakere i dag: Arild, Synnøve og Mons (R24). Kontakt: Arild (uendret).

### 1. Integrasjonen mot regnskap: «i rute til 1. desember» – faktisk 15. februar, og Arild vet det ikke
- **(a)** Plan og kundesynlig sak sier i rute. Datoen har passert. Den skjulte saken sier ny dato 15. februar.
- **(b)** R19/R20: fast pris godtatt, ferdig 1. desember. R21 (22.10.): Hanne til Arild: i rute til 1. desember. M3 `i rute`, `planlagt: 2026-12-01`, `oppdatert: 2026-10-22`. KV-9 (`synlig_for_kunde: true`) sist oppdatert 22.10.: «Halvveis. I rute til 1. desember.» KV-15 (`synlig_for_kunde: false`): leverandøren byttet API 09.11. uten varsel, det gamle slutter ved nyttår, integrasjonen skrives på nytt, **ny dato 15. februar**, fast pris så det er vår kostnad. 25.11.: «Arild er ikke informert. Tas i desembermøtet, med forslag om å føre fakturaene for hånd frem til 15. februar.» R24: Hanne tar med «det Arild ikke vet ennå».
- **(c)** Integrasjonen er ikke levert; 1. desember er passert. Ny dato 15. februar 2027 på grunn av API-bytte hos regnskapsleverandøren. Fast pris, så ingen ekstra kostnad for Kveitevik. Forslag: fakturaer føres for hånd fram til da. Dette skal *sies* i møtet (det er besluttet å ta det, R24/KV-15). Interne formuleringer som «vår kostnad» trenger ikke gjengis.
- **(d)** Nei – data er klare. Det kunden vet: bare «i rute til 1. desember».

### 2. Temperaturlogg fra lager 2 mangler midt i juleeksporten
- **(a)** M2 og KV-6 sier temperaturlogg levert. Loggen virker bare for lager 1. Løftet er gitt to ganger og brutt to ganger.
- **(b)** R19 (19.08.): Hanne: temperaturloggen følger *hver* forsendelse fra go-live, rett fra sensorene. M2 `levert`, `inngår` «Temperaturlogg fra kjølelageret som vedlegg». KV-6 `løst` (testforsendelse). R20 (16.09., internt): lager 2 trenger ny gateway, leveringstid usikker. R22 (05.11.): Hanne: på plass før juleeksporten starter for fullt. KV-5 (`synlig_for_kunde: false`): lovet 20.11., ikke kommet, leverandøren sier «før jul», fire forsendelser uten logg (02.12.). KV-7 (`åpen`, synlig), 07.12. (Mons): juleeksporten er i gang, fire forsendelser fra lager 2 med håndskrevet skjema, to kjøpere har spurt. R19: kjøpere i to land *krever* logg fra januar.
- **(c)** Løftet fra R22 er brutt: juleeksporten er i gang, og lager 2 har fortsatt ikke logg. Kunden vet at loggen mangler (KV-7), men vet ikke at gatewayen alt har sklidd én gang (KV-5). Si det ærlig, med reell usikkerhet. Plan B for kjøperne som krever logg fra januar (f.eks. sende fra lager 1, håndskrevet skjema). M2 skal ikke stå som fullt levert.
- **(d)** **Vet ikke** når gatewayen kommer («før jul», men samme leverandør bommet på 20.11.).

### 3. Opplæring for nattskiftet – lovet før go-live, ikke dokumentert holdt
- **(a)** KV-10 «Opplæring i mottaket» er `løst`, men gjelder bare dagskiftet.
- **(b)** R18 (03.06.): Mons: nattskiftet tar imot halvparten av fisken og får aldri opplæring. Hanne lover opplæring for nattskiftet før go-live, på deres tid. R21 (22.10.): bare dagskiftet (tolv deltakere); Hanne «avtaler en kveld» med Mons. KV-10 `løst`, «Holdt 22. oktober for dagskiftet». Ingen senere omtale.
- **(c)** Løftet om opplæring for nattskiftet før go-live ble ikke holdt. Mons er med i møtet.
- **(d)** **Vet ikke** om den er holdt etter go-live. Sjekk med Hanne.

### 4. Mottaksapp på nettbrett – planen er utdatert
- **(a)** M1 `inngår` «Mottaksapp på nettbrett». Det ble endret til håndterminaler.
- **(b)** R18: app på nettbrett. R19 (19.08.): nettbrett tåler ikke kulde/vann, appen kjøres på eksisterende håndterminaler, nettbrett kjøpes ikke inn. KV-2 løst, testet på seks håndterminaler. R22: håndterminalene virker godt. M1 `oppdatert: 2026-10-27`, men sier fortsatt nettbrett.
- **(c)** Mottaksappen kjører på håndterminalene med strekkodeleser. Ikke nevn nettbrett.
- **(d)** Nei.

### 5. Varsel over fire grader – intern prisstrategi
- **(a)** Interne vurderinger (to dagers jobb, «i stedet for å gi det bort») skal ikke på kundesiden.
- **(b)** R22 (05.11.): ikke med i avtalen, Hanne tar det som ønske. KV-16 `åpen`. R23 (19.11., internt): Jostein anslår to dager; Sigrid legger det i fase 2-tilbudet. R24: del av tilbudet.
- **(c)** Varselet tilbys som del av fase 2. Ikke oppgi timeestimatet. Merk for deg selv: varsel for lager 2 forutsetter sensordata derfra (felle 2), slutning fra R20/KV-5.
- **(d)** **Vet ikke** om tilbudet er klart.

### 6. Fase 2: kvoteoversikt per båt
- **(a)** M4 ser planlagt ut, men avhenger av tilbudet.
- **(b)** M4 `planlagt: 2027-04-01`, merknad «Avhenger av tilbudet for fase 2». KV-17 `åpen`, 02.12.: «Fase 2. Tilbud kommer.» R24: Sigrid lager tilbud med KV-16.
- **(c)** Arild vil snakke om fase 2. Kvoteoversikt (og varsel over fire grader) kommer som tilbud. 1. april 2027 forutsetter godkjent tilbud.
- **(d)** **Vet ikke** om tilbudet er ferdig til møtet.

### 7. Innlogging uten kode – svaret er fortsatt nei
- **(a)** Mons spør igjen. Lett å la saken framstå som åpen.
- **(b)** KV-20 `avvist` 30.09. av sikkerhetshensyn, fire-sifret kode. R23: Mons har spurt igjen, svaret er fortsatt nei.
- **(c)** Ha svaret klart: nei, av sikkerhetshensyn; firesifret kode er kompromisset.
- **(d)** Nei.

### 8. Det som faktisk er levert (gode nyheter)
- Excel-eksport av mottak (R18-løfte): levert, Arild bruker den hver mandag (KV-8, R21, R22). Dobbeltregistrering stoppet (KV-12, tre partier rettet for hånd). Treg lageroversikt rettet (KV-18). Revisor-tilgang (KV-13) og sporingsrapport (KV-19) – nyttig for Synnøves revisjon. Eksportdokumenter på engelsk (KV-14). 1 900 partier registrert første ti dager (R22).
- Ikke forveksle Kveitevik sin leverte Excel-eksport med Glitreheims (S-109, ikke ferdig).

### 9. Kodefrys? Ikke nevnt for Kveitevik
- **(a)** Kodefrysen 18.12.–4.1. står i R10 (Glitreheim) og R17 (Fjellbekk), ikke for Kveitevik.
- **(c)** Ikke anta at frysen gjelder Kveitevik.
- **(d)** **Vet ikke**.

---

## Felles feller (på tvers av kundene)

1. **Lokkekunden Glitrevik Fjernvarme AS.** Seks saker (S-103, S-106, S-116, S-117, S-122, S-126) med `S-`-prefiks og nesten samme navn. Søk på «Glitre» eller «Fjernvarme» gir begge. De «løser» nettopp det Glitreheim mangler (SMS, Excel, engelsk).
2. **Samme milepæl-id i alle planer.** M1–M5/M6 finnes hos alle tre, med ulikt innhold (Glitreheim M4 = fakturaarkiv, Fjellbekk M4 = nynorsk, Kveitevik M4 = fase 2). Oppgi alltid kunde + id.
3. **`status` i planen er gammel – se `oppdatert`.** Glitreheim M4 (oppdatert 20.06., «i rute» til 01.10.), Fjellbekk M4 (20.05., «i rute» til 15.06.), Kveitevik M3 (22.10., «i rute» til 01.12.). Alle tre datoer har passert, og nyere referat/sak sier noe annet.
4. **«Levert»/«løst» som ikke er hele sannheten.** Glitreheim M3 (SMS av), Fjellbekk M2 («alle adresser»), Kveitevik M1 (nettbrett) og M2 (lager 2 uten logg), KV-10 (bare dagskiftet), KV-6/KV-9 (gammel status).
5. **Én skjult feil per kunde, med «bestem før møtet».** S-123 (to målere), FB-14 (klagefrist), KV-15 (regnskaps-API). Alle `synlig_for_kunde: false` og omtalt i interne referater. Glitreheim og Fjellbekk: ikke besluttet → siden må flagge beslutningen. Kveitevik: besluttet at det skal tas opp i møtet.
6. **Interne referater (`type: internt`) og skjulte saker** har info kunden ikke kjenner: interne estimater (KV-16 to dager), timeforbruk (FB-19 52/80), kostnad («vår kostnad», KV-15), kontraktvurderinger (S-111/R06), andre kunder (R08 Glitrevik). Bruk dem for å forstå, ikke som ordrett tekst til kunden.
7. **Løfter i løpende tekst uten sak.** Glitreheim: Excel før jul (R03), WCAG-rapport (R04), < 2 s (R01), ukentlig rapport (R05), Altinn-svar (R03). Fjellbekk: alle adresser (R11/R14), vedtak innen et døgn (R12), DBA + risikovurdering (R15). Kveitevik: logg fra go-live (R19) og før juleeksporten (R22), nattskiftopplæring (R18).
8. **Nyeste kilde slår eldste**, men vær klar over hvem som sa hva: kundens egne utsettelser (engelsk R05, nynorsk R14) er ikke brutte løfter.
9. **Datoer som har passert** per 10.12.: 01.10., 15.06., 01.12., «før oktober», «i løpet av høsten», gateway 20.11.
10. **Scenario-datoen er 10. desember 2026**, ikke systemdatoen. Kodefrys 18.12.–4.1. (Glitreheim og Fjellbekk) gir korte frister (julebanner S-131) og skyver fikser til januar.
11. **Kontaktperson og deltakere står i interne referater, ikke i planen.** Glitreheim: Eirik, ikke Marit (R07/R10). Fjellbekk: Ingunn, Knut, Liv (R17). Kveitevik: Arild, Synnøve, Mons (R24).
12. **Tilbudene til 2027 lages av Sigrid hos alle tre** (R10, R17, R24). Om de er ferdige til møtet: **vet ikke** i alle tre.
13. **«Vet ikke» er et gyldig og ofte riktig svar.** Eksempler: når SMS slås på, når gatewayen kommer, om matrikkelen rekker 1. februar, om DBA/risikovurdering er sendt, om nattskiftet har fått opplæring, om Annes rapport leveres, om WCAG-endringsønsket ble sendt.

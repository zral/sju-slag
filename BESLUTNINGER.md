# Beslutninger

Logg over valg tatt underveis i julehackatonet (17. desember 2026). Der noe var uklart, valgte vi anbefalt løsning og kjørte videre.

| Kl. | Beslutning | Hvorfor |
|---|---|---|
| 18:43 | Node som språk | Verkstedvisningen er en nettside. Samme språk for agentene og serveren som strømmer hendelsene gir minst friksjon. |
| 18:43 | Nisser: historikk, saks, leveranse, advokat og kontroll | Nivå 1–3 i oppgaven, pluss en kontrollnisse som kan si nei (tips fra fjøsnissene). |
| 18:43 | Nissene kjører samtidig (Promise.all på nissekall i samme runde) | Nivå 3: verksmesteren venter på den tregeste. Visningen viser ventingen som kaffepause. |
| 18:43 | Liten http-server med SSE i stedet for å polle `logg/verksted.js` | Live-animasjon uten forsinkelse. `logg/verksted.js` skrives fortsatt, og visningen kan spille den av på nytt. |
| 18:43 | Pixelverksted tegnes i canvas i koden, bakgrunn og plakat fra Codex | Sprites må animeres og farges per nisse. Codex brukes der den er best: stemningsbilder. |
| 18:43 | Kostnad regnes i serveren per kall (USD og NOK) og sendes med hendelsene | Én sannhet for tokentellerne, uansett hvor visningen kjører. |
| 18:43 | Stemme i videoen fra ElevenLabs (MCP) | Krav fra teamet. |
| 18:50 | Fork til github.com/zral/sju-slag. `origin` er forken, `upstream` er startrepoet og kan ikke pushes til | Reglene: alt som vises ligger i forken. Startrepoet skal aldri få våre commits. |
| 18:50 | Fortellerstemme: «Fredrik – Natural Norwegian (Bergen)» i ElevenLabs | javaBin Bergen. Teamets egen klonede stemme fantes også, men en nøytral forteller passer en jurert video bedre. |
| 18:50 | Video settes sammen med Playwright-opptak + ffmpeg, lysbilder som HTML | Raskest å få ferdig innen 21:00, og vi har gjort det før. |
| 18:50 | Pris for `claude-sonnet-5-5` satt lik Sonnet 5: 2 USD inn / 10 USD ut per million tokens, cache-skriving 1,25 × inn, cache-lesing 0,1 × inn | Modellen står ikke i prislisten i claude-api-skillen (bare Sonnet 5 og Opus 5.5). Kan overstyres med `PRIS_INN_USD`/`PRIS_UT_USD` i `.env`. |
| 18:50 | Kurs USD→NOK fast 10,8 | Enkelt og forutsigbart i videoen. Ikke dagskurs. |
| 18:50 | Automatisk prompt-cache (`cache_control` på kallet) i agentløkken | Hver runde sender hele samtalen på nytt. Cache gjør verksmesterens lange løkke billigere, og kostnaden regnes riktig med cache-feltene. |
| 18:50 | Egen maks runder per agent (`maks` i oppsettet), verksmesteren 16 (`MAX_ITERASJONER_VERKSMESTER`) | Arbeidsflyten a–g trenger flere runder enn nissene. |
| 18:50 | `hent_saker` og `les_leveranseplan` avviser kundenavn som passer flere kunder | Saksverktøyet har både «Glitreheim Fjernvarme AS» og «Glitrevik Fjernvarme AS». «Glitre» ville blandet dem. Feilmeldingen ber modellen bruke hele navnet. |
| 18:50 | Kontrollnissen får alle fire leseverktøyene, advokatnissen ingen | Kontroll må kunne slå opp hver påstand selv. Advokaten skal bare tenke som kunden ut fra utkastet. |
| 18:50 | Hendelsene samles i minnet per kjøring og lagres til `node/sider/<kunde>.hendelser.json`, siden til `node/sider/<kunde>.md` | `logg/verksted.js` deles mellom kjøringer. Serveren spiller av siste lagrede kjøring ved oppstart. |
| 18:50 | `venter` sendes etter at oppdragene er startet (etter `oppdrag`/`start`) | Visningen ser først pakkene gå ut, så kaffepausen. |
| 18:55 | Promptene ble skjerpet etter første testrunde med generelle regler, ikke med fasiten: «levert» kan dekke bare en del av løftet, kundens egne utsettelser er ikke brutte løfter, frister sjekkes mot kodefrys og andre datoer i kildene, ikke overfør noe fra en annen kunde, og ting kunden ikke vet flagges som beslutning før møtet | Runde 1 bommet på julebannerets frist (kodefrys) og kalte en utsettelse kunden selv ba om for avvik. Runde 2 fikk det riktig hos alle tre kundene. |
| 19:02 | Verkstedet har tre lag: Codex-bakgrunnen (1440×810), pixelnissene i canvas (4 skjermpiksler per nissepiksel) og et skarpt tekstlag for navneskilt, bobler og stempler | Bakgrunnsbildet er detaljert, så nissene må være store nok til å synes i video. Tekst i lav oppløsning blir uleselig. Prosedyretegnet rom ligger som reserve om bildet mangler. |
| 19:02 | Pakken flyr i bue fra giver til mottaker ved `oppdrag`, svaret gås og leveres som rull | Tre oppdrag går samtidig. Å la verksmesteren gå til alle tre tar for lang tid, en flygende pakke viser samarbeidet med en gang. |
| 19:02 | Ferdige og ventende nisser går alltid til kaffemaskinen og prater | Krav fra kunden: kaffepausene skal synes. Verksmesteren viser «☕ venter på …» til siste nisse har levert. |
| 19:02 | «Sendt tilbake» er stort rødt stempel midt i scenen med risting, pakken kastes tilbake | Kontrollnissens nei er det mest dramatiske øyeblikket i demoen og skal ikke gå tapt. |
| 19:02 | Avspilling komprimerer pauser over 4,5 s (modellkall) og har fart 1×/2×/4× | Ekte kjøringer varer 2–3 minutter. Videoen har fem. |
| 19:02 | `?demo=1` spiller en syntetisk strøm fra `js/demo.js` (med sendt tilbake og ny runde) | Frontend kunne bygges uten backend, og er reserve i videoen om API-et svikter. |
| 19:02 | Ved tilkobling til `/hendelser` vises replay-historikken stille (tilstand uten animasjon), deretter live | Ellers spiller hele forrige kjøring av seg selv og julebrevet spretter opp hver gang siden lastes. |
| 19:12 | Demovideo: live-opptak av Glitreheim, spolt 1,5–4× med merke i hjørnet, lysbilder og Bergen-stemme | Fem minutter rekker ikke en kjøring i sanntid pluss resten. Merket viser at det er spolt, ikke spilt av. |

# Kontrakt mellom agentene (backend) og pixelverkstedet (frontend)

## Server (`node src/server.js`, port 4242)

- `GET /` → `verkstedet/index.html` (alt under `node/verkstedet/` serveres statisk, også `verkstedet/bilder/*.png`).
- `GET /hendelser` → Server-Sent Events. Hver melding: `data: <JSON-hendelse>\n\n`. Ved tilkobling sendes alle hendelsene fra pågående/siste kjøring først (replay), deretter live.
- `POST /kjor` med JSON `{ "oppgave": "..." }` → starter verksmesteren (409 hvis en kjøring pågår). Svar `{ ok: true }`.
- `GET /kunder` → `[{ "kunde": "Glitreheim Fjernvarme AS", "oppgave": "Jeg har møte med ..." }, ...]` – de tre ferdige scenariene.
- `GET /siste` → `{ hendelser: [...] }` fra siste kjøring (for avspilling uten live).

## Hendelser

Alle har `n` (løpenummer), `ms` (millisekunder siden start), `type`, `agent`.

| type | felt | betyr |
|---|---|---|
| `start` | `ikon`, `niva` (0 = verksmester), `forelder`, `tekst` (oppdraget) | en agent begynner på et oppdrag |
| `tenker` | `runde`, `inn`, `ut`, `usd`, `nok`, `totalInn`, `totalUt`, `totalUsd`, `totalNok` | ett kall til modellen er ferdig. `inn`/`ut` er tokens for kallet, total* for hele kjøringen |
| `verktoy` | `verktoy` (les_referater, hent_saker, ...), `input`, `feil` | agenten brukte et dataverktøy |
| `oppdrag` | `til` (nissens navn), `verktoy`, `tekst` | agenten gir en nisse et oppdrag (pakken går fra `agent` til `til`) |
| `venter` | `pa` (liste med nissenavn) | verksmesteren venter på at nissene blir ferdige (kaffepause!) |
| `svar` | `til` (den som ga oppdraget), `tekst`, `stoppet`, `dom` (valgfri: `"godkjent"` / `"sendt_tilbake"`) | nissen leverer resultatet tilbake. `dom` settes for kontrollnissen |
| `ferdig` | `tekst`, `stoppet`, `kall`, `inn`, `ut`, `usd`, `nok`, `side` (hele forberedelsessiden som markdown) | verksmesteren er ferdig |

## Agentene (navn, ikon, farge-hint)

| navn | ikon | rolle | stasjon i verkstedet |
|---|---|---|---|
| `verksmesteren` | 🎅 | fordeler og setter sammen | skrivepulten i midten |
| `historikknissen` | 📜 | møtereferatene | arkivhyllen |
| `saksnissen` | 🔨 | saksverktøyet | sakstavlen |
| `leveransenissen` | 🛷 | leveranseplanen | sleden/lageret |
| `advokatnissen` | ⚖️ | djevelens advokat: vanskelige spørsmål | lenestolen ved peisen |
| `kontrollnissen` | 🔍 | sjekker hver påstand mot kildene, kan sende tilbake | kontrollbordet |

Ukjente agentnavn skal også tegnes (generisk nisse).

## Merknader fra backend (tillegg, ingen endring i kontrakten over)

- Ved oppstart laster serveren den sist lagrede kjøringen fra `node/sider/*.hendelser.json`, så `/hendelser` og `/siste` har noe å spille av før første `/kjor`.
- En ny kjøring starter med `start` fra `verksmesteren` (`niva: 0`) og `n: 1`. Visningen bør nullstille seg da.
- Hver ferdig kjøring lagres som `node/sider/<glitreheim|fjellbekk|kveitevik>.md` (siden) og `.hendelser.json` (alle hendelsene, for avspilling).
- `venter` kommer etter `oppdrag`/`start` for nissene i samme runde. Nissene svarer i den rekkefølgen de blir ferdige.
- `ferdig` har også `kall` (antall modellkall). Beløp: `usd` med 4 desimaler, `nok` med 2.
- SSE sender en kommentar (`: puls`) hvert 15. sekund for å holde tilkoblingen åpen. CORS er åpent (`*`).

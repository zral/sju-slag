# 🍪 Sju slag: nisseverkstedet

**Vårt bidrag til julehackatonet i javaBin Bergen, 17. desember 2026.** Én verksmester og fem nisser forbereder kundemøtet ditt: hva vi lovet, hva som faktisk er levert, hva som er internt, og hva vi ikke vet. Alt vises live i et animert pixelverksted med kaffepauser og tokentellere.

```bash
cp .env.example .env              # lim inn nøkkelen
cd node && npm install
npm run server                    # http://localhost:4242 – velg kunde og trykk Start
npm start -- "Jeg har møte med Kveitevik Sjømat klokken 13 i dag om juleeksporten og det som gjenstår. Lag forberedelsessiden."
node src/mal.js                   # målenissen: scorer sidene i node/sider/ mot FELLER.md
```

| Agent | Jobb | Verktøy |
|---|---|---|
| 🎅 verksmesteren | Fordeler, avgjør uenighet med nye presise oppdrag, setter sammen siden | nissene |
| 📜 historikknissen | Møtereferatene: løfter, hvem, når, kundemøte eller internt | `les_referater`, `sok_i_referater` |
| 🔨 saksnissen | Saksverktøyet: hva som faktisk er gjort, kommentarene, synlig for kunden | `hent_saker` |
| 🛷 leveransenissen | Leveranseplanen: milepæler, datoer, foreldet status | `les_leveranseplan` |
| ⚖️ advokatnissen | Djevelens advokat: de tre vanskeligste spørsmålene, med forslag til svar | ingen, bare utkastet |
| 🔍 kontrollnissen | Sjekker hver påstand mot kildene og stempler GODKJENT eller SENDES TILBAKE | alle leseverktøyene |

Flyten: verksmesteren sender historikk-, saks- og leveransenissen **samtidig** (og venter på den tregeste, med kaffe), bygger lovet mot levert, sender utkastet til advokat- og kontrollnissen **samtidig**, retter det kontrollnissen sender tilbake, og leverer siden med kilde på hver påstand.

**Målt mot fellene** (`FELLER.md`, `node/sider/malt-1/maling.json`): 27 av 32 feller funnet, 4 delvis, 1 bom, 4 falske alarmer over de tre kundene. Ca. 5 kr og 2½ minutt per side. Kjøringen i demovideoen (Glitreheim, live) ble målt for seg: 13 av 15 funnet, 2 delvis, 1 falsk alarm (den første målte kjøringen fikk 14/15 og 0 falske alarmer, den ligger i `node/sider/malt-1/`). Resultatet varierer altså litt fra kjøring til kjøring. Svakheter vi vet om: Kveitevik-siden sier «vet ikke» om en dato kildene faktisk avgjør, og én Fjellbekk-kilde fikk feil dato. Valgene vi tok underveis står i `BESLUTNINGER.md`, og kontrakten mellom agentene og visningen i `node/KONTRAKT.md`.

Bygget med Claude Code, som delte jobben på fire underagenter (backend, pixelverksted, Codex-bilder og fellefasit). Bildene er laget med Codex, stemmen i videoen med ElevenLabs.

---

# 🍪 Sju slag

![Megakart over oppgaven](kart.jpg)

Det er torsdag 10. desember, og om en time skal du i møte med Glitreheim Fjernvarme. Sist du snakket med dem var i august. Det kunden husker, er hva vi lovet. Det sakene viser, er hva som faktisk er levert. Bygg verkstedet som leser referatene, sakene og leveranseplanen og setter sammen én side før møtet: bakgrunn, åpne punkter, lovet mot levert og forslag til agenda. Sju slag er tradisjon, tre holder.

Samme dag har du møte med to andre kunder: Fjellbekk kommune klokken 10 og Kveitevik Sjømat klokken 13. Dataene for alle tre ligger i repoet. Et verksted som bare virker på Glitreheim, har lært eksempelet, ikke oppgaven.

Hele oppgaveteksten, med de tre nivåene, står på infosiden.

## Kom i gang

```bash
cp .env.example .env        # lim inn API-nøkkelen du har fått av arrangørene
```

```bash
cd node
npm install
npm run sjekk
npm start
npm start -- "Møte med Glitreheim Fjernvarme om fakturaarkivet"
```

```bash
cd python
pip install -r requirements.txt     # eller bruk uv run
python -m sjekk
python main.py
python main.py "Møte med Glitreheim Fjernvarme om fakturaarkivet"
```

```bash
cd java                             # eller cd kotlin, med de samme kommandoene
./gradlew sjekk                     # gradlew.bat på Windows
./gradlew run
./gradlew run --args="Møte med Glitreheim Fjernvarme om fakturaarkivet"
```

```bash
cd go
go run ./sjekk
go run .
go run . "Møte med Glitreheim Fjernvarme om fakturaarkivet"
```

Node 20.12 eller nyere, Python 3.10 eller nyere, JDK 21 eller nyere for Java og Kotlin (`./gradlew` laster ned Gradle selv), eller Go 1.24 eller nyere. Alle fem har samme navn på alt og leser de samme dataene, så et team kan ha nisser i hvert sitt språk.

## Hendelsesloggen

Agentløkken skriver hver hendelse fra siste kjøring til `logg/verksted.js`, én linje per hendelse:
hvem som starter, tenker (med tokens), bruker et verktøy, gir en nisse et oppdrag og får svar. Bruk den
hvis dere vil lage noe eget, eller la den ligge. Formatet:

```js
verksted({"n":4,"ms":5,"type":"oppdrag","agent":"verksmesteren","til":"lagernissen","verktoy":"spor_lagernissen","tekst":"..."});
```

Typene er `start`, `tenker`, `verktoy`, `oppdrag`, `svar` og `ferdig`. `VERKSTED_LOGG=0` i `.env` slår den av.

## Hva ligger her

```
data/referater/          møtereferater for tre kunder, kundemøter og interne, med kunde i toppen (alt oppdiktet)
data/saker.json          sakene fra saksverktøyet for alle kundene, med status og kommentarer
data/leveranseplan.json  én leveranseplan per kunde, med milepælene
node/src/verksted.js     verksmesteren og nissene
node/src/verktoy.js      verktøyene på dataene
node/src/agent.js        agentløkken, nisse.js og sjekk.js som i verkstedet
python/                  det samme i Python
java/                    det samme i Java, i src/main/java/nisseverksted/ (Verksted, Verktoyene, Agent, Nisse ...)
kotlin/                  det samme i Kotlin, i src/main/kotlin/nisseverksted/
go/                      det samme i Go: verksted.go, verktoyene.go, og agent/ med løkken
logg/verksted.js         hendelsene fra siste kjøring, som verkstedvisningen leser (ikke i git)
```

## Tre kunder

| Kunde | Prosjekt | Møtet i dag |
|---|---|---|
| Glitreheim Fjernvarme AS | Kundeportal for fjernvarme | kl. 14, status og planen for 2027 |
| Fjellbekk kommune | Skoleskyss på nett | kl. 10, søknadsperioden som åpner 1. februar |
| Kveitevik Sjømat AS | Sporbarhet fra mottak til eksport | kl. 13, juleeksporten og det som gjenstår |

`les_referater`, `sok_i_referater` og `les_leveranseplan` tar `kunde` (hele navnet eller en del av det). Uten `kunde` får du alle kundene, og det er lett å blande dem. Det gjelder `hent_saker` også.

```bash
npm start -- "Jeg har møte med Fjellbekk kommune klokken 10 i dag om søknadsperioden for skoleskyss som åpner 1. februar. Lag forberedelsessiden."
npm start -- "Jeg har møte med Kveitevik Sjømat klokken 13 i dag om juleeksporten og det som gjenstår. Lag forberedelsessiden."
```

Det samme går med `python main.py "..."`, `./gradlew run --args="..."` og `go run . "..."`.

## Hva er ferdig

| | Ferdig | Stub |
|---|---|---|
| Nisser | 🎅 verksmesteren, 📜 historikknissen | 🔨 saksnissen |
| Verktøy | `les_referater`, `sok_i_referater` | `hent_saker`, `les_leveranseplan` |

Kjør det som det er, og verksmesteren bruker historikknissen alene. Det er under nivå 1: dere trenger minst to nisser med hver sin jobb. Første steg er saksnissen. Gi den en system-prompt og implementer `hent_saker`, så blir den med til verksmesteren av seg selv.

Leveransenissen og advokatnissen finnes ikke ennå. Dem bygger dere. `les_leveranseplan` er tenkt for leveransenissen.

## Lag en nisse

```js
const leveransenissen = {
  navn: 'leveransenissen',
  ikon: '🛷',
  system: 'Du er leveransenissen. Du leser leveranseplanen og ...',
  verktøy: [lesLeveranseplan],
};

// Legg den i verksmesterens verktøy:
nisse('spor_leveransenissen', 'Leser leveranseplanen: milepæler, datoer og hva som inngår. Gi den det du vil ha sjekket.', leveransenissen),
```

```python
nisse("spor_leveransenissen", "Leser leveranseplanen: milepæler, datoer og hva som inngår. Gi den det du vil ha sjekket.", **leveransenissen)
```

```java
static final Oppsett leveransenissen = new Oppsett(
        "leveransenissen",
        "🛷",
        "Du er leveransenissen. Du leser leveranseplanen og ...",
        List.of(lesLeveranseplan));

// Legg den i verksmesterens verktøy:
nisse("spor_leveransenissen", "Leser leveranseplanen: milepæler, datoer og hva som inngår. Gi den det du vil ha sjekket.", leveransenissen),
```

```kotlin
val leveransenissen = Oppsett(
    navn = "leveransenissen",
    ikon = "🛷",
    system = "Du er leveransenissen. Du leser leveranseplanen og ...",
    verktøy = listOf(lesLeveranseplan),
)

// Legg den i verksmesterens verktøy:
nisse("spor_leveransenissen", "Leser leveranseplanen: milepæler, datoer og hva som inngår. Gi den det du vil ha sjekket.", leveransenissen),
```

```go
var leveransenissen = agent.Oppsett{
	Navn:    "leveransenissen",
	Ikon:    "🛷",
	System:  "Du er leveransenissen. Du leser leveranseplanen og ...",
	Verktoy: []agent.Verktoy{lesLeveranseplan},
}

// Legg den i verksmesterens verktøy:
agent.Nisse("spor_leveransenissen", "Leser leveranseplanen: milepæler, datoer og hva som inngår. Gi den det du vil ha sjekket.", leveransenissen),
```

Nissen ser bare oppdraget. Skal den sjekke tre løfter, må de tre løftene stå i oppdraget.

## Tips

- Gi nissene hver sin kilde. Har alle alle verktøyene, har dere én agent med fire luer.
- Les hele svaret fra hver nisse i loggen før dere skylder på verksmesteren. Ofte var oppdraget for tynt.
- En påstand uten kilde er en påstand kunden kan ta deg på. Be nissene om id og dato.
- Hver agent stopper etter `MAX_ITERASJONER` runder (standard 10). `.env` committes aldri.

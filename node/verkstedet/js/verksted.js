// Nisseverkstedet: pixelverksted i canvas drevet av hendelsene fra agentene.
// Tre lag: bakgrunn (bilde eller prosedyre-rom), scene (480×270 pixelnisser) og tekst (1440×810, skarp tekst).
import { tegnMarkdown } from './markdown.js';
import { lagDemo, DEMO_KUNDER } from './demo.js';

const W = 480, H = 270, S = 3;
const U = 4 / 3; // nissepiksel i scenekoordinater (4 skjermpiksler)
const $ = (s) => document.querySelector(s);
const params = new URLSearchParams(location.search);

// ---------- skalering av scenen ----------
function skaler() {
  const k = Math.min(innerWidth / 1920, innerHeight / 1080);
  $('#stage').style.transform = `scale(${k})`;
}
addEventListener('resize', skaler);
skaler();

// ---------- agentene ----------
const KJENTE = {
  verksmesteren: { kort: 'Verksmesteren', ikon: '🎅', lue: '#d7263d', klaer: '#c41e3a', bukse: '#3a1a12', skjegg: '#ffffff', storSkjegg: true, stasjon: [245, 124], verktoyFarge: '#f5e6c8', rolle: 'fordeler og setter sammen' },
  historikknissen: { kort: 'Historikk', ikon: '📜', lue: '#2fa55a', klaer: '#23784a', bukse: '#2b2a3a', skjegg: '#e8e2d4', stasjon: [74, 150], verktoyFarge: '#f1dfb6', rolle: 'møtereferatene' },
  saksnissen: { kort: 'Saks', ikon: '🔨', lue: '#2f7fd8', klaer: '#245fa8', bukse: '#2b2a3a', skjegg: '#c9a27a', stasjon: [82, 189], verktoyFarge: '#9aa4b0', rolle: 'saksverktøyet' },
  leveransenissen: { kort: 'Leveranse', ikon: '🛷', lue: '#f08a24', klaer: '#c96a14', bukse: '#3a2a1a', skjegg: '#ffffff', stasjon: [384, 156], verktoyFarge: '#d7263d', rolle: 'leveranseplanen' },
  advokatnissen: { kort: 'Advokat', ikon: '⚖️', lue: '#8e44ad', klaer: '#6c3483', bukse: '#22202e', skjegg: '#9a9a9a', stasjon: [398, 100], verktoyFarge: '#5a3416', rolle: 'djevelens advokat' },
  kontrollnissen: { kort: 'Kontroll', ikon: '🔍', lue: '#15b5b0', klaer: '#11807d', bukse: '#22303a', skjegg: '#f2f2f2', stasjon: [403, 189], verktoyFarge: '#cfe8ff', rolle: 'sjekker mot kildene' },
};
const GENERISKE_FARGER = [['#e0569b', '#b03a78'], ['#d4b72a', '#a08a1a'], ['#6fb6ff', '#3f86cf'], ['#9be35a', '#6aa834']];
const LEDIGE_STASJONER = [[240, 222], [150, 118], [318, 128], [300, 238]];
const KAFFE = [[192, 112], [214, 114], [170, 115], [236, 112], [258, 115], [150, 118], [280, 114], [302, 117]];
const KAFFEMASKIN = [202, 82];
const VINDUER = [[136, 10, 42, 44], [203, 6, 104, 48], [345, 10, 42, 44]];
const PEIS = [60, 96];
const TRE = [123, 72];

const lys = (hex, k = 0.35) => {
  const n = parseInt(hex.slice(1), 16);
  const f = (v) => Math.round(v + (255 - v) * k);
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
};

// ---------- bilder (fra Codex, valgfrie) ----------
function lastBilde(src) {
  return new Promise((ok) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = () => ok(null);
    img.src = src;
  });
}

// ---------- canvaser ----------
const bg = $('#bakgrunn').getContext('2d');
const sc = $('#scene').getContext('2d');
const tx = $('#tekst').getContext('2d');
sc.imageSmoothingEnabled = false;

let bakgrunnsbilde = null;
async function tegnBakgrunn() {
  bakgrunnsbilde = await lastBilde('bilder/verksted-bakgrunn.png');
  if (bakgrunnsbilde) {
    bg.imageSmoothingEnabled = true;
    bg.imageSmoothingQuality = 'high';
    bg.drawImage(bakgrunnsbilde, 0, 0, 1440, 810);
    // vinduer med vindu.png om det finnes
  } else {
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    prosedyreRom(c.getContext('2d'));
    bg.imageSmoothingEnabled = false;
    bg.drawImage(c, 0, 0, 1440, 810);
  }
  const vindu = await lastBilde('bilder/vindu.png');
  if (vindu && !bakgrunnsbilde) {
    for (const [x, y, w, h] of VINDUER) bg.drawImage(vindu, x * S, y * S, w * S, h * S);
  }
  const tittel = await lastBilde('bilder/tittel.png');
  if (tittel) { $('#tittelbilde').src = tittel.src; $('#tittelbilde').hidden = false; }
}

// Reserve hvis bakgrunnsbildet ikke finnes: enkelt rom med samme stasjoner.
function prosedyreRom(c) {
  const r = (x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
  // vegg av tømmer
  for (let y = 0; y < 70; y += 7) { r(0, y, W, 7, y % 14 ? '#5c311c' : '#6b3a22'); r(0, y + 6, W, 1, '#3a1d0f'); }
  // gulv
  for (let y = 70; y < H; y += 6) {
    r(0, y, W, 6, (y / 6) % 2 ? '#8a5a34' : '#7d5130');
    r(0, y + 5, W, 1, '#5e3b20');
    for (let x = ((y * 7) % 60); x < W; x += 60) r(x, y, 1, 5, '#5e3b20');
  }
  r(0, 68, W, 3, '#2a150a');
  // vinduer
  for (const [x, y, w, h] of VINDUER) {
    r(x - 3, y - 3, w + 6, h + 6, '#3a1d0f');
    const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#0b1a3a'); g.addColorStop(1, '#2a4a7b');
    c.fillStyle = g; c.fillRect(x, y, w, h);
    c.fillStyle = '#101a2c';
    c.beginPath(); c.moveTo(x, y + h); c.lineTo(x + w * 0.3, y + h * 0.45); c.lineTo(x + w * 0.6, y + h * 0.7); c.lineTo(x + w, y + h * 0.4); c.lineTo(x + w, y + h); c.fill();
    for (let i = 0; i < w / 5; i++) r(x + 2 + i * 5, y + h - 4 - (i % 3) * 3, 1, 1, '#ffd36b');
    r(x + w / 2 - 1, y, 2, h, '#3a1d0f'); r(x, y + h / 2 - 1, w, 2, '#3a1d0f');
    r(x - 4, y + h + 2, w + 8, 3, '#f4f1ea');
  }
  // peis
  r(28, 30, 66, 60, '#6d6a66');
  for (let y = 30; y < 90; y += 5) for (let x = 28 + ((y / 5) % 2) * 5; x < 94; x += 10) r(x, y, 9, 4, '#7d7a75');
  r(24, 42, 74, 5, '#4a2a16');
  r(42, 60, 38, 30, '#140b06');
  // juletre
  for (let i = 0; i < 5; i++) {
    const bw = 12 + i * 9, yy = 24 + i * 15;
    c.fillStyle = i % 2 ? '#1f6a35' : '#24803f';
    c.beginPath(); c.moveTo(TRE[0], yy - 8); c.lineTo(TRE[0] - bw / 2, yy + 14); c.lineTo(TRE[0] + bw / 2, yy + 14); c.fill();
  }
  r(TRE[0] - 3, 100, 6, 6, '#4a2a16');
  r(TRE[0] - 22, 102, 10, 8, '#d7263d'); r(TRE[0] + 12, 103, 9, 7, '#2f7fd8'); r(TRE[0] - 8, 106, 8, 6, '#f5c542');
  // kaffebenk
  r(176, 66, 70, 24, '#5a3416'); r(176, 64, 70, 4, '#8a5a34');
  r(196, 50, 14, 16, '#9aa4b0'); r(199, 54, 8, 3, '#222'); r(203, 59, 2, 2, '#d7263d');
  // pult
  r(210, 130, 72, 24, '#6b3f22'); r(210, 128, 72, 4, '#8a5a34'); r(222, 130, 14, 6, '#f1dfb6');
  // arkivhylle
  r(10, 100, 40, 80, '#4a2a16');
  for (let y = 106; y < 176; y += 14) for (let x = 13; x < 47; x += 5) r(x, y, 4, 11, ['#a3142a', '#1f6a35', '#2f5fa8', '#c98a24'][(x + y) % 4]);
  // bord
  r(40, 196, 90, 20, '#6b3f22'); r(40, 194, 90, 4, '#8a5a34');
  r(360, 196, 90, 20, '#6b3f22'); r(360, 194, 90, 4, '#8a5a34');
  // lenestol
  r(386, 84, 26, 22, '#1f6a35'); r(382, 92, 6, 18, '#18542a'); r(410, 92, 6, 18, '#18542a');
  // slede
  r(410, 150, 50, 14, '#a3142a'); r(408, 166, 56, 2, '#f5c542');
  // tepper
  r(200, 165, 90, 30, '#7a1020'); r(204, 169, 82, 22, '#a3142a');
}

// ---------- nissene ----------
const nisser = new Map();
let generiskTeller = 0;

function hentNisse(navn) {
  if (!navn) return null;
  if (nisser.has(navn)) return nisser.get(navn);
  let cfg = KJENTE[navn];
  if (!cfg) {
    const [lue, klaer] = GENERISKE_FARGER[generiskTeller % GENERISKE_FARGER.length];
    const st = LEDIGE_STASJONER[generiskTeller % LEDIGE_STASJONER.length];
    generiskTeller++;
    cfg = { kort: navn.replace(/nissen$/, '') || navn, ikon: '🧝', lue, klaer, bukse: '#2b2a3a', skjegg: '#ddd', stasjon: st, verktoyFarge: '#ccc', generisk: true, rolle: 'hjelpenisse' };
  }
  const n = {
    navn, cfg, x: cfg.stasjon[0], y: cfg.stasjon[1], retning: 1, fase: 0, gaar: false,
    modus: 'sover', steg: [], boble: null, baerer: null, verktoy: null, kaffePlass: -1,
    inn: 0, ut: 0, usd: 0, nok: 0, kall: 0, niva: navn === 'verksmesteren' ? 0 : 1, forelder: null,
    venterPa: [], hopp: 0, tilstand: 'sover',
  };
  if (cfg.generisk) { n.x = 240; n.y = 262; n.modus = 'idle'; n.tilstand = 'ankommer'; n.gjor = null; }
  nisser.set(navn, n);
  lagNissekort(n);
  if (cfg.generisk) gaa(n, cfg.stasjon[0], cfg.stasjon[1]);
  return n;
}

function gaa(n, x, y) { n.steg.push({ type: 'gaa', x, y }); }
function vent(n, ms) { n.steg.push({ type: 'vent', ms }); }
function gjor(n, fn) { n.steg.push({ type: 'fn', fn }); }
function avbryt(n) {
  // kjør ventende viktige handlinger (levering) med en gang, så ingen pakker forsvinner
  const rest = n.steg; n.steg = [];
  for (const s of rest) if (s.type === 'fn' && s.viktig) s.fn();
}
function ledigKaffe(n) {
  if (n.kaffePlass >= 0) return n.kaffePlass;
  const tatt = new Set([...nisser.values()].map((m) => m.kaffePlass));
  for (let i = 0; i < KAFFE.length; i++) if (!tatt.has(i)) { n.kaffePlass = i; return i; }
  n.kaffePlass = 0; return 0;
}
function slippKaffe(n) { n.kaffePlass = -1; n.kopp = false; if (n.modus === 'kaffe') n.modus = 'idle'; }

function tilStasjon(n, modus = 'jobber') {
  const [sx, sy] = n.cfg.stasjon;
  if (Math.hypot(n.x - sx, n.y - sy) > 2 || n.steg.length) {
    slippKaffe(n);
    gaa(n, sx, sy);
  }
  gjor(n, () => { n.modus = modus; n.retning = n.navn === 'verksmesteren' ? 1 : (sx > 240 ? -1 : 1); });
}

function tilKaffe(n) {
  const i = ledigKaffe(n);
  const [kx, ky] = KAFFE[i];
  gaa(n, kx, ky);
  gjor(n, () => { n.modus = 'kaffe'; n.kopp = true; n.retning = kx < KAFFEMASKIN[0] ? 1 : -1; settTilstand(n, '☕ kaffepause'); });
}

function ved(n, m) {
  const side = n.x < m.x ? -1 : 1;
  return [m.x + side * 14, m.y + 2];
}

// ---------- effekter ----------
const partikler = [];   // scene-koordinater
const pakker = [];      // flygende pakker
const tekster = [];     // flytende tekst (overlay)
const stempler = [];
let banner = null;
let konfettiTil = 0;

function partikkel(p) { partikler.push({ liv: 1, maks: 1, tyngde: 0, str: 1, ...p }); }
function gnister(x, y, farge = '#ffd36b', antall = 8) {
  for (let i = 0; i < antall; i++) partikkel({ x, y, vx: (Math.random() - 0.5) * 70, vy: -Math.random() * 60 - 10, tyngde: 160, farge: Math.random() < 0.5 ? farge : '#fff6c2', liv: 0.5 + Math.random() * 0.4 });
}
function konfetti(x, y, antall = 60) {
  const farger = ['#d7263d', '#f5c542', '#2fa55a', '#2f7fd8', '#ffffff', '#8e44ad', '#15b5b0'];
  for (let i = 0; i < antall; i++) {
    const v = Math.random() * Math.PI * 2, f = 40 + Math.random() * 140;
    partikkel({ x, y, vx: Math.cos(v) * f, vy: Math.sin(v) * f - 80, tyngde: 120, farge: farger[i % farger.length], liv: 1.8 + Math.random() * 1.6, str: Math.random() < 0.5 ? 2 : 1, flagr: true });
  }
}
function flyText(x, y, tekst, farge = '#f5c542', str = 18) { tekster.push({ x, y, tekst, farge, str, liv: 1.6, maks: 1.6 }); }
function kastPakke(fra, til, opt = {}) {
  pakker.push({ fx: fra.x, fy: fra.y - 22, til, tx: til.x, ty: til.y - 18, t: 0, varighet: opt.varighet ?? 1.0, hoyde: opt.hoyde ?? 40, farge: opt.farge ?? '#d7263d', band: opt.band ?? '#f5c542', rull: opt.rull, ved: opt.ved, sprett: opt.sprett });
}
function stempel(x, y, tekst, farge) { stempler.push({ x, y, tekst, farge, t: 0 }); }
function rist() { const v = $('#verksted'); v.classList.remove('rist'); void v.offsetWidth; v.classList.add('rist'); }
function snakk(n, tekst, sek = 3.2, type = 'snakk') { n.boble = { tekst, til: tid + sek, type, start: tid }; }

// ---------- snø og stemning ----------
const sno = [];
for (const [x, y, w, h] of VINDUER) for (let i = 0; i < Math.round(w * h / 45); i++) sno.push({ vx: x, vy: y, vw: w, vh: h, x: Math.random() * w, y: Math.random() * h, f: 6 + Math.random() * 10, s: Math.random() < 0.15 ? 2 : 1, fase: Math.random() * 6 });
const trelys = [];
for (let i = 0; i < 26; i++) {
  const t = Math.random();
  const yy = 34 + t * 62, bredde = 4 + t * 24;
  trelys.push({ x: TRE[0] + (Math.random() - 0.5) * bredde, y: yy, f: ['#ff4d4d', '#ffd36b', '#6fd1ff', '#9be35a', '#ff8cf0'][i % 5], fase: Math.random() * 6 });
}

// ---------- tilstand ----------
let tid = 0;          // simulert tid i sekunder (påvirkes av farten)
let fart = 1;
let harData = false;
let ferdigSide = null;
let aktivKunde = null;

function nullstill() {
  for (const n of [...nisser.values()]) if (n.cfg.generisk) { nisser.delete(n.navn); n.kort?.remove(); }
  generiskTeller = 0;
  for (const n of nisser.values()) {
    n.steg = []; n.x = n.cfg.stasjon[0]; n.y = n.cfg.stasjon[1]; n.modus = 'sover'; n.boble = null; n.baerer = null; n.kopp = false; n.kaffePlass = -1;
    n.inn = n.ut = n.usd = n.nok = n.kall = 0; n.venterPa = [];
    settTilstand(n, 'sover');
    oppdaterKort(n);
  }
  partikler.length = pakker.length = tekster.length = stempler.length = 0;
  banner = null; konfettiTil = 0;
  ferdigSide = null; $('#vis-side').disabled = true;
  logg.length = 0; tegnLogg();
  Object.assign(totalt, { inn: 0, ut: 0, usd: 0, nok: 0, kall: 0 });
  harData = false;
  window.verkstedFerdig = false; window.verkstedBrevVist = false;
  cancelAnimationFrame(rulling); $('#brev').hidden = true;
}

// ---------- HUD ----------
const totalt = { inn: 0, ut: 0, usd: 0, nok: 0, kall: 0 };
const vist = { inn: 0, ut: 0, usd: 0, nok: 0, kall: 0 };
const fmtTok = (v) => Math.round(v).toLocaleString('nb-NO');
const fmtNok = (v) => 'kr ' + v.toLocaleString('nb-NO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtUsd = (v) => '$' + v.toFixed(4);

function portrettCanvas(n) {
  const c = document.createElement('canvas');
  c.width = 24; c.height = 24;
  const k = c.getContext('2d');
  k.fillStyle = '#1b2550'; k.fillRect(0, 0, 24, 24);
  tegnNisseSprite(k, 12, 23, n, { fase: 0, stille: true });
  c.className = 'portrett';
  return c;
}

function lagNissekort(n) {
  const el = document.createElement('div');
  el.className = 'nissekort';
  el.style.setProperty('--farge', n.cfg.lue);
  el.style.setProperty('--farge-lys', lys(n.cfg.lue, 0.4));
  const img = document.createElement('img');
  img.className = 'portrett';
  img.alt = '';
  img.onerror = () => img.replaceWith(portrettCanvas(n));
  img.src = `bilder/portrett-${n.navn}.png`;
  el.innerHTML = `<div class="info"><div class="navn">${n.cfg.ikon} ${n.cfg.kort}</div><div class="tilstand">sover</div>
    <div class="rad"><span>⬇ inn</span><b class="v-inn">0</b></div><div class="rad"><span>⬆ ut</span><b class="v-ut">0</b></div>
    <div class="rad kr"><span>kost</span><b class="v-nok">kr 0,00</b></div></div>`;
  el.prepend(img);
  n.kort = el;
  n.vist = { inn: 0, ut: 0, nok: 0 };
  $('#nisserad').appendChild(el);
}
function settTilstand(n, tekst) {
  n.tilstand = tekst;
  if (n.kort) n.kort.querySelector('.tilstand').textContent = tekst;
}
function oppdaterKort(n) {
  if (!n.kort) return;
  n.kort.classList.toggle('aktiv', ['jobber', 'tenker'].includes(n.modus) || n.steg.length > 0);
}

const logg = [];
const ikonFor = (navn) => (KJENTE[navn]?.ikon ?? nisser.get(navn)?.cfg.ikon ?? '🧝');
const fargeFor = (navn) => (KJENTE[navn]?.lue ?? nisser.get(navn)?.cfg.lue ?? '#aaa');
const kortNavn = (navn) => (KJENTE[navn]?.kort ?? navn);
const kutt = (s, m) => { s = String(s ?? '').replace(/\*\*|__|^#+\s*|`/gm, '').replace(/\s+/g, ' ').trim(); return s.length > m ? s.slice(0, m - 1) + '…' : s; };

function loggHendelse(h) {
  const n = nisser.get(h.agent);
  const niva = n?.niva ?? 0;
  const ms = h.ms ?? 0;
  const tidTekst = `${String(Math.floor(ms / 60000)).padStart(2, '0')}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`;
  const hvem = `<span class="hvem" style="color:${lys(fargeFor(h.agent), 0.35)}">${ikonFor(h.agent)} ${kortNavn(h.agent)}</span>`;
  const mot = (navn) => `<span class="pil">→</span> <span class="hvem" style="color:${lys(fargeFor(navn), 0.35)}">${ikonFor(navn)} ${kortNavn(navn)}</span>`;
  let hode = '', hva = '';
  switch (h.type) {
    case 'start': hode = `${hvem} <span class="merke">START</span>`; hva = h.tekst; break;
    case 'tenker': hode = `${hvem} <span class="merke">TENKER</span>`; hva = `runde ${h.runde ?? '?'} · ${fmtTok(h.inn ?? 0)} inn · ${fmtTok(h.ut ?? 0)} ut`; break;
    case 'verktoy': hode = `${hvem} <span class="merke ${h.feil ? 'rod' : ''}">🔧 ${h.verktoy ?? ''}</span>`; hva = h.input; break;
    case 'oppdrag': hode = `${hvem} ${mot(h.til)} <span class="merke">🎁</span>`; hva = h.tekst; break;
    case 'venter': hode = `${hvem} <span class="merke kaffe">☕ KAFFEPAUSE</span>`; hva = 'venter på ' + (h.pa ?? []).map(kortNavn).join(', '); break;
    case 'svar': hode = `${hvem} ${mot(h.til)} ${h.dom === 'sendt_tilbake' ? '<span class="merke rod">SENDT TILBAKE</span>' : h.dom === 'godkjent' ? '<span class="merke gronn">GODKJENT</span>' : '<span class="merke">📦 SVAR</span>'}`; hva = h.tekst; break;
    case 'ferdig': hode = `${hvem} <span class="merke gronn">🎄 FERDIG</span>`; hva = `${h.kall ?? ''} kall · ${fmtNok(h.nok ?? totalt.nok)}`; break;
    default: hode = `${hvem} <span class="merke">${h.type}</span>`; hva = h.tekst ?? '';
  }
  logg.push({ html: `<div class="hode"><span class="tid">${tidTekst}</span>${hode}</div><div class="hva">${escape(kutt(hva, 90))}</div>`, farge: fargeFor(h.agent), niva });
  while (logg.length > 8) logg.shift();
  tegnLogg();
}
function escape(s) { return String(s ?? '').replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])); }
function tegnLogg() {
  $('#loggliste').innerHTML = logg.map((l, i) => `<li class="${i === logg.length - 1 && !l.vist ? 'ny' : ''}" style="--farge:${l.farge};margin-left:${l.niva * 22}px">${l.html}</li>`).join('');
  logg.forEach((l) => { l.vist = true; });
}

// julestrømpe
const stromp = $('#stromp').getContext('2d');
const mynter = [];
let strompFyll = 0;
function tegnStromp(dt) {
  const c = stromp;
  c.clearRect(0, 0, 60, 80);
  const r = (x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
  // strømpen: skaft + fot
  const form = (f) => { r(14, 14, 26, 46, f); r(14, 50, 40, 14, f); r(18, 64, 34, 4, f); };
  form('#7a1020');
  // mynter inni (klippet til formen)
  c.save();
  c.beginPath(); c.rect(16, 16, 22, 46); c.rect(16, 50, 36, 16); c.clip();
  const mal = 1 - Math.exp(-totalt.nok / 3);
  strompFyll += (mal - strompFyll) * Math.min(1, dt * 2);
  const topp = 66 - strompFyll * 50;
  for (let y = 66; y > topp; y -= 3) for (let x = 16 + ((y / 3) % 2) * 2; x < 54; x += 5) { r(x, y - 2, 4, 3, '#f5c542'); r(x + 1, y - 2, 2, 1, '#fff3b0'); r(x, y, 4, 1, '#a87a10'); }
  c.restore();
  // kant/stripe
  r(12, 14, 2, 50, '#4a0912'); r(40, 14, 2, 36, '#4a0912');
  for (let y = 20; y < 58; y += 10) r(14, y, 26, 2, 'rgba(255,255,255,.25)');
  // pelskant
  r(10, 4, 34, 11, '#f4f1ea'); r(10, 13, 34, 2, '#c9c2b0'); for (let x = 12; x < 44; x += 5) r(x, 6, 2, 2, '#ffffff');
  // fallende mynter
  for (const m of mynter) {
    m.y += m.vy * dt; m.vy += 200 * dt;
    r(m.x, m.y, 5, 5, '#f5c542'); r(m.x + 1, m.y + 1, 2, 1, '#fff3b0'); r(m.x, m.y + 4, 5, 1, '#a87a10');
  }
  for (let i = mynter.length - 1; i >= 0; i--) if (mynter[i].y > topp) mynter.splice(i, 1);
}

function oppdaterHud(dt) {
  const k = Math.min(1, dt * 3.5);
  for (const f of ['inn', 'ut', 'usd', 'nok', 'kall']) {
    vist[f] += (totalt[f] - vist[f]) * k;
    if (Math.abs(totalt[f] - vist[f]) < (f === 'usd' ? 1e-6 : f === 'nok' ? 1e-4 : 0.5)) vist[f] = totalt[f];
  }
  $('#tot-nok').textContent = fmtNok(vist.nok);
  $('#tot-usd').textContent = fmtUsd(vist.usd);
  $('#tot-inn').textContent = fmtTok(vist.inn);
  $('#tot-ut').textContent = fmtTok(vist.ut);
  $('#tot-kall').textContent = Math.round(vist.kall);
  for (const n of nisser.values()) {
    if (!n.kort || !n.vist) continue;
    n.vist.inn += (n.inn - n.vist.inn) * k; n.vist.ut += (n.ut - n.vist.ut) * k; n.vist.nok += (n.nok - n.vist.nok) * k;
    if (Math.abs(n.inn - n.vist.inn) < 0.5) n.vist.inn = n.inn;
    if (Math.abs(n.ut - n.vist.ut) < 0.5) n.vist.ut = n.ut;
    if (Math.abs(n.nok - n.vist.nok) < 1e-4) n.vist.nok = n.nok;
    n.kort.querySelector('.v-inn').textContent = fmtTok(n.vist.inn);
    n.kort.querySelector('.v-ut').textContent = fmtTok(n.vist.ut);
    n.kort.querySelector('.v-nok').textContent = fmtNok(n.vist.nok);
    oppdaterKort(n);
  }
  tegnStromp(dt);
}

// ---------- hendelsene ----------
const KAFFEPRAT = ['Mer kaffe?', 'God jul!', 'Har du sett tokenprisen?', 'Pepperkake?', 'Nå er det snø i Bergen også!', 'Verksmesteren er streng i dag…', 'Én kopp til, så…', 'Ho ho ho!', 'Kontrollnissen finner alt.', 'Gløgg etterpå?'];

function håndter(h, stille = false) {
  if (!h || !h.type) return;
  if (h.type === 'start' && (h.niva === 0 || !h.forelder) && harData) nullstill();
  harData = true;
  const n = hentNisse(h.agent);
  if (h.type === 'start') {
    n.niva = h.niva ?? (h.forelder ? (nisser.get(h.forelder)?.niva ?? 0) + 1 : 0);
    n.forelder = h.forelder;
  }
  loggHendelse(h);
  $('#intro').classList.add('borte');

  if (h.type === 'tenker') {
    n.inn += h.inn ?? 0; n.ut += h.ut ?? 0; n.usd += h.usd ?? 0; n.nok += h.nok ?? 0; n.kall++;
    if (h.totalInn != null) { totalt.inn = h.totalInn; totalt.ut = h.totalUt; totalt.usd = h.totalUsd ?? totalt.usd + (h.usd ?? 0); totalt.nok = h.totalNok ?? totalt.nok + (h.nok ?? 0); }
    else { totalt.inn += h.inn ?? 0; totalt.ut += h.ut ?? 0; totalt.usd += h.usd ?? 0; totalt.nok += h.nok ?? 0; }
    totalt.kall++;
  }
  if (h.type === 'ferdig') {
    if (h.inn != null) totalt.inn = Math.max(totalt.inn, h.inn);
    if (h.ut != null) totalt.ut = Math.max(totalt.ut, h.ut);
    if (h.usd != null) totalt.usd = Math.max(totalt.usd, h.usd);
    if (h.nok != null) totalt.nok = Math.max(totalt.nok, h.nok);
    ferdigSide = h.side || h.tekst || '';
    $('#vis-side').disabled = !ferdigSide;
  }

  if (stille) return stilleTilstand(n, h);

  switch (h.type) {
    case 'start': {
      avbryt(n);
      slippKaffe(n);
      if (n.modus === 'sover') { n.hopp = 0.5; flyText(n.x, n.y - 30, '!', '#ffffff', 26); }
      n.modus = 'idle';
      n.venterPa = [];
      snakk(n, n.niva === 0 ? 'Ho ho! Nytt oppdrag: ' + kutt(h.tekst, 60) : 'Skal bli!', 2.6);
      settTilstand(n, 'går til ' + (n.cfg.generisk ? 'arbeidsbenken' : 'stasjonen'));
      vent(n, 0.4);
      tilStasjon(n);
      gjor(n, () => settTilstand(n, 'i gang'));
      break;
    }
    case 'tenker': {
      if (n.modus === 'kaffe' && n.navn === 'verksmesteren') { avbryt(n); tilStasjon(n, 'tenker'); }
      if (!n.steg.length) n.modus = 'tenker';
      n.tenkerTil = tid + 2.2;
      snakk(n, '…', 2.2, 'tanke');
      settTilstand(n, `🧠 tenker (runde ${h.runde ?? '?'})`);
      const antall = Math.min(8, 2 + Math.round(((h.inn ?? 0) + (h.ut ?? 0) * 5) / 2500));
      for (let i = 0; i < antall; i++) partikkel({ x: n.x + (Math.random() - 0.5) * 10, y: n.y - 24, vx: (Math.random() - 0.5) * 30, vy: -40 - Math.random() * 40, tyngde: -10, farge: '#f5c542', mynt: true, liv: 1.4 });
      flyText(n.x, n.y - 34, `+${fmtTok((h.inn ?? 0) + (h.ut ?? 0))} tok`, '#f5c542', 18);
      if (h.nok) flyText(n.x + 6, n.y - 22, `+${fmtNok(h.nok)}`, '#9fe6b0', 15);
      mynter.push({ x: 22 + Math.random() * 14, y: -6, vy: 30 });
      break;
    }
    case 'verktoy': {
      if (n.modus === 'kaffe' || n.steg.length === 0) { if (Math.hypot(n.x - n.cfg.stasjon[0], n.y - n.cfg.stasjon[1]) > 3) { avbryt(n); tilStasjon(n); } }
      n.verktoy = h.verktoy; n.verktoyTil = tid + 2.6;
      if (!n.steg.length) n.modus = 'jobber';
      snakk(n, `🔧 ${h.verktoy ?? 'verktøy'}${h.feil ? ' ✖' : ''}`, 2.4, 'verktoy');
      settTilstand(n, `🔧 ${h.verktoy}`);
      break;
    }
    case 'oppdrag': {
      const m = hentNisse(h.til);
      if (n.modus === 'kaffe') { avbryt(n); tilStasjon(n); }
      snakk(n, `→ ${kortNavn(h.til)}: ${kutt(h.tekst, 70)}`, 3.4);
      settTilstand(n, `🎁 gir oppdrag til ${kortNavn(h.til)}`);
      n.kaster = tid + 0.5;
      kastPakke(n, m, { farge: m.cfg.lue, band: '#f5c542', varighet: 1.1, hoyde: 50, ved: () => {
        gnister(m.x, m.y - 16, '#f5c542', 10);
        if (m.modus === 'sover') { m.hopp = 0.5; flyText(m.x, m.y - 30, '!', '#ffffff', 26); m.modus = 'idle'; }
        m.baerer = 'pakke'; m.baererTil = tid + 1.8;
      } });
      break;
    }
    case 'venter': {
      n.venterPa = [...(h.pa ?? [])];
      avbryt(n);
      vent(n, 1.0);
      tilKaffe(n);
      gjor(n, () => oppdaterVenteboble(n));
      settTilstand(n, '☕ venter på nissene');
      break;
    }
    case 'svar': {
      const m = hentNisse(h.til);
      avbryt(n);
      n.modus = 'idle';
      settTilstand(n, `📦 leverer til ${kortNavn(h.til)}`);
      const lever = () => {
        n.baerer = null;
        m.venterPa = (m.venterPa ?? []).filter((x) => x !== n.navn);
        if (m.modus === 'kaffe') oppdaterVenteboble(m);
        if (h.dom === 'godkjent') {
          stempel(m.x, m.y - 30, 'GODKJENT', '#1fbf55');
          konfetti(m.x, m.y - 20, 30);
          snakk(n, '✔ Alt har kilde!', 2.8);
        } else {
          snakk(n, kutt(h.tekst, 70) || 'Ferdig!', 3.0);
        }
        flyText(m.x, m.y - 34, '📦', '#fff', 20);
      };
      if (h.dom === 'sendt_tilbake') {
        // kontrollnissen blir ved bordet og kaster pakken tilbake med et smell
        snakk(n, '✖ ' + kutt(h.tekst.replace(/^SENDT TILBAKE:\s*/i, ''), 70), 4);
        n.modus = 'sint'; n.sintTil = tid + 3;
        kastPakke(n, m, { farge: '#5a3416', band: '#d7263d', varighet: 0.8, hoyde: 70, sprett: true, ved: () => {
          stempel(m.x, m.y - 30, 'SENDT TILBAKE', '#e8283f');
          rist();
          gnister(m.x, m.y - 14, '#ff5a5a', 16);
          m.venterPa = (m.venterPa ?? []).filter((x) => x !== n.navn);
          snakk(m, 'Oi! Den må vi rette…', 2.8);
        } });
        vent(n, 3.2);
        tilKaffe(n);
      } else {
        n.baerer = 'rull';
        const [vx, vy] = ved(n, m);
        gaa(n, vx, vy);
        const s = { type: 'fn', fn: lever, viktig: true };
        n.steg.push(s);
        gjor(n, () => { n.retning = m.x > n.x ? 1 : -1; });
        vent(n, 1.4);
        tilKaffe(n);
      }
      break;
    }
    case 'ferdig': {
      settTilstand(n, '🎄 ferdig!');
      feiring(h);
      break;
    }
  }
}

function oppdaterVenteboble(n) {
  if (n.modus !== 'kaffe') return;
  if (n.venterPa.length) n.boble = { tekst: '☕ venter på ' + n.venterPa.map(kortNavn).join(', '), til: Infinity, type: 'snakk', start: tid };
  else n.boble = { tekst: '☕ Alle er ferdige!', til: tid + 2, type: 'snakk', start: tid };
}

function stilleTilstand(n, h) {
  const plasser = (m, x, y, modus) => { m.steg = []; m.x = x; m.y = y; m.modus = modus; };
  switch (h.type) {
    case 'start': slippKaffe(n); plasser(n, ...n.cfg.stasjon, 'jobber'); settTilstand(n, 'i gang'); break;
    case 'venter': { n.venterPa = [...(h.pa ?? [])]; const i = ledigKaffe(n); plasser(n, ...KAFFE[i], 'kaffe'); n.kopp = true; oppdaterVenteboble(n); break; }
    case 'svar': {
      const m = nisser.get(h.til);
      if (m) { m.venterPa = (m.venterPa ?? []).filter((x) => x !== n.navn); oppdaterVenteboble(m); }
      const i = ledigKaffe(n); plasser(n, ...KAFFE[i], 'kaffe'); n.kopp = true; settTilstand(n, '☕ kaffepause'); break;
    }
    case 'oppdrag': if (n.modus === 'kaffe') { slippKaffe(n); plasser(n, ...n.cfg.stasjon, 'jobber'); } break;
    case 'ferdig': settTilstand(n, '🎄 ferdig!'); break;
  }
}

function feiring(h) {
  const vm = nisser.get(h.agent) ?? nisser.get('verksmesteren');
  const alle = [...nisser.values()];
  const andre = alle.filter((m) => m !== vm);
  const [cx, cy] = [242, 192];
  avbryt(vm); vm.venterPa = []; vm.boble = null;
  slippKaffe(vm);
  gaa(vm, cx, cy);
  gjor(vm, () => { vm.modus = 'feirer'; vm.retning = 1; snakk(vm, 'Ho ho ho! Siden er klar! 🎄', 5); });
  andre.forEach((m, i) => {
    avbryt(m); slippKaffe(m);
    const v = Math.PI * (0.15 + 0.7 * (i / Math.max(1, andre.length - 1)));
    const x = cx - Math.cos(v) * 78, y = cy + 4 + Math.sin(v) * 30;
    vent(m, 0.2 + i * 0.15);
    gaa(m, x, y);
    gjor(m, () => { m.modus = 'feirer'; m.retning = x < cx ? 1 : -1; m.kopp = false; settTilstand(m, '🎉 feirer'); });
  });
  konfettiTil = tid + 6;
  banner = { tekst: 'FORBEREDELSEN ER KLAR!', under: aktivKunde ? `til møtet med ${aktivKunde}` : 'God jul fra verkstedet', t: 0 };
  setTimeout(() => visBrev(true), 5200 / Math.max(1, fart * 0.75));
}

// ---------- sprite ----------
function tegnNisseSprite(c, x, y, n, o = {}) {
  const cfg = n.cfg;
  const flip = (n.retning ?? 1) < 0;
  const fase = o.fase ?? 0;
  const gaar = o.gaar;
  const bob = gaar && (fase === 1 || fase === 3) ? -1 : 0;
  const u = o.u ?? 1, g = o.g ?? 1;
  const ox = Math.round((x - 6 * u) * g) / g, oy = Math.round((y - 22 * u + (bob - (o.hopp ? Math.round(o.hopp) : 0)) * u) * g) / g;
  const p = (ix, iy, w, h, f) => { c.fillStyle = f; c.fillRect(flip ? ox + (12 - ix - w) * u : ox + ix * u, oy + iy * u, w * u, h * u); };
  const hud = '#f2c6a0', kinn = '#e8907a', mork = '#2a1a10';

  // bein og støvler
  const venstreOpp = gaar && fase === 1, hoyreOpp = gaar && fase === 3;
  p(3, 17 - bob, 2, venstreOpp ? 2 : 3, cfg.bukse);
  p(7, 17 - bob, 2, hoyreOpp ? 2 : 3, cfg.bukse);
  p(gaar && fase === 1 ? 3 : 2, venstreOpp ? 19 - bob : 20 - bob, 3, 2, mork);
  p(gaar && fase === 3 ? 7 : 7, hoyreOpp ? 19 - bob : 20 - bob, 3, 2, mork);
  // kropp
  p(2, 11, 8, 6, cfg.klaer);
  p(2, 11, 1, 6, lys(cfg.klaer, -0.0));
  p(3, 11, 6, 1, lys(cfg.klaer, 0.2));
  p(2, 15, 8, 1, '#1a0f08');
  p(5, 15, 2, 1, '#f5c542');
  p(5, 11, 2, 4, lys(cfg.klaer, 0.12));
  // armer
  const jobb = o.arm ?? 0; // 0 nede, 1 oppe
  p(1, 11, 1, 4, cfg.klaer); p(1, 15, 1, 1, hud);
  if (jobb) { p(10, 8, 1, 4, cfg.klaer); p(10, 7, 1, 1, hud); }
  else { p(10, 11, 1, 4, cfg.klaer); p(10, 15, 1, 1, hud); }
  // ansikt
  p(3, 7, 6, 4, hud);
  if (o.sover) { p(4, 8, 2, 1, mork); p(7, 8, 1, 1, mork); }
  else { p(4, 8, 1, 1, mork); p(7, 8, 1, 1, mork); }
  p(3, 9, 1, 1, kinn); p(8, 9, 1, 1, kinn); p(5, 9, 2, 1, '#e07a6a');
  // skjegg
  if (cfg.storSkjegg) { p(2, 9, 8, 3, cfg.skjegg); p(3, 12, 6, 2, cfg.skjegg); p(4, 14, 4, 1, cfg.skjegg); p(5, 9, 2, 1, '#e07a6a'); p(4, 10, 4, 1, '#f9f9f9'); }
  else { p(3, 10, 6, 1, cfg.skjegg); p(4, 11, 4, 1, cfg.skjegg); }
  // lue
  const lue = cfg.lue, lueM = lys(lue, -0.2);
  p(3, 5, 6, 1, lue); p(4, 4, 5, 1, lue); p(5, 3, 4, 1, lue); p(6, 2, 3, 1, lue); p(7, 1, 2, 1, lue);
  p(3, 5, 2, 1, lys(lue, 0.25));
  p(2, 6, 8, 1, '#f4f1ea');
  p(9, 0, 2, 2, '#ffffff');
  // verktøy i hånden
  if (o.kopp) { p(10, 13, 2, 2, '#f4f1ea'); p(10, 13, 2, 1, '#6b3f22'); }
  else if (jobb && o.verktoy) {
    p(10, 5, 2, 2, cfg.verktoyFarge);
    if (n.navn === 'saksnissen') { p(9, 4, 4, 2, '#7d8590'); p(11, 6, 1, 3, '#6b3f22'); }
    if (n.navn === 'kontrollnissen') { p(10, 3, 3, 3, '#cfe8ff'); p(11, 4, 1, 1, '#ffffff'); }
  }
}

function tegnPakke(c, x, y, farge, band, rull) {
  c.save();
  c.translate(Math.round(x * S) / S, Math.round(y * S) / S);
  c.scale(U, U);
  tegnPakkeInnhold(c, 0, 0, farge, band, rull);
  c.restore();
}
function tegnPakkeInnhold(c, x, y, farge, band, rull) {
  if (rull) { c.fillStyle = '#f1dfb6'; c.fillRect(x - 4, y - 2, 8, 4); c.fillStyle = '#c9a36a'; c.fillRect(x - 4, y - 2, 1, 4); c.fillRect(x + 3, y - 2, 1, 4); c.fillStyle = '#d7263d'; c.fillRect(x, y - 2, 1, 4); return; }
  c.fillStyle = '#000'; c.globalAlpha = 0.25; c.fillRect(x - 3, y + 3, 7, 1); c.globalAlpha = 1;
  c.fillStyle = farge; c.fillRect(x - 3, y - 3, 7, 6);
  c.fillStyle = lys(farge, 0.3); c.fillRect(x - 3, y - 3, 7, 1);
  c.fillStyle = band; c.fillRect(x, y - 3, 1, 6); c.fillRect(x - 3, y, 7, 1);
  c.fillRect(x - 2, y - 5, 2, 2); c.fillRect(x + 1, y - 5, 2, 2);
}

// ---------- oppdatering ----------
function oppdaterNisse(n, dt) {
  n.gaar = false;
  const s = n.steg[0];
  if (s) {
    if (s.type === 'gaa' && !s.planlagt) {
      s.planlagt = true;
      const vp = veipunkter(n.x, n.y, s.x, s.y);
      if (vp.length) { n.steg.unshift(...vp.map(([x, y]) => ({ type: 'gaa', x, y, planlagt: true }))); return oppdaterNisse(n, dt); }
    }
    if (s.type === 'gaa') {
      const dx = s.x - n.x, dy = s.y - n.y, d = Math.hypot(dx, dy);
      const v = 58 * dt;
      if (d <= v) { n.x = s.x; n.y = s.y; n.steg.shift(); }
      else { n.x += dx / d * v; n.y += dy / d * v; n.gaar = true; if (Math.abs(dx) > 0.5) n.retning = dx > 0 ? 1 : -1; }
      if (n.modus === 'sover') n.modus = 'idle';
    } else if (s.type === 'vent') {
      s.ms -= dt; if (s.ms <= 0) n.steg.shift();
    } else if (s.type === 'fn') { n.steg.shift(); s.fn(); }
  }
  n.fase = (n.fase + dt * 9) % 4;
  if (n.hopp > 0) n.hopp = Math.max(0, n.hopp - dt);
  if (n.modus === 'tenker' && tid > (n.tenkerTil ?? 0)) n.modus = 'jobber';
  if (n.modus === 'sint' && tid > (n.sintTil ?? 0)) n.modus = 'idle';
  if (n.boble && tid > n.boble.til) n.boble = null;
  if (n.baerer === 'pakke' && tid > (n.baererTil ?? 0)) n.baerer = null;
  // jobbeffekter
  if (n.modus === 'jobber' && !n.gaar && tid < (n.verktoyTil ?? 0)) {
    if (Math.random() < dt * 9) gnister(n.x + (n.retning > 0 ? 6 : -6), n.y - 16, n.cfg.verktoyFarge === '#9aa4b0' ? '#ffd36b' : lys(n.cfg.lue, 0.5), 2);
    if (n.navn === 'historikknissen' && Math.random() < dt * 3) partikkel({ x: n.x, y: n.y - 18, vx: (Math.random() - 0.5) * 40, vy: -30, tyngde: 40, farge: '#f1dfb6', liv: 0.9, str: 2 });
  }
  // kaffedamp
  if (n.kopp && Math.random() < dt * 6) partikkel({ x: n.x + (n.retning > 0 ? 5 : -5), y: n.y - 10, vx: (Math.random() - 0.5) * 4, vy: -12, tyngde: -4, farge: 'rgba(255,255,255,.7)', liv: 1.2, damp: true });
  if (n.modus === 'sover' && Math.random() < dt * 0.9) tekster.push({ x: n.x + 6, y: n.y - 24, tekst: 'z', farge: '#bfe3ff', str: 14 + Math.random() * 8, liv: 2.2, maks: 2.2, drift: 1 });
  if (n.modus === 'feirer') n.hopp = Math.abs(Math.sin(tid * 7 + n.x)) * 2.5;
}

// enkel omvei rundt midtpulten så nissene ikke går over bordet
const PULT = [168, 126, 314, 176];
function krysserPult(x0, y0, x1, y1) {
  for (let i = 1; i < 20; i++) {
    const t = i / 20, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
    if (x > PULT[0] && x < PULT[2] && y > PULT[1] && y < PULT[3]) return true;
  }
  return false;
}
function veipunkter(x0, y0, x1, y1) {
  if (!krysserPult(x0, y0, x1, y1)) return [];
  const wx = (x0 + x1) / 2 < 241 ? PULT[0] - 8 : PULT[2] + 8;
  const ut = [];
  if (Math.abs(x0 - wx) > 1) ut.push([wx, y0 < PULT[1] ? PULT[1] - 6 : y0 > PULT[3] ? y0 : y0]);
  ut.push([wx, y1 < PULT[1] ? PULT[1] - 6 : y1]);
  return ut.filter(([x, y]) => !(x > PULT[0] && x < PULT[2] && y > PULT[1] && y < PULT[3]));
}

let pratTimer = 4;
function kaffeprat(dt) {
  pratTimer -= dt;
  if (pratTimer > 0) return;
  pratTimer = 3 + Math.random() * 3;
  const ved = [...nisser.values()].filter((n) => n.modus === 'kaffe' && !n.steg.length && (!n.boble || n.boble.til !== Infinity));
  if (ved.length < 1) return;
  const n = ved[Math.floor(Math.random() * ved.length)];
  if (ved.length === 1 && Math.random() < 0.6) { snakk(n, ['Mmm, kaffe.', '☕ Ahh…', 'Deilig med en pause.'][Math.floor(Math.random() * 3)], 2.2); return; }
  snakk(n, KAFFEPRAT[Math.floor(Math.random() * KAFFEPRAT.length)], 2.6);
}

let forrige = performance.now();
let ekteTid = 0;
function loop(na) {
  const ekteDt = Math.min(0.05, (na - forrige) / 1000);
  forrige = na;
  ekteTid += ekteDt;
  const dt = ekteDt * fart;
  tid += dt;
  avspiller?.tikk(dt);

  for (const n of nisser.values()) oppdaterNisse(n, dt);
  kaffeprat(dt);

  // partikler
  for (let i = partikler.length - 1; i >= 0; i--) {
    const p = partikler[i];
    p.liv -= dt; if (p.liv <= 0) { partikler.splice(i, 1); continue; }
    p.vy += p.tyngde * dt; p.x += p.vx * dt; p.y += p.vy * dt;
    if (p.flagr) { p.vx *= 1 - dt * 1.5; p.vy = Math.min(p.vy, 40); p.x += Math.sin(tid * 8 + i) * 0.3; }
  }
  for (let i = pakker.length - 1; i >= 0; i--) {
    const k = pakker[i];
    k.t += dt / k.varighet;
    if (k.til) { k.tx = k.til.x; k.ty = k.til.y - 18; }
    if (k.t >= 1) { pakker.splice(i, 1); k.ved?.(); }
  }
  for (let i = tekster.length - 1; i >= 0; i--) { const t = tekster[i]; t.liv -= dt; t.y -= dt * (t.drift ? 8 : 14); if (t.drift) t.x += Math.sin(t.liv * 3) * 0.2; if (t.liv <= 0) tekster.splice(i, 1); }
  for (let i = stempler.length - 1; i >= 0; i--) { stempler[i].t += dt; if (stempler[i].t > 2.8) stempler.splice(i, 1); }
  if (tid < konfettiTil && Math.random() < dt * 6) konfetti(40 + Math.random() * 400, 30 + Math.random() * 120, 34);
  if (banner) banner.t += dt;

  tegnScene();
  tegnTekst();
  oppdaterHud(ekteDt);
  requestAnimationFrame(loop);
}

function tegnScene() {
  const c = sc;
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, 1440, 810);
  c.setTransform(S, 0, 0, S, 0, 0);
  // snø i vinduene
  for (const s of sno) {
    s.y += s.f * 0.016 * Math.max(1, fart * 0.5); s.x += Math.sin(ekteTid * 1.5 + s.fase) * 0.08;
    if (s.y > s.vh) { s.y = -1; s.x = Math.random() * s.vw; }
    c.fillStyle = s.s > 1 ? '#ffffff' : 'rgba(255,255,255,.75)';
    c.fillRect(Math.round(s.vx + ((s.x % s.vw) + s.vw) % s.vw), Math.round(s.vy + s.y), s.s, s.s);
  }
  // peisglød
  const flakk = 0.75 + Math.sin(ekteTid * 13) * 0.08 + Math.sin(ekteTid * 7.3) * 0.08 + Math.random() * 0.06;
  let g = c.createRadialGradient(PEIS[0], PEIS[1], 2, PEIS[0], PEIS[1], 80);
  g.addColorStop(0, `rgba(255,170,60,${0.35 * flakk})`); g.addColorStop(1, 'rgba(255,120,30,0)');
  c.globalCompositeOperation = 'lighter';
  c.fillStyle = g; c.fillRect(PEIS[0] - 80, PEIS[1] - 80, 160, 160);
  if (Math.random() < 0.3) partikkel({ x: PEIS[0] + (Math.random() - 0.5) * 18, y: PEIS[1] - 2, vx: (Math.random() - 0.5) * 8, vy: -18 - Math.random() * 14, tyngde: 0, farge: Math.random() < 0.5 ? '#ffb347' : '#ff6a2a', liv: 0.9 });
  // juletrelys
  for (const l of trelys) {
    const a = 0.5 + 0.5 * Math.sin(ekteTid * 3 + l.fase);
    c.fillStyle = l.f; c.globalAlpha = 0.35 + a * 0.65;
    c.fillRect(Math.round(l.x), Math.round(l.y), 1, 1);
    c.globalAlpha = a * 0.25; c.fillRect(Math.round(l.x) - 1, Math.round(l.y) - 1, 3, 3);
  }
  c.globalAlpha = 1;
  // stjerne
  const st = 0.6 + 0.4 * Math.sin(ekteTid * 2.2);
  g = c.createRadialGradient(TRE[0], 20, 0, TRE[0], 20, 14);
  g.addColorStop(0, `rgba(255,230,120,${0.6 * st})`); g.addColorStop(1, 'rgba(255,230,120,0)');
  c.fillStyle = g; c.fillRect(TRE[0] - 14, 6, 28, 28);
  c.globalCompositeOperation = 'source-over';

  // nissene sortert etter y
  const liste = [...nisser.values()].sort((a, b) => a.y - b.y);
  for (const n of liste) {
    c.fillStyle = 'rgba(0,0,0,.35)';
    c.fillRect(Math.round(n.x) - 7, Math.round(n.y) - 1, 14, 2); c.fillRect(Math.round(n.x) - 5, Math.round(n.y) + 1, 10, 1);
    const arm = (n.modus === 'jobber' && tid < (n.verktoyTil ?? 0) && !n.gaar) ? (Math.floor(tid * 6) % 2) :
      (n.modus === 'feirer' ? Math.floor(tid * 4 + n.x) % 2 : (n.kaster && tid < n.kaster) ? 1 : (n.kopp && Math.floor(tid * 0.7 + n.x) % 3 === 0 ? 1 : 0));
    tegnNisseSprite(c, n.x, n.y, n, { fase: Math.floor(n.fase), gaar: n.gaar, sover: n.modus === 'sover', arm, verktoy: true, kopp: n.kopp && !n.gaar, hopp: n.hopp * 3, u: U, g: S });
    if (n.baerer) tegnPakke(c, n.x, n.y - 22 * U - 5 - (n.gaar && Math.floor(n.fase) % 2 ? 1 : 0), n.baerer === 'rull' ? '#f1dfb6' : n.cfg.lue, '#f5c542', n.baerer === 'rull');
    if (n.modus === 'tenker') {
      // små tannhjul av lys over hodet
      c.fillStyle = '#fff6c2'; const a = tid * 6;
      for (let i = 0; i < 3; i++) c.fillRect(Math.round(n.x + Math.cos(a + i * 2.1) * 6), Math.round(n.y - 22 * U - 5 + Math.sin(a + i * 2.1) * 2), 1, 1);
    }
  }
  // pakker i lufta
  for (const k of pakker) {
    const t = Math.min(1, k.t);
    let x = k.fx + (k.tx - k.fx) * t;
    let y = k.fy + (k.ty - k.fy) * t - Math.sin(Math.PI * t) * k.hoyde;
    if (k.sprett) y -= Math.abs(Math.sin(t * Math.PI * 3)) * 6 * (1 - t);
    // spor
    c.fillStyle = 'rgba(255,230,120,.5)';
    for (let j = 1; j < 5; j++) {
      const tt = Math.max(0, t - j * 0.04);
      c.fillRect(Math.round(k.fx + (k.tx - k.fx) * tt), Math.round(k.fy + (k.ty - k.fy) * tt - Math.sin(Math.PI * tt) * k.hoyde), 1, 1);
    }
    tegnPakke(c, x, y, k.farge, k.band, k.rull);
  }
  // partikler
  for (const p of partikler) {
    c.globalAlpha = Math.min(1, p.liv * 2) * (p.damp ? 0.6 : 1);
    if (p.mynt) { c.fillStyle = '#a87a10'; c.fillRect(Math.round(p.x) - 1, Math.round(p.y) - 1, 3, 3); c.fillStyle = '#f5c542'; c.fillRect(Math.round(p.x) - 1, Math.round(p.y) - 1, 2, 2); c.fillStyle = '#fff3b0'; c.fillRect(Math.round(p.x) - 1, Math.round(p.y) - 1, 1, 1); }
    else { c.fillStyle = p.farge; c.fillRect(Math.round(p.x), Math.round(p.y), p.str, p.str); }
  }
  c.globalAlpha = 1;
}

// ---------- tekstlaget ----------
function pixelBoks(c, x, y, w, h, fyll, kant) {
  c.fillStyle = kant; c.fillRect(x + 3, y, w - 6, h); c.fillRect(x, y + 3, w, h - 6);
  c.fillStyle = fyll; c.fillRect(x + 3, y + 3, w - 6, h - 6);
}
function brytLinjer(c, tekst, maks) {
  const ord = String(tekst).split(' ');
  const linjer = [];
  let l = '';
  for (const o of ord) {
    const t = l ? l + ' ' + o : o;
    if (c.measureText(t).width > maks && l) { linjer.push(l); l = o; } else l = t;
  }
  if (l) linjer.push(l);
  if (linjer.length > 3) { linjer.length = 3; linjer[2] = linjer[2].replace(/.{0,2}$/, '…'); }
  return linjer;
}

function tegnTekst() {
  const c = tx;
  c.clearRect(0, 0, 1440, 810);
  c.textBaseline = 'top';
  const liste = [...nisser.values()].sort((a, b) => a.y - b.y);
  // navneskilt
  c.font = '9px "Press Start 2P", monospace';
  for (const n of liste) {
    const t = `${n.cfg.kort}`;
    const w = Math.ceil(c.measureText(t).width) + 12;
    const x = Math.round(n.x * S - w / 2), y = Math.round(n.y * S + 8 + (n.modus === 'kaffe' && n.kaffePlass % 2 === 1 ? 24 : 0));
    pixelBoks(c, x, y, w, 19, 'rgba(15,10,25,.82)', n.cfg.lue);
    c.fillStyle = '#fff'; c.fillText(t, x + 6, y + 5);
  }
  // flytende tekst
  for (const t of tekster) {
    c.globalAlpha = Math.min(1, t.liv / (t.maks * 0.4));
    c.font = `${Math.round(t.str)}px "VT323", monospace`;
    c.fillStyle = '#000'; c.fillText(t.tekst, t.x * S + 2, t.y * S + 2);
    c.fillStyle = t.farge; c.fillText(t.tekst, t.x * S, t.y * S);
  }
  c.globalAlpha = 1;
  // bobler
  c.font = '22px "VT323", monospace';
  for (const n of liste) {
    if (!n.boble) continue;
    const b = n.boble;
    const alder = tid - b.start;
    const skala = Math.min(1, alder * 6);
    let tekst = b.tekst;
    if (b.type === 'tanke') tekst = '.'.repeat(1 + Math.floor(tid * 3) % 3).padEnd(3, ' ');
    const linjer = brytLinjer(c, tekst, 250);
    const w = Math.max(...linjer.map((l) => c.measureText(l).width)) + 22;
    const h = linjer.length * 20 + 14;
    let x = Math.round(n.x * S - w / 2);
    x = Math.max(6, Math.min(1440 - w - 6, x));
    const y = Math.round(n.y * S - 22 * U * S - 16 - h - (b.type === 'tanke' ? 10 : 0) - (n.modus === 'kaffe' && n.kaffePlass % 2 === 1 ? 58 : 0));
    c.save();
    c.translate(n.x * S, y + h);
    c.scale(skala, skala);
    c.translate(-n.x * S, -(y + h));
    const fyll = b.type === 'verktoy' ? '#fff3c4' : '#fbf7ee';
    const kant = b.type === 'verktoy' ? '#8a5a00' : '#1a0f08';
    if (b.type === 'tanke') {
      c.fillStyle = kant; c.fillRect(n.x * S - 3, y + h + 6, 8, 8); c.fillRect(n.x * S + 4, y + h + 16, 5, 5);
      c.fillStyle = fyll; c.fillRect(n.x * S - 1, y + h + 8, 4, 4);
    } else {
      c.fillStyle = kant; c.fillRect(n.x * S - 6, y + h - 3, 12, 6); c.fillRect(n.x * S - 3, y + h + 3, 6, 5); c.fillRect(n.x * S - 1, y + h + 8, 3, 3);
      c.fillStyle = fyll; c.fillRect(n.x * S - 3, y + h - 3, 6, 5); c.fillRect(n.x * S - 1, y + h + 2, 2, 4);
    }
    pixelBoks(c, x, y, w, h, fyll, kant);
    c.fillStyle = n.cfg.lue; c.fillRect(x + 3, y + 3, 4, h - 6);
    c.fillStyle = '#2a1a10';
    linjer.forEach((l, i) => c.fillText(l, x + 12, y + 7 + i * 20));
    c.restore();
  }
  // stempler
  for (const s of stempler) {
    const t = s.t;
    const skala = t < 0.18 ? 3 - (t / 0.18) * 2 : 1 + Math.max(0, 0.06 - (t - 0.18)) * 2;
    const alfa = t > 2.2 ? Math.max(0, 1 - (t - 2.2) / 0.6) : Math.min(1, t * 8);
    c.save();
    c.globalAlpha = alfa;
    const cx = 720, cy = 330;
    c.translate(cx, cy);
    c.rotate(-0.16);
    c.scale(skala, skala);
    c.font = '46px "Press Start 2P", monospace';
    const w = c.measureText(s.tekst).width + 60;
    c.strokeStyle = s.farge; c.lineWidth = 10;
    c.fillStyle = 'rgba(255,250,240,.82)';
    c.fillRect(-w / 2, -50, w, 100);
    c.strokeRect(-w / 2, -50, w, 100);
    c.lineWidth = 4; c.strokeRect(-w / 2 + 12, -38, w - 24, 76);
    c.fillStyle = s.farge; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowOffsetX = 3; c.shadowOffsetY = 3;
    c.fillText(s.tekst, 0, 2);
    c.restore();
  }
  // banner
  if (banner) {
    const t = banner.t;
    const y = 120 + Math.max(0, 1 - t * 2) * -200;
    c.save();
    c.textAlign = 'center';
    c.font = '40px "Press Start 2P", monospace';
    const w = c.measureText(banner.tekst).width + 80;
    pixelBoks(c, 720 - w / 2, y - 20, w, 120, 'rgba(122,16,32,.92)', '#f5c542');
    c.fillStyle = '#3a0610'; c.fillText(banner.tekst, 724, y + 4);
    c.fillStyle = '#fff3c4'; c.fillText(banner.tekst, 720, y);
    c.font = '26px "VT323", monospace';
    c.fillStyle = '#f5c542'; c.fillText(banner.under, 720, y + 58);
    c.restore();
    c.textAlign = 'left';
  }
}

// ---------- julebrevet ----------
let rulling = null;
function visBrev(autorull = false) {
  if (!ferdigSide) return;
  $('#brevinnhold').innerHTML = tegnMarkdown(ferdigSide);
  $('#brev').hidden = false;
  const perg = $('.pergament');
  perg.scrollTop = 0;
  window.verkstedBrevVist = true;
  cancelAnimationFrame(rulling);
  if (!autorull) return;
  // ruller sakte gjennom hele julebrevet (~20 s) så tabellen synes i videoen
  const VARIGHET = Number(params.get('rull') ?? 20) * 1000;
  let t0 = null;
  const steg = (na) => {
    if (t0 === null) t0 = na + 1800;
    const maks = perg.scrollHeight - perg.clientHeight;
    const t = Math.max(0, Math.min(1, (na - t0) / VARIGHET));
    const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    perg.scrollTop = maks * e;
    if (t < 1 && !$('#brev').hidden) rulling = requestAnimationFrame(steg);
    else { window.verkstedFerdig = true; }
  };
  rulling = requestAnimationFrame(steg);
}
$('#lukk-brev').onclick = () => { $('#brev').hidden = true; };
$('#brev').onclick = (e) => { if (e.target.id === 'brev') $('#brev').hidden = true; };
$('#vis-side').onclick = () => visBrev(false);
addEventListener('keydown', (e) => { if (e.key === 'Escape') $('#brev').hidden = true; });

// ---------- kilder: avspilling, demo og live ----------
let avspiller = null;
class Avspiller {
  constructor(hendelser) {
    const liste = [...hendelser].sort((a, b) => (a.n ?? 0) - (b.n ?? 0));
    // komprimer lange pauser (modellkall) så avspillingen holder tempoet oppe
    let forrigeMs = 0, spill = 0;
    this.liste = liste.map((h) => {
      const gap = Math.max(0, (h.ms ?? 0) - forrigeMs);
      forrigeMs = h.ms ?? forrigeMs;
      spill += Math.min(gap, 4500);
      return { h, t: spill / 1000 };
    });
    this.i = 0; this.t = -0.8;
  }
  tikk(dt) {
    this.t += dt;
    while (this.i < this.liste.length && this.liste[this.i].t <= this.t) håndter(this.liste[this.i++].h);
    if (this.i >= this.liste.length) avspiller = null;
  }
}

function spillAv(hendelser, kunde) {
  live?.close?.(); live = null;
  if (harData) nullstill();
  for (const n of nisser.values()) { n.modus = 'sover'; }
  aktivKunde = kunde ?? gjettKunde(hendelser) ?? aktivKunde;
  avspiller = new Avspiller(hendelser);
  status(`▶ Avspilling${aktivKunde ? ' · ' + aktivKunde : ''}`);
}
function gjettKunde(hendelser) {
  const t = hendelser.find((h) => h.type === 'start')?.tekst ?? '';
  return kunder.find((k) => t.includes(k.kunde) || t.includes(k.kunde.split(' ')[0]))?.kunde;
}

function tolkHendelser(tekst) {
  const t = tekst.trim();
  if (t.startsWith('[')) return JSON.parse(t);
  if (t.startsWith('{')) { const o = JSON.parse(t); return o.hendelser ?? o.events ?? []; }
  // logg/verksted.js-format: verksted({...});
  return t.split('\n').map((l) => /verksted\((.*)\);?\s*$/.exec(l)?.[1]).filter(Boolean).map((j) => JSON.parse(j));
}

async function lastOgSpill(url) {
  try {
    const svar = await fetch(url);
    if (!svar.ok) throw new Error(svar.status);
    spillAv(tolkHendelser(await svar.text()));
  } catch (e) {
    status(`Fant ikke avspillingsfilen (${url}) – starter demo`);
    startDemo();
  }
}

function status(t) { $('#status').textContent = t; }

let kunder = DEMO_KUNDER;
let valgtKunde = 0;
let server = false;
let live = null;

function tegnKunder() {
  const el = $('#kunder');
  el.innerHTML = '';
  kunder.forEach((k, i) => {
    const b = document.createElement('button');
    b.className = 'knapp kunde' + (i === valgtKunde ? ' aktiv' : '');
    b.textContent = k.kunde;
    b.title = k.oppgave;
    b.onclick = () => { valgtKunde = i; tegnKunder(); };
    el.appendChild(b);
  });
}

function startDemo() {
  const k = kunder[valgtKunde] ?? DEMO_KUNDER[0];
  spillAv(lagDemo(k.kunde, k.oppgave), k.kunde);
}

function kobleLive() {
  if (live) return;
  live = new EventSource('hendelser');
  let burst = [], burstTil = performance.now() + 700, iBurst = true;
  const tomBurst = () => {
    if (!iBurst) return;
    iBurst = false;
    if (burst.length) {
      // historikk fra pågående/siste kjøring: vis tilstanden uten animasjon
      for (const h of burst) håndter(h, true);
      const siste = burst[burst.length - 1];
      status(siste.type === 'ferdig' ? '✔ Siste kjøring er ferdig – trykk «📜 Siden» eller start på nytt' : '● Live – kjøring pågår');
    }
    burst = [];
  };
  setTimeout(tomBurst, 700);
  live.onmessage = (e) => {
    let h; try { h = JSON.parse(e.data); } catch { return; }
    if (iBurst && performance.now() < burstTil) { burst.push(h); return; }
    tomBurst();
    håndter(h);
  };
  live.onopen = () => status('● Live – koblet til verkstedet');
  live.onerror = () => status('○ Mistet kontakt med serveren – prøver igjen…');
}

$('#start').onclick = async () => {
  const k = kunder[valgtKunde];
  aktivKunde = k?.kunde;
  if (!server) { startDemo(); return; }
  avspiller = null;
  kobleLive();
  try {
    const svar = await fetch('kjor', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ oppgave: k.oppgave }) });
    if (svar.status === 409) status('Verkstedet er allerede i gang!');
    else if (!svar.ok) status('Kunne ikke starte: ' + svar.status);
    else status(`● Live · ${k.kunde}`);
  } catch (e) { status('Fikk ikke kontakt med serveren – kjører demo'); startDemo(); }
};
$('#demo').onclick = startDemo;
$('#siste').onclick = async () => {
  try {
    const svar = await fetch('siste');
    const data = await svar.json();
    const liste = Array.isArray(data) ? data : data.hendelser;
    if (!liste?.length) { status('Ingen lagret kjøring ennå'); return; }
    spillAv(liste);
  } catch { status('Ingen server – spiller demo i stedet'); startDemo(); }
};
document.querySelectorAll('.fartknapp').forEach((b) => {
  b.onclick = () => { settFart(+b.dataset.fart); };
});
function settFart(f) {
  fart = f;
  document.querySelectorAll('.fartknapp').forEach((x) => x.classList.toggle('aktiv', +x.dataset.fart === f));
}

function velgKundeFraUrl() {
  const q = (params.get('kunde') ?? '').toLowerCase();
  if (!q) return;
  const i = kunder.findIndex((k) => k.kunde.toLowerCase().includes(q));
  if (i >= 0) { valgtKunde = i; tegnKunder(); }
}

// ---------- oppstart ----------
async function init() {
  for (const navn of Object.keys(KJENTE)) hentNisse(navn);
  tegnKunder();
  await tegnBakgrunn();
  if (params.get('fart')) settFart(+params.get('fart'));
  velgKundeFraUrl();
  requestAnimationFrame((t) => { forrige = t; loop(t); });

  if (params.has('avspill')) { lastOgSpill(params.get('avspill')); return; }
  if (params.has('demo')) { setTimeout(startDemo, 1200); status('Demo-modus'); return; }
  try {
    const svar = await fetch('kunder');
    if (!svar.ok) throw new Error();
    const liste = await svar.json();
    if (Array.isArray(liste) && liste.length) { kunder = liste; velgKundeFraUrl(); tegnKunder(); }
    server = true;
    kobleLive();
    // opptaksmodus: ?kunde=glitreheim&start=1 starter /kjor når siden er lastet
    if (params.get('start') === '1' || params.has('auto')) setTimeout(() => $('#start').click(), 1500);
  } catch {
    status('Ingen server funnet – «Start» kjører demo');
  }
}
init();

// til feilsøking/opptak
window.verksted = { håndter, spillAv, startDemo, settFart, visBrev };
window.verkstedFerdig = false;

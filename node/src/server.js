// Serveren for pixelverkstedet: node src/server.js (port 4242, eller PORT).
// Ingen avhengigheter utover node:http. Se KONTRAKT.md.
//
//   GET  /            verkstedet/index.html (alt under verkstedet/ serveres statisk)
//   GET  /hendelser   Server-Sent Events: replay av kjøringen, så live
//   POST /kjor        { oppgave } starter verksmesteren (409 hvis en kjøring pågår)
//   GET  /kunder      de tre ferdige scenariene
//   GET  /siste       { hendelser } fra siste kjøring
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { hentHendelser, settHendelser, lytt } from './hendelser.js';
import { KUNDER, SIDER, kjørVerksted, kjørerNå } from './kjoring.js';

const PORT = Number(process.env.PORT ?? 4242);
const VERKSTEDET = path.join(import.meta.dirname, '..', 'verkstedet');

const TYPER = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
};

// Ingen kjøring ennå: spill av den sist lagrede, så visningen har noe å vise.
function lastSisteLagrede() {
  try {
    const filer = fs
      .readdirSync(SIDER)
      .filter((f) => f.endsWith('.hendelser.json'))
      .map((f) => ({ f, t: fs.statSync(path.join(SIDER, f)).mtimeMs }))
      .sort((a, b) => b.t - a.t);
    if (filer.length) settHendelser(JSON.parse(fs.readFileSync(path.join(SIDER, filer[0].f), 'utf8')));
  } catch {
    // Ingen lagrede kjøringer. Greit.
  }
}
lastSisteLagrede();

function json(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*' });
  res.end(JSON.stringify(data));
}

function lesKropp(req) {
  return new Promise((ok, feil) => {
    let data = '';
    req.on('data', (d) => {
      data += d;
      if (data.length > 1_000_000) req.destroy();
    });
    req.on('end', () => ok(data));
    req.on('error', feil);
  });
}

function statisk(req, res, sti) {
  const relativ = sti === '/' ? 'index.html' : decodeURIComponent(sti).replace(/^\/+/, '');
  const fil = path.resolve(VERKSTEDET, relativ);
  if (!fil.startsWith(VERKSTEDET + path.sep) && fil !== VERKSTEDET) return json(res, 403, { feil: 'Ikke lov.' });
  let full = fil;
  try {
    if (fs.statSync(full).isDirectory()) full = path.join(full, 'index.html');
  } catch {
    return json(res, 404, { feil: `Fant ikke ${sti}` });
  }
  fs.readFile(full, (e, data) => {
    if (e) return json(res, 404, { feil: `Fant ikke ${sti}` });
    res.writeHead(200, { 'Content-Type': TYPER[path.extname(full).toLowerCase()] ?? 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(data);
  });
}

function hendelser(req, res) {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache',
    Connection: 'keep-alive',
    'Access-Control-Allow-Origin': '*',
  });
  res.write(': nisseverkstedet\n\n');
  const send = (h) => res.write(`data: ${JSON.stringify(h)}\n\n`);
  // Replay først, så live. Begge skjer synkront, så ingen hendelse går tapt imellom.
  for (const h of hentHendelser()) send(h);
  const slutt = lytt(send);
  const puls = setInterval(() => res.write(': puls\n\n'), 15000);
  req.on('close', () => {
    clearInterval(puls);
    slutt();
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host ?? 'localhost'}`);
  const sti = url.pathname;
  try {
    if (req.method === 'OPTIONS') {
      res.writeHead(204, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      });
      return res.end();
    }
    if (sti === '/hendelser' && req.method === 'GET') return hendelser(req, res);
    if (sti === '/kunder' && req.method === 'GET') return json(res, 200, KUNDER.map(({ kunde, oppgave }) => ({ kunde, oppgave })));
    if (sti === '/siste' && req.method === 'GET') return json(res, 200, { hendelser: hentHendelser() });
    if (sti === '/kjor' && req.method === 'POST') {
      if (kjørerNå()) return json(res, 409, { ok: false, feil: 'En kjøring pågår allerede.' });
      let oppgave = '';
      try {
        oppgave = String(JSON.parse((await lesKropp(req)) || '{}').oppgave ?? '').trim();
      } catch {
        return json(res, 400, { ok: false, feil: 'Kroppen må være JSON: { "oppgave": "..." }' });
      }
      if (!oppgave) return json(res, 400, { ok: false, feil: 'Mangler oppgave.' });
      if (kjørerNå()) return json(res, 409, { ok: false, feil: 'En kjøring pågår allerede.' });
      console.log(`\n🎄 ${oppgave}\n`);
      kjørVerksted(oppgave).catch((e) => console.error(`✖ Kjøringen feilet: ${e.message}`));
      return json(res, 200, { ok: true });
    }
    if (req.method === 'GET') return statisk(req, res, sti);
    return json(res, 405, { feil: 'Metoden er ikke støttet.' });
  } catch (e) {
    if (!res.headersSent) json(res, 500, { feil: e.message });
  }
});

server.listen(PORT, () => {
  console.log(`🎅 Nisseverkstedet på http://localhost:${PORT}`);
});

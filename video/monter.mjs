// Setter sammen demovideoen fra manus.json: lysbilder (PNG) og opptak (MP4) med
// fortellerstemmen (tale/<id>.mp3) og musikk under. Stemmen er klokken: et
// lysbilde varer så lenge replikken, et opptak strekkes eller spoles til å passe.
//
//   node monter.mjs            → ut/sju-slag.mp4
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const DIR = import.meta.dirname;
const UT = path.join(DIR, 'ut');
const DELER = path.join(UT, 'deler');
fs.mkdirSync(DELER, { recursive: true });

const manus = JSON.parse(fs.readFileSync(path.join(DIR, 'manus.json'), 'utf8'));
const LUFT = manus.luft ?? 0.5;

const ff = (...args) => execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
const lengde = (fil) =>
  Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', fil]).toString().trim());
const tale = (id) => path.join(DIR, 'tale', `${id}.mp3`);
const VIDEO = ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', '30'];
const LYD = ['-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-ac', '2'];

const deler = [];
let totalt = 0;
for (const [i, scene] of manus.scener.entries()) {
  const ut = path.join(DELER, `${String(i).padStart(2, '0')}-${scene.id}.mp4`);
  // Replikkene i scenen: [{ id, ved }] der ved er sekunder inn i scenen.
  const replikker = (scene.replikker ?? []).map((r) => ({ ...r, lengde: lengde(tale(r.id)) }));
  const taleSlutt = Math.max(0, ...replikker.map((r) => (r.ved ?? 0) + r.lengde));
  const varighet = Math.max(scene.minst ?? 0, taleSlutt + LUFT);

  // Lydsporet: replikkene lagt på sine tidspunkt over stillhet.
  const lydInn = replikker.flatMap((r) => ['-i', tale(r.id)]);
  const lydFilter =
    replikker.map((r, k) => `[${k + 1}:a]adelay=${Math.round((r.ved ?? 0) * 1000)}:all=1[r${k}]`).join(';') +
    (replikker.length ? ';' : '') +
    `[0:a]${replikker.map((_, k) => `[r${k}]`).join('')}amix=inputs=${replikker.length + 1}:normalize=0,atrim=0:${varighet}[a]`;

  if (scene.bilde) {
    ff(
      '-f', 'lavfi', '-t', String(varighet), '-i', 'anullsrc=r=48000:cl=stereo', ...lydInn,
      '-loop', '1', '-t', String(varighet), '-i', path.join(DIR, scene.bilde),
      '-filter_complex', `${lydFilter};[${replikker.length + 1}:v]scale=1920:1080,fade=in:0:12,fade=out:st=${varighet - 0.4}:d=0.4[v]`,
      '-map', '[v]', '-map', '[a]', ...VIDEO, ...LYD, '-t', String(varighet), ut,
    );
  } else {
    // Opptak: klippes fra start til slutt og spoles så det fyller varigheten.
    const kilde = path.join(DIR, scene.opptak);
    const fra = scene.fra ?? 0;
    const til = scene.til ?? lengde(kilde);
    const fart = (til - fra) / varighet;
    const merke = scene.merke ?? (fart > 1.15 ? `● LIVE ▶▶ ${fart.toFixed(1).replace('.', ',')}×` : '● LIVE');
    const merkefil = path.join(DELER, `merke-${i}.png`);
    execFileSync('node', [path.join(DIR, 'merke.mjs'), merke, merkefil]);
    ff(
      '-f', 'lavfi', '-t', String(varighet), '-i', 'anullsrc=r=48000:cl=stereo', ...lydInn,
      '-ss', String(fra), '-to', String(til), '-i', kilde, '-i', merkefil,
      '-filter_complex', `${lydFilter};[${replikker.length + 1}:v]setpts=(PTS-STARTPTS)/${fart},scale=1920:1080,fps=30[o];[o][${replikker.length + 2}:v]overlay=W-w-30:H-h-24,fade=in:0:8[v]`,
      '-map', '[v]', '-map', '[a]', ...VIDEO, ...LYD, '-t', String(varighet), ut,
    );
  }
  console.log(`✓ ${scene.id}: ${varighet.toFixed(1)} s (starter ${totalt.toFixed(1)} s)`);
  totalt += varighet;
  deler.push(ut);
}

// Skjøt delene, og legg musikken under.
const liste = path.join(DELER, 'liste.txt');
fs.writeFileSync(liste, deler.map((d) => `file '${d}'`).join('\n'));
const uten = path.join(UT, 'uten-musikk.mp4');
ff('-f', 'concat', '-safe', '0', '-i', liste, '-c', 'copy', uten);

const ferdig = path.join(UT, 'sju-slag.mp4');
if (manus.musikk && fs.existsSync(manus.musikk)) {
  const v = manus.musikkvolum ?? 0.12;
  ff(
    '-i', uten, '-stream_loop', '-1', '-i', manus.musikk,
    '-filter_complex', `[0:a]loudnorm=I=-16:TP=-1.5:LRA=11[t];[1:a]volume=${v},afade=out:st=${totalt - 3}:d=3[m];[t][m]amix=inputs=2:normalize=0:duration=first[a]`,
    '-map', '0:v', '-map', '[a]', '-c:v', 'copy', ...LYD, '-t', String(totalt), ferdig,
  );
} else {
  fs.copyFileSync(uten, ferdig);
}
console.log(`\n🎬 ${ferdig}: ${totalt.toFixed(1)} s (${Math.floor(totalt / 60)}:${String(Math.round(totalt % 60)).padStart(2, '0')})`);
if (totalt > 300) console.log('⚠️  Over 5 minutter!');

// Enkel markdown-renderer for julebrevet. Ingen avhengigheter.
// Støtter overskrifter, lister (også nøstede), tabeller, fet, kursiv, kode,
// sitat, skillelinje og kildehenvisninger som [R10] eller [S-114, M2].

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function kildeMerker(innhold) {
  return innhold
    .split(/\s*;\s*|,\s*(?=[A-ZÆØÅ]{1,3}-?\d)/)
    .map((k) => `<span class="kilde">${k}</span>`)
    .join('');
}

export function inline(tekst) {
  let s = esc(tekst);
  // kode først, så den ikke tolkes videre
  const koder = [];
  s = s.replace(/`([^`]+)`/g, (_, k) => { koder.push(k); return `\u0000${koder.length - 1}\u0000`; });
  // kildehenvisninger: [R10], [S-114], [M2, R03], [R10 §3]
  s = s.replace(/\[([A-ZÆØÅ]{1,3}-?\d+[a-z]?(?:[,;:§ ][^\[\]\n]{0,48})?)\](?!\()/g, (_, inn) => kildeMerker(inn));
  // lenker [tekst](url)
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/__([^_]+)__/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  s = s.replace(/(^|\s)_([^_]+)_(?=\s|$|[.,!?])/g, '$1<em>$2</em>');
  // statusmerker i tabeller
  s = s.replace(/✅/g, '<span class="ok">✅</span>').replace(/❌/g, '<span class="nei">❌</span>')
    .replace(/⚠️?/g, '<span class="obs">⚠️</span>');
  s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(koder[+i])}</code>`);
  return s;
}

function cellerFra(linje) {
  let l = linje.trim();
  if (l.startsWith('|')) l = l.slice(1);
  if (l.endsWith('|')) l = l.slice(0, -1);
  return l.split('|').map((c) => c.trim());
}

function statusKlasse(celle) {
  const c = celle.toLowerCase();
  if (/✅|^levert|^ja\b|^ferdig|^løst|^ok\b/.test(c)) return ' class="st-ok"';
  if (/❌|^ikke levert|^nei\b|^mangler|^forsinket|^avvist/.test(c)) return ' class="st-nei"';
  if (/⚠|^delvis|^i arbeid|^åpen|^venter|^usikker|^vet ikke|^ukjent|^uklart/.test(c)) return ' class="st-obs"';
  return '';
}

export function tegnMarkdown(md) {
  const linjer = String(md ?? '').replace(/\r\n/g, '\n').split('\n');
  const ut = [];
  let i = 0;
  let avsnitt = [];

  const tomAvsnitt = () => {
    if (avsnitt.length) { ut.push(`<p>${inline(avsnitt.join(' '))}</p>`); avsnitt = []; }
  };

  while (i < linjer.length) {
    const linje = linjer[i];
    const t = linje.trim();

    if (!t) { tomAvsnitt(); i++; continue; }

    // kodeblokk
    if (t.startsWith('```')) {
      tomAvsnitt();
      const kode = [];
      i++;
      while (i < linjer.length && !linjer[i].trim().startsWith('```')) kode.push(linjer[i++]);
      i++;
      ut.push(`<pre><code>${esc(kode.join('\n'))}</code></pre>`);
      continue;
    }

    const h = /^(#{1,6})\s+(.*)$/.exec(t);
    if (h) {
      tomAvsnitt();
      const niva = h[1].length;
      ut.push(`<h${niva}>${inline(h[2].replace(/\s#+$/, ''))}</h${niva}>`);
      i++; continue;
    }

    if (/^(-{3,}|\*{3,}|_{3,})$/.test(t)) { tomAvsnitt(); ut.push('<hr>'); i++; continue; }

    // tabell
    if (t.startsWith('|') && i + 1 < linjer.length && /^\|?\s*:?-{2,}/.test(linjer[i + 1].trim())) {
      tomAvsnitt();
      const hode = cellerFra(t);
      i += 2;
      const rader = [];
      while (i < linjer.length && linjer[i].trim().startsWith('|')) rader.push(cellerFra(linjer[i++]));
      ut.push('<div class="tabell"><table><thead><tr>' + hode.map((c) => `<th>${inline(c)}</th>`).join('') +
        '</tr></thead><tbody>' +
        rader.map((r) => '<tr>' + r.map((c) => `<td${statusKlasse(c)}>${inline(c)}</td>`).join('') + '</tr>').join('') +
        '</tbody></table></div>');
      continue;
    }

    // sitat
    if (t.startsWith('>')) {
      tomAvsnitt();
      const sitat = [];
      while (i < linjer.length && linjer[i].trim().startsWith('>')) sitat.push(linjer[i++].trim().replace(/^>\s?/, ''));
      ut.push(`<blockquote>${inline(sitat.join(' '))}</blockquote>`);
      continue;
    }

    // lister (nøstede etter innrykk)
    if (/^\s*([-*+]|\d+[.)])\s+/.test(linje)) {
      tomAvsnitt();
      const stabel = [];
      while (i < linjer.length && (/^\s*([-*+]|\d+[.)])\s+/.test(linjer[i]) || (linjer[i].trim() && /^\s{2,}/.test(linjer[i]) && stabel.length))) {
        const l = linjer[i];
        const m = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/.exec(l);
        if (!m) { // fortsettelse av forrige punkt
          ut.push(' ' + inline(l.trim()));
          i++; continue;
        }
        const innrykk = m[1].replace(/\t/g, '  ').length;
        const type = /\d/.test(m[2]) ? 'ol' : 'ul';
        while (stabel.length && innrykk < stabel[stabel.length - 1].innrykk) {
          ut.push(`</li></${stabel.pop().type}>`);
        }
        const topp = stabel[stabel.length - 1];
        if (!topp || innrykk > topp.innrykk) {
          stabel.push({ innrykk, type });
          ut.push(`<${type}><li>`);
        } else {
          ut.push('</li><li>');
        }
        let innhold = m[3];
        const boks = /^\[( |x|X)\]\s+(.*)$/.exec(innhold);
        if (boks) innhold = (boks[1] === ' ' ? '☐ ' : '☑ ') + boks[2];
        ut.push(inline(innhold));
        i++;
      }
      while (stabel.length) ut.push(`</li></${stabel.pop().type}>`);
      continue;
    }

    avsnitt.push(t);
    i++;
  }
  tomAvsnitt();
  return ut.join('\n');
}

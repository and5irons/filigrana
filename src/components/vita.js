// Il conto di una vita con lo Stato, usato sia dalla build sia dalla pagina.
// Euro l'anno, stessi numeri dell'articolo chi-parte.md.
export const COSTI = { scuola: 8185, universita: 4593, sanita: 2401, aliquota: 0.33 };
export const FINE = 67, LAVORO = 24; // età della pensione e del primo lavoro

export const euro = (n) => `${n < 0 ? '−' : ''}${Math.abs(Math.round(n)).toString().replace(/\B(?=(\d{3})+$)/g, '.')} €`;

// Per ogni età quanto entra (+) o esce (−). `fuori` è l'intervallo di anni all'estero.
export function anni({ stipendio, sanita }, fuori) {
  return Array.from({ length: FINE }, (_, eta) => {
    if (fuori && eta >= fuori[0] && eta < fuori[1]) return 0;
    let v = sanita ? -COSTI.sanita : 0;
    if (eta >= 3 && eta < 19) v -= COSTI.scuola;
    else if (eta >= 19 && eta < LAVORO) v -= COSTI.universita;
    else if (eta >= LAVORO) v += stipendio * COSTI.aliquota;
    return v;
  });
}
export const somma = (serie) => { let t = 0; return serie.map((v) => (t += v)); };
const pari = (serie) => { const i = somma(serie).findIndex((t, eta) => eta >= LAVORO && t >= 0); return i < 0 ? null : i + 1; };

export function disegna(s, W) {
  const fuori = [s.parte, s.torna ? Math.min(FINE, s.parte + s.quanti) : FINE];
  const resta = anni(s, null), parte = anni(s, fuori);
  const a = s.totale ? somma(resta) : resta, b = s.totale ? somma(parte) : parte;
  const H = 320, sx = 8, dx = W - 8, su = 34, giu = 284;
  const min = Math.min(...a, ...b, 0), max = Math.max(...a, ...b, 1);
  const x = (eta) => sx + (eta / FINE) * (dx - sx);
  const y = (v) => giu - ((v - min) / (max - min)) * (giu - su);
  // A gradini anno per anno, linea continua nel totale.
  const riga = (serie) => s.totale
    ? `M${x(0)},${y(0)}` + serie.map((v, i) => `L${x(i + 1).toFixed(1)},${y(v).toFixed(1)}`).join('')
    : serie.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}H${x(i + 1).toFixed(1)}`).join('');
  const passo = [2000, 5000, 10000, 50000, 100000, 200000, 500000].find((p) => (max - min) / p <= 5) ?? 1000000;
  let griglia = '', cifre = '';
  for (let v = Math.ceil(min / passo) * passo; v <= max; v += passo)
  {
    griglia += `<path class="${v ? 'griglia' : 'zero'}" d="M${sx},${y(v)}H${dx}"/>`;
    cifre += `<text class="cifra" x="${sx}" y="${y(v) - 5}">${v ? euro(v) : '0'}</text>`;
  }
  const eta = [10, 20, 30, 40, 50, ...(W > 480 ? [60] : [])].map((e) => `<text class="anno" x="${x(e)}" y="${giu + 24}" text-anchor="middle">${e}</text>`).join('')
    + `<text class="anno" x="${dx}" y="${giu + 24}" text-anchor="end">67 anni</text>`;
  const cx = Math.min(Math.max((x(fuori[0]) + x(fuori[1])) / 2, sx + 40), dx - 40);
  const svg = `<rect class="fuori" x="${x(fuori[0])}" y="${su - 8}" width="${x(fuori[1]) - x(fuori[0])}" height="${giu - su + 8}"/>`
    + `<text class="val" x="${cx}" y="${su - 15}" text-anchor="middle">all'estero</text>`
    + griglia + eta
    + `<path class="area" d="${riga(b)}V${y(0)}H${x(0)}Z"/><path class="resta" d="${riga(a)}"/><path class="tratto" d="${riga(b)}"/>`
    + cifre + '<path class="mira" d=""/>';
  const manca = (fuori[1] - Math.max(fuori[0], LAVORO)) * s.stipendio * COSTI.aliquota;
  return { svg, H, sx, dx, su, giu, a, b, manca, pariResta: pari(resta), pariParte: pari(parte) };
}

<script lang="ts">
  import { onMount } from 'svelte';
  import { geknickteSumme, klasse, verlauf } from '../data/lineal';

  let { sprache = 'de' }: { sprache?: 'de' | 'en' } = $props();
  const wort = (de: string, en: string) => (sprache === 'en' ? en : de);

  type V = [number, number, number]; // homogen: (1, x, y) ist ein Punkt, (0, dx, dy) ein Fernpunkt
  type M = [V, V, V];
  type Art = 'papier' | 'horizont' | 'knick';

  const c = 2; // Höhe der Hilfsgeraden
  // Zeilen: Bild-x, Bild-y, Nenner
  const papier: M = [[110, 88, 0], [400, 0, -110], [1, 0, 0]];
  const O = [120, 452], G = [836, 70], Vp = [452, 70], q1 = 0.4, q2 = 1.2;
  const horizont: M = [[O[0], q1 * G[0], q2 * Vp[0]], [O[1], q1 * G[1], q2 * Vp[1]], [1, q1, q2]];
  const knick: M = [[450, 76, 0], [262, 0, -66], [1, 0, 0]];

  const arten: [Art, string][] = [
    ['papier', wort('Kästchenpapier', 'Graph paper')], ['horizont', wort('Horizont', 'Horizon')], ['knick', wort('Knick', 'Bend')],
  ];

  let art = $state<Art>('papier');
  let a = $state(2);
  let b = $state(1);
  let t = $state(0); // 0 = Papier, 1 = Perspektive
  let f1 = $state(3); // wie viele der drei Schritte schon gezeichnet sind
  let f2 = $state(3);
  let lauf = 0;

  const unten = $derived(art === 'knick' ? -3 : 0.5);
  const oben = $derived(art === 'knick' ? 3 : 4);

  const matrix = $derived<M>(
    art === 'knick' ? knick : (papier.map((z, i) => z.map((w, j) => w + (horizont[i][j] - w) * t)) as M)
  );
  const bild = (p: V): [number, number] => {
    const [x, y, w] = matrix.map((z) => z[0] * p[0] + z[1] * p[1] + z[2] * p[2]);
    return [x / w, y / w];
  };
  const P = (x: number, y: number): V => [1, x, y];
  const mische = (p: V, q: V, s: number) => p.map((w, i) => w + (q[i] - w) * s) as V;

  const summe1 = $derived(art === 'knick' ? geknickteSumme(a, b, c) : a + b);
  const summe2 = $derived(art === 'knick' ? geknickteSumme(b, a, c) : a + b);
  const gleich = $derived(Math.abs(summe1 - summe2) < 1e-9);

  const zahl = (n: number) => {
    const r = Math.round(n * 100) / 100;
    return String(Object.is(r, -0) ? 0 : r).replace('.', wort(',', '.')).replace('-', '−');
  };
  const inKlammern = (n: number) => (n < 0 ? `(${zahl(n)})` : zahl(n));

  // Eine Gerade als Bildpunkte: von knapp unter der Zahlgeraden nach oben,
  // in der Perspektive bis zu ihrem Fernpunkt auf dem Horizont
  function gerade(x: number, dx: number): [number, number][] {
    const start = P(x - dx * 0.18, -c * 0.18);
    const ende = mische(P(x + dx * 1.4, c * 1.4), [0, dx, c], t);
    return [bild(start), bild(ende)];
  }
  function knickgerade(s: number, h: number): [number, number][] {
    return [-7, 0, 7].map((x) => bild(P(x, verlauf(s, x) + h)));
  }

  function zeichnung(erste: number, zweite: number, s: number) {
    const senkrecht = gerade(zweite, 0);
    if (art === 'knick' && erste !== 0) {
      const k = klasse(erste, c);
      return [knickgerade(k, c), senkrecht, knickgerade(k, c - verlauf(k, zweite))];
    }
    return [gerade(erste, -erste), senkrecht, gerade(s, -erste)];
  }
  const eins = $derived(zeichnung(a, b, summe1));
  const zwei = $derived(zeichnung(b, a, summe2));

  // Teilstück eines Linienzugs, damit die Linie gezeichnet wird
  function teil(zug: [number, number][], anteil: number): string {
    const s = Math.max(0, Math.min(1, anteil));
    if (s === 0) return '';
    const langen = zug.slice(1).map((p, i) => Math.hypot(p[0] - zug[i][0], p[1] - zug[i][1]));
    let rest = langen.reduce((x, y) => x + y, 0) * s;
    const aus = [zug[0]];
    for (let i = 0; i < langen.length && rest > 0; i++) {
      const u = Math.min(1, rest / langen[i]);
      aus.push([zug[i][0] + (zug[i + 1][0] - zug[i][0]) * u, zug[i][1] + (zug[i + 1][1] - zug[i][1]) * u]);
      rest -= langen[i];
    }
    return aus.map((p) => p.map((w) => w.toFixed(1)).join(',')).join(' ');
  }

  const ruhig = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  function tween(ms: number, schritt: (s: number) => void) {
    const nr = ++lauf;
    if (ruhig()) return Promise.resolve(schritt(1));
    return new Promise<void>((fertig) => {
      const beginn = performance.now();
      const bei = (jetzt: number) => {
        if (nr !== lauf) return fertig();
        const s = Math.min(1, (jetzt - beginn) / ms);
        schritt(s);
        if (s < 1) requestAnimationFrame(bei);
        else fertig();
      };
      requestAnimationFrame(bei);
    });
  }

  function zeichnen() {
    f1 = 0;
    f2 = 0;
    tween(5200, (s) => {
      f1 = Math.min(3, s * 6);
      f2 = Math.max(0, s * 6 - 3);
    });
  }

  function wechseln(neu: Art) {
    const vorher = art;
    art = neu;
    f1 = f2 = 3;
    if (neu === 'knick') {
      lauf++;
      t = 0;
      a = 2;
      b = -2;
      return;
    }
    if (vorher === 'knick') {
      a = 2;
      b = 1;
      t = 0;
    }
    const von = t, nach = neu === 'horizont' ? 1 : 0;
    tween(1400, (s) => {
      const e = s < 0.5 ? 4 * s ** 3 : 1 - (-2 * s + 2) ** 3 / 2;
      t = von + (nach - von) * e;
    });
  }

  onMount(zeichnen);

  const text = $derived(
    gleich
      ? `${zahl(a)} + ${inKlammern(b)} = ${zahl(summe1)} ${wort('und', 'and')} ${zahl(b)} + ${inKlammern(a)} = ${zahl(summe2)}. ${wort('Beide Zeichnungen treffen sich.', 'Both drawings meet.')}`
      : `${zahl(a)} + ${inKlammern(b)} = ${zahl(summe1)}, ${wort('aber', 'but')} ${zahl(b)} + ${inKlammern(a)} = ${zahl(summe2)}. ${wort('Hier darf man nicht tauschen.', 'You can’t swap them here.')}`
  );

  const punkteOben = $derived(t > 0.97 ? [[0, -a, c], [0, -b, c], [0, 0, 1], [0, 1, 0]].map((p) => bild(p as V)) : []);
  const striche = $derived(art === 'knick' ? [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5] : [0, 1, 2, 3, 4, 5, 6, 7, 8]);
  const schrift = $derived(Math.max(0, 1 - Math.abs(a - b) * 4));
</script>

<div class="wahl">
  <fieldset>
    <legend>{wort('Zeichenfläche', 'Drawing surface')}</legend>
    {#each arten as [k, n]}
      <label><input type="radio" name="flaeche" value={k} checked={art === k} onchange={() => wechseln(k)} /><span>{n}</span></label>
    {/each}
  </fieldset>
  <label class="regler a"><b>a = {zahl(a)}</b><input type="range" min={unten} max={oben} step="0.5" bind:value={a} aria-label={wort('Zahl a', 'Number a')} /></label>
  <label class="regler b"><b>b = {zahl(b)}</b><input type="range" min={unten} max={oben} step="0.5" bind:value={b} aria-label={wort('Zahl b', 'Number b')} /></label>
  <button class="knopf" type="button" onclick={zeichnen}>{wort('Nochmal zeichnen', 'Draw it again')}</button>
</div>

<div class="blatt">
  <svg viewBox="0 0 900 500" role="img" aria-label={`${wort('Lineal-Konstruktion.', 'Ruler construction.')} ${text}`}>
    {#if art !== 'horizont'}
      <g class="gitter" opacity={1 - t}>
        {#each striche as x}<path d="M{bild(P(x, 0))[0]} 0 V500" />{/each}
        {#each [-2, -1, 1, 2, 3] as y}<path d="M0 {bild(P(0, y))[1]} H900" />{/each}
      </g>
    {/if}
    {#if t > 0}<path class="achse" opacity={t} d="M0 70 H900" /><text class="klein" opacity={t} x="16" y="54">{wort('Horizont', 'Horizon')}</text>{/if}

    <g class="fest">
      {#each [[P(-6, 0), 0], [P(-6, c), c]] as [, y]}
        {@const links = bild(P(art === 'knick' ? -7 : -0.9, y as number))}
        {@const rechts = bild(mische(P(9.4, y as number), [0, 1, 0], t))}
        <path class:hilfe={y !== 0} d="M{links} L{rechts}" />
      {/each}
      <polyline points={gerade(0, 0).map(String).join(' ')} />
      {#if art === 'knick'}<path d="M450 20 V490" />{/if}
    </g>

    {#each striche as x}
      {@const p = bild(P(x, 0))}
      {#if t < 0.02 && x !== a && x !== b && Math.abs(x - summe1) > 0.3 && Math.abs(x - summe2) > 0.3}<text class="klein" x={p[0]} y={p[1] + 28} text-anchor="middle">{zahl(x)}</text>{/if}
    {/each}

    {#each [[eins, f1, 'blau'], [zwei, f2, 'rot']] as [z, f, farbe]}
      <g class={farbe as string}>
        {#each z as [number, number][][] as zug, i}
          <polyline class:fett={i === 2} points={teil(zug, (f as number) - i)} />
        {/each}
      </g>
    {/each}

    {#each punkteOben as p}<circle class="fern" cx={p[0]} cy={p[1]} r="7" />{/each}

    {#each [P(0, 0), P(0, c), P(a, c), P(b, c)] as q}{@const p = bild(q)}<circle cx={p[0]} cy={p[1]} r="5" />{/each}
    {#each [[a, 'a', 'blau'], [b, 'b', 'rot']] as [x, n, farbe], i}
      {@const p = bild(P(x as number, 0))}
      <g class={`marke ${farbe}`}><circle cx={p[0]} cy={p[1]} r="8" /><text x={p[0] + (i ? 14 : -14) * schrift + (t > 0.5 ? 14 : 0)} y={p[1] + 36} text-anchor="middle">{n}</text></g>
    {/each}
    {#if f1 >= 3}
      {@const p = bild(P(summe1, 0))}
      <g class="summe"><circle class:blau={!gleich} cx={p[0]} cy={p[1]} r="11" /><text class:blau={!gleich} x={p[0] + (t > 0.5 ? 20 : gleich ? 0 : summe1 < summe2 ? 14 : -14)} y={p[1] + (gleich ? 40 : 84)} text-anchor={gleich ? 'middle' : summe1 < summe2 ? 'end' : 'start'}>{gleich ? zahl(summe1) : 'a + b'}</text></g>
    {/if}
    {#if f2 >= 3 && !gleich}
      {@const p = bild(P(summe2, 0))}
      <g class="summe"><circle class="rot" cx={p[0]} cy={p[1]} r="11" /><text class="rot" x={p[0] + (summe1 < summe2 ? -14 : 14)} y={p[1] + 84} text-anchor={summe1 < summe2 ? 'start' : 'end'}>b + a</text></g>
    {/if}
  </svg>
</div>
<p class="kasten lage" aria-live="polite">{text}</p>

<style>
  .wahl { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 16px 32px; margin-bottom: 20px; }
  fieldset { display: flex; flex-wrap: wrap; margin: 0; padding: 0; border: 0; min-width: 0; }
  legend { padding: 0 0 4px; font-weight: 600; }
  fieldset label { position: relative; margin-left: -3px; }
  fieldset label:first-of-type { margin-left: 0; }
  fieldset input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
  fieldset span { display: block; padding: 8px 14px; border: var(--linie) solid var(--tinte); background: #fff; font-size: 17px; line-height: 26px; transition: background-color 140ms var(--kurve); }
  fieldset input:hover + span { background: var(--salbei); }
  fieldset input:checked + span { background: var(--gelb); font-weight: 600; }
  fieldset input:focus-visible + span { outline: 3px solid var(--meer); outline-offset: 2px; position: relative; z-index: 1; }
  .regler { flex: 1 1 150px; max-width: 220px; }
  .regler b { display: block; font-weight: 600; font-variant-numeric: tabular-nums; }
  .regler input { display: block; width: 100%; height: 48px; margin: 0; cursor: pointer; }
  .a { color: var(--meer); accent-color: var(--meer); }
  .b { color: var(--himbeere); accent-color: var(--himbeere); }
  .a input { accent-color: var(--meer); }
  .b input { accent-color: var(--himbeere); }

  .blatt { border: var(--linie) solid var(--tinte); background: #fff; }
  svg { display: block; width: 100%; height: auto; overflow: hidden; }
  path, polyline { fill: none; stroke-linecap: round; stroke-linejoin: round; }
  .gitter path { stroke: #dfe5cf; stroke-width: 2; }
  .achse, .fest path, .fest polyline { stroke: var(--tinte); stroke-width: 3; }
  .fest .hilfe { stroke-dasharray: 2 9; }
  .blau polyline { stroke: var(--meer); stroke-width: 3; stroke-dasharray: 11 9; }
  .rot polyline { stroke: var(--himbeere); stroke-width: 3; stroke-dasharray: 11 9; }
  polyline.fett { stroke-width: 7; stroke-dasharray: none; }
  circle { fill: var(--tinte); }
  .fern { fill: #fff; stroke: var(--tinte); stroke-width: 3; }
  .marke.blau circle, circle.blau { fill: var(--meer); }
  .marke.rot circle, circle.rot { fill: var(--himbeere); }
  .summe circle { stroke: var(--tinte); stroke-width: 3; }
  .summe circle:not(.blau, .rot) { fill: var(--gelb); }
  text { font: 900 30px var(--titel); fill: var(--tinte); paint-order: stroke; stroke: #fff; stroke-width: 6px; stroke-linejoin: round; }
  .marke.blau text, text.blau { fill: var(--meer); }
  .marke.rot text, text.rot { fill: var(--himbeere); }
  .klein { font: 400 22px var(--titel); fill: var(--tinte-2); }
  .lage { position: relative; display: block; width: fit-content; max-width: calc(100% - 32px); margin: -22px auto 0; text-align: center; font-variant-numeric: tabular-nums; }
  @media (max-width: 899px) {
    fieldset { width: 100%; }
    fieldset label { flex: 1 1 auto; text-align: center; }
    fieldset span { padding-inline: 4px; font-size: 16px; }
    .wahl { gap: 12px 24px; }
    .regler { flex: 1 1 120px; max-width: none; }
    .klein { font-size: 30px; }
    text { font-size: 44px; }
  }
</style>

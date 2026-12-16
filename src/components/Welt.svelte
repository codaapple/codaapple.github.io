<script lang="ts">
  // Hintergründe der Stil-Demo: je Farbwelt eine gemalte, eine gekritzelte und eine leuchtende Fassung
  let { stil, welt }: { stil: string; welt: string } = $props();

  // Feste Zufallswerte, damit Server und Browser dasselbe zeichnen
  const z = (i: number, m: number) => (((Math.sin(i * 127.1 + m * 31.7) * 43758.5453) % 1) + 1) % 1;
  const streu = (n: number, m: number) =>
    Array.from({ length: n }, (_, i) => ({ x: z(i, m) * 1200, y: z(i, m + 1) * 640, r: z(i, m + 2), t: z(i, m + 3) * 8 }));

  const halme = Array.from({ length: 90 }, (_, i) => ({ x: i * 13.6 + z(i, 4) * 8, h: 60 + z(i, 5) * 110, b: (z(i, 6) - 0.5) * 40 }));
  const blume = 'M0 0 C-4 -30 4 -60 0 -92 M0 -40 C-16 -44 -26 -56 -28 -68 C-14 -66 -4 -56 0 -40 M0 -92 m-9 0 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 M-8 -98 C-26 -122 -2 -132 0 -102 C4 -132 28 -120 8 -98 C34 -104 34 -78 9 -88 C22 -66 -2 -60 0 -82 C-6 -60 -28 -70 -9 -88 C-34 -80 -32 -106 -8 -98';
  const fisch = 'M0 0 C20 -24 60 -24 84 0 C60 24 20 24 0 0 M84 0 L108 -18 L104 0 L108 18 Z M20 -5 a3 3 0 1 0 .1 0 M38 -14 C46 -6 46 6 38 14';
  const farn = (n: number) => {
    let d = 'M0 0 L0 -150';
    for (let i = 1; i < n; i++) {
      const y = -i * (150 / n), l = 46 * (1 - i / n) + 6;
      d += ` M0 ${y} L${l} ${y - l * 0.7} M0 ${y} L${-l} ${y - l * 0.7}`;
    }
    return d;
  };
</script>

<svg class="welt {stil}" viewBox="0 0 1200 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  {#if stil === 'notizbuch'}
    <g class="stift">
      {#if welt === 'fruehling'}
        {#each [640, 730, 806, 900, 986, 1084, 1160] as x, i}
          <path pathLength="1" style="--d:{i * 0.7}s" transform="translate({x} {630 - (i % 3) * 14}) scale({1.1 + (i % 3) * 0.3})" d={blume} />
        {/each}
      {:else if welt === 'sommer'}
        <path pathLength="1" style="--d:0s" d="M560 560 C590 535 620 535 650 560 S710 585 740 560 S800 535 830 560 S890 585 920 560 S980 535 1010 560 S1070 585 1100 560 S1160 535 1190 560" />
        <path pathLength="1" style="--d:1s" d="M600 605 C630 580 660 580 690 605 S750 630 780 605 S840 580 870 605 S930 630 960 605 S1020 580 1050 605 S1110 630 1140 605" />
        <path pathLength="1" style="--d:1.6s" d="M810 530 C840 560 960 560 1000 528 L810 530 M900 528 L900 350 M908 360 C970 400 990 450 988 505 L908 508 Z M892 380 C850 420 834 460 830 505 L892 508 Z M900 350 L926 342 L900 334 Z" />
        <path pathLength="1" style="--d:2.6s" transform="translate(1040 420)" d={fisch} />
        <path pathLength="1" style="--d:3.2s" transform="translate(610 470) scale(.8)" d={fisch} />
      {:else if welt === 'winter'}
        <path pathLength="1" style="--d:0s" d="M560 606 C700 580 860 612 1000 594 S1150 604 1200 590" />
        <path pathLength="1" style="--d:.6s" d="M900 600 C820 600 810 490 900 488 C990 490 980 600 900 600" />
        <path pathLength="1" style="--d:1.2s" d="M900 490 C844 488 842 404 900 402 C958 404 956 488 900 490" />
        <path pathLength="1" style="--d:1.8s" d="M900 404 C862 402 862 340 900 338 C938 340 938 402 900 404 M888 364 a3 3 0 1 0 .1 0 M912 364 a3 3 0 1 0 .1 0 M900 374 L930 382 L900 384 M884 390 C892 397 908 397 916 390" />
        <path pathLength="1" style="--d:2.6s" d="M862 342 L938 338 M876 340 L874 296 L924 293 L926 338 M846 440 L786 400 M800 410 L792 390 M954 440 L1012 408 M1000 415 L1012 394" />
        {#each [[640, 180], [1080, 240], [1150, 420], [700, 420], [1010, 130]] as [x, y], i}
          <path pathLength="1" style="--d:{1 + i * 0.5}s" transform="translate({x} {y})" d="M0 -24 V24 M-21 -12 L21 12 M-21 12 L21 -12 M-6 -20 L0 -14 L6 -20 M-6 20 L0 14 L6 20" />
        {/each}
      {:else}
        <path pathLength="1" style="--d:0s" d="M1060 90 C990 110 980 220 1060 250 C1010 200 1010 140 1060 90" />
        <path pathLength="1" style="--d:.8s" d="M640 470 L730 430 L800 460 L880 420 L990 440 L1010 530 L890 520 L880 420" />
        {#each [[640, 470], [730, 430], [800, 460], [880, 420], [990, 440], [1010, 530], [890, 520], [700, 150], [860, 240], [1140, 340], [1120, 560]] as [x, y], i}
          <path pathLength="1" style="--d:{i * 0.3}s" transform="translate({x} {y})" d="M0 -13 L4 -4 L13 -3 L6 4 L8 13 L0 8 L-8 13 L-6 4 L-13 -3 L-4 -4 Z" />
        {/each}
        <path pathLength="1" style="--d:3s" d="M960 60 L760 190 M930 92 L800 178 M985 70 L850 134" />
      {/if}
    </g>
  {:else if welt === 'nacht'}
    {#each streu(90, 11) as s}<circle class="funkel" cx={s.x} cy={s.y} r={0.8 + s.r * 1.8} fill="#e8ebff" style="--d:{-s.t}s" />{/each}
    {#each [[1150, 40, 0], [820, 10, 3.4], [1260, 220, 6.2]] as [x, y, d]}
      <g transform="translate({x} {y}) rotate(152)"><g class="schnuppe" style="--d:{d}s"><path d="M0 0 L-150 -2.5 L-150 2.5 Z" fill="#cdd4ff" opacity=".55" transform="scale(1 1)" /><circle r="3.4" fill="#fff" /></g></g>
    {/each}
  {:else if stil === 'klassisch'}
    {#if welt === 'fruehling'}
      {#each streu(26, 21) as s, i}
        <g class="fall" style="--x:{s.x}px;--d:{-s.t * 2}s;--t:{13 + s.r * 8}s"><path d="M0 0 C10 -14 26 -12 28 2 C20 14 6 12 0 0" fill={i % 3 ? '#f0a9bd' : '#9cc489'} opacity=".85" transform="scale({0.7 + s.r * 0.7})" /></g>
      {/each}
    {:else if welt === 'sommer'}
      {#each [['#bfe3ea', 470, 11], ['#8fcbd8', 520, 8], ['#4fa5b8', 574, 6]] as [f, y, t]}
        <path class="welle" style="--t:{t}s" fill={f} d="M-200 {y} C-150 {Number(y) - 30} -50 {Number(y) - 30} 0 {y} S150 {Number(y) + 30} 200 {y} S350 {Number(y) - 30} 400 {y} S550 {Number(y) + 30} 600 {y} S750 {Number(y) - 30} 800 {y} S950 {Number(y) + 30} 1000 {y} S1150 {Number(y) - 30} 1200 {y} S1350 {Number(y) + 30} 1400 {y} S1550 {Number(y) - 30} 1600 {y} V700 H-200 Z" />
      {/each}
    {:else}
      {#each streu(60, 41) as s}<g class="fall" style="--x:{s.x}px;--d:{-s.t * 2.4}s;--t:{12 + s.r * 10}s"><circle r={2 + s.r * 5} fill="#a9c2e6" opacity=".8" /></g>{/each}
      <path d="M0 600 C260 540 480 620 720 580 S1080 560 1200 596 V640 H0 Z" fill="#dbe6f5" />
    {/if}
  {:else if welt === 'fruehling'}
    {#each halme as h, i}<path class="halm" style="--d:{-(i % 9) * 0.6}s" d="M{h.x} 644 Q{h.x + h.b * 0.3} {644 - h.h * 0.6} {h.x + h.b} {644 - h.h} Q{h.x + h.b * 0.5 + 6} {644 - h.h * 0.5} {h.x + 8} 644 Z" fill={i % 2 ? '#12351f' : '#1c4a2a'} />{/each}
    {#each streu(22, 51) as s}<g class="gluehen" style="--d:{-s.t}s"><circle cx={s.x} cy={260 + s.y * 0.55} r={7 + s.r * 5} fill="#e8ff8a" opacity=".2" /><circle cx={s.x} cy={260 + s.y * 0.55} r={2 + s.r * 1.6} fill="#f6ffc0" /></g>{/each}
  {:else if welt === 'sommer'}
    {#each [[420, 70, 120], [620, 110, 60], [830, 60, 10], [980, 130, -60]] as [x, b, k], i}<path class="strahl" style="--d:{-i * 1.7}s" d="M{x} -10 h{b} l{k * -1 + 60} 660 h{-b * 2.4} Z" fill="#9fe6ff" />{/each}
    {#each [[760, 430, 1], [980, 330, 0.7], [1080, 500, 1.2]] as [x, y, s], i}<g class="schwimmt" style="--d:{-i * 4}s"><path transform="translate({x} {y}) scale({s})" d="M0 0 C20 -22 60 -22 84 0 L110 -18 L104 0 L110 18 L84 0 C60 22 20 22 0 0" fill="#032033" opacity=".7" /></g>{/each}
    {#each streu(18, 61) as s}<circle class="steigt" style="--d:{-s.t * 1.5}s" cx={500 + s.x * 0.6} cy="650" r={2 + s.r * 5} fill="none" stroke="#bff0ff" stroke-opacity=".6" />{/each}
  {:else}
    {#each [[1200, 640, -42, 2.1], [1040, 650, -14, 1.7], [880, 650, 8, 1.3], [1210, 380, -78, 1.6], [1205, 60, -118, 1.5], [700, 650, -6, 0.9]] as [x, y, r, s], i}
      <path class="eis" pathLength="1" style="--d:{i * 0.35}s" transform="translate({x} {y}) rotate({r}) scale({s})" d={farn(12)} />
    {/each}
  {/if}
</svg>

<style>
  .welt { position: absolute; inset: 0; width: 100%; height: 100%; }
  .stift path { fill: none; stroke: var(--s-akzent); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1 1; vector-effect: non-scaling-stroke; animation: kritzeln 16s var(--d) linear infinite both; }
  /* zeichnen, stehen lassen, wegradieren */
  @keyframes kritzeln { 0% { stroke-dashoffset: 1; } 18%, 74% { stroke-dashoffset: 0; } 92%, 100% { stroke-dashoffset: -1; } }
  .funkel { animation: funkeln 4s var(--d) ease-in-out infinite alternate; }
  @keyframes funkeln { from { opacity: 0.25; } to { opacity: 1; } }
  .schnuppe { animation: schnuppe 9s var(--d) linear infinite both; }
  @keyframes schnuppe { 0% { transform: translateX(0); opacity: 0; } 2% { opacity: 1; } 11% { transform: translateX(760px); opacity: 0; } 100% { transform: translateX(760px); opacity: 0; } }
  .fall { animation: fallen var(--t) var(--d) linear infinite; }
  @keyframes fallen { from { transform: translate(var(--x), -40px) rotate(0); } to { transform: translate(calc(var(--x) - 90px), 680px) rotate(300deg); } }
  .welle { animation: welle var(--t) linear infinite; }
  @keyframes welle { to { transform: translateX(-400px); } }
  .halm { transform-box: fill-box; transform-origin: 50% 100%; animation: wiegen 5s var(--d) ease-in-out infinite alternate; }
  @keyframes wiegen { from { transform: skewX(-5deg); } to { transform: skewX(6deg); } }
  .gluehen { animation: gluehen 6s var(--d) ease-in-out infinite alternate; }
  @keyframes gluehen { from { opacity: 0.1; transform: translate(0, 0); } to { opacity: 1; transform: translate(26px, -30px); } }
  .strahl { animation: strahl 7s var(--d) ease-in-out infinite alternate; }
  @keyframes strahl { from { opacity: 0.05; } to { opacity: 0.2; } }
  .schwimmt { animation: schwimmen 26s var(--d) linear infinite; }
  @keyframes schwimmen { from { transform: translateX(560px); } to { transform: translateX(-1250px); } }
  .steigt { animation: steigen 12s var(--d) linear infinite; }
  @keyframes steigen { to { transform: translateY(-700px); } }
  .eis { fill: none; stroke: #d7ebff; stroke-opacity: 0.6; stroke-width: 1.6; stroke-linecap: round; stroke-dasharray: 1; animation: wachsen 3s var(--d) ease-out both; }
  @keyframes wachsen { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
  @media (max-width: 899px) { .notizbuch { inset: auto 0 0; height: 300px; } }
  @media (prefers-reduced-motion: reduce) {
    .stift path, .eis { animation: none; stroke-dasharray: none; }
    .fall { animation-play-state: paused; animation-duration: var(--t) !important; }
    .funkel, .schnuppe, .welle, .halm, .gluehen, .strahl, .schwimmt, .steigt { animation: none; }
    .schnuppe { opacity: 0; }
    .strahl { opacity: 0.12; }
  }
</style>

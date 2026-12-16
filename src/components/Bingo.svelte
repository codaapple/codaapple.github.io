<script lang="ts">
  import { onMount } from 'svelte';

  let { sprache = 'de' }: { sprache?: 'de' | 'en' } = $props();
  const t = (de: string, en: string) => (sprache === 'en' ? en : de);

  const felder = [
    'Game Jam', t('Drei Bücher', 'Three books'), t('Neues Rezept', 'New recipe'),
    t('Tasse töpfern', 'Make a mug'), t('Frei', 'Free'), t('Ins Museum', 'Go to a museum'),
    t('Auf einen Berg', 'Climb a mountain'), t('Brief schreiben', 'Write a letter'), t('Konzert', 'Concert'),
  ];
  const reihen = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  const posen = ['sitzt', 'liegt', 'schlaeft'] as const;
  const sprueche = [
    t('Miau.', 'Meow.'), t('Noch eins.', 'One more.'), t('Ich habe das genau gesehen.', 'I saw that.'),
    t('Gibt es dafür Futter?', 'Do I get food for this?'), t('Weiter so, ich schaue zu.', 'Keep going, I’ll watch.'),
  ];

  let an = $state(felder.map((_, i) => i === 4));
  let pose = $state<(typeof posen)[number]>('sitzt');
  let spruch = $state(t('Tipp auf ein Feld.', 'Tap a square.'));
  let blinzelt = $state(false);
  let nr = 0;

  const zu = $derived(blinzelt || pose === 'schlaeft');
  const volle = (f: boolean[]) => reihen.filter((r) => r.every((i) => f[i])).length;

  function neuePose() {
    const andere = posen.filter((p) => p !== pose);
    pose = andere[nr % andere.length];
  }
  function tippen(i: number) {
    if (i === 4) return;
    const vorher = volle(an);
    an[i] = !an[i];
    nr++;
    spruch = volle(an) > vorher ? 'Bingo!' : an[i] ? sprueche[nr % sprueche.length] : t('Doch nicht?', 'Changed your mind?');
    neuePose();
  }
  function streicheln() {
    nr++;
    spruch = [t('Schnurr.', 'Purr.'), t('Genau da.', 'Right there.'), t('Ich war gerade beschäftigt.', 'I was busy just now.')][nr % 3];
    neuePose();
  }

  onMount(() => {
    const t = setInterval(() => { blinzelt = true; setTimeout(() => (blinzelt = false), 160); }, 3800);
    return () => clearInterval(t);
  });
</script>

{#snippet kopf(x: number, y: number, dreh: number)}
  <g transform="translate({x} {y}) rotate({dreh})">
    <path d="M-27 -8 L-25 -35 L-8 -23 Z M27 -8 L25 -35 L8 -23 Z" fill="#fff" />
    <path d="M-22 -14 L-21 -27 L-12 -21 Z M22 -14 L21 -27 L12 -21 Z" fill="#f6b9c6" stroke="none" />
    <ellipse rx="31" ry="25" fill="#fff" />
    {#if zu}
      <path d="M-17 0 q5 5 10 0 M7 0 q5 5 10 0" fill="none" />
    {:else}
      <g stroke="none"><circle cx="-12" cy="0" r="4.6" fill="#21100f" /><circle cx="12" cy="0" r="4.6" fill="#21100f" /><circle cx="-10.4" cy="-1.8" r="1.6" fill="#fff" /><circle cx="13.6" cy="-1.8" r="1.6" fill="#fff" /></g>
    {/if}
    <g stroke="none" fill="#f6b9c6"><ellipse cx="-20" cy="8" rx="5" ry="3" /><ellipse cx="20" cy="8" rx="5" ry="3" /><path d="M-3 6 H3 L0 9 Z" fill="#c8607a" /></g>
    <path d="M0 9 q-4 5 -8 1 M0 9 q4 5 8 1 M-28 5 l-13 -2 M-28 10 l-12 3 M28 5 l13 -2 M28 10 l12 3" fill="none" stroke-width="1.6" />
  </g>
{/snippet}

<div class="spiel">
  <div class="brett" role="group" aria-label={t('Bingo-Felder', 'Bingo squares')}>
    {#each felder as f, i}
      <button type="button" aria-pressed={an[i]} disabled={i === 4} onclick={() => tippen(i)}>{f}</button>
    {/each}
  </div>
  <div class="unten">
    <button class="katze" type="button" onclick={streicheln} aria-label={t('Katze streicheln', 'Pet the cat')}>
      <svg viewBox="0 0 180 130" stroke="#21100f" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
        {#if pose === 'sitzt'}
          <path d="M122 112 C160 112 164 78 146 72 C138 70 136 80 142 84 C146 92 138 100 118 98 Z" fill="#fff" />
          <path d="M60 118 C52 84 66 62 90 62 C114 62 128 84 120 118 Z" fill="#fff" />
          <path d="M76 118 v-18 M104 118 v-18 M70 118 h16 M94 118 h16" fill="none" />
          {@render kopf(90, 42, 0)}
        {:else if pose === 'liegt'}
          <path d="M140 108 C172 106 172 74 156 74 C148 75 150 84 154 88 C154 96 146 98 134 96 Z" fill="#fff" />
          <path d="M34 118 C30 92 60 76 96 76 C134 76 152 94 146 118 Z" fill="#fff" />
          <path d="M36 118 C28 118 26 108 36 108 L64 108 M60 118 C52 118 52 109 60 108" fill="#fff" />
          {@render kopf(62, 72, -4)}
        {:else}
          <path d="M28 118 C18 84 54 70 96 70 C142 70 162 92 152 118 Z" fill="#fff" />
          <path d="M150 112 C150 124 96 124 74 118 C66 115 70 106 80 108 C104 112 130 108 140 98" fill="#fff" />
          {@render kopf(58, 94, 10)}
          <g class="zzz" stroke="none" fill="#21100f"><text x="98" y="54" font-size="17">z</text><text x="112" y="38" font-size="22">z</text><text x="130" y="20" font-size="27">z</text></g>
        {/if}
      </svg>
    </button>
    <p class="spruch" aria-live="polite">{spruch}</p>
  </div>
</div>

<style>
  .spiel { display: flex; flex-direction: column; height: 100%; padding: 24px 24px 0; }
  .brett { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .brett button { min-height: 72px; padding: 6px; border: var(--linie) solid var(--tinte); background: #fff; color: var(--tinte); font: 400 19px/22px var(--titel); cursor: pointer; transition: background-color 140ms var(--kurve); hyphens: auto; }
  .brett button[aria-pressed='false']:hover { background: var(--salbei); }
  .brett button[aria-pressed='true'] { background: var(--gelb); }
  .brett button:disabled { cursor: default; }
  .unten { display: flex; align-items: flex-end; margin-top: auto; padding-top: 16px; }
  .katze { flex: none; width: 200px; padding: 0; border: 0; background: none; cursor: pointer; }
  .katze svg { display: block; width: 100%; margin-bottom: -12px; }
  .zzz text { font-family: var(--titel); }
  .spruch { position: relative; margin: 0 0 72px 4px; padding: 8px 14px; background: #fff; border: var(--linie) solid var(--tinte); border-radius: 18px 18px 18px 0; font: 400 20px/24px var(--titel); }
  @media (max-width: 499px) { .spiel { padding: 16px 16px 0; } .katze { width: 148px; } .spruch { margin-bottom: 48px; font-size: 18px; } .brett button { font-size: 17px; } }
</style>

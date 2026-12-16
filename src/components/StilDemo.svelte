<script lang="ts">
  import '@fontsource-variable/fraunces';
  import '@fontsource-variable/figtree';
  import '@fontsource-variable/caveat';
  import '@fontsource-variable/manrope';
  import Welt from './Welt.svelte';

  let { sprache = 'de' }: { sprache?: 'de' | 'en' } = $props();
  const t = (de: string, en: string) => (sprache === 'en' ? en : de);

  const stile = [['klassisch', t('Klassisch', 'Classic')], ['notizbuch', t('Notizbuch', 'Notebook')], ['nachtglas', t('Nachtglas', 'Night Glass')]];
  const welten = [['fruehling', t('Frühling', 'Spring')], ['sommer', t('Sommer', 'Summer')], ['winter', 'Winter'], ['nacht', t('Nachthimmel', 'Night sky')]];

  let stil = $state('notizbuch');
  let welt = $state('sommer');
  let todos = $state([
    { t: t('Ton für die Teekanne kaufen', 'Buy clay for the teapot'), ok: true },
    { t: t('Kapitel 3 korrigieren', 'Revise chapter 3'), ok: false },
    { t: t('Bücher zurückbringen', 'Return the books'), ok: false },
  ]);
  const fertig = $derived(todos.filter((todo) => todo.ok).length);
</script>

<div class="wahl">
  <fieldset>
    <legend>{t('Stil', 'Style')}</legend>
    {#each stile as [k, n]}<label><input type="radio" name="stil" value={k} bind:group={stil} /><span>{n}</span></label>{/each}
  </fieldset>
  <fieldset>
    <legend>{t('Farbwelt', 'Colors')}</legend>
    {#each welten as [k, n]}<label><input type="radio" name="welt" value={k} bind:group={welt} /><span>{n}</span></label>{/each}
  </fieldset>
</div>

<div class="buehne {stil} {welt}">
  {#key stil + welt}<Welt {stil} {welt} />{/key}
  <div class="app">
    <p class="datum">{t('Guten Morgen, Zoe', 'Good morning, Zoe')}</p>
    <div class="karten">
      <section>
        <h3>{t('Heute', 'Today')}</h3>
        <ul>
          <li><span class="zeit">10:00</span>{t('Vorlesung', 'Lecture')}</li>
          <li><span class="zeit">14:30</span>{t('Keramikstudio', 'Pottery studio')}</li>
          <li><span class="zeit">19:00</span>{t('Filmabend', 'Movie night')}</li>
        </ul>
      </section>
      <section>
        <h3>To-dos <span class="zahl">{fertig} {t('von', 'of')} {todos.length}</span></h3>
        <ul>
          {#each todos as todo}<li><label class="todo"><input type="checkbox" bind:checked={todo.ok} /><span>{todo.t}</span></label></li>{/each}
        </ul>
      </section>
      <section>
        <h3>{t('Abendessen', 'Dinner')}</h3>
        <p>{t('Ofenkürbis mit Feta', 'Roasted squash with feta')}</p>
      </section>
      <section>
        <h3>{t('Liest gerade', 'Currently reading')}</h3>
        <p>{t('Kapitel 12 von 31', 'Chapter 12 of 31')}</p>
      </section>
    </div>
  </div>
</div>

<style>
  .wahl { display: flex; flex-wrap: wrap; gap: 16px 48px; margin-bottom: 20px; }
  fieldset { display: flex; flex-wrap: wrap; gap: 0; margin: 0; padding: 0; border: 0; min-width: 0; }
  legend { float: left; padding: 8px 16px 8px 0; font-weight: 600; }
  .wahl label { position: relative; margin-left: -3px; }
  .wahl input { position: absolute; inset: 0; opacity: 0; cursor: pointer; margin: 0; width: 100%; height: 100%; }
  .wahl span { display: block; padding: 6px 14px; border: var(--linie) solid var(--tinte); background: #fff; font-size: 17px; line-height: 26px; transition: background-color 140ms var(--kurve); }
  .wahl input:hover + span { background: var(--salbei); }
  .wahl input:checked + span { background: var(--gelb); font-weight: 600; }
  .wahl input:focus-visible + span { outline: 3px solid var(--meer); outline-offset: 2px; position: relative; z-index: 1; }

  .buehne { position: relative; overflow: hidden; border: var(--linie) solid var(--tinte); min-height: 600px; padding: 40px 48px; background: var(--s-grund); color: var(--s-text); font-family: var(--s-schrift); }
  .app { position: relative; max-width: 620px; }
  .datum { font-family: var(--s-titel); font-weight: var(--s-fett); font-size: var(--s-gross); line-height: 1.1; margin-bottom: 24px; }
  .karten { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .karten section { padding: 18px 20px; background: var(--s-karte); border: var(--s-rand); border-radius: var(--s-rund); box-shadow: var(--s-schatten); backdrop-filter: var(--s-filter, none); }
  h3 { font-family: var(--s-titel); font-weight: var(--s-fett); font-size: var(--s-mittel); line-height: 1.2; color: var(--s-akzent); margin-bottom: 8px; display: flex; justify-content: space-between; align-items: baseline; }
  .zahl { font: 400 15px/20px var(--s-schrift); color: var(--s-text); opacity: 0.8; }
  .karten li, .karten p { font-size: 17px; line-height: 32px; }
  .zeit { display: inline-block; width: 56px; font-variant-numeric: tabular-nums; opacity: 0.8; }
  .todo { display: flex; gap: 10px; align-items: baseline; line-height: 24px; padding-block: 4px; cursor: pointer; }
  .todo input { width: 18px; height: 18px; flex: none; margin: 0; accent-color: var(--s-akzent); transform: translateY(3px); }
  .todo input:checked + span { text-decoration: line-through; opacity: 0.75; }

  .klassisch { --s-schrift: 'Figtree Variable', sans-serif; --s-titel: 'Fraunces Variable', serif; --s-fett: 600; --s-gross: 40px; --s-mittel: 21px; --s-rund: 18px; --s-rand: 0 solid; --s-schatten: 0 1px 2px rgb(0 0 0 / 0.05), 0 6px 18px -8px rgb(0 0 0 / 0.14); --s-karte: #fff; --s-text: #26302b; }
  .klassisch.fruehling { --s-grund: #eff5ea; --s-akzent: #3f6e3d; }
  .klassisch.sommer { --s-grund: #eaf6f8; --s-akzent: #17697a; }
  .klassisch.winter { --s-grund: #eef3fa; --s-akzent: #345b98; }
  .klassisch.nacht { --s-grund: #0e1026; --s-karte: #1b1e3d; --s-text: #e6e8fb; --s-akzent: #b3bdff; }

  .notizbuch { --s-schrift: 'Figtree Variable', sans-serif; --s-titel: 'Caveat Variable', cursive; --s-fett: 700; --s-gross: 56px; --s-mittel: 29px; --s-rund: 3px; --s-rand: 0 solid; --s-schatten: 2px 4px 8px rgb(40 30 20 / 0.16); --s-karte: #fffef9; --s-text: #2d2b33; --zeile: rgb(70 100 150 / 0.16); --kante: rgb(210 80 90 / 0.4); padding-left: 96px;
    background: linear-gradient(90deg, transparent 63px, var(--kante) 63px 65px, transparent 65px), repeating-linear-gradient(transparent 0 31px, var(--zeile) 31px 32px), var(--s-grund); }
  .notizbuch section:nth-child(odd) { transform: rotate(-0.5deg); }
  .notizbuch section:nth-child(even) { transform: rotate(0.5deg); }
  .notizbuch.fruehling { --s-grund: #fafbf2; --s-akzent: #4a7a3a; }
  .notizbuch.sommer { --s-grund: #f6fafa; --s-akzent: #1f6f95; }
  .notizbuch.winter { --s-grund: #f7f8fc; --s-akzent: #47609c; }
  .notizbuch.nacht { --s-grund: #1d2033; --s-karte: #2a2e47; --s-text: #eceefa; --s-akzent: #ffe08a; --zeile: rgb(190 200 255 / 0.1); }

  .nachtglas { --s-schrift: 'Manrope Variable', sans-serif; --s-titel: 'Manrope Variable', sans-serif; --s-fett: 800; --s-gross: 38px; --s-mittel: 19px; --s-rund: 22px; --s-rand: 1px solid rgb(255 255 255 / 0.22); --s-schatten: 0 12px 32px -12px rgb(0 0 0 / 0.5); --s-karte: rgb(255 255 255 / 0.11); --s-filter: blur(14px); --s-text: #f4f8ff; }
  .nachtglas.fruehling { --s-grund: linear-gradient(#0b1f1c, #1b4030); --s-akzent: #d6f58a; }
  .nachtglas.sommer { --s-grund: linear-gradient(#0b6a8c, #04283f 75%); --s-akzent: #9beaff; }
  .nachtglas.winter { --s-grund: linear-gradient(#22375c, #47689a); --s-akzent: #d5eaff; }
  .nachtglas.nacht { --s-grund: linear-gradient(#070817, #231f52); --s-akzent: #c9c2ff; }

  @media (max-width: 899px) {
    .wahl { gap: 12px; }
    fieldset { width: 100%; }
    legend { float: none; padding: 0 0 4px; }
    .wahl label { flex: 1 1 auto; text-align: center; }
    .wahl label:first-of-type { margin-left: 0; }
    .wahl span { padding-inline: 6px; font-size: 16px; }
    .buehne { padding: 28px 16px 190px; min-height: 0; }
    .notizbuch { padding-left: 40px; background: linear-gradient(90deg, transparent 23px, var(--kante) 23px 25px, transparent 25px), repeating-linear-gradient(transparent 0 31px, var(--zeile) 31px 32px), var(--s-grund); }
    .datum { font-size: calc(var(--s-gross) * 0.72); margin-bottom: 16px; }
    .karten { grid-template-columns: 1fr; gap: 12px; }
    .karten section:nth-child(n + 3) { display: none; }
  }
</style>

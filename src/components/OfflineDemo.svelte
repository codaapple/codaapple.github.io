<script lang="ts">
  import { flip } from 'svelte/animate';
  import { crossfade, fade } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';

  type Eintrag = { id: number; text: string };

  const vorschlaege = ['Hefe', 'Zimt', 'Katzenfutter', 'Kaffee', 'Tomaten', 'Reis'];
  const schritt = 600;

  let naechste = 3;
  let online = $state(true);
  let eingabe = $state('');
  let liste = $state<Eintrag[]>([{ id: 1, text: 'Haferflocken' }, { id: 2, text: 'Äpfel' }]);
  let wartet = $state<Eintrag[]>([]);
  let datenbank = $state<Eintrag[]>([{ id: 1, text: 'Haferflocken' }, { id: 2, text: 'Äpfel' }]);
  let schickt = $state(false);

  const [raus, rein] = crossfade({ duration: 420, easing: cubicOut, fallback: (n) => fade(n, { duration: 200 }) });

  const lage = $derived(
    !online
      ? wartet.length === 0
        ? 'Kein Netz. Trag trotzdem etwas ein.'
        : `Kein Netz. ${wartet.length === 1 ? 'Ein Eintrag wartet' : `${wartet.length} Einträge warten`} auf dem Handy.`
      : schickt
        ? 'Das Netz ist wieder da, die App holt alles nach.'
        : 'Mit Netz landet jeder Eintrag sofort in der Datenbank.'
  );

  const warte = (ms: number) => new Promise((r) => setTimeout(r, ms));

  async function abspielen() {
    if (schickt) return;
    schickt = true;
    while (online && wartet.length > 0) {
      await warte(schritt);
      if (!online) break;
      const [erster, ...rest] = wartet;
      wartet = rest;
      datenbank = [...datenbank, erster].slice(-5);
    }
    schickt = false;
  }

  function eintragen(e: SubmitEvent) {
    e.preventDefault();
    const text = eingabe.trim() || vorschlaege[(naechste - 3) % vorschlaege.length];
    const neu = { id: naechste++, text };
    liste = [...liste, neu].slice(-5);
    eingabe = '';
    if (online && !schickt && wartet.length === 0) datenbank = [...datenbank, neu].slice(-5);
    else {
      wartet = [...wartet, neu];
      if (online) abspielen();
    }
  }

  function umschalten() {
    online = !online;
    if (online) abspielen();
  }
</script>

<div class="reihe streifen">
  <section class="panel" aria-label="Handy">
    <div class="in feld">
      <div class="oben">
        <h3>Handy</h3>
        <button class="schalter" role="switch" aria-checked={online} onclick={umschalten}>
          <span class="bahn"><span class="punkt"></span></span>Netz
        </button>
      </div>
      <ul>
        {#each liste as e (e.id)}
          <li animate:flip={{ duration: 200 }} in:fade={{ duration: 160 }}>
            {e.text}
            {#if wartet.some((w) => w.id === e.id)}<span class="status">wartet</span>{/if}
          </li>
        {/each}
      </ul>
      <form onsubmit={eintragen}>
        <label class="nur-vorlesen" for="demo-eingabe">Für die Einkaufsliste</label>
        <input id="demo-eingabe" bind:value={eingabe} maxlength="18" autocomplete="off" placeholder={vorschlaege[(naechste - 3) % vorschlaege.length]} />
        <button class="knopf voll" type="submit">Eintragen</button>
      </form>
    </div>
  </section>

  <section class="panel" aria-label="Warteschlange">
    <div class="in feld warte" class:aktiv={!online || wartet.length > 0}>
      <div class="oben"><h3>Warteschlange</h3></div>
      <ul>
        {#each wartet as e (e.id)}
          <li class="zettel" animate:flip={{ duration: 200 }} in:rein={{ key: e.id }} out:raus={{ key: e.id }}>{e.text}</li>
        {:else}
          <li class="leer">leer</li>
        {/each}
      </ul>
    </div>
  </section>

  <section class="panel" aria-label="Datenbank">
    <div class="in feld db">
      <div class="oben"><h3>Datenbank</h3></div>
      <ul>
        {#each datenbank as e (e.id)}
          <li class="zettel" animate:flip={{ duration: 200 }} in:rein={{ key: e.id }} out:raus={{ key: e.id }}>{e.text}</li>
        {/each}
      </ul>
    </div>
  </section>
</div>
<p class="kasten lage" aria-live="polite">{lage}</p>

<style>
  .streifen { grid-template-columns: minmax(0, 1fr); }
  .feld { padding: 20px 24px 64px; min-height: 384px; display: flex; flex-direction: column; }
  .warte { --flaeche: var(--papier); transition: background-color 200ms var(--kurve); }
  .warte.aktiv { --flaeche: var(--salbei); }
  .db { --flaeche: var(--himbeere); color: #fff; }
  .oben { display: flex; align-items: center; justify-content: space-between; min-height: 44px; margin-bottom: 12px; }
  ul { display: grid; gap: 8px; align-content: start; flex: 1; }
  li { display: flex; align-items: center; justify-content: space-between; min-height: 36px; }
  .status { font-size: 15px; color: var(--tinte-2); }
  .zettel { justify-content: flex-start; padding: 2px 12px; border: 2px solid var(--tinte); background: #fff; color: var(--tinte); }
  .leer { color: var(--tinte-2); }
  form { display: flex; gap: 8px; margin-top: 16px; }
  input { flex: 1; min-width: 0; height: 48px; padding: 0 12px; font: inherit; color: inherit; background: #fff; border: var(--linie) solid var(--tinte); border-radius: 0; }
  input::placeholder { color: #7d6a66; opacity: 1; }
  .schalter { display: inline-flex; align-items: center; gap: 10px; min-height: 44px; padding: 0; border: 0; background: none; color: inherit; font: 600 17px/24px var(--text); cursor: pointer; }
  .bahn { width: 52px; height: 28px; border: var(--linie) solid var(--tinte); border-radius: 14px; background: #fff; transition: background-color 160ms var(--kurve); }
  .punkt { display: block; width: 16px; height: 16px; margin: 3px; border-radius: 8px; background: var(--tinte); transition: transform 160ms var(--kurve); }
  [aria-checked='true'] .bahn { background: var(--gelb); }
  [aria-checked='true'] .punkt { transform: translateX(24px); }
  .lage { position: relative; display: block; width: fit-content; max-width: calc(100% - 32px); margin: -30px auto 0; text-align: center; }
  .nur-vorlesen { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  @media (min-width: 900px) {
    .streifen { grid-template-columns: 1.25fr 1fr 1fr; }
    .panel:not(:first-child) .feld { padding-left: 72px; }
    .panel:not(:last-child) .feld { padding-right: 72px; }
  }
  @media (max-width: 899px) {
    .feld { min-height: 0; padding: 12px 20px 24px; }
    .warte ul { min-height: 80px; }
    .db { padding-bottom: 48px; }
    .db ul { grid-template-columns: 1fr 1fr; }
  }
</style>

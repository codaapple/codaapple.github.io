# zoewelli.de

Meine Webseite, gebaut mit [Astro](https://astro.build) und ein paar Svelte-Komponenten.

## Lokal starten

Braucht Node 22.23.4 oder neuer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # Typen prüfen
npm run build    # fertige Seite in dist/
```

## Was steht wo

| Was | Datei |
| --- | --- |
| Mail, Links, Werdegang, Werkzeuge, gelber Kasten | `src/data/profil.ts` |
| Startseite | `src/pages/index.astro` |
| köpfchen | `src/pages/koepfchen.astro` |
| Screenshots von köpfchen | `src/assets/koepfchen/` (Platzhalter durch eigene Bilder ersetzen, Dateiname = Bildunterschrift) |
| Bubble Odysea | `src/pages/bubble-odysea.astro` |
| Bachelorarbeit | `src/pages/bachelorarbeit.astro`, Demo in `src/components/LinealDemo.svelte`, PDF in `public/` |
| Blogbeiträge | `src/content/blog/*.md` |
| Farben und Schriften | `src/styles/global.css` |
| Offline-Demo (Startseite) | `src/components/OfflineDemo.svelte` |
| Stil-Demo und ihre Hintergründe (köpfchen) | `src/components/StilDemo.svelte`, `src/components/Welt.svelte` |
| Bingo mit Katze (köpfchen) | `src/components/Bingo.svelte` |

## Neuer Blogbeitrag

Datei `src/content/blog/mein-titel.md` anlegen, sie erscheint unter `/blog/mein-titel/`:

```md
---
titel: "Mein Titel"
kurz: "Ein Satz für die Übersicht."
datum: 2027-01-15
bild: ../../assets/zoe/gotit.webp
---

Text in Markdown.
```

Mit der Zeile `entwurf: true` im Kopf ist ein Beitrag nur bei `npm run dev` zu sehen.

## Veröffentlichen

Jeder Push auf `main` baut die Seite und stellt sie online (`.github/workflows/deploy.yml`).

// Alles, was sich öfter ändert, steht hier. Nach dem Ändern: git push.

export const profil = {
  name: 'Zoe Wellershausen',
  mail: 'software@zoewelli.de',
  github: 'https://github.com/codaapple',
  // Gelber Kasten im Titelbild. Für alle Felder gilt: leer lassen = wird nicht angezeigt
  zurzeit: 'Frisch abgegeben: meine Bachelorarbeit',
  zurzeitLink: '/bachelorarbeit/',
  // Steht im gelben Kontaktfeld unten auf jeder Seite
  kontaktText:
    'Ich bin bei der Bundeswehr und gerade nicht auf Jobsuche. Über Post zu Game Jams, köpfchen oder meiner Bachelorarbeit freue ich mich trotzdem.',
  linkedin: '',
  // PDF in den Ordner public/ legen und hier '/lebenslauf.pdf' eintragen
  lebenslaufPdf: '',
};

export type Station = {
  was: string;
  wo: string;
  link?: string;
  // Zum Beispiel '2023 bis 2027'. Weglassen = wird nicht angezeigt
  zeitraum?: string;
  text: string;
};

export const werdegang: Station[] = [
  {
    was: 'Cybersecurity, Master of Science',
    wo: 'Universität der Bundeswehr München',
    link: 'https://www.unibw.de',
    zeitraum: 'geplant bis 2028',
    text: 'Der nächste Schritt nach dem Bachelor.',
  },
  {
    was: 'Informatik, Bachelor of Science',
    wo: 'Universität der Bundeswehr München',
    link: 'https://www.unibw.de',
    zeitraum: 'bis 2026',
    text: 'Meine Bachelorarbeit über das Addieren mit dem Lineal habe ich im Dezember 2026 abgegeben.',
  },
  {
    was: 'Ausbildung zum Offizier',
    wo: 'Offizierschule der Luftwaffe',
    zeitraum: 'September 2022 bis September 2023',
    text: 'Dort wurde ich zur Führungskraft der Bundeswehr ausgebildet.',
  },
];

export const werkzeuge: { was: string; wofuer: string }[] = [
  { was: 'SvelteKit, TypeScript, Tailwind', wofuer: 'Oberfläche und Server von köpfchen' },
  { was: 'PostgreSQL, Supabase', wofuer: 'Datenbank, Anmeldung und Zugriffsrechte von köpfchen' },
  { was: 'Claude API', wofuer: 'der Assistent in köpfchen' },
  { was: 'Godot, GDScript', wofuer: 'Bubble Odysea beim Global Game Jam' },
  { was: 'Astro, HTML, CSS', wofuer: 'diese Webseite' },
  { was: 'Scala', wofuer: 'meine erste Programmiersprache, im Studium' },
  { was: 'Java, Python, C, Ruby', wofuer: 'damit habe ich auch schon gearbeitet' },
  { was: 'Git, Linux', wofuer: 'alles davon' },
];

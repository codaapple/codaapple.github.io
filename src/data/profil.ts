// Alles, was sich öfter ändert, steht hier, immer auf Deutsch (de) und Englisch (en).
// Nach dem Ändern: git push.
import type { Text } from './sprache';

export const profil = {
  name: 'Zoe Wellershausen',
  mail: 'software@zoewelli.de',
  github: 'https://github.com/codaapple',
  // Gelber Kasten im Titelbild. Für alle Felder gilt: leer lassen = wird nicht angezeigt
  zurzeit: {
    de: 'Frisch abgegeben: meine Bachelorarbeit',
    en: 'Just handed in: my bachelor’s thesis',
  } as Text,
  zurzeitLink: '/bachelorarbeit/',
  // Steht im gelben Kontaktfeld unten auf jeder Seite
  kontaktText: {
    de: 'Ich bin bei der Bundeswehr und gerade nicht auf Jobsuche. Über Post zu Game Jams, köpfchen oder meiner Bachelorarbeit freue ich mich trotzdem.',
    en: 'I serve in the Bundeswehr, the German armed forces, and I’m not looking for a job right now. I’m still happy to get mail about game jams, köpfchen or my thesis.',
  } as Text,
  linkedin: '',
  // PDF in den Ordner public/ legen und hier '/lebenslauf.pdf' eintragen
  lebenslaufPdf: '',
};

export type Station = {
  was: Text;
  wo: Text;
  link?: string;
  // Weglassen = wird nicht angezeigt
  zeitraum?: Text;
  text: Text;
};

const uni: Text = { de: 'Universität der Bundeswehr München', en: 'University of the Bundeswehr Munich' };

export const werdegang: Station[] = [
  {
    was: { de: 'Cybersecurity, Master of Science', en: 'Cybersecurity, Master of Science' },
    wo: uni,
    link: 'https://www.unibw.de',
    zeitraum: { de: 'geplant bis 2028', en: 'planned until 2028' },
    text: { de: 'Der nächste Schritt nach dem Bachelor.', en: 'The next step after my bachelor’s degree.' },
  },
  {
    was: { de: 'Informatik, Bachelor of Science', en: 'Computer Science, Bachelor of Science' },
    wo: uni,
    link: 'https://www.unibw.de',
    zeitraum: { de: 'bis 2026', en: 'until 2026' },
    text: {
      de: 'Meine Bachelorarbeit über das Addieren mit dem Lineal habe ich im Dezember 2026 abgegeben.',
      en: 'I handed in my thesis about adding numbers with a ruler in December 2026.',
    },
  },
  {
    was: { de: 'Ausbildung zum Offizier', en: 'Officer training' },
    wo: { de: 'Offizierschule der Luftwaffe', en: 'German Air Force Officer School' },
    zeitraum: { de: 'September 2022 bis September 2023', en: 'September 2022 to September 2023' },
    text: {
      de: 'Dort wurde ich zur Führungskraft der Bundeswehr ausgebildet.',
      en: 'This is where I was trained for a leadership role in the Bundeswehr.',
    },
  },
];

export const werkzeuge: { was: string; wofuer: Text }[] = [
  { was: 'SvelteKit, TypeScript, Tailwind', wofuer: { de: 'Oberfläche und Server von köpfchen', en: 'interface and server of köpfchen' } },
  { was: 'PostgreSQL, Supabase', wofuer: { de: 'Datenbank, Anmeldung und Zugriffsrechte von köpfchen', en: 'database, login and access rights of köpfchen' } },
  { was: 'Claude API', wofuer: { de: 'der Assistent in köpfchen', en: 'the assistant in köpfchen' } },
  { was: 'Godot, GDScript', wofuer: { de: 'Bubble Odysea beim Global Game Jam', en: 'Bubble Odysea at the Global Game Jam' } },
  { was: 'Astro, HTML, CSS', wofuer: { de: 'diese Webseite', en: 'this website' } },
  { was: 'Scala', wofuer: { de: 'meine erste Programmiersprache, im Studium', en: 'my first programming language, at university' } },
  { was: 'Java, Python, C, Ruby', wofuer: { de: 'damit habe ich auch schon gearbeitet', en: 'I’ve worked with these too' } },
  { was: 'Git, Linux', wofuer: { de: 'alles davon', en: 'all of the above' } },
];

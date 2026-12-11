import { getCollection, type CollectionEntry } from 'astro:content';

type Ausgabe = CollectionEntry<'termine'>['data'];
export type Termin = Extract<Ausgabe, { status: 'fest' }>;
type Verschiebung = Extract<Ausgabe, { status: 'verschoben' }>;
const formatter = new Intl.DateTimeFormat('de-DE', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
});

export function zeitraum(termin: Termin) {
  return formatter.formatRange(new Date(termin.beginn), new Date(termin.ende));
}

export async function kalender() {
  const [akademien, ausgaben] = await Promise.all([getCollection('akademien'), getCollection('termine')]);
  const heute = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' }).format(new Date());
  const nachId = new Map(akademien.map(a => [a.id, a]));
  for (const { id, data } of ausgaben) {
    if (!nachId.has(data.akademie.id)) throw new Error(`${id}: Unbekannte Akademie ${data.akademie.id}`);
  }
  const feste = ausgaben.map(e => e.data).filter((e): e is Termin => e.status === 'fest');
  const termine = feste.filter(e => e.ende >= heute)
    .sort((a, b) => a.beginn.localeCompare(b.beginn))
    .map(termin => ({ termin, akademie: nachId.get(termin.akademie.id)! }));
  // Vergangene Ausgaben, die jüngste zuerst
  const vergangene = feste.filter(e => e.ende < heute)
    .sort((a, b) => b.beginn.localeCompare(a.beginn))
    .map(termin => ({ termin, akademie: nachId.get(termin.akademie.id)! }));
  const formate = akademien.sort((a, b) => a.data.name.localeCompare(b.data.name, 'de')).map(akademie => {
    const verschoben = ausgaben.map(e => e.data).filter((e): e is Verschiebung =>
      e.status === 'verschoben' && e.akademie.id === akademie.id && e.jahr >= Number(heute.slice(0, 4))
    );
    return {
      akademie, verschoben,
      geplant: termine.filter(e => e.akademie.id === akademie.id),
      vergangen: vergangene.filter(e => e.akademie.id === akademie.id),
    };
  });
  return { termine, vergangene, formate };
}

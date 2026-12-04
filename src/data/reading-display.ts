export const displayedCurrentReading = {
  title: 'Reina de sombras',
  author: 'Sarah J. Maas',
  updatedAt: '2026-08-27',
  updatedLabel: '27 de agosto de 2026',
  coverUrl: 'https://covers.openlibrary.org/b/isbn/9788410163744-L.jpg',
  coverAlt: 'Portada de Reina de sombras, de Sarah J. Maas'
} as const;

export const recentCoverByTitle: Record<string, { url: string; alt: string }> = {
  'Heredera De Fuego': {
    url: 'https://covers.openlibrary.org/b/isbn/9798890981561-L.jpg',
    alt: 'Portada de Heredera de fuego, de Sarah J. Maas'
  },
  'Crown of Midnight': {
    url: 'https://covers.openlibrary.org/b/isbn/9798890981554-L.jpg',
    alt: 'Portada de Crown of Midnight, de Sarah J. Maas'
  },
  'Trono De Cristal': {
    url: 'https://covers.openlibrary.org/b/isbn/9798890981547-L.jpg',
    alt: 'Portada de Trono de cristal, de Sarah J. Maas'
  },
  'Toda la verdad de mis mentiras': {
    url: 'https://covers.openlibrary.org/b/isbn/9788491291893-L.jpg',
    alt: 'Portada de Toda la verdad de mis mentiras, de Elísabet Benavent'
  },
  'Pissoteando mitos': {
    url: 'https://covers.openlibrary.org/b/isbn/9789878942872-L.jpg',
    alt: 'Portada de Pissoteando mitos, de Franco Pisso'
  }
};

export const visibleReadingLimit = 5 as const;

type ReadingLanguage = 'es' | 'en' | 'pt';
const readingLocales = { es: 'es-UY', en: 'en-US', pt: 'pt-BR' } as const;

export function formatReadingDate(value: string, lang: ReadingLanguage, monthStyle: 'short' | 'long' = 'long') {
  const [year, month, day] = value.split('-').map(Number);
  if (!year || !month || !day) return value;
  return new Intl.DateTimeFormat(readingLocales[lang], {
    day: 'numeric', month: monthStyle, year: 'numeric', timeZone: 'UTC'
  }).format(new Date(Date.UTC(year, month - 1, day, 12)));
}

export function readingUpdatedLabel(lang: ReadingLanguage) {
  const prefix = { es: 'actualizado el', en: 'updated', pt: 'atualizado em' }[lang];
  return prefix + ' ' + formatReadingDate(displayedCurrentReading.updatedAt, lang);
}

export function readingCoverAlt(lang: ReadingLanguage, title: string, author: string) {
  return lang === 'en' ? 'Cover of ' + title + ' by ' + author : lang === 'pt' ? 'Capa de ' + title + ', de ' + author : 'Portada de ' + title + ', de ' + author;
}

export const readingSnapshot = {
  exportedAt: '2026-08-22',
  confirmedFinished: { title: 'Imperio de tormentas', author: 'Sarah J. Maas', confirmedAt: '2026-09-08' }
} as const;

export function readingSnapshotCopy(lang: ReadingLanguage) {
  const book = readingSnapshot.confirmedFinished;
  const confirmed = formatReadingDate(book.confirmedAt, lang);
  const exported = formatReadingDate(readingSnapshot.exportedAt, lang);
  return {
    es: { heading: 'Registro de lectura', previous: 'último libro en curso registrado', latest: `Para el ${confirmed} ya había terminado ${book.title}. Lectura actual por confirmar.`, statistics: `Registro al ${exported}` },
    en: { heading: 'Reading record', previous: 'last recorded book in progress', latest: `I had finished ${book.title} by ${confirmed}. Current reading to be confirmed.`, statistics: `Record as of ${exported}` },
    pt: { heading: 'Registro de leitura', previous: 'último livro em andamento registrado', latest: `Até ${confirmed}, já tinha terminado ${book.title}. Leitura atual a confirmar.`, statistics: `Registro de ${exported}` }
  }[lang];
}

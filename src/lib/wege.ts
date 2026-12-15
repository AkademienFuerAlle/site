export const startseite = import.meta.env.BASE_URL.replace(/\/$/, '') + '/';
export const vereinsseite = startseite + 'verein/';
export const mitmachen = startseite + 'mitmachen/';
export const impressum = startseite + 'impressum/';
export const akademieseite = (id: string) => startseite + 'akademien/' + id + '/';
// Kontaktadresse rückwärts geschrieben, damit sie weder im Quelltext noch im
// HTML im Klartext steht. Links darauf baut die Komponente Mail.astro.
export const kontaktRueckwaerts = 'ed.ella-reuf-eimedaka@nierev';

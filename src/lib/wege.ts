export const startseite = import.meta.env.BASE_URL.replace(/\/$/, '') + '/';
export const vereinsseite = startseite + 'verein/';
export const mitmachen = startseite + 'mitmachen/';
export const impressum = startseite + 'impressum/';
export const akademieseite = (id: string) => startseite + 'akademien/' + id + '/';
export const kontakt = 'verein@akademie-fuer-alle.de';

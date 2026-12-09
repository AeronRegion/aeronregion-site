// '07 NOV' on top, '2026' underneath (site-wide format: "07 NOV 2026", two-digit day, capital month).
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
export const dayMonth = (d: Date) => `${String(d.getUTCDate()).padStart(2, '0')} ${MONTHS[d.getUTCMonth()]}`;
export const year = (d: Date) => String(d.getUTCFullYear());
export const fullDate = (d: Date) => `${dayMonth(d)} ${year(d)}`;
export const toDate = (iso: string | Date) => (iso instanceof Date ? iso : new Date(iso + 'T00:00:00Z'));

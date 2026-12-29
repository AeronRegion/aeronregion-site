// ─────────────────────────────────────────────────────────────
//  TOURNAMENTS — slideshow photos and every tournament's results.
//  Add images to public/images/tournaments/ and list them here.
// ─────────────────────────────────────────────────────────────

// Brackets now live on events.aeronregion.net (30 NOV 2026).
// Older events stay on Challonge; their own links still work.
export const brackets = 'https://events.aeronregion.net';
export const challonge = 'https://challonge.com/communities/ARsmp';

// Slideshow, shown in this order. `alt` is for screen readers only; no captions on the photos except the one below (Grant, 29 DEC 2026).
export const slides = [
  { src: '/images/tournaments/group-doubles-uu.webp', alt: 'Doubles UU players after the final' },
  { src: '/images/tournaments/battle-doubles-uu-3.webp', alt: 'Doubles UU in the arena' },
  { src: '/images/tournaments/group-ar-little-cup.webp', alt: 'AR Little Cup players after the final' },
  { src: '/images/tournaments/group-1.webp', alt: 'Tournament night in the arena' },
  { src: '/images/tournaments/group-regionals-draw.webp', alt: 'The whole community, gathered for tournament day' },
  { src: '/images/tournaments/battle-mildflames-alkan55.webp', alt: 'MildFlames vs Alkan55' },
  { src: '/images/tournaments/group-3.webp', alt: 'Every finals ends with a photo. Be in the next one.' },
  { src: '/images/tournaments/battle-rain.webp', alt: 'MartinH2403 vs Neenocks' },
  { src: '/images/tournaments/group-2.webp', alt: 'A packed arena, cheering every match' },
  { src: '/images/tournaments/battle-trick-room.webp', alt: 'Kazuhiro75 vs toim08' },
  { src: '/images/tournaments/arena-stands.webp', alt: 'Front-row seats to every battle' },
  { src: '/images/tournaments/group-pink-hall.webp', alt: 'Players gathered in the pink hall', caption: 'Come for the bracket, stay for the community' },
];

export type Tournament = {
  name: string;
  date: string;            // YYYY-MM-DD
  format: string;
  players: number;
  playersLabel?: string;   // e.g. 'teams' for team events (default 'players')
  bracket: string;         // image in public/images/tournaments/brackets/
  podium: { place: string; player: string }[];
  link?: string;           // the event's own bracket URL (events.aeronregion.net, aeron.tourneymon.eu for Mondry's EU events, or Challonge for older events)
};

// Newest first. The first entry is featured as the latest tournament.
// To add one: copy a block, put it at the top, and drop its bracket image in brackets/.
export const tournaments: Tournament[] = [
  {
    name: 'AR Natdex RU',
    date: '2026-12-27',
    format: 'Single elimination, National Dex RU doubles (bring 6 pick 4), best of 3',
    players: 7,
    bracket: '/images/tournaments/brackets/2026-12-27-natdex-ru.webp',
    link: 'https://events.aeronregion.net/e/ar-natdex-ru/bracket',
    podium: [
      { place: '1st', player: 'Noibby' },
      { place: '2nd', player: 'ScSmile_' },
      { place: '3rd', player: 'crabkernel69' },
    ],
  },
  {
    name: 'AR MonoColor Tournament',
    date: '2026-12-20',
    format: 'Single elimination, MonoColor multi battles (4 each, 8 per side)',
    players: 7,
    playersLabel: 'teams',
    bracket: '/images/tournaments/brackets/2026-12-20-monocolor.webp',
    link: 'https://events.aeronregion.net/e/color-test/bracket',
    podium: [
      { place: '1st', player: 'Noibby & IgnacioWey' },
      { place: '2nd', player: 'CatLoverSSB & Volt0017' },
      { place: '3rd', player: 'Sparklotix & Astolfo_0OC' },
    ],
  },
  {
    name: 'National Dex RU Tournament',
    date: '2026-12-19',
    format: 'Single elimination, National Dex RU doubles (bring 6 pick 4), best of 3',
    players: 6,
    bracket: '/images/tournaments/brackets/2026-12-19-national-dex-ru.webp',
    link: 'https://aeron.tourneymon.eu/t/national-dex-ru-tournament',
    podium: [
      { place: '1st', player: 'Sparklotix' },
      { place: '2nd', player: 'Abdelara' },
      { place: '3rd', player: 'ayfals' },
    ],
  },
  {
    name: 'Doubles UU Tournament',
    date: '2026-12-12',
    format: 'Single elimination, Doubles UU 6v6, best of 3',
    players: 17,
    bracket: '/images/tournaments/brackets/2026-12-12-doubles-uu.webp',
    link: 'https://events.aeronregion.net/e/test-2/bracket',
    podium: [
      { place: '1st', player: 'Sub_humane' },
      { place: '2nd', player: 'Astolfo_0OC' },
      { place: '3rd', player: 'Sparklotix' },
    ],
  },
  {
    name: 'AR Little Cup',
    date: '2026-12-09',
    format: 'Double elimination, Little Cup singles 6v6',
    players: 6,
    bracket: '/images/tournaments/brackets/2026-12-09-ar-little-cup.webp',
    link: 'https://events.aeronregion.net/e/ar-little-cup/bracket',
    podium: [
      { place: '1st', player: 'Sparklotix' },
      { place: '2nd', player: 'Sub_humane' },
      { place: '3rd', player: 'Astolfo_0OC' },
    ],
  },
  {
    name: 'Draw 2 Monotype Tournament',
    date: '2026-12-06',
    format: 'Double elimination, monotype doubles (draw 2 types, keep 1), round 1 best of 1, then best of 3',
    players: 12,
    bracket: '/images/tournaments/brackets/2026-12-06-draw-2-monotype.webp',
    link: 'https://aeron.tourneymon.eu/t/draw-2-monotype-tournament',
    podium: [
      { place: '1st', player: 'Boodiflake' },
      { place: '2nd', player: 'Mondry' },
      { place: '3rd', player: 'nttn' },
    ],
  },
  {
    name: 'Alphabet Draw Tournament',
    date: '2026-12-05',
    format: 'Single elimination, VGC doubles (bring 6 pick 4)',
    players: 17,
    bracket: '/images/tournaments/brackets/2026-12-05-alphabet-draw.webp',
    link: 'https://events.aeronregion.net/e/alphabet-draw/bracket',
    podium: [
      { place: '1st', player: 'Erziika' },
      { place: '2nd', player: 'Kubfu' },
      { place: '3rd', player: 'Sparklotix' },
    ],
  },
  {
    name: 'Monotype Scramble 2',
    date: '2026-11-29',
    format: 'Single elimination',
    players: 13,
    bracket: '/images/tournaments/brackets/2026-11-29-monotype-scramble-2.webp',
    link: 'https://challonge.com/1tvj3qha',
    podium: [
      { place: '1st', player: 'Kubfu' },
      { place: '2nd', player: 'Noibby' },
      { place: '3rd', player: 'Abdelara & nttn' },
    ],
  },
  {
    name: 'Regionals Draw',
    date: '2026-11-22',
    format: 'Single elimination, 2v2',
    players: 8,
    playersLabel: 'teams',
    bracket: '/images/tournaments/brackets/2026-11-22-regionals-draw.webp',
    link: 'https://challonge.com/rlzzk4nf',
    podium: [
      { place: '1st', player: 'The Swift Swamperts' },
      { place: '2nd', player: 'Paldea’s Finest Tacos & Adobo' },
      { place: '3rd', player: 'We Love Kalos!' },
    ],
  },
  {
    name: 'Double Trouble Multibattle',
    date: '2026-11-15',
    format: 'Single elimination',
    players: 8,
    playersLabel: 'teams',
    bracket: '/images/tournaments/brackets/2026-11-15-double-trouble.webp',
    podium: [
      { place: '1st', player: 'Team Ignition' },
      { place: '2nd', player: 'Five Nights At Trick Room' },
      { place: '3rd', player: 'Yin-Yang & idk man' },
    ],
  },
  {
    name: 'Europe Tournament',
    date: '2026-11-14',
    format: 'Double elimination, VGC Reg F doubles (bring 6 pick 4), best of 3',
    players: 5,
    bracket: '/images/tournaments/brackets/2026-11-14-europe.webp',
    link: 'https://aeron.tourneymon.eu/t/europe-tournament',
    podium: [
      { place: '1st', player: 'Sergio123' },
      { place: '2nd', player: 'Mondry' },
      { place: '3rd', player: 'claririn' },
    ],
  },
  {
    name: 'Monotype Scramble',
    date: '2026-11-07',
    format: 'Single elimination',
    players: 10,
    bracket: '/images/tournaments/brackets/2026-11-07-monotype-scramble.webp',
    podium: [
      { place: '1st', player: 'jemorpe1' },
      { place: '2nd', player: 'Scav' },
      { place: '3rd', player: 'DinoBug7278 & Sparklotix' },
    ],
  },
  {
    name: 'G-Max Battle',
    date: '2026-11-01',
    format: 'Single elimination',
    players: 13,
    bracket: '/images/tournaments/brackets/2026-11-01-gmax.webp',
    podium: [
      { place: '1st', player: 'bluetang' },
      { place: '2nd', player: 'Hydrah' },
      { place: '3rd', player: 'Scavarodka & DinoBug7278' },
    ],
  },
  {
    name: '[AR] Reg F',
    date: '2026-10-24',
    format: 'Double elimination',
    players: 12,
    bracket: '/images/tournaments/brackets/2026-10-24-reg-f.webp',
    podium: [
      { place: '1st', player: 'Jemorpe' },
      { place: '2nd', player: 'IgnacioWey' },
      { place: '3rd', player: 'Sparklotix' },
    ],
  },
  {
    name: 'VGC Reg H',
    date: '2026-09-12',
    format: 'Double elimination',
    players: 13,
    bracket: '/images/tournaments/brackets/2026-09-12-reg-h.webp',
    podium: [
      { place: '1st', player: 'devdragon14' },
      { place: '2nd', player: 'Sparklotix' },
      { place: '3rd', player: 'MildFlames' },
    ],
  },
  {
    name: 'VGC Modified Reg. F #2',
    date: '2026-08-29',
    format: 'Double elimination',
    players: 9,
    bracket: '/images/tournaments/brackets/2026-08-29-reg-f-2.webp',
    podium: [
      { place: '1st', player: 'JCDelirious' },
      { place: '2nd', player: 'Nyanatsu' },
      { place: '3rd', player: 'MildFlames' },
    ],
  },
  {
    name: '[AR] Mod. Regulation F',
    date: '2026-08-15',
    format: 'Double elimination',
    players: 13,
    bracket: '/images/tournaments/brackets/2026-08-15-mod-reg-f.webp',
    podium: [
      { place: '1st', player: 'adrift_gecko' },
      { place: '2nd', player: 'Sparklotix' },
      { place: '3rd', player: 'IgnacioWey' },
    ],
  },
  {
    name: 'Regulation F Tournament',
    date: '2026-07-18',
    format: 'Double elimination',
    players: 16,
    bracket: '/images/tournaments/brackets/2026-07-18-reg-f.webp',
    podium: [
      { place: '1st', player: 'ThinkWeird' },
      { place: '2nd', player: 'kaelreak' },
      { place: '3rd', player: 'Sparklotix' },
    ],
  },
  {
    name: '[AR] First Singles Tournament',
    date: '2026-07-05',
    format: 'Double elimination',
    players: 9,
    bracket: '/images/tournaments/brackets/2026-07-05-first-singles.webp',
    podium: [
      { place: '1st', player: 'monotropics' },
      { place: '2nd', player: 'IgnacioWey' },
      { place: '3rd', player: 'ThinkWeird' },
    ],
  },
];

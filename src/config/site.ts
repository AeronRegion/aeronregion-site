// ─────────────────────────────────────────────────────────────
//  SITE SETTINGS — edit this file to change links, IPs, packs.
//  Nothing else needs to change for routine updates.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Aeron Region',
  tagline: 'A Minecraft community',
  url: 'https://aeronregion.net',
};

// Base URL for world downloads (Cloudflare R2 bucket on a custom domain)
export const downloadsBase = 'https://downloads.aeronregion.net';

export const socials = [
  { label: 'Discord', href: 'https://discord.gg/zC4YKx5sDx', icon: 'discord' },
  { label: 'YouTube', href: 'https://www.youtube.com/@AeronRegion', icon: 'youtube' },
  { label: 'Events', href: 'https://events.aeronregion.net', icon: 'trophy' },
] as const;

export const stores = [
  { label: 'Aeron Region Store', href: 'https://hmac.craftingstore.net/', desc: 'Ranks and perks for the main server' },
  { label: 'Experimental Store', href: 'https://ar-2.craftingstore.net/', desc: 'For the experimental server' },
];

// Main server (home page)
export const mainServer = {
  name: 'Aeron Region',
  ip: 'ar.minecraft.best',        // address shown to players
  statusHost: 'ar.minecraft.best', // address the live player count checks (must resolve publicly)
  pack: 'Cobbleverse',
  packVersion: '1.8.1',
  loader: 'Fabric 1.21.1',
  modrinth: 'https://modrinth.com/modpack/cobbleverse',
  curseforge: 'https://www.curseforge.com/minecraft/modpacks/cobbleverse-cobblemon',
  trailer: 'https://www.youtube.com/embed/2RsB5djp1go',
  // Short muted clips from the official trailer that loop behind the home page's server list (Grant, 10 DEC 2026).
  // Put the files in public/clips/ and list them here, e.g. { mp4: '/clips/arena.mp4', poster: '/clips/arena.webp' }.
  // While the list is empty the community screenshot is shown instead.
  clips: [] as { mp4: string; webm?: string; poster?: string }[],
};

// Second server — the pack rotates roughly monthly by community poll.
// When the pack changes: update `current`, and move the old one into `history`.
export const experimental = {
  name: 'Experimental',
  ip: 'ar-2.minecraft.best',
  requestAccess: true,            // shows "Request access" wording; set false if it opens to everyone
  accessLink: 'https://discord.gg/zC4YKx5sDx',
  current: {
    name: 'All the Mods 10: To the Sky',
    version: '2.5.0',
    loader: 'NeoForge 1.21.1',
    curseforge: 'https://www.curseforge.com/minecraft/modpacks/all-the-mods-10-sky',
    banner: '/images/packs/atm10-sky-banner.webp',
    since: '2026-11',
  },
  pollLink: 'https://discord.gg/zC4YKx5sDx',
  history: [
    // { name: 'Example Pack', version: '1.0', from: '2026-10', to: '2026-11' },
    { name: 'Prominence™ II: Hasturian Era', version: '4.1.6', from: '2026-11', to: '2026-11' },
  ],
};

// Top navigation — order here is the order shown. An entry with `items` becomes a dropdown.
export type NavItem = { label: string; href?: string; items?: { label: string; href: string; desc?: string }[] };
export const nav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'News', href: '/news/' },
  { label: 'Play', items: [
    { label: 'How to join', href: '/#join', desc: 'Address, modpack, Discord' },
    { label: 'World downloads', href: '/worlds/', desc: 'Our past worlds to explore' },
    { label: 'Experimental server', href: '/experimental/', desc: 'Second server, by request' },
  ] },
  { label: 'Compete', items: [
    { label: 'Tournaments', href: '/tournaments/', desc: 'Sign up, brackets and results' },
    { label: 'Gym League', href: '/league/', desc: 'Monotype gym challenge' },
  ] },
];
// Shown as an outlined button in the top bar, like the "Aeron Region" button on ARdex.
export const dexLink = { label: 'ARdex', href: 'https://dex.aeronregion.net' };
// Second outlined button: the tournament site (sign-ups, draws, brackets)
export const eventsLink = { label: 'Events', href: 'https://events.aeronregion.net' };
// Every page link, flattened (used by the footer).
export const navLinks = [...nav.flatMap((n) => n.items ?? [{ label: n.label, href: n.href! }]), dexLink];

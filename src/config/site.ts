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
  { label: 'Challonge', href: 'https://challonge.com/communities/ARsmp', icon: 'trophy' },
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
  packVersion: '1.8.0',
  loader: 'Fabric 1.21.1',
  modrinth: 'https://modrinth.com/modpack/cobbleverse',
  curseforge: 'https://www.curseforge.com/minecraft/modpacks/cobbleverse-cobblemon',
  trailer: 'https://www.youtube.com/embed/2RsB5djp1go',
};

// Second server — the pack rotates roughly monthly by community poll.
// When the pack changes: update `current`, and move the old one into `history`.
export const experimental = {
  name: 'Experimental',
  ip: 'ar-2.minecraft.best',
  statusHost: '170.205.27.143:25565', // Bloom IP: ar-2.minecraft.best doesn't resolve for mcstatus.io
  requestAccess: true,            // shows "Request access" wording; set false if it opens to everyone
  accessLink: 'https://discord.gg/zC4YKx5sDx',
  current: {
    name: 'All the Mods 10: To the Sky',
    version: '2.4.0',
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
  { label: 'Battle', items: [
    { label: 'Gym League', href: '/league/', desc: 'Monotype gym challenge' },
    { label: 'Tournaments', href: '/tournaments/', desc: 'Results and past brackets' },
    { label: 'Events ↗', href: 'https://events.aeronregion.net', desc: 'Sign up, draw and follow live brackets' },
  ] },
  { label: 'Explore', items: [
    { label: 'Experimental server', href: '/experimental/', desc: 'A new modpack every month' },
    { label: 'World downloads', href: '/worlds/', desc: 'Our past worlds to explore' },
  ] },
];
// Shown as an outlined button in the top bar, like the "Aeron Region" button on ARdex.
export const dexLink = { label: 'ARdex', href: 'https://dex.aeronregion.net' };
// Second outlined button: the tournament site (sign-ups, draws, brackets)
export const eventsLink = { label: 'Events', href: 'https://events.aeronregion.net' };
// Every page link, flattened (used by the footer).
export const navLinks = [...nav.flatMap((n) => n.items ?? [{ label: n.label, href: n.href! }]), dexLink];

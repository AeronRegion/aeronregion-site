# aeronregion.net

Community website for the Aeron Region Minecraft server (Cobblemon / Cobbleverse).
Loosely modeled on hermitcraft.com: world downloads, tournaments, server info, news, store links.

## Stack
- Repo: AeronRegion/aeronregion-site, Astro site
- Hosting: Cloudflare Workers Builds, worker "aeronregion-site" (auto-deploys on push to main). wrangler.jsonc sets not_found_handling: 404-page; without it unknown URLs return an empty 404
- World downloads: Cloudflare R2
- Build: `npm run build` (astro build)

## Working rules (READ FIRST)
- git pull before any change.
- EDIT existing files. Never rewrite a whole file from scratch.
- Check the rules below before changing anything. If a request conflicts with one, ask first.
- After every change: add a line to docs/changelog.md; record design decisions here.
- Phone checks use Grant's iPhone: 402x874 CSS px (his screenshots are 804x1748 at 2x; Grant, 01 DEC 2026). Test phone interactions too (tap into boxes, open lists), not just page width: a list hidden only on phones passed the width check.
- Before pushing any visual change: `npm run build && npm run check:mobile` (402px phone check, screenshots in .cache/mobile/). Also look at 360px: the header must keep the name, dark-mode, ARdex, Events and the account icon on row 1 and all tabs on row 2. Events ↗ and ARdex ↗ are outlined buttons; on phones they drop the arrow, and under 400px Events shows a trophy icon (labelled "Events").

## Design rules
- Font (decided 09 DEC 2026, same on all three sites): body/UI Segoe UI system stack; h1/h2 and logo Rubik (h1/h2 700, logo 800). Footer link row (Aeron Region, ARdex, AR Events, Discord, Privacy, Terms) is shared with the other two sites. Do not switch to Bungee, Chakra Petch, or other "gamer" display fonts.
- The site must NOT look AI-built. Avoid generic gradients, emoji headers, templated hero sections.
- A human designer helps with graphics. Don't replace their assets without asking.

## Shared top bar (all three sites)
- aeronregion.net, dex.aeronregion.net and events.aeronregion.net use the same top bar size on screen so moving between them doesn't jump (Grant, 05 DEC 2026): 56px bar + 3px rule, 1280px wide, logo text Rubik 800 23.2px, tabs 16.32px, outlined buttons 14.72px, dark-mode box 33.6px. Each site links to the other two from the bar. ARdex draws pages 1.3x, so it divides these by --z.
- Button order is the same everywhere (Grant, 05 DEC 2026): tabs …, dark mode, Aeron Region | ARdex | Events (fixed widths 142 / 94 / 98px on screen, `data-s`; the current site is a filled button), then a 132px right slot holding the account menu on all three (person icon + "Sign in ▾", or Minecraft head + name ▾; left-aligned so every gap is 20px). Phones hide the current site's button. On the main site's phone row 1 that means: name, dark mode, ARdex, Events, account icon. Discord is in the footer.

## Content rules
- Main server IP: ar.minecraft.best (src/config/site.ts). The home page is a Minecraft-style server list (Grant, 10 DEC 2026): main server row (pack, player count, copy address; on phones also Discord + Store), experimental row (never its address), world archive row, then block buttons and a News | Compete board. The join path (modpack, address, Discord, Store) stays above the fold at 402x874 and 360px. Trailer clips for the background go in mainServer.clips.
- Menu: Home, News, Play, Compete, Shop (Grant overhaul 09 DEC 2026). Never put the experimental server's raw IP/host in source or HTML; it has no live status.
- Experimental server: ar-2.minecraft.best. Request access via Discord only.
  Not whitelisted, not publicly advertised. Keep it low-key on the site.
- Stores are SEPARATE links, never merged:
  - hmac.craftingstore.net (main Aeron Region)
  - ar-2.craftingstore.net (experimental server)
- Discord: discord.gg/zC4YKx5sDx
- YouTube: @AeronRegion
- Dates are written "07 NOV 2026" (two-digit day; lib/dates.ts). Player names follow AR Events spelling.
- Tournaments: sign-ups and brackets run on events.aeronregion.net (since 30 NOV 2026; past events stay on Challonge community "ARsmp"). New result = entry at top of src/config/tournaments.ts + bracket image in public/images/tournaments/brackets/ + a wrap-up post in src/content/news/ (tag Tournament).

## Related
- ARdex lives in its own repo (aeronregion-dex) at dex.aeronregion.net. The main site only links to it (menu label: "ARdex").

## Docs index (read when relevant)
- docs/decisions.md: why things are the way they are
- docs/changelog.md: dated list of changes

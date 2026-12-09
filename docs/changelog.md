# Changelog

- 2026-11-26: Added CLAUDE.md with working rules and locked decisions; started docs/
- 2026-11-27: Phones: header name shrinks instead of overlapping the buttons (360-375px screens), tabs stay on one row; League: Champion alone, Elite Four two per row, E4 badge squares on their own line; pages can't scroll sideways
- 2026-11-28: Worlds: Prominence II world is downloadable (worlds/28NOV26 Prominence II.rar on R2, 9.8 GB); intro says .zip or .rar
- 2026-11-28: Experimental server now All the Mods 10: To the Sky (2.3.0, NeoForge 1.21.1, CurseForge only); Prominence II moved to history; news post
- 2026-11-28: News: punchier title for the ATM10 Sky post; news lists show a small square picture from each post's cover
- 2026-11-28: Experimental pack version 2.4.0 (what the server runs)
- 28 NOV 2026: Worlds: All the Mods 10: To the Sky entry (pixel skyblock icon, "Not uploaded yet"). Link previews: og:url/site_name/type + twitter:card summary_large_image; news posts preview their own image.
- 28 NOV 2026: ATM10 news title: "We're starting over... in the sky (Experimental)".
- 28 NOV 2026: Top tabs order: Home, News, Battle, Explore, Shop.
- 28 NOV 2026: Experimental page shows the live player count (pings the Bloom IP; ar-2.minecraft.best doesn't resolve for mcstatus.io).
- 30 NOV 2026: Tournaments: Monotype Scramble 2 (29 Nov 2026, 13 players) is the latest result. News: tournament wrap-ups now go in News (tag Tournament); posts can set imageFit: contain so a bracket cover isn't cropped.
- 30 NOV 2026: Shop menu lists "Aeron Region" and "Experimental" (the tab already says Shop); footer keeps the full store names.
- 30 NOV 2026: Short descriptions under every dropdown link; Battle menu links to events.aeronregion.net. Font switched to Segoe UI like ARdex (logo stays Rubik). Dark mode links are pink (maroon was unreadable).
- 30 NOV 2026: Header: Events ↗ button (events.aeronregion.net) next to ARdex. On phones: no arrows; under 400px a trophy icon, so the name still fits at 360px.
- 30 NOV 2026: Events link descriptor made general ("Community events and tournaments").
- 30 NOV 2026: News: "New: Aeron Region Events" post announcing events.aeronregion.net.
- 30 NOV 2026: Brackets moved to events.aeronregion.net: Tournaments button "Brackets on AR Events", footer Challonge icon now Events; past results keep their Challonge links.
- 01 DEC 2026: Added wrangler.jsonc (not_found_handling: 404-page) so unknown URLs show the 404 page; before, the Worker returned an empty 404 and browsers showed an error page. Docs now say Workers, not Pages
- 05 DEC 2026: News: "Erziika wins the Alphabet Draw Tournament" (bracket from events.aeronregion.net, photos from the #official-events results post); Tournaments page entry added.
- 05 DEC 2026: Recorded the shared top bar standard (same bar size on all three sites) in CLAUDE.md.
- 05 DEC 2026: Alphabet Draw 3rd place is Sparklotix only (Grant), in the news post and Tournaments entry.
- 05 DEC 2026: Top bar buttons line up on all three sites (Grant: "update the tabs so they line up in the same areas like accounts... like the buttons"): dark mode, then Aeron Region / ARdex / Events in that order with fixed widths (142/94/98px on screen; the current site filled, not a link-out), then a 132px right slot (Discord here, the account on ARdex and Events). Same x positions on every site at 1201px and wider; phones hide the current-site button.
- 05 DEC 2026: Header: the Discord button became a Sign in menu (same Aeron Region account as Events and ARdex: Google / Discord, then Account, My events, My ARdex teams, Sign out; Minecraft head when signed in), so the right corner matches the other two sites. Discord stays in the footer. The account sits 20px after the Events button, the same gap as between the other boxes.
- 07 DEC 2026: Experimental pack version 2.5.0 (ATM10 Sky update, released 03 DEC 2026; Grant asked to update) in site.ts and the Worlds entry. The 28 NOV launch post keeps 2.4.0.
- 08 DEC 2026: Main server pack Cobbleverse 1.8.1 (released 27 NOV 2026) in site.ts and the Worlds entry.

- 2026-12-08: Winter theme (01 DEC to 06 JAN, automatic): Santa hat on the Wooper logo and favicons, pixel snow with a footer 'Turn snow off' button; off for reduced motion. public/winter.js is the same file on the main site, ARdex and Events. Preview any time with ?winter=1
- 2026-12-08: Snow now falls behind the page; boxes and the header are slightly see-through while the winter theme is on (public/winter.js).
- 2026-12-08: Snow toned down (about half the flakes, smaller, fainter).
- 2026-12-08: Snow also falls over a photo hero (second canvas inside .hero).

- 2026-12-09 (overhaul 4): Menu is Home, News, Play (How to join, World downloads, Experimental server), Compete (Tournaments, Gym League), Shop; the duplicate Events link in the menu is gone (the Events button stays in the bar).
- 2026-12-09: Home hero now holds the join path: 1 modpack (Modrinth, CurseForge, version), 2 server address (copy), 3 Discord + Store, plus a maintenance/white-list note. "Get the modpacks" side panel removed (duplicate); the experimental server is no longer shown on the home page. Hero image has 960/1280/1920 px versions (hero.webp untouched).
- 2026-12-09: Experimental: raw status host removed from source and HTML (no live count). Server status shows only the address when the check fails.
- 2026-12-09: Tournaments: "Sign up on AR Events" (events.aeronregion.net) is the primary button, Discord is for news. Dates zero-padded "07 NOV 2026" everywhere (news posts too, experimental "NOV 2026"). Winner spelled "Kubfu" everywhere, as on AR Events.
- 2026-12-09: SEO/speed: unique home title and descriptions, canonical, robots.txt, sitemap.xml, noindex 404 with links, _headers caching, latin font preload. A11y: skip link, 44px tap areas (dark mode, slideshow dots, footer), slideshow dots no longer a fake tablist, contrast of "Current" chip and disabled buttons.
- 2026-12-09 (overhaul 6, cross-site consistency): headings h1/h2 now Rubik 700 (was Segoe 800); footer link row (Aeron Region, ARdex, AR Events, Discord, Privacy, Terms).
- 2026-12-09: Robustness pass: news thumbnails use 144px copies (home page 620 KB to 215 KB); 44px tap areas on header tabs, ARdex/Events buttons, account, server IP button and block buttons (no visual change); security headers in _headers (nosniff, referrer policy, SAMEORIGIN, permissions policy, HSTS); snow button is a 44px target

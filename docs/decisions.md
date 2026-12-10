# Decisions

Longer reasoning behind design choices. Short rules live in CLAUDE.md.

## Tournament wrap-ups in News (30 NOV 2026)
Each finished tournament gets a short News post (tag "Tournament"): winner in the title, podium, one paragraph on how the final went, links to the bracket (events.aeronregion.net; Challonge for older events) and /tournaments/. The bracket image is the cover with `imageFit: contain` so it isn't cropped to 21:9. The Tournaments page stays the full archive (src/config/tournaments.ts).

## Overhaul 4 (09 DEC 2026)
- Main server normally runs open (white-list off); it is white-listed only during maintenance. So "How to join" has no whitelist step, only a note: "Not white-listed? The server is in maintenance. Check Discord." TODO Grant: confirm this wording.
- The experimental server is kept off the home page and has no live status: its raw Bloom address was in the public HTML. The address is still in git history; rotate it if that matters.
- Player names on Tournaments and News follow AR Events spelling ("Kubfu").
- Tap areas are enlarged with invisible ::after areas so the locked top bar size does not change.
- Font decision (Grant unlocked fonts, 09 DEC 2026; overhaul 6): body, UI, buttons and tables are the Segoe UI system stack on all three sites (Grant's 30 NOV choice, no download, tabular numbers for ARdex data; the stack falls back to the platform font on iPhone and Mac). Headings h1/h2, the logo text and button/tag labels set in --font-pixel are Rubik 700 (logo 800) on all three sites (the main site's h1/h2 were Segoe 800 and are now Rubik 700 like AR Events and ARdex). Revert: change --font-pixel in src/styles/tokens.css. Shared footer link row on all three sites: Aeron Region | ARdex | AR Events | Discord | Privacy | Terms (Privacy/Terms live on events.aeronregion.net). The three sites are named "AR Events" in text (buttons say "Events").
- Home join steps (Grant, 09 DEC 2026): no box or plate on the hero picture (keeps it simple); three steps with the same rhythm (title, one row of buttons, small caption); stack on phones.
- Home body (Grant, 09 DEC 2026: the two-column part looked awkward): single column, no side panel; World archive is a plain link under the intro.
- **Home = Minecraft's server list** (Grant, 10 DEC 2026; concept claude-notes/websites/concepts/2026-12-10/1210-site-server-list-home) because players already know that screen and every way in (address, modpack, Discord, stores) sits in one box. Next: short muted clips from the official trailer loop behind it (mainServer.clips; still image on reduced motion / data saver). Menu left as is (Home, News, Play, Compete, Shop).

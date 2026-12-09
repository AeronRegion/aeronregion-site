# Decisions

Longer reasoning behind design choices. Short rules live in CLAUDE.md.

## Tournament wrap-ups in News (30 NOV 2026)
Each finished tournament gets a short News post (tag "Tournament"): winner in the title, podium, one paragraph on how the final went, links to the bracket (events.aeronregion.net; Challonge for older events) and /tournaments/. The bracket image is the cover with `imageFit: contain` so it isn't cropped to 21:9. The Tournaments page stays the full archive (src/config/tournaments.ts).

## Overhaul 4 (09 DEC 2026)
- Main server normally runs open (white-list off); it is white-listed only during maintenance. So "How to join" has no whitelist step, only a note: "Not white-listed? The server is in maintenance. Check Discord." TODO Grant: confirm this wording.
- The experimental server is kept off the home page and has no live status: its raw Bloom address was in the public HTML. The address is still in git history; rotate it if that matters.
- Player names on Tournaments and News follow AR Events spelling ("Kubfu").
- Tap areas are enlarged with invisible ::after areas so the locked top bar size does not change.

# GENIUS AI — Live Search Edition

GENIUS AI keeps the character-guessing idea but no longer ships with a fixed character library or a locally saved list of online discoveries.

## How it works
- Each round searches Wikidata live over the internet.
- “All” searches several kinds of people and fictional characters and mixes the results into one candidate pool.
- The app reads facts attached to the search results and generates questions from those facts.
- The next question is selected by how well it separates the remaining candidates; questions already asked are excluded.
- Character answers, suggestions, and round history are not stored in localStorage or sent to a custom server.
- Arabic, French, and English interface text is included. Spoken questions use the device/browser speech engine when available.

## Publish on GitHub Pages
1. Open repository Settings → Pages.
2. Select Deploy from a branch, choose `main` (or merge the rebuild branch first), and select `/(root)`.
3. Save and wait for the Pages deployment.

## Important notes
- Live search requires an internet connection and Wikidata availability.
- Wikidata is a community knowledge base. Missing or incomplete facts can affect the guess; “I don't know” is available.
- This is an improved live-search prototype, not a guarantee that every obscure character will be found.
- No API key or custom database is required.

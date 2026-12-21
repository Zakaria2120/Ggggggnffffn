# GENIUS AI — Local Question Bank Edition

GENIUS AI is a character-guessing game with a built-in question-template bank and a device-local character library.

## How the game works
- Question wording is stored inside the app. It is selected locally during play; the app does not fetch questions from a website.
- The first time a category is played, the app needs an internet connection to collect character facts from Wikidata.
- The discovered characters and their facts are saved in the browser's local storage on this device, by category.
- Later rounds use the saved library and can run without internet.
- Use **Update character library** on the home screen when you want to refresh the saved character facts from Wikidata.
- Answers narrow and rank the candidates. If the first guess is wrong, the game tries the next candidate.
- Arabic, French and English interface and question templates are included.

## Important notes
- The saved character library belongs to this browser/device. It is not automatically shared across phones or browsers.
- Clearing site data, browser storage, or uninstalling the app may erase the saved library.
- The first online collection is limited by the quality and coverage of Wikidata. A local saved library is not the same as a complete encyclopedia.
- The question templates are local; their factual values come from the saved character facts.
- Spoken questions use the browser/device speech engine when available.

## Publish on GitHub Pages
1. Open repository Settings → Pages.
2. Select Deploy from a branch, choose `main`, and select `/(root)`.
3. Save and wait for GitHub Pages to deploy.

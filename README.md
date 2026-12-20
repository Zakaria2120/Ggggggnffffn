# GENIUS AI v2.1 — Expanded character-guessing library

## What's included
- Responsive dark interface, Arabic/French/English UI.
- Character guessing with five answer choices and an information-gain question selector.
- Expanded starter dataset covering anime, movies/TV, football, video games, and historical figures.
- Added question traits for historical figures, scientists, rulers, explorers, football coaches, referees, goalkeepers, World Cup participation, and Moroccan identity.
- Added a history category and refreshed the service-worker cache so updated pages can load.
- Local progress statistics and locally saved character suggestions.
- PWA manifest + service worker for installable web app.
- Capacitor Android project configuration.
- Optional lightweight Node.js API for health checks and collecting character suggestions/feedback.

## Run the web app locally
Open `www/index.html` in a browser, or run a static server:
```bash
npx http-server www
```
To publish the web version, upload the `www` folder to a static host (Netlify, Vercel, GitHub Pages, etc.). HTTPS is recommended for PWA installation.

## Build the Android APK
You need Node.js, a JDK supported by your Android Gradle Plugin, Android Studio, and Android SDK. This workspace does not include Android SDK/Gradle, so the APK must be compiled on a machine with those tools:
```bash
npm install
npx cap add android
npx cap sync android
npx cap open android
```
In Android Studio: Build > Build Bundle(s) / APK(s) > Build APK(s). The generated debug APK is under `android/app/build/outputs/apk/debug/`.

## Build APK in GitHub Actions (without Android Studio on your PC)\n1. Create a GitHub repository and upload this project.\n2. Open the repository's Actions tab.\n3. Run **Build GENIUS AI APK** using Run workflow (or push to `main`).\n4. When it finishes, download the `GENIUS-AI-debug-APK` artifact from the workflow run.\n\nThis workflow is included as `.github/workflows/android-apk.yml`. It still requires you to upload the project to your own GitHub account and start the build.\n\n## Optional online API
The app can submit character suggestions to an API if configured. Deploy `server/` as a Node service, then edit `www/config.js`:
```js
window.GENIUS_CONFIG = { API_BASE_URL: "https://YOUR-DEPLOYED-API" };
```
Start API locally:
```bash
cd server
npm start
```
Endpoints: `GET /api/health`, `GET/POST /api/suggestions`, `POST /api/feedback`.
The starter API stores data in a local JSON file. For production, use a managed database, HTTPS, authentication, abuse protection, moderation, and backups.

## Honest limitations
- This is an expanded working prototype, not a complete catalogue of every person or fictional character.
- The guessing engine uses the included character traits; it does not call an LLM and cannot automatically identify every character. The library is curated and can be expanded further.
- User suggestions are not automatically added as guessable characters; they need reviewed traits and aliases.
- No APK has been compiled in this environment because Android SDK and Gradle are unavailable.
- No website/API has been deployed; deployment requires a hosting account and configuration controlled by the app owner.
- Use only licensed character art, names and trademarks in a public release.

# Christmas Overfossmyth Quiz

A premium, static Christmas quiz for Fossella, Smyth and Overalet. The quiz contains ten rounds and 146 questions: eight rounds of 15 questions, an 11-picture Family Photo Round, and a 15-question Flag Round.

## Run locally

Node.js 20+ and npm are used only for the optional local preview server. Run `npm install`, then `npm start` and open `http://localhost:4173`. You can also open `index.html` directly or use any static web server. The app saves team names, colours, scores and progress in `localStorage`; family photos and their clues are stored in the browser's IndexedDB. Data stays in that browser on that device.

The QR code is generated from the current site URL, so guests can use it after the site is published. QR image generation uses the free QR Server image endpoint and therefore needs an internet connection. If it is unavailable, the website remains usable and the QR area falls back to a link symbol.

## Publish on GitHub Pages

1. Create a GitHub repository and add `index.html`, `style.css`, `script.js`, `questions.js`, and this README at the repository root.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)`, then save.
5. Wait for the Pages URL shown in Settings → Pages to become available. Open it once, then scan the QR code on the homepage or lobby with a phone.

No build command or GitHub Actions workflow is required; npm dependencies are only for the optional local preview. The site works from a project Pages URL as well as a root-domain URL because all local assets use relative paths.

## Host flow

1. Select **Set Up Teams** and create 2–6 teams; names and colours are editable.
2. Select **Family Photo Round** to use the 11 bundled photographs. Set each exact answer and optional clue, or replace an image locally. Use the arrows to reorder local overrides. Bundled images stay in the repository and work on GitHub Pages.
3. Select **Start Quiz**, check the team lobby, then choose **Start round one**.
4. Read each question aloud. Use **Reveal answer** when teams are ready; questions never reveal answers automatically.
5. Use **Adjust a score** to add correct-answer points, bonus points or corrections. The leaderboard is available any time and appears between rounds.
6. Pause as needed. The last question is the final bonus (up to five points); finish to show the celebratory results.
7. **Reset quiz** asks for confirmation. It clears scores and progress; uploaded family photos are only deleted if that option is selected.

## Editing the questions

Edit `questions.js`. It contains ten rounds: eight rounds with 15 medium-or-challenging questions, an 11-photo Family Photo Round, and a Flag Round with 15 questions. The 11 question images and their optional reveal images are served from `assets/family-photos` for reliable GitHub Pages compatibility.

## Browser and storage notes

- Use a current version of Chrome, Edge, Firefox or Safari.
- Browser storage is local to the current browser profile and site origin. Clearing site data removes saved teams and progress; clearing IndexedDB removes the uploaded images.
- Image uploads are limited to JPG, PNG and WebP, up to 12 MB each. Browser storage limits vary; if a photo cannot be saved, try a smaller image.
- The QR guest page is a convenient information page, not a multiplayer or live-sync system. Guests participate together verbally or on paper; the host runs the quiz on one device.
- The optional full-screen control is intended for TVs and projectors. Keyboard shortcuts: right arrow for next question and **R** to reveal an answer.
- Optional image replacements are limited to JPG, PNG and WebP, up to 12 MB each, with 11 replacements maximum. Bundled reveal images work without IndexedDB or external image hosting.
- The bundled photographs are stored in `assets/family-photos` and require no external image host or backend.

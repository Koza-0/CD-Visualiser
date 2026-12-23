# CD Visualiser

A static, installable-friendly CD companion app. It does not play audio or use a microphone: start the real CD on your stereo and tap Play in the app at the same time.

## Run locally

Open `index.html` in a modern browser. For best results (and for iPhone Add to Home Screen), serve the folder over HTTPS. GitHub Pages provides HTTPS automatically.

## Publish with GitHub Pages

1. Create a GitHub repository.
2. Upload `index.html`, `seed.js`, and this README to the repository root.
3. In **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
4. Open the published HTTPS URL on your iPhone in Safari.
5. Use **Share → Add to Home Screen**.

## Data and privacy

Albums are stored in IndexedDB in the browser on that device. They are not uploaded to a server and will not automatically sync to another phone or browser. Clearing Safari website data can erase the collection, so an export/restore feature is a sensible next addition. Imported iTunes artwork is referenced by its image URL; manually selected covers are stored locally.

## Notes

- Album search and track import use Apple's public iTunes Search/Lookup API.
- The app contains a starter Młody Matczak album using the supplied `player.html` track list and cover.
- The player keeps the original timer-driven waveform approach, title fade, pause-to-flat-line behaviour, ±1 second correction, swipe-to-skip and screen wake lock where supported.

## Install on iPhone

After publishing to GitHub Pages, open the site in Safari, tap **Share → Add to Home Screen**, and enable **Open as Web App** if shown. The project includes a web app manifest and a small service worker for caching the app shell. The collection itself remains in IndexedDB on the phone.


## Mata album catalogue (`albums.js`)

`albums.js` is the editable catalogue for Mata album metadata and per-album visual themes. It currently contains presets for:

- 100 dni do matury
- 2038: WARSZAWA
- 2039: ZŁOTE PIASKI
- #MATA2040

The track arrays are deliberately empty until the exact tracklists and durations are confirmed. The cover paths are placeholders; put the matching image files in a `covers/` folder and update the paths if needed. This avoids importing blank or broken album entries into your existing library.

When an album's cover and tracklist are ready, use `makeMataAlbumRecord(id, coverDataUrl, tracks)` to create a record with the preset visual theme. Track entries use `{ name: "Song title", duration: 213 }`, where duration is seconds. Save that record through the app's existing IndexedDB album store. Do not clear browser site data: that can erase your locally stored CD collection.

To add another album later, copy one object in `MATA_ALBUMS`, give it a unique `id`, and set its metadata and theme.

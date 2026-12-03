# Project_853x

A customizable search start page hosted on Cloudflare Workers. It supports Google
Custom Search web/image results, daily verses, custom backgrounds and ambient
audio, typography controls, and an expandable music drawer that imports songs
from ZIP archives.

## Run locally

1. Install dependencies with `npm install`.
2. Set `GOOGLE_API_KEY` and `GOOGLE_CSE_ID` as Worker secrets:

   ```sh
   npx wrangler secret put GOOGLE_API_KEY
   npx wrangler secret put GOOGLE_CSE_ID
   ```

3. Run `npm run dev`.

The Google API key and Custom Search Engine ID are only used by the Worker and
are never sent to the browser. Without these values, the start page still works,
but searches display a configuration message.

## Deploy

Run `npm run deploy` after setting both secrets for the target Cloudflare
environment. Register `https://<your-worker-domain>/?q=%s` as the browser's
search engine URL to use it from the address bar.

## Personalization and music

Open **Customize** to change the background, overlay, font, accent, and ambient
audio. Remote media URLs and appearance settings are saved in the current
browser. Uploaded backgrounds and music are stored in that browser's IndexedDB.
The music drawer accepts ZIP archives containing common audio formats; archives
are unpacked locally in the browser.

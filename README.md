# Project_853x

A focused search start page hosted on Cloudflare Workers. It supports Google
Custom Search web/image results, personal bookmarks, a looping Pexels video
background with sound, browser-generated bird calls and wind sounds, plus a
YouTube music player. The page uses Century Gothic
when available on the device.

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

## Bookmarks and sound

Add and remove bookmarks below the search bar; they are saved in the current
browser. Open **Sound settings** to mix soft bird calls, wind, and the
Relaxed Scene by James C. from YouTube. Background video sound is enabled by
default, though some browsers require a first interaction before audible media
can start. Ambient sounds are generated locally; YouTube playback requires an
internet connection.

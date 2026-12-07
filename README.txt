Tuner, made by Walt: a free guitar tuner and metronome that runs in the browser.
Live at https://tuner.madebywalt.com. No account, no ads, no tracking.

Static app in public/. No build step.
  index.html  layout + styles      app.js  tuner, metronome, UI
  pitch.js    pitch detection (McLeod method + low-pass refinement), works in node for tests
  sw.js       offline cache (network first)

Run it locally: serve public/ over https (or localhost); the microphone needs a secure page.
Deploy: Cloudflare Workers static assets (wrangler.jsonc), `npx wrangler deploy`.

iPhone notes: the red dot tap starts audio (Safari needs a gesture);
navigator.audioSession lets the metronome play with the silent switch on (iOS 17+).
The iPhone app wraps this web app: https://github.com/madebywalt/tuner-iphone

Made by Walt at Swamp Kitten in Pittsburgh. Questions: hello@madebywalt.com
License: GNU AGPL-3.0 (see LICENSE).

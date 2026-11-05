Insonified Tuner — free tuner + metronome web app (Insonified, Monval Capital).

Static app in public/. No build step.
  index.html  layout + styles      app.js  tuner, metronome, UI
  pitch.js    pitch detection (McLeod method + low-pass refinement), works in node for tests
  sw.js       offline cache (network first)

Preview:  bash ~/code/.walt/preview
Deploy:   bash ~/code/.walt/ship   (custom domain not set yet; add "routes" to wrangler.jsonc at launch)

iPhone notes: mic needs https; the red dot tap starts audio (Safari needs a gesture);
navigator.audioSession lets the metronome play with the silent switch on (iOS 17+).

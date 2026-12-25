# Demo assets

- `assets/demo.gif` — 800x450 loop, real screen capture (not generated
  frames). Two separate browser clients (separate profiles) side by side
  against a locally running server on `localhost:3000`: Client A searches
  the local fallback dataset, adds Inception, it appears on Client B with
  no refresh, B marks it watched, and the watched check syncs back to A.
  Burned-in captions + CLIENT A / CLIENT B labels; no personal data.
- `assets/screenshot.png` — final frame of the same capture.
- `assets/social-preview.png` — 1280x640, for repo Settings -> Social preview.

A captioned 1280x720 MP4 of the same capture is kept with the release
bundles. No SFX/voice-over. Re-record whenever the UI or sync flow changes:
build the client, start the server, open two browser profiles side by side,
and repeat the add -> sync -> mark-watched sequence.

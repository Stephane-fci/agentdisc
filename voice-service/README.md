# AgentDisc voice service

A very small Cloudflare Worker that turns a Discord message into speech with Google's Gemini voice for the AgentDisc extension. It holds the Google key (a Cloudflare secret), answers only Discord pages that send the private pass, keeps each message's audio for 30 days so a replay is free, and stops making new audio for the day past `DAILY_LIMIT_USD` (5 US dollars by default). For the phone version it also writes down what you say into the microphone, with Cloudflare's own Whisper (about 200 minutes a day free); no recording is kept.

Setup: step 2 of `../START-HERE-FOR-YOUR-AGENT.md`. Offline checks: `npm test`. Addresses: `GET /health` (is everything in place), `GET /info`, `POST /speak`, `POST /write` (a recording comes back as text) and `PUT /saved/<key>` (all three need the pass).

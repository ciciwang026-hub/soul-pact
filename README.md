# Soul Pact · Solvi

A "soul-binding" study pact mockup — a fake-door feature test for Solvely.ai's experiment lab.

Two friends bind their souls into one of three pacts (Mirror Souls / The Anchor / The Lighthouse), then study together to grow a shared crystal. Includes:

- Animated soul-binding ritual with a 6-layer rotating magic circle
- Pact diary (timeline of soul notes)
- Solvi's nightly oracle
- Shared sigil lockscreen — upload photos of each other and they appear on each phone's wallpaper

## Run locally

```bash
python3 -m http.server 8765
# open http://localhost:8765
```

No build step — pure HTML / CSS / JS.

## Stack

- Vanilla HTML + CSS + JS (no framework)
- Hash-based view routing
- All views are static mockups — no backend

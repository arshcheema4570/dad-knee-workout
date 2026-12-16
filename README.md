# Dad’s Knee Routine

A gentle, illustrated knee-mobility routine PWA made for family use, with seven exercises, a countdown timer, and simple step-by-step controls.

**Try it:** [Open Knee Routine](https://arshcheema4570.github.io/dad-knee-workout/)

## Features

- Seven illustrated exercises with an English/Hindi language toggle (English or Hindi titles and instructions; the Punjabi labels are no longer shown).
- Start/pause, previous/next, reset, and voice controls.
- Installable PWA with an offline app shell and exercise illustrations.
- No account required. Voice follows the language: English uses the vendored nano-edge-tts natural voice (af_heart; its ~25 MB of models download once on first English use, then work offline); Hindi uses the device's built-in Hindi speech (`hi-IN`), with no model download.

## Use and install

Open the deployed link in a modern browser. On a supported phone, use **Install app** or **Add to Home Screen** to install it. After the first successful visit, the app shell and exercise images are cached for offline use.

For local testing, serve the repository root over HTTP, for example:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Safety note

This routine is general information, not a diagnosis or personal medical advice. Use a sturdy chair or counter for support. Stop if there is sharp pain, dizziness, chest pain, or a sudden increase in swelling, and ask a doctor or physiotherapist whether the routine is suitable.

## License

The HTML, CSS, and JavaScript code is licensed under the [MIT License](LICENSE). The father-avatar illustrations and any reference family photographs are personal visual assets and are not covered by that license. Do not reuse them without written permission from Arsh Cheema and the person represented.

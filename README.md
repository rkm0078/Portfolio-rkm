# Rishabh Mishra — Margin & Thread

An editorial developer portfolio combining handwritten manuscript details, a continuous red thread, and Loop, a small animated yarn companion.

Includes an introduction, selected projects, internship experience, the actual résumé with preview and download, three draft blog notes, contact links, automatic day/night themes, manual light/dark controls, and reduced-motion support.

Loop currently works as a clearly labelled factual portfolio guide. Configure the server-side `OPENAI_API_KEY` through the supported OpenAI Developers workflow to enable conversational AI; `OPENAI_MODEL` is optional.

## Work on the site

Personal content and draft blog entries are in `lib/content.ts`. See `ARCHITECTURE.md` for the design decisions based on the supplied Alex Xu book, the request flow, and the limits of the initial implementation.

```bash
npm install
npm run dev
node tests/loop-check.mjs
node node_modules/typescript/bin/tsc --noEmit
npm run build
```

Use the Sites workflow for deployment. API keys belong in hosted secret settings, never in the repository or browser code.

# Margin & Thread

Rishabh Mishra’s developer portfolio, combining the manuscript and red-thread concepts.

## Design decisions

The supplied **System Design Interview: An Insider’s Guide** by Alex Xu informed the approach: begin with a small system, separate presentation from server-side work, cache static assets, and protect metered APIs. The relevant sections are Chapter 1 (single-server setup, cache and CDN) and Chapter 4 (server-side rate limiting and token buckets). The book is a design reference, not a website template, and its PDF is not distributed by this site.

One application serves the page and the `/api/loop` endpoint. The profile, experience, projects, and draft notes live in `lib/content.ts`. Both the page and Loop’s factual context use that same source. There is no database or vector index for this small, read-only portfolio.

## What happens on a visit

1. The browser receives the portfolio and static assets.
2. The theme follows the visitor’s local time: light from 07:00 to 18:59, dark overnight. Light, Dark, and Auto controls override that behavior; the selected preference stays in local storage.
3. Loop’s appearance follows the resolved theme. Motion respects the visitor’s reduced-motion preference and can be paused in the footer.
4. A résumé preview opens the rendered first page of the actual supplied résumé. Download links serve the original PDF.
5. Project notes and blog drafts open accessible native dialogs. Project illustrations are labelled; they are not presented as screenshots of shipped applications.
6. A question to Loop goes to `/api/loop`. Without a model connection, the endpoint returns a clearly labelled preset portfolio-guide answer. With `OPENAI_API_KEY` configured, it calls the OpenAI Responses API using only the portfolio facts as personal context.

## Loop boundary

- Secrets stay on the server. No key is sent to the browser.
- Messages are limited to 1,200 characters; history is bounded to six turns.
- The endpoint checks JSON input, body size and same-origin requests.
- A small in-memory token bucket limits each visitor to a burst of 12 requests, refilling one request every five seconds.
- This limiter is per worker instance, not a globally coordinated quota. Before a high-traffic public launch, use a platform-level limiter or shared durable counters for a global budget.
- Model calls time out and fall back to the labelled factual guide. They do not block the portfolio itself.
- Chats are held only in page memory. The application does not persist chat transcripts; model requests use `store: false`.

## Editing

- Personal information, experience, projects, draft blogs: `lib/content.ts`.
- Main layout and interactions: `app/page.tsx`.
- Color, spacing, responsive layouts, animations: `app/globals.css`.
- Loop illustration and chat: `components/loop.tsx`.
- Server-side model integration: `app/api/loop/route.ts`.
- Résumé: replace `public/rishabh-mishra-resume.pdf` and regenerate `public/resume-preview.webp` from that PDF.

## Runtime settings

`OPENAI_API_KEY` enables conversational AI. `OPENAI_MODEL` optionally overrides the default `gpt-4.1-mini` model. Configure both through the hosting service’s secret settings; never commit their values. The OpenAI Developers connection is required to provision an API key through the supported workflow.

API implementation references: https://developers.openai.com/api/reference/resources/responses/methods/create and https://developers.openai.com/api/docs/models/gpt-4.1-mini .

The three blog entries are draft starter content. They are visibly marked **Draft** and can be edited or replaced before a public launch.

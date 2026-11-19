# Margin & Thread — Rishabh Mishra's Portfolio

An editorial developer portfolio built around handwritten manuscript details, a continuous red thread, and **Loop**, a small animated yarn companion that guides visitors through the work.

The site presents Rishabh Mishra's backend, Android, and applied AI experience through selected projects, internships, technical notes, an accessible résumé, and a conversational portfolio guide.

## Highlights

- Responsive editorial interface with automatic day and night themes
- Selected Java, Spring Boot, Android, Firebase, Room, and SQL projects
- Internship experience and technical skills from the résumé
- Résumé preview, accessible PDF view, and download
- Draft engineering notes about API design, scheduled jobs, and local caching
- Animated Loop companion with reduced-motion support
- Factual offline portfolio guide when AI is unavailable
- Optional OpenAI Responses API integration with bounded conversation history
- Server-side validation, same-origin checks, timeouts, and request throttling

## Technology

- **UI:** React 19, Next.js 16, TypeScript, Tailwind CSS 4
- **Runtime:** Vinext, Vite, Cloudflare Workers
- **AI:** OpenAI Responses API
- **Data layer:** Drizzle ORM with optional Cloudflare D1 support
- **Quality:** ESLint, TypeScript strict mode, and endpoint checks

## Project structure

```text
app/                 Page layout, global styles, and API routes
components/          Loop, dialogs, project previews, and UI components
lib/                 Portfolio content and factual guide logic
public/              Résumé, preview image, fonts, and favicon
db/                  Optional Drizzle and Cloudflare D1 integration
tests/               Loop API and theme checks
worker/              Cloudflare Worker entry point
```

## Local development

Requirements:

- Node.js 22.13 or newer
- npm

Install and run:

```bash
npm install
cp .dev.vars.example .dev.vars
npm run dev
```

On Windows PowerShell, use:

```powershell
npm.cmd install
Copy-Item .dev.vars.example .dev.vars
npm.cmd run dev
```

Open `http://127.0.0.1:5173`.

## OpenAI configuration

Loop works without an API key by returning carefully bounded answers from the portfolio content. To enable conversational AI, set the server-side environment variable in `.dev.vars`:

```dotenv
OPENAI_API_KEY="your-project-api-key"
OPENAI_MODEL="gpt-4.1-mini"
```

Keep API keys out of Git, browser code, screenshots, logs, and issue reports. Configure the same values as encrypted secrets in the hosting provider for production.

## Checks

```bash
npm run lint
node node_modules/typescript/bin/tsc --noEmit
node tests/loop-check.mjs
npm run build
```

The endpoint test exercises validation, rate limiting, factual fallback behavior, theme boundaries, and the OpenAI request mapping without making a paid model call.

## Editing portfolio content

Update `lib/content.ts` for profile information, experience, projects, skills, and technical notes.

Replace both résumé assets together:

- `public/rishabh-mishra-resume.pdf`
- `public/resume-preview.webp`

Project illustrations are intentionally presented as illustrations rather than screenshots of deployed products.

## Deployment

The project is prepared for Cloudflare Workers through Vinext. Build the Worker and deploy the generated configuration:

```bash
npm run build
npx wrangler secret put OPENAI_API_KEY --config dist/server/wrangler.json
npx wrangler deploy --config dist/server/wrangler.json
```

Add a custom domain from **Cloudflare → Workers & Pages → Settings → Domains & Routes**. Cloudflare provisions the DNS record and HTTPS certificate.

## Architecture and safety

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the request flow, theme behavior, Loop's factual boundary, API limits, and production considerations.

## Author

**Rishabh Mishra** — Software Developer

- GitHub: [rkm0078](https://github.com/rkm0078)
- LinkedIn: [rishabh-mishra-cse](https://www.linkedin.com/in/rishabh-mishra-cse/)
- Email: [rishabhm0078@gmail.com](mailto:rishabhm0078@gmail.com)

## License

The source code is available for portfolio review and learning. Personal content, résumé material, branding, and visual assets remain the property of Rishabh Mishra unless stated otherwise.

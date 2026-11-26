# Rishabh Mishra’s JavaScript portfolio

A React portfolio with light and dark themes, an interactive thread drawing, three project studies, engineering notes, a résumé, and Loop, a little animated yarn ball. The editable interface uses JSX, which lets JavaScript components describe HTML elements.

## Open the portfolio

Install Node.js 22.13 or newer. Extract the ZIP and open a terminal in the folder containing this README. The ZIP includes a built preview, so you can start it immediately.

```sh
npm start
```

Open **http://127.0.0.1:5173**. On Windows, if PowerShell blocks npm scripts, use `npm.cmd start`. Press Ctrl+C to stop the server.

## Make a change

```sh
npm ci
npm run dev
```

Open the same address. Edit the introduction in `lib/content.js`, save, then refresh the browser. The development command watches frontend source files. Restart it after editing server code. Run `npm run build` to regenerate the ready-to-run preview with your changes.

## Where to start reading

| File | What you can change |
| --- | --- |
| `lib/content.js` | Your name, introduction, links, internships, project details, skills, and articles |
| `app/page.jsx` | The order of the sections and which dialog is open |
| `components/Header.jsx` | The navigation links for desktop and mobile |
| `components/PortfolioSections.jsx` | The introduction, project cards, experience, notes, résumé actions, and contact links |
| `app/globals.css` | Colors, typography, spacing, breakpoints, and entrance animations |
| `components/ThreadStudy.jsx` | The canvas drawing and the rotation between its three views |
| `components/DetailDialog.jsx` | Project details, full articles, and the résumé preview |
| `components/LoopPlayground.jsx` and `components/loop.css` | Loop’s activity rotation, animation, and spotlight |
| `lib/loop-guide.js` | Loop’s built-in answers |
| `lib/loop-api.js` | Shared server logic for validation, throttling, and optional AI replies |
| `public/` | The résumé PDF, preview image, and favicon |

### Follow a click through the code

1. `Work` in `PortfolioSections.jsx` reads the projects list and draws one button per project.
2. When a visitor selects HaloChat, the button passes that project to `onProject`.
3. `app/page.jsx` saves the selection with React’s `useState`. React renders `DetailDialog` with the selected project.
4. The dialog reads the description, stack, and feature list from that same object. Closing it clears the selection and returns keyboard focus to the project.

### How motion works

The hero text enters once. An `IntersectionObserver` triggers a short reveal when a card comes into view. The thread illustration rotates when a visitor presses **Rotate**. With reduced motion enabled, it jumps directly to the next view. Loop lives beside the thread illustration. It walks, plays, snacks on wool, and naps on its own. Tap Loop or focus him and press Enter for a short reply. His name appears periodically. The animation pauses offscreen and follows the browser’s reduced-motion preference. Dark mode adds a spotlight. The theme selector is in the footer.

### Optional guide API

The guide API is available to existing API clients through the local server and Cloudflare route. Both call `lib/loop-api.js`. The guide runs with the included portfolio facts out of the box. To use the original optional AI integration, the server reads its configuration from `.dev.vars` or server environment variables. The template `.dev.vars.example` lists the settings. Keep real credentials out of browser code and source control.

### Tests and hosting

```sh
npm test
npm run build
npm start
```

The tests exercise the shared guide endpoint, theme boundaries, input validation, throttling, AI request mapping with a test response, and fallback behavior. The local server listens on the loopback interface.

The project also retains the JavaScript versions of the original Cloudflare Worker, Vinext setup, optional D1 example, connector integration, and reusable UI components. They are in `worker/`, `vite.config.js`, `db/`, `examples/`, `scripts/`, and `components/ui/`. For that hosting workflow use `npm run dev:worker`, `npm run build:worker`, and `npm run start:worker`. The Worker build writes its deployment configuration to `dist/server/wrangler.json`. The local preview uses the same React page and guide logic.

Personal content, résumé material, branding, and visual assets belong to Rishabh Mishra unless otherwise stated. Third-party license notices are included with their respective files.

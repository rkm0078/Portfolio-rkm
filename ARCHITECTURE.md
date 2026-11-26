# How the portfolio fits together

## Page and data

The page composes six React sections. The content module supplies the profile, projects, internships, and articles. A single selection in the page opens the project, note, or résumé dialog. Loop reads the theme through CSS. Its stage chooses its own activities and pauses offscreen.

The local entry point is `local/client.jsx`. The Cloudflare build uses `app/layout.jsx` and `app/page.jsx`. Both use the same portfolio components and styles.

## Theme and artwork

Auto mode uses the visitor’s local hour, with light mode from 07:00 until 19:00. The location clock shows India time. A small script applies a saved color preference before the first paint. The React theme hook updates the interface after a change.

The thread illustration draws a trefoil into one canvas. Each slice has a position, angle, and depth. Painting the most distant slices first gives the crossings a woven appearance. Resize events redraw the canvas. Rotation ends as soon as the new view is reached.

## Optional guide API

API clients can send a question and up to six previous messages to `/api/loop`. The Node server or Worker route forwards the request to the shared handler. That handler checks the origin, content type, size, and message shape. A per-process token bucket allows a burst of 12 requests and refills one request every five seconds.

The handler returns a built-in answer or calls the configured model. Model requests use a timeout and omit persistent storage. If the model is unavailable the handler returns a built-in answer.

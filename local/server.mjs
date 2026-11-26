// Start the bundled portfolio and its real guide endpoint using Node alone.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { answerQuestion, guideStatus } from '../lib/loop-api.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const preview = new Set(['/', '/portfolio.js', '/portfolio.css']);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.pdf': 'application/pdf',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ttf': 'font/ttf',
};
try { process.loadEnvFile(resolve(root, '.dev.vars')); }
catch (error) { if (error.code !== 'ENOENT') throw error; }

async function loopRequest(req, url) {
  if (req.method === 'GET') return guideStatus(process.env);
  if (req.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'GET, POST' } });
  const chunks = [];
  let size = 0;
  for await (const part of req) {
    size += part.length;
    if (size > 20000) return Response.json({ error: 'Please keep your message short.' }, { status: 413 });
    chunks.push(part);
  }
  const headers = new Headers(req.headers);
  // A local client cannot choose its rate-limit identity using a header.
  headers.delete('oai-authenticated-user-id');
  headers.set('cf-connecting-ip', req.socket.remoteAddress || 'local');
  const request = new Request(url, { method: 'POST', headers, body: Buffer.concat(chunks) });
  return answerQuestion(request, process.env);
}

async function serveFile(pathname, method) {
  if (method !== 'GET' && method !== 'HEAD') return new Response(null, { status: 405 });
  const directory = resolve(root, preview.has(pathname) ? 'preview' : 'public');
  const name = pathname === '/' ? 'index.html' : pathname.slice(1);
  const path = resolve(directory, name);
  if (!path.startsWith(directory + sep) || !(await stat(path)).isFile()) {
    return new Response('File not found', { status: 404 });
  }
  return new Response(method === 'HEAD' ? null : await readFile(path), {
    headers: { 'Content-Type': types[extname(path)] || 'application/octet-stream' },
  });
}

const port = Number(process.env.PORT || 5173);
createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://' + req.headers.host);
    const pathname = decodeURIComponent(url.pathname);
    const response = pathname === '/api/loop'
      ? await loopRequest(req, url)
      : await serveFile(pathname, req.method);
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch (error) {
    const status = error.code === 'ENOENT' ? 404 : 400;
    res.writeHead(status);
    res.end(status === 404 ? 'File not found' : 'Invalid request');
  }
}).listen(port, '127.0.0.1', () => console.log('Portfolio running at http://127.0.0.1:' + port));

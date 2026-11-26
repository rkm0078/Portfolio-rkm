import assert from 'node:assert/strict';
import { answerQuestion, guideStatus } from '../lib/loop-api.js';
import { resolveTheme } from '../lib/loop-guide.js';

// The optional AI path is exercised with a fixture, so the test is repeatable.
const environment = {};
const api = { GET: () => guideStatus(environment), POST: request => answerQuestion(request, environment) };
const url = 'https://portfolio.example/api/loop';
const request = (message, extra = {}) => new Request(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Origin': 'https://portfolio.example', 'oai-authenticated-user-id': 'normal-check', ...extra }, body: JSON.stringify({ message }) });

const status = await api.GET();
assert.equal(status.headers.get('cache-control'), 'no-store');
assert.equal((await status.json()).mode, 'guide');
let reply = await (await api.POST(request('Tell me about HaloChat'))).json();
assert.equal(reply.mode, 'guide'); assert.match(reply.answer, /Firebase/); assert.match(reply.answer, /Room/);
reply = await (await api.POST(request('Is YENRIX finished?'))).json();
assert.match(reply.answer, /in progress|prototype/i);
assert.equal((await api.POST(request(''))).status, 400);
assert.equal((await api.POST(request('x'.repeat(1201)))).status, 400);
assert.equal((await api.POST(request('hello', { Origin: 'https://other.example' }))).status, 403);
assert.equal((await api.POST(request('hello', { 'Content-Type': 'text/plain' }))).status, 415);
assert.equal((await api.POST(request('hello', { 'Content-Length': '25000' }))).status, 413);
assert.equal((await api.POST(new Request(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: 'not json' }))).status, 400);
for (let i = 0; i < 12; i++) assert.equal((await api.POST(request('hello', { 'oai-authenticated-user-id': 'burst-check' }))).status, 200);
const limited = await api.POST(request('hello', { 'oai-authenticated-user-id': 'burst-check' }));
assert.equal(limited.status, 429); assert.equal(limited.headers.get('retry-after'), '5');

environment.OPENAI_API_KEY = 'test-fixture-not-a-real-key';
const originalFetch = globalThis.fetch;
globalThis.fetch = async (target, options) => {
  assert.equal(target, 'https://api.openai.com/v1/responses');
  const payload = JSON.parse(options.body);
  assert.equal(payload.store, false); assert.equal(payload.max_output_tokens, 450);
  assert.match(payload.instructions, /YENRIX is in progress/); assert.match(payload.instructions, /Nullclass/);
  assert.equal(payload.input.at(-1).content, 'What does Rishabh build?');
  return Response.json({ output: [{ type: 'message', content: [{ type: 'output_text', text: 'He builds Java backends and Android apps.' }] }] });
};
reply = await (await api.POST(request('What does Rishabh build?'))).json();
assert.equal(reply.mode, 'ai'); assert.match(reply.answer, /Java backends/);
globalThis.fetch = async () => { throw new Error('upstream unavailable'); };
reply = await (await api.POST(request('Tell me about HaloChat'))).json();
assert.equal(reply.mode, 'guide'); assert.match(reply.notice, /AI is taking a break/); assert.match(reply.answer, /Firebase/);
globalThis.fetch = originalFetch;

for (const [hour, expected] of [[0, 'dark'], [6, 'dark'], [7, 'light'], [18, 'light'], [19, 'dark'], [23, 'dark']]) assert.equal(resolveTheme('auto', hour), expected);
assert.equal(resolveTheme('light', 23), 'light'); assert.equal(resolveTheme('dark', 12), 'dark');
console.log('Passed: theme boundaries, manual overrides, factual guide, invalid requests, rate limits, AI request/response mapping, and graceful fallback.');

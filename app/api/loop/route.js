import { env } from 'cloudflare:workers';
import { guideStatus, answerQuestion } from '../../../lib/loop-api.js';

export const dynamic = 'force-dynamic';
export function GET() { return guideStatus(env); }
export function POST(request) { return answerQuestion(request, env); }

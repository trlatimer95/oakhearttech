// The site's only server code. Static pages are served straight from dist/; this Worker runs first only for /api/*
// (see run_worker_first in wrangler.jsonc).
//
//   POST /api/evaluate         { url, token }  quick checks, returns a partial result with the speed test pending
//   POST /api/evaluate/speed   { id }          runs PageSpeed and returns the finished result
//   POST /api/evaluate/event   { event, source }  adds one to a daily funnel count (no visitor information)
//   POST /api/evaluate/lead   { id, name, email }  marks that the visitor asked for the full report, emails them a link
//   GET  /api/report/<id>                      printable report, password protected (for Tyler)
//   GET  /api/report/<id>?k=<sig>              the same report for the visitor, from the signed link in their email

import { normalizeUrl } from '../src/lib/evaluation/url';
import { type Env, loadResult, rateLimited, recentResult, runQuick, runSpeed, saveResult, sha256 } from './evaluate';
import { verifyTurnstile } from './lookups';
import { authorized, renderReport } from './report';
import { reportLink, sendReportEmail, validEmail, validLink } from './email';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const fail = (error: string, status: number) => json({ error }, status);

const ID = /^[0-9a-f-]{36}$/;

// Funnel steps the evaluation page reports (src/scripts/website-evaluation.ts), counted per day and source.
//   view: page opened · focus: tapped the address box · submit: pressed Evaluate with an address
//   check_shown: the bot check asked for a tick · check_failed: the bot check never passed · result: results shown
const EVENTS = ['view', 'focus', 'submit', 'check_shown', 'check_failed', 'result'];
const SOURCES = ['facebook', 'instagram', 'google', 'other'];

async function readJson(req: Request): Promise<Record<string, unknown> | null> {
  if (!(req.headers.get('Content-Type') ?? '').includes('application/json')) return null;
  const text = await req.text();
  if (text.length > 4000) return null;
  try {
    const v = JSON.parse(text);
    return v && typeof v === 'object' ? v : null;
  } catch {
    return null;
  }
}

async function handle(req: Request, env: Env): Promise<Response> {
  const url = new URL(req.url);
  const path = url.pathname.replace(/\/+$/, '');

  if (path.startsWith('/api/report/') && req.method === 'GET') {
    const id = path.slice('/api/report/'.length);
    if (!ID.test(id)) return new Response('Not found.', { status: 404 });
    // The visitor's own copy: a signed link from their email, for an evaluation where they asked for the report.
    // Anything else needs Tyler's password.
    const visitor = await validLink(id, url.searchParams.get('k'), env.IP_SALT);
    if (!visitor && !authorized(req, env.REPORT_PASSWORD)) {
      return new Response('Password required.', { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="Oakheart reports", charset="UTF-8"' } });
    }
    const saved = await loadResult(env, id);
    if (!saved || (visitor && !saved.lead)) return new Response('Not found.', { status: 404 });
    return new Response(renderReport(saved.result, visitor ? 'visitor' : 'owner'), {
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'" },
    });
  }

  if (req.method !== 'POST') return fail('Not found.', 404);
  // Same-origin only: the page posts here, nobody else should.
  const origin = req.headers.get('Origin');
  if (origin && origin !== url.origin) return fail('Not allowed.', 403);
  const body = await readJson(req);
  if (!body) return fail('Bad request.', 400);

  if (path === '/api/evaluate/event') {
    const event = String(body.event ?? '');
    const source = String(body.source ?? '');
    if (!EVENTS.includes(event) || !SOURCES.includes(source)) return fail('Bad request.', 400);
    const day = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' }); // YYYY-MM-DD
    try {
      await env.DB.prepare('INSERT INTO evaluation_events (day, event, source, count) VALUES (?, ?, ?, 1) ON CONFLICT (day, event, source) DO UPDATE SET count = count + 1')
        .bind(day, event, source)
        .run();
    } catch (e) {
      console.error('event', e); // counting must never get in a visitor's way
    }
    return json({ ok: true });
  }

  if (path === '/api/evaluate') {
    const target = normalizeUrl(String(body.url ?? ''));
    if (!target.ok) return fail(target.error, 400);

    const ip = req.headers.get('CF-Connecting-IP');
    if (!env.TURNSTILE_SECRET) return fail('The evaluation isn’t set up yet. Please try again later.', 503);
    if (!(await verifyTurnstile(String(body.token ?? ''), env.TURNSTILE_SECRET, ip))) {
      return fail('We couldn’t confirm you’re a person. Refresh the page and try again.', 403);
    }

    const ipHash = await sha256(`${env.IP_SALT ?? 'oakheart'}:${ip ?? 'unknown'}`);
    const limited = await rateLimited(env, ipHash);
    if (limited === 'ip') return fail('You’ve run several evaluations in the last hour. Please try again a bit later, or book a walkthrough and I’ll look at it with you.', 429);
    if (limited === 'day') return fail('The evaluation is very busy today. Please try again tomorrow, or book a walkthrough.', 429);

    // A site evaluated in the last day gets the same results, without running PageSpeed again.
    const recent = await recentResult(env, target.host);
    if (recent) {
      const copy = { ...recent, id: crypto.randomUUID(), createdAt: recent.createdAt };
      await saveResult(env, copy, ipHash, true);
      return json(copy);
    }
    const r = await runQuick(env, target.origin, target.host, target.domain, ipHash);
    return 'error' in r ? fail(r.error, r.status) : json(r);
  }

  if (path === '/api/evaluate/speed') {
    const id = String(body.id ?? '');
    if (!ID.test(id)) return fail('Bad request.', 400);
    const r = await runSpeed(env, id);
    return 'error' in r ? fail(r.error, r.status) : json(r);
  }

  if (path === '/api/evaluate/lead') {
    const id = String(body.id ?? '');
    if (!ID.test(id)) return fail('Bad request.', 400);
    // Only the first request for each evaluation counts, so one evaluation (each needs Turnstile) sends one email.
    const first = await env.DB.prepare('UPDATE evaluations SET lead_submitted = 1 WHERE id = ? AND lead_submitted = 0').bind(id).run();
    const email = String(body.email ?? '').trim();
    if (!first.meta.changes || !validEmail(email) || !env.RESEND_API_KEY || !env.REPORT_FROM || !env.IP_SALT) return json({ ok: true, emailed: false });
    const saved = await loadResult(env, id);
    if (!saved) return json({ ok: true, emailed: false });
    const link = await reportLink(url.origin, id, env.IP_SALT);
    const emailed = await sendReportEmail(env.RESEND_API_KEY, env.REPORT_FROM, { name: String(body.name ?? '').slice(0, 100), email }, saved.result, link);
    return json({ ok: true, emailed });
  }

  return fail('Not found.', 404);
}

export default {
  async fetch(req, env): Promise<Response> {
    const url = new URL(req.url);
    if (!url.pathname.startsWith('/api/')) {
      const res = await env.ASSETS.fetch(req);
      // Staging (staging.oakhearttech.com) is a full copy of the site: keep it out of search results.
      if (!env.NOINDEX) return res;
      const out = new Response(res.body, res);
      out.headers.set('X-Robots-Tag', 'noindex, nofollow');
      return out;
    }
    try {
      return await handle(req, env);
    } catch (e) {
      console.error('api error', e);
      return fail('Something went wrong on our side. Please try again in a minute.', 500);
    }
  },

  // Weekly clean-up: evaluations are kept for 12 months (see the privacy policy).
  async scheduled(_event, env): Promise<void> {
    await env.DB.prepare('DELETE FROM evaluations WHERE created_at < ?').bind(Date.now() - 365 * 86_400_000).run();
    await env.DB.prepare("DELETE FROM evaluation_events WHERE day < date('now', '-365 days')").run();
  },
} satisfies ExportedHandler<Env>;

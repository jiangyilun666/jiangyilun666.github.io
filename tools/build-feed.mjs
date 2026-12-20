#!/usr/bin/env node
// Build feed.xml (RSS 2.0) from site-data.js — Devlog + Changelog.
// Usage: node tools/build-feed.mjs   (zero dependencies; run after editing site-data.js)
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const code = readFileSync(resolve(ROOT, 'site-data.js'), 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(code, sandbox, { filename: 'site-data.js' });
const D = sandbox.window.AETHER_V5;
if (!D) { console.error('site-data.js did not define window.AETHER_V5'); process.exit(1); }

const SITE = 'https://aetherj.xin/';
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
const rfc822 = (date) => {
  const d = new Date(`${String(date).slice(0, 10)}T12:00:00+08:00`);
  return isNaN(d.getTime()) ? new Date().toUTCString() : d.toUTCString();
};

const items = [];
for (const e of D.devlog || []) {
  items.push({
    date: e.date, kind: 'Devlog', id: e.id, title: e.title, link: `${SITE}#devlog`,
    desc: e.summary, cats: ['Devlog', ...(e.tags || [])],
  });
}
for (const c of D.changelog || []) {
  const bits = [];
  if (c.added && c.added.length) bits.push('Added: ' + c.added.join('；'));
  if (c.fixed && c.fixed.length) bits.push('Fixed: ' + c.fixed.join('；'));
  if (c.removed && c.removed.length) bits.push('Removed: ' + c.removed.join('；'));
  items.push({
    date: String(c.date).slice(0, 10), kind: 'Changelog', id: c.id,
    title: `${c.product} ${c.version}`, link: `${SITE}#changelog`,
    desc: (c.summary || '') + (bits.length ? ' — ' + bits.join(' — ') : ''),
    cats: ['Changelog', c.cat].filter(Boolean),
  });
}
items.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

const last = items.length ? items[0].date : (D.updated || new Date().toISOString().slice(0, 10));
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>Trust OS · Devlog &amp; Changelog — Aether_J</title>
  <link>${SITE}</link>
  <atom:link href="${SITE}feed.xml" rel="self" type="application/rss+xml" />
  <description>ATS V1 / OMNI / TrustGate / 证据链：开发日志与更新日志。还在做，就写下来；每个数字都能点开复验。</description>
  <language>zh-CN</language>
  <lastBuildDate>${rfc822(last)}</lastBuildDate>
  <generator>tools/build-feed.mjs</generator>
${items.map((it) => `  <item>
    <title>[${esc(it.kind)}] ${esc(it.title)}</title>
    <link>${esc(it.link)}</link>
    <guid isPermaLink="false">aetherj.xin/${esc(it.kind.toLowerCase())}/${esc(it.id)}</guid>
    <pubDate>${rfc822(it.date)}</pubDate>
${it.cats.map((c) => `    <category>${esc(c)}</category>`).join('\n')}
    <description>${esc(it.desc)}</description>
  </item>`).join('\n')}
</channel>
</rss>
`;
writeFileSync(resolve(ROOT, 'feed.xml'), xml);
console.log(`feed.xml written — ${items.length} items · latest ${last}`);

// Builds feed-en.xml and feed-ko.xml (RSS 2.0) from data/entries.js.
// Run from the repo root after editing entries:  node scripts/build-feed.js
const fs = require("fs");
const path = require("path");
global.window = {};
require(path.join(__dirname, "..", "data", "entries.js"));
require(path.join(__dirname, "..", "data", "regulations.js"));
const SITE = "https://ai-regulation-tracker.github.io/tracker/";
const regs = {};
(window.TRACKER_REGULATIONS || []).forEach((r) => (regs[r.id] = r));
const entries = (window.TRACKER_ENTRIES || []).slice().sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
const x = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rfc = (d) => {
  const p = String(d).split("-").map(Number);
  return new Date(Date.UTC(p[0], (p[1] || 1) - 1, p[2] || 1, 0, 0, 0)).toUTCString();
};
const T = {
  en: { title: "AI Regulation Tracker — News", desc: "The latest changes in AI laws, guidance and enforcement worldwide.", why: "Why it matters", src: "Source" },
  ko: { title: "AI 규제 트래커 — 뉴스", desc: "세계 AI 법·가이드라인·집행의 최신 변화.", why: "왜 중요한가", src: "출처" },
};
for (const lang of ["en", "ko"]) {
  const t = T[lang];
  const items = entries.slice(0, 50).map((e) => {
    const r = e.reg && regs[e.reg];
    const name = r ? (r.name && (r.name[lang] || r.name.en)) || "" : "";
    let body = `<p>${x(e.summary[lang])}</p>`;
    if (e.impact) body += `<p><b>${t.why}:</b> ${x(e.impact[lang])}</p>`;
    if (e.source) body += `<p>${t.src}: <a href="${x(e.source.url)}">${x(e.source.name)}</a></p>`;
    const link = `${SITE}#/updates/${encodeURIComponent(e.id)}`;
    return `    <item>
      <title>${x((r && r.flag ? r.flag + " " : "") + e.title[lang])}</title>
      <link>${x(link)}</link>
      <guid isPermaLink="false">${x(e.id)}</guid>
      <pubDate>${rfc(e.date)}</pubDate>
      ${name ? `<category>${x(name)}</category>\n      ` : ""}<description><![CDATA[${body}]]></description>
    </item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${x(t.title)}</title>
    <link>${SITE}#/updates</link>
    <atom:link href="${SITE}feed-${lang}.xml" rel="self" type="application/rss+xml"/>
    <description>${x(t.desc)}</description>
    <language>${lang}</language>
    <lastBuildDate>${rfc((window.TRACKER_META || {}).lastUpdated || entries[0].date)}</lastBuildDate>
${items.join("\n")}
  </channel>
</rss>
`;
  fs.writeFileSync(path.join(__dirname, "..", `feed-${lang}.xml`), xml);
  console.log(`feed-${lang}.xml: ${items.length} items`);
}

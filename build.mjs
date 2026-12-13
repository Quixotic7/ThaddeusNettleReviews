// Builds the site from posts/*.md into _site/. No dependencies: `node build.mjs`.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.join(ROOT, "_site");
const SITE = { title: "The Nettle Reviews", tagline: "Reviews by Thaddeus Nettle, a made-up critic who checks the facts first." };

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// --- front matter: simple "key: value" lines, tags as [a, b] or a, b ---
function parse(file) {
  const raw = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${file}: missing front matter`);
  const meta = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) meta[kv[1]] = kv[2].trim().replace(/^"(.*)"$/, "$1");
  }
  meta.tags = (meta.tags || "").replace(/^\[|\]$/g, "").split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);
  for (const k of ["title", "date"]) if (!meta[k]) throw new Error(`${file}: needs ${k}`);
  meta.slug = meta.slug || slugify(path.basename(file, ".md"));
  meta.draft = meta.draft === "true";
  return { meta, body: m[2] };
}

// --- a small Markdown subset: headings, paragraphs, lists, quotes, hr, code, emphasis, links ---
function inline(s) {
  return esc(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
}
function markdown(src) {
  const lines = src.split("\n"), out = [];
  let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith("```")) {
      const buf = []; i++;
      while (i < lines.length && !lines[i].startsWith("```")) buf.push(lines[i++]);
      i++; out.push(`<pre><code>${esc(buf.join("\n"))}</code></pre>`); continue;
    }
    let h = l.match(/^(#{1,4})\s+(.*)$/);
    if (h) { const n = h[1].length + 1; out.push(`<h${n}>${inline(h[2])}</h${n}>`); i++; continue; }
    if (/^(-{3,}|\*{3,})$/.test(l.trim())) { out.push("<hr>"); i++; continue; }
    if (l.startsWith(">")) {
      const buf = [];
      while (i < lines.length && lines[i].startsWith(">")) buf.push(lines[i++].replace(/^>\s?/, ""));
      out.push(`<blockquote>${markdown(buf.join("\n"))}</blockquote>`); continue;
    }
    const list = l.match(/^(\s*)([-*]|\d+\.)\s+/);
    if (list) {
      const ordered = /\d/.test(list[2]), items = [];
      while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*([-*]|\d+\.)\s+/, ""));
      const tag = ordered ? "ol" : "ul";
      out.push(`<${tag}>${items.map((t) => `<li>${inline(t)}</li>`).join("")}</${tag}>`); continue;
    }
    const buf = [];
    while (i < lines.length && lines[i].trim() && !/^(#|>|```|\s*([-*]|\d+\.)\s)/.test(lines[i])) buf.push(lines[i++]);
    out.push(`<p>${inline(buf.join(" "))}</p>`);
  }
  return out.join("\n");
}

const fmtDate = (d) => new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function page({ title, body, depth = 0, description = SITE.tagline }) {
  const up = "../".repeat(depth);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="stylesheet" href="${up}style.css">
<link rel="alternate" type="application/atom+xml" href="${up}feed.xml" title="${esc(SITE.title)}">
</head>
<body>
<header class="masthead"><a href="${up}index.html" class="brand">${esc(SITE.title)}</a><p>${esc(SITE.tagline)}</p></header>
<main>
${body}
</main>
<footer><p>Thaddeus Nettle is a fictional critic. Every review here is AI-assisted satire, and each one says what it was based on.</p></footer>
</body>
</html>
`;
}

const tagLinks = (tags, up) => tags.map((t) => `<a class="tag" href="${up}index.html?tag=${encodeURIComponent(t)}">${esc(t)}</a>`).join(" ");
const ratingText = (m) => (m.rating ? `${esc(m.rating)}` : m.rating_status ? esc(m.rating_status) : "");

// --- build ---
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, "posts"), { recursive: true });

const posts = fs.readdirSync(path.join(ROOT, "posts")).filter((f) => f.endsWith(".md"))
  .map((f) => parse(path.join(ROOT, "posts", f)))
  .filter((p) => !p.meta.draft || process.env.DRAFTS)
  .sort((a, b) => b.meta.date.localeCompare(a.meta.date) || a.meta.title.localeCompare(b.meta.title));

const index = [];
for (const { meta, body } of posts) {
  const html = markdown(body);
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  index.push({ slug: meta.slug, title: meta.title, deck: meta.deck || "", subject: meta.subject || "", date: meta.date,
    tags: meta.tags, rating: meta.rating || "", rating_status: meta.rating_status || "", text });
  const article = `<article class="post">
<p class="meta"><time datetime="${esc(meta.date)}">${fmtDate(meta.date)}</time>${meta.subject ? ` · <span>${esc(meta.subject)}</span>` : ""}</p>
<h1>${esc(meta.title)}</h1>
${meta.deck ? `<p class="deck">${inline(meta.deck)}</p>` : ""}
<p class="byline">By Thaddeus Nettle${ratingText(meta) ? ` · <span class="rating">${ratingText(meta)}</span>` : ""}</p>
${meta.basis ? `<p class="basis"><strong>Based on:</strong> ${inline(meta.basis)}</p>` : ""}
<div class="body">${html}</div>
<p class="tags">${tagLinks(meta.tags, "../")}</p>
${meta.disclosure ? `<aside class="disclosure">${inline(meta.disclosure)}</aside>` : ""}
<p><a href="../index.html">← All reviews</a></p>
</article>`;
  fs.writeFileSync(path.join(OUT, "posts", `${meta.slug}.html`), page({ title: `${meta.title} · ${SITE.title}`, body: article, depth: 1, description: meta.deck || meta.title }));
}

fs.writeFileSync(path.join(OUT, "posts.json"), JSON.stringify(index));

// The feed page: rendered in full for no-JS readers, then filtered by app.js.
const allTags = [...new Set(index.flatMap((p) => p.tags))].sort();
const card = (p) => `<li class="card" data-slug="${esc(p.slug)}">
<p class="meta"><time datetime="${esc(p.date)}">${fmtDate(p.date)}</time>${p.subject ? ` · ${esc(p.subject)}` : ""}${p.rating ? ` · <span class="rating">${esc(p.rating)}</span>` : ""}</p>
<h2><a href="posts/${esc(p.slug)}.html">${esc(p.title)}</a></h2>
${p.deck ? `<p class="deck">${esc(p.deck)}</p>` : ""}
<p class="tags">${tagLinks(p.tags, "")}</p>
</li>`;
const feed = `<section class="finder" aria-label="Search reviews">
<label for="q">Search</label>
<input id="q" type="search" placeholder="Title, subject, words in the review…" autocomplete="off">
<div class="tagbar" role="group" aria-label="Filter by tag">${allTags.map((t) => `<button type="button" class="tag" aria-pressed="false" data-tag="${esc(t)}">${esc(t)}</button>`).join(" ")}</div>
<p id="status" class="status" aria-live="polite">${index.length} review${index.length === 1 ? "" : "s"}</p>
</section>
<ol id="feed" class="feed">
${index.map(card).join("\n")}
</ol>
<script src="app.js" defer></script>`;
fs.writeFileSync(path.join(OUT, "index.html"), page({ title: SITE.title, body: feed }));

// Atom feed. Set SITE_URL in the deploy so links are absolute.
const base = (process.env.SITE_URL || "").replace(/\/$/, "");
const atom = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
<title>${esc(SITE.title)}</title>
<id>${esc(base || "urn:nettle-reviews")}/</id>
<updated>${index[0] ? index[0].date + "T00:00:00Z" : new Date().toISOString()}</updated>
<link href="${esc(base)}/"/>
${index.map((p) => `<entry><title>${esc(p.title)}</title><id>${esc(base)}/posts/${esc(p.slug)}.html</id><link href="${esc(base)}/posts/${esc(p.slug)}.html"/><updated>${p.date}T00:00:00Z</updated><author><name>Thaddeus Nettle</name></author>${p.tags.map((t) => `<category term="${esc(t)}"/>`).join("")}<summary>${esc(p.deck || p.text.slice(0, 200))}</summary></entry>`).join("\n")}
</feed>
`;
fs.writeFileSync(path.join(OUT, "feed.xml"), atom);

for (const f of ["style.css", "app.js"]) fs.copyFileSync(path.join(ROOT, "assets", f), path.join(OUT, f));
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
console.log(`Built ${index.length} post(s), ${allTags.length} tag(s) into _site/`);

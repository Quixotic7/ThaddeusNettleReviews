// Builds the site from posts/*.md into _site/. No dependencies: `node build.mjs`.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.join(ROOT, "_site");
const SITE = {
  title: "Thaddeus Nettle Reviews",
  tagline: "The pursuit of excellence. The inconvenience of everything else.",
  description: "Music technology, software and creative ambition, reviewed by Thaddeus Nettle, a fictional critic who checks the facts first.",
  repo: "https://github.com/Quixotic7/ThaddeusNettleReviews",
  skill: "https://github.com/Quixotic7/ThaddeusNettleSkill",
};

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
const IMG = /^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)\s*$/;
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
    // Images: ![alt](img/path "caption") alone on a line. Several in a row make a gallery of screens,
    // drawn with hard pixels at twice their size.
    if (IMG.test(l)) {
      const figs = [];
      while (i < lines.length && IMG.test(lines[i])) figs.push(lines[i++].match(IMG));
      const fig = ([, alt, src, cap]) => `<figure><img src="${esc(src.startsWith("img/") ? "../" + src : src)}" alt="${esc(alt)}" loading="lazy">${cap ? `<figcaption>${inline(cap)}</figcaption>` : ""}</figure>`;
      out.push(figs.length > 1 ? `<div class="gallery">${figs.map(fig).join("")}</div>` : fig(figs[0]));
      continue;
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
    while (i < lines.length && lines[i].trim() && !/^(#|>|```|!\[|\s*([-*]|\d+\.)\s)/.test(lines[i])) buf.push(lines[i++]);
    out.push(`<p>${inline(buf.join(" "))}</p>`);
  }
  return out.join("\n");
}


const fmtDate = (d, month = "long") => new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month, year: "numeric", timeZone: "UTC" });
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const HAS_FONTS = fs.existsSync(path.join(ROOT, "assets", "fonts", "fonts.css"));
const base = (process.env.SITE_URL || "").replace(/\/$/, "");

const NAV = [["from-desk", "From the desk"], ["study", "The study"], ["thaddeus", "Concerning Thaddeus"], ["archive", "Archive"], ["reading-room", "Reading room"], ["method", "Method"]];

function page({ title, body, depth = 0, description = SITE.description, home = false, count = 0, urlPath = "" }) {
  const up = "../".repeat(depth);
  const nav = NAV.map(([id, label]) => `<a href="${home ? "" : up + "index.html"}#${id}">${label}</a>`).join("\n");
  const social = base ? `<meta property="og:image" content="${base}/img/social.jpg">\n<meta property="og:url" content="${base}/${urlPath}">\n` : "";
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="theme-color" content="#0d1310">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="${home ? "website" : "article"}">
<meta name="twitter:card" content="summary_large_image">
${social}<link rel="icon" type="image/png" sizes="32x32" href="${up}img/favicon-32.png">
<link rel="apple-touch-icon" href="${up}img/apple-touch-icon.png">
<link rel="stylesheet" href="${up}style.css">${HAS_FONTS ? `\n<link rel="stylesheet" href="${up}fonts/fonts.css">` : ""}
<link rel="alternate" type="application/atom+xml" href="${up}feed.xml" title="${esc(SITE.title)}">
</head>
<body class="${home ? "home" : "inner"}">
<a class="skip" href="#main">Skip to content</a>
<div class="wrap">
<div class="topbar micro">
<div>Music technology criticism · ${plural(count, "review")} on record</div>
<div><a href="${up}feed.xml">Atom feed</a> · <a href="${SITE.repo}">Repository ↗</a></div>
</div>
<header class="masthead">
<div class="mast-flex">
<div class="mast-side"><img class="seal" src="${up}img/emblem.webp" width="74" height="74" alt=""><span>The seal<br>of scrutiny</span></div>
<div class="brand">
<${home ? "h1" : "p"} class="brand-title"><a href="${up}index.html"><img src="${up}img/wordmark.webp" width="1400" height="467" alt="${esc(SITE.title)}"></a></${home ? "h1" : "p"}>
<p class="tagline">${esc(SITE.tagline)}</p>
</div>
<div class="mast-side right"><span>Dark by default<br>Checked before cruel</span><img class="seal" src="${up}img/emblem.webp" width="74" height="74" alt=""></div>
</div>
<nav class="nav" aria-label="Sections">
${nav}
</nav>
</header>
<main id="main">
${body}
</main>
<footer id="method">
<div>
<strong>${esc(SITE.title)}</strong>
<p>Music technology, software and creative ambition, subject to an unnecessary degree of scrutiny.</p>
<p><a class="read" href="${SITE.skill}">The critic skill ↗</a> · <a class="read" href="${up}feed.xml">Atom feed</a></p>
<div class="foot-flex"><img src="${up}img/emblem.webp" width="58" height="58" alt=""><span>The seal of scrutiny.<br>Established with reservations.</span></div>
</div>
<div class="foot-panel">
<strong>Method and disclosure</strong>
<p>Thaddeus Nettle is a fictional critic. Every review here is AI-assisted satire, not an independent endorsement. Each one says what it was based on, and when the publisher made the thing reviewed, the review says so.</p>
<p>Opinions and scores are his. Facts are checked against the thing itself before he is allowed to be rude about them.</p>
</div>
</footer>
</div>
</body>
</html>
`;
}

const tagLinks = (tags, up) => tags.map((t) => `<a class="tag small" href="${up}index.html?tag=${encodeURIComponent(t)}#archive">${esc(t)}</a>`).join(" ");
const ratingText = (m) => esc(m.rating || m.rating_status || "");
const shortRating = (p) => (p.rating ? esc(p.rating) : p.rating_status ? esc(p.rating_status.split(":")[0]) : "");

// --- build ---
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, "posts"), { recursive: true });

const posts = fs.readdirSync(path.join(ROOT, "posts")).filter((f) => f.endsWith(".md"))
  .map((f) => parse(path.join(ROOT, "posts", f)))
  .filter((p) => !p.meta.draft || process.env.DRAFTS)
  .sort((a, b) => b.meta.date.localeCompare(a.meta.date) || a.meta.title.localeCompare(b.meta.title));
const count = posts.length;

const index = [];
for (const { meta, body } of posts) {
  const html = markdown(body).replace("<p>", '<p class="drop">');
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  index.push({ slug: meta.slug, title: meta.title, deck: meta.deck || "", subject: meta.subject || "", date: meta.date,
    tags: meta.tags, rating: meta.rating || "", rating_status: meta.rating_status || "", text });
  const article = `<article class="post reading">
<p class="meta"><time datetime="${esc(meta.date)}">${fmtDate(meta.date)}</time>${meta.subject ? ` · ${esc(meta.subject)}` : ""}</p>
<h1>${esc(meta.title)}</h1>
${meta.deck ? `<p class="deck">${inline(meta.deck)}</p>` : ""}
<p class="byline meta">By Thaddeus Nettle${ratingText(meta) ? ` · <span class="rating">${ratingText(meta)}</span>` : ""}</p>
${meta.basis ? `<p class="note"><strong>Based on:</strong> ${inline(meta.basis)}</p>` : ""}
${meta.note ? `<p class="note"><strong>Note:</strong> ${inline(meta.note)}</p>` : ""}
${meta.disclosure ? `<aside class="disclosure"><strong>Disclosure.</strong> ${inline(meta.disclosure)}</aside>` : ""}
<div class="body">${html}</div>
<p class="tags">${tagLinks(meta.tags, "../")}</p>
<p><a class="read" href="../index.html#archive">← The archive</a></p>
</article>`;
  fs.writeFileSync(path.join(OUT, "posts", `${meta.slug}.html`),
    page({ title: `${meta.title} · ${SITE.title}`, body: article, depth: 1, description: meta.deck || meta.title, count, urlPath: `posts/${meta.slug}.html` }));
}

fs.writeFileSync(path.join(OUT, "posts.json"), JSON.stringify(index));

// --- home page: identity sections, the newest review, and the searchable archive ---
const allTags = [...new Set(index.flatMap((p) => p.tags))].sort();
const latest = index[0];
const row = (p) => `<li class="archive-row" data-slug="${esc(p.slug)}">
<div>
<p class="meta"><time datetime="${esc(p.date)}">${fmtDate(p.date, "short")}</time>${shortRating(p) ? ` · ${shortRating(p)}` : ""}${p.subject ? ` · ${esc(p.subject)}` : ""}</p>
<h3><a href="posts/${esc(p.slug)}.html">${esc(p.title)}</a></h3>
${p.deck ? `<p class="deck">${esc(p.deck)}</p>` : ""}
<p class="tags">${tagLinks(p.tags, "")}</p>
</div>
<a class="read" href="posts/${esc(p.slug)}.html" aria-label="Read ${esc(p.title)}">↗</a>
</li>`;

const home = `<figure class="reel">
<video autoplay muted loop playsinline preload="auto" poster="img/spiral-poster.jpg" width="640" height="264" aria-label="A looping pixel animation: mirrored, kaleidoscopic portraits and synthesizer panels spiralling in jewel colours.">
<source src="img/spiral.webm" type="video/webm">
<source src="img/spiral.mp4" type="video/mp4">
</video>
</figure>
<section class="hero" aria-label="Introduction">
<div class="hero-grid">
<div class="hero-art"><img src="img/hero.webp" width="1672" height="941" alt="Pixel-art scene: Thaddeus Nettle at his desk in an Art Deco listening room, pen in hand over a modular patch guide, with a modular synthesizer, a Commodore 64 and a tea tray behind him."></div>
<div class="hero-copy">
<p class="eyebrow micro">Publication identity</p>
<h2 class="display">An editor, a study, and several avoidable standards.</h2>
<p>Reviews of music technology, software and creative ambition by Thaddeus Nettle: a fictional critic who is hard to impress and checks every fact before he is rude about it.</p>
${latest ? `<a class="btn" href="posts/${esc(latest.slug)}.html">Read the latest review</a>` : ""}
<p class="signature">— Thaddeus Nettle</p>
</div>
</div>
</section>

<div class="ticker">
<p><b>Current grievance:</b> The assumption that a surname is a valid logo system.</p>
<p><b>Editorial standard:</b> Clarity, wit, and enough brass trim to be taken seriously.</p>
<p><b>House rule:</b> Dark backgrounds only; the reviewer objects to retinal punishment.</p>
</div>

<section id="from-desk">
<div class="section-head"><h2>From the desk</h2><p class="micro">Latest published review</p></div>
<div class="feature-grid">
${latest ? `<article class="feature-main">
<p class="meta">${fmtDate(latest.date, "short")}${latest.tags.length ? " · " + latest.tags.map(esc).join(" · ") : ""}</p>
<h3><a href="posts/${esc(latest.slug)}.html">${esc(latest.title)}</a></h3>
${latest.deck ? `<p>${esc(latest.deck)}</p>` : ""}
<p><a class="read" href="posts/${esc(latest.slug)}.html">Read the review</a></p>
</article>` : `<article class="feature-main"><p>Nothing has been published yet. He is still deciding what deserves him.</p></article>`}
<aside class="feature-side">
<p class="micro">A matter of principle</p>
<blockquote>“A publication should not look as though it has arrived accidentally.”</blockquote>
<p class="meta">— T. Nettle</p>
</aside>
</div>
</section>

<section id="study">
<div class="section-head"><h2>The study</h2><p class="micro">Where the reviews are written</p></div>
<div class="lore-grid">
<div class="study-card">
<img src="img/study.webp" width="1448" height="1086" loading="lazy" alt="Pixel-art portrait of Thaddeus Nettle in his Art Deco study, with a handwritten modular patch guide, a tea service and a Commodore 64.">
<h3>A room arranged for judgment.</h3>
<p>Here, Thaddeus drafts modular patch notes by hand, keeps a Commodore 64 on active duty, and conducts tea with greater seriousness than many people conduct entire meetings.</p>
<div class="bullets">
<div class="bullet"><h4>The patch guide</h4><p>Handwritten signal chains, filter notes, and diagrams from the pre-preset age.</p></div>
<div class="bullet"><h4>The tea pet</h4><p>A silent editorial confidant whose restraint is admired and, on occasion, envied.</p></div>
<div class="bullet"><h4>The Commodore 64</h4><p>A standing rebuke to software bloat and a reminder that limitation can sharpen intent.</p></div>
<div class="bullet"><h4>The suit</h4><p>Polka dots, brass, and tailoring: repetition, discipline, and decorative confidence.</p></div>
</div>
</div>
<div>
<details open><summary>Why Art Deco?</summary><p>Because it gives Thaddeus a visual world equal to his temperament: geometric, cultivated, slightly severe, and incapable of believing that ornament should exist without a plan.</p></details>
<details><summary>Why no nettle plant?</summary><p>He loathes the plant. The surname is not a branding brief. His seal is his spectacles, a raised eyebrow, a pen nib and his monogram: the instruments of criticism.</p></details>
<details><summary>Why so dark?</summary><p>The reviewer objects to bright pages. This is a site for evening reading: warm ivory text against deep forest and walnut darkness.</p></details>
<details><summary>Is any of this real?</summary><p>Thaddeus is fictional, and so are his study, his tea pet and his suit. The facts in his reviews are the part that is real, and they are checked.</p></details>
</div>
</div>
</section>

<section id="thaddeus">
<div class="section-head"><h2>Concerning Thaddeus</h2><p class="micro">Character position</p></div>
<div class="lore-grid">
<div>
<h3 class="lore-head">A critic first. A character second. A mascot not at all.</h3>
<p>Thaddeus Nettle is a fictional critic of music technology, software, instruments, and the strange lengths people will go to in order to avoid finishing a composition. He is refined, suspicious of convenience, fond of craft, and personally inconvenienced by being impressed.</p>
<p>He wants the site to feel like a publication, not a content feed: formal typography, deliberate spacing, visible standards, and an atmosphere of editorial self-importance sustained just long enough to become funny.</p>
</div>
<div>
<details open><summary>His critical philosophy</summary><p>Complexity must justify itself. Character outranks conformity. A free instrument can be every bit as worth discussing as an expensive one, and a flawed but fascinating tool is preferable to competent dullness.</p></details>
<details><summary>His design taste</summary><p>Late-1920s elegance, geometric rigor, brass, dark lacquer, careful light, and decorative systems that know when to stop.</p></details>
<details><summary>His relationship with the plant</summary><p>Hostile. He considers the actual nettle an aggressively designed organism with poor user experience.</p></details>
<details><summary>His editorial department</summary><p>Thaddeus Nettle, a tea pet, a Commodore 64, and a modular system whose judgment is respected but never trusted.</p></details>
</div>
</div>
</section>

<section id="archive">
<div class="section-head"><h2>The archive</h2><p class="micro">Search, or filter by tag</p></div>
<div class="finder">
<input id="q" type="search" placeholder="Search subjects, titles, grievances…" aria-label="Search the archive" autocomplete="off">
<div class="tagbar" role="group" aria-label="Filter by tag">${allTags.map((t) => `<button type="button" class="tag" aria-pressed="false" data-tag="${esc(t)}">${esc(t)}</button>`).join(" ")}</div>
</div>
<ol id="feed" class="feed">
${index.map(row).join("\n")}
</ol>
<p id="status" class="status" aria-live="polite">${plural(count, "review")} on record.</p>
</section>

<section id="reading-room">
<div class="section-head"><h2>The reading room</h2><p class="micro">A specimen of the house style</p></div>
<article class="reading">
<p class="eyebrow micro">Illustrative editorial copy</p>
<h3>On matters of taste, and other avoidable compromises.</h3>
<p class="note">This shows how a review reads on these pages. It is not a published review.</p>
<p class="drop">An instrument may be elaborate, eccentric, or even a touch unreasonable, provided its difficulties produce a corresponding reward. Thaddeus does not object to complexity in principle. He objects to complexity that has mistaken mere accumulation for depth.</p>
<p>In practice this means he is willing to forgive a stubborn interface, but not an incoherent one; a limited machine, but not a lazy one; ornament, but only where ornament has developed the good manners to cooperate with structure.</p>
</article>
</section>
<script src="app.js" defer></script>`;
fs.writeFileSync(path.join(OUT, "index.html"), page({ title: SITE.title, body: home, home: true, count }));

// Atom feed. SITE_URL is set by the deploy so links are absolute.
const atom = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
<title>${esc(SITE.title)}</title>
<subtitle>${esc(SITE.description)}</subtitle>
<id>${esc(base || "urn:nettle-reviews")}/</id>
<updated>${index[0] ? index[0].date + "T00:00:00Z" : new Date().toISOString()}</updated>
<link href="${esc(base)}/"/>
<icon>${esc(base)}/img/favicon-32.png</icon>
${index.map((p) => `<entry><title>${esc(p.title)}</title><id>${esc(base)}/posts/${esc(p.slug)}.html</id><link href="${esc(base)}/posts/${esc(p.slug)}.html"/><updated>${p.date}T00:00:00Z</updated><author><name>Thaddeus Nettle</name></author>${p.tags.map((t) => `<category term="${esc(t)}"/>`).join("")}<summary>${esc(p.deck || p.text.slice(0, 200))}</summary></entry>`).join("\n")}
</feed>
`;
fs.writeFileSync(path.join(OUT, "feed.xml"), atom);

for (const f of ["style.css", "app.js"]) fs.copyFileSync(path.join(ROOT, "assets", f), path.join(OUT, f));
fs.cpSync(path.join(ROOT, "assets", "img"), path.join(OUT, "img"), { recursive: true });
if (HAS_FONTS) fs.cpSync(path.join(ROOT, "assets", "fonts"), path.join(OUT, "fonts"), { recursive: true });
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
console.log(`Built ${count} post(s), ${allTags.length} tag(s) into _site/`);

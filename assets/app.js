// The reel: no motion for readers who ask for less; they get the still and the controls.
const reel = document.querySelector(".reel video");
if (reel && matchMedia("(prefers-reduced-motion: reduce)").matches) { reel.removeAttribute("autoplay"); reel.pause(); reel.controls = true; }

// Archive search and tag filter. State lives in the URL: ?q=words&tag=a&tag=b (all chosen tags must match).
(async () => {
  const posts = await fetch("posts.json").then((r) => r.json());
  const q = document.getElementById("q");
  const status = document.getElementById("status");
  const buttons = [...document.querySelectorAll(".tagbar .tag")];
  const rows = new Map([...document.querySelectorAll("#feed .archive-row")].map((el) => [el.dataset.slug, el]));

  const params = new URLSearchParams(location.search);
  q.value = params.get("q") || "";
  const chosen = new Set(params.getAll("tag"));

  function apply() {
    const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const p of posts) {
      const hay = `${p.title} ${p.deck} ${p.subject} ${p.tags.join(" ")} ${p.text}`.toLowerCase();
      const ok = [...chosen].every((t) => p.tags.includes(t)) && words.every((w) => hay.includes(w));
      rows.get(p.slug).hidden = !ok;
      if (ok) shown++;
    }
    for (const b of buttons) b.setAttribute("aria-pressed", chosen.has(b.dataset.tag));
    const filtered = chosen.size || words.length;
    const filters = [...chosen].map((t) => `“${t}”`).join(" and ");
    status.textContent = shown === 0
      ? "No reviews match. An unusually quiet grievance department."
      : (filtered ? `${shown} of ${posts.length}` : `${shown}`) + ` review${(filtered ? posts.length : shown) === 1 ? "" : "s"}` +
        (filters ? ` tagged ${filters}` : "") + (words.length ? ` matching “${q.value.trim()}”` : "") + (filtered ? "." : " on record.");

    const next = new URLSearchParams();
    if (q.value.trim()) next.set("q", q.value.trim());
    for (const t of chosen) next.append("tag", t);
    history.replaceState(null, "", (next.toString() ? `?${next}` : location.pathname) + location.hash);
  }

  q.addEventListener("input", apply);
  for (const b of buttons) b.addEventListener("click", () => {
    chosen.has(b.dataset.tag) ? chosen.delete(b.dataset.tag) : chosen.add(b.dataset.tag);
    apply();
  });
  // Tag links inside archive rows filter in place instead of reloading.
  document.getElementById("feed").addEventListener("click", (e) => {
    const a = e.target.closest("a.tag");
    if (!a) return;
    e.preventDefault();
    chosen.clear();
    chosen.add(new URL(a.href).searchParams.get("tag"));
    apply();
  });
  apply();
  // The archive sits below images and sections; land on it once the rows are filtered.
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
})();

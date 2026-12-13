// Feed search and tag filter. State lives in the URL: ?q=words&tag=a&tag=b (all chosen tags must match).
(async () => {
  const posts = await fetch("posts.json").then((r) => r.json());
  const q = document.getElementById("q");
  const status = document.getElementById("status");
  const buttons = [...document.querySelectorAll(".tagbar .tag")];
  const cards = new Map([...document.querySelectorAll("#feed .card")].map((el) => [el.dataset.slug, el]));

  const params = new URLSearchParams(location.search);
  q.value = params.get("q") || "";
  const chosen = new Set(params.getAll("tag"));

  function apply() {
    const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const p of posts) {
      const hay = `${p.title} ${p.deck} ${p.subject} ${p.tags.join(" ")} ${p.text}`.toLowerCase();
      const ok = [...chosen].every((t) => p.tags.includes(t)) && words.every((w) => hay.includes(w));
      cards.get(p.slug).hidden = !ok;
      if (ok) shown++;
    }
    for (const b of buttons) b.setAttribute("aria-pressed", chosen.has(b.dataset.tag));
    const filters = [...chosen].map((t) => `“${t}”`).join(" and ");
    status.textContent = `${shown} of ${posts.length} review${posts.length === 1 ? "" : "s"}` +
      (filters ? ` tagged ${filters}` : "") + (words.length ? ` matching “${q.value.trim()}”` : "");

    const next = new URLSearchParams();
    if (q.value.trim()) next.set("q", q.value.trim());
    for (const t of chosen) next.append("tag", t);
    history.replaceState(null, "", next.toString() ? `?${next}` : location.pathname);
  }

  q.addEventListener("input", apply);
  for (const b of buttons) b.addEventListener("click", () => {
    chosen.has(b.dataset.tag) ? chosen.delete(b.dataset.tag) : chosen.add(b.dataset.tag);
    apply();
  });
  // Tag links inside cards filter in place instead of reloading.
  document.getElementById("feed").addEventListener("click", (e) => {
    const a = e.target.closest("a.tag");
    if (!a) return;
    e.preventDefault();
    chosen.clear();
    chosen.add(new URL(a.href).searchParams.get("tag"));
    apply();
  });
  apply();
})();

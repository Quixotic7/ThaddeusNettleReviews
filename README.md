# The Nettle Reviews

Reviews by Thaddeus Nettle, a made-up critic. Each review is one post; the home page is a feed you can search and filter by tag.

No dependencies. Needs Node 18 or newer.

## Add a review

1. Copy `posts/_template.md` to `posts/YYYY-MM-DD-short-name.md`
2. Fill in the front matter and write the review in Markdown
3. Delete `draft: true`
4. Push to `main`. GitHub Actions builds and publishes the site.

## Preview locally

```bash
node build.mjs && python3 -m http.server -d _site 8000
```

Then open http://localhost:8000. Add `DRAFTS=1` before `node` to include drafts.

## Front matter

| Field | Needed | Notes |
|---|---|---|
| `title` | yes | |
| `date` | yes | `YYYY-MM-DD`; the feed sorts by it |
| `tags` | no | `[a, b]`; lower-cased; become the filter buttons |
| `deck`, `subject`, `basis`, `disclosure` | no | shown on the post |
| `rating` or `rating_status` | no | score, or why there is none |
| `slug` | no | defaults to the file name |
| `draft` | no | `true` keeps it off the site |

Search matches every word typed against title, deck, subject, tags and body. Several tags chosen means a post must have all of them. Both live in the URL (`?q=reverb&tag=plugins`), so a filtered feed can be linked.

## Publishing

`.github/workflows/pages.yml` builds on every push to `main` and deploys to GitHub Pages. In the repo's Settings → Pages, set Source to **GitHub Actions** once.

The skill behind the critic: https://github.com/Quixotic7/ThaddeusNettleSkill (CC BY 4.0).

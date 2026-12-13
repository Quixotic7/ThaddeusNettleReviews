# Thaddeus Nettle Reviews

**Read it: https://quixotic7.github.io/ThaddeusNettleReviews/**

![Thaddeus Nettle Reviews](assets/img/social.jpg)

Music technology, software and creative ambition, reviewed by Thaddeus Nettle: a fictional critic who is hard to impress and checks every fact before he is rude about it. Every review is AI-assisted satire and says what it was based on.

Each review is its own page. The home page introduces Thaddeus and his study, shows the latest review, and holds the archive, which you can search and filter by tag. There is also an [Atom feed](https://quixotic7.github.io/ThaddeusNettleReviews/feed.xml).

The reviews are written with the [Thaddeus Nettle skill](https://github.com/Quixotic7/ThaddeusNettleSkill).

## How it is built

A static site with no dependencies. One Node script (Node 18 or newer) turns Markdown posts into HTML, and GitHub Pages serves the result.

| Path | What it is |
|---|---|
| `posts/` | One Markdown file per review, plus `_template.md` |
| `build.mjs` | The build: front matter, Markdown, pages, search index, Atom feed |
| `assets/style.css` | The look |
| `assets/app.js` | Archive search and tag filter |
| `assets/img/` | Wordmark, emblem, artwork and icons |
| `.github/workflows/pages.yml` | Builds and publishes on every push to `main` |
| `_site/` | Build output (not committed) |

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
| `deck`, `subject`, `basis`, `note`, `disclosure` | no | shown on the post; `note` is for later corrections or updates |
| `rating` or `rating_status` | no | score, or why there is none |
| `slug` | no | defaults to the file name |
| `draft` | no | `true` keeps it off the site |

Images: put them in `assets/img/reviews/<review>/` and write `![alt text](img/reviews/<review>/file.webp "caption")` on a line of its own. Several image lines in a row become a gallery drawn with hard pixels at twice their size, for screen captures at native resolution.

Search matches every word typed against title, deck, subject, tags and body. Several tags chosen means a post must have all of them. Both live in the URL (`?q=reverb&tag=plugins`), so a filtered feed can be linked.

## Look and assets

Dark Art Deco, from the v3 brand package. Images live in `assets/img/` (web-sized WebP and PNG made from the package's originals). The emblem is the logo; there is no nettle plant, by request of the critic.

### Adding the Bifur font

Bifur is commercial and is not in this repo. With a licence that allows web use:

1. Put the web font at `assets/fonts/bifur.woff2`
2. Create `assets/fonts/fonts.css` containing:
   ```css
   @font-face { font-family: "Bifur"; src: url("bifur.woff2") format("woff2"); font-display: swap; }
   ```
3. Rebuild. Section heads, the hero title and drop caps switch to Bifur; until then they use Futura or Avenir. The masthead stays `wordmark.webp`.

## Publishing

`.github/workflows/pages.yml` builds on every push to `main` and deploys to GitHub Pages, usually within a minute. Pages is set to publish from GitHub Actions. Running it by hand: Actions → Publish site → Run workflow.

## Credits

The [Thaddeus Nettle skill](https://github.com/Quixotic7/ThaddeusNettleSkill) that writes the reviews is by Quixotic7, licensed CC BY 4.0.

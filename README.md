# AI Playground website

Static site for the AI Playground (uOttawa Faculty of Engineering). No build step: serve the folder from any web host.

```
index.html          the whole site; content lives in the <script id="pg-data"> JSON block
img/                logo, favicon, event posters
workshops/w1/       slide PDFs for each workshop
activities/m1-1/    one folder per Articulate Storyline activity (story.html at the top level)
.nojekyll           tells GitHub Pages to serve every file as-is
```

## Publish on GitHub Pages (free)

1. Create a public repository named `<org>.github.io` in the GitHub organization that owns the site.
2. Push the contents of this folder (including `.nojekyll`) to the `main` branch.
3. Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
4. After about a minute the site is live at `https://<org>.github.io/`.

## Common updates

- **New workshop materials:** put the PDF in `workshops/w8/`, then add an entry to `"workshops"` with a `"materials"` list (`"kind"`: Slides or Notebook, `"title"`, `"url"`: `workshops/w8/file.pdf` or an `https://` link, `"note"`).
- **Upcoming dated session:** add an entry to `"sessions"` (`"date"` as `YYYY-MM-DD`, `"time"`, `"location"`, `"registerUrl"`). The home page shows the next one.
- **New Storyline activity (e.g. Module 7):** in Storyline, publish to Web or LMS, unzip into `activities/m7-1/` so that `activities/m7-1/story.html` exists, then set `"path": "m7-1"` and `"slides"` on that activity in `"modules"`.
- **Organizers and alumni:** the `"organizers"` and `"alumni"` lists (name, role, affiliation, years, photo, link). Leave `"name"` empty to show a "Name to come" card.
- **Project applications:** `"project"` → `"applyUrl"` and `"applyDeadline"`.
- **Banner, Discord link, completion form:** the `"site"` object.

Students' "Done" ticks are stored in their own browser (localStorage); the site has no accounts or tracking.

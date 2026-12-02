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

- **New workshop:** add an entry to `"workshops"` with `"title"`, `"date"` (`YYYY-MM-DD`), `"time"`, `"location"` and a `"materials"` list (`"kind"`: Slides or Notebook, `"title"`, `"url"`: `workshops/w8/file.pdf` or an `https://` link, `"note"`). Put PDFs in `workshops/w8/`. A workshop whose date has not passed appears under "Upcoming sessions" and as "Next workshop" on the home page automatically.
- **Other dated session** (not part of the numbered series): add an entry to `"sessions"` (`"title"`, `"date"`, `"time"`, `"location"`, optional `"registerUrl"`).
- **New Storyline activity (e.g. Module 7):** in Storyline, publish to Web or LMS, unzip into `activities/m7-1/` so that `activities/m7-1/story.html` exists, then set `"path": "m7-1"` and `"slides"` on that activity in `"modules"`.
- **Team page:** `"directors"` holds the directors, `"organizers"` current members and `"alumni"` past instructors. Each person has `"name"`, `"role"`, `"years"`, `"photo"` (put the image in `img/team/` and write `img/team/first-last.jpg`) and `"bio"` (a list of paragraphs).
- **Project applications:** `"project"` → `"applyUrl"` and `"applyDeadline"`.
- **Banner, Discord link, completion form:** the `"site"` object.

Students' "Done" ticks are stored in their own browser (localStorage); the site has no accounts or tracking.

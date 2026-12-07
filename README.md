# AI Playground website

Static site for the AI Playground (uOttawa Faculty of Engineering). No build step: serve the folder from any web host.

```
index.html          the whole site (English and French); content lives in the <script id="pg-data"> JSON block
fr/index.html       short address for the French version: /fr/ redirects to /?lang=fr
img/                logo, favicon, event posters; img/team/ holds the team photos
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

## French version

Visitors switch language with the FR / EN button in the header. The site opens in French for browsers set to French, and `?lang=fr` (or `/fr/`) links straight to it; `?lang=en` forces English.

- **Content:** any text field in the data block can have a French twin with the same name plus `_fr`, placed right after it: `"title"` and `"title_fr"`, `"bio"` and `"bio_fr"`, `"note"` and `"note_fr"`. When you add or change English text, add or change its `_fr` twin too. A field without a twin is shown in English on the French pages.
- **Interface wording** (menu, buttons, section headings): the `FR` table near the top of `<script id="pg-app">`. The English sentence is the key, the French sentence the value.
- **Slides and Storyline activities** are not translated by the site; the French pages label them "en anglais". When a French file exists, point `"url_fr"` (materials) or `"path_fr"` (activities) at it and update the `"note_fr"`.

Students' "Done" ticks are stored in their own browser (localStorage); the site has no accounts or tracking.

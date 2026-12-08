# AI Regulation Tracker / AI 규제 트래커

Bilingual (Korean/English) static site tracking AI laws worldwide. Live at https://sara-ml.github.io/ai-reg-tracker/

## Pages
- `#/` Home: stats, next deadline countdown, regions, status overview, key laws, latest updates
- `#/laws` Catalog with region/status filters and search
- `#/law/<id>` Article page per law: overview, scope, obligations, penalties, timeline, latest, sources
- `#/timeline` All key dates across all laws
- `#/updates` News feed

## Edit content
- `data/regulations.js` — one object per law (add a new law by copying an existing block)
- `data/entries.js` — news updates (`TRACKER_ENTRIES`) and upcoming deadlines (`TRACKER_META.deadlines`)

Dates accept `YYYY`, `YYYY-MM` or `YYYY-MM-DD`. Push to `main` and the site updates in about a minute.

## News page and RSS
- `#/updates` (also `#/news`) shows the last two weeks first, then all news grouped by month, with region / type / "Major only" filters. Each item has its own link: `#/updates/<id>`.
- Optional field on an entry: `impact: { ko, en }` — one sentence on why it matters, shown as "Why it matters".
- After editing `data/entries.js`, rebuild the RSS feeds: `node scripts/build-feed.js` (writes `feed-en.xml` and `feed-ko.xml`).

## Compare page
- `#/compare` (data in `data/compare.js`): 12 jurisdictions × 11 trust requirements. Each cell has `lv` (3 binding · 2 binding, narrow · 1 principle/soft · 0 not addressed · -1 not verified), an optional verified `ref` (article/section; `{ko,en}` when the wording differs) and a note `n {ko,en}`. Only add article numbers you have verified.
- Charts on the page and the home page are computed from this file.

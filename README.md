# AI Regulation Tracker / AI 규제 트래커

A bilingual (Korean/English) static website. No server or build step is needed.

## Open it
Double-click `index.html`. It works directly from your computer.

## Add an update
Edit `data/entries.js`:
1. Copy an existing entry block and paste it at the top of `TRACKER_ENTRIES`.
2. Change `id`, `date`, `jurisdiction` (KR / EU / GLOBAL), `category` (law / guidance / enforcement / education),
   `importance` (1–3), the Korean and English `title` and `summary`, and `source`.
3. Update `lastUpdated` in `TRACKER_META`. Add or remove upcoming dates under `deadlines`.

## Files
- `index.html`: page structure
- `style.css`: design (light and dark mode)
- `app.js`: language switch, filters, search, countdown
- `data/entries.js`: all content. This is the only file an automation needs to update.

## Put it online (free)
- GitHub Pages: push this folder to a GitHub repository, then Settings → Pages → deploy from the main branch.
- Netlify or Cloudflare Pages: drag and drop the folder.

## Automate later
A scheduled job (GitHub Actions) can collect news, draft new entries with AI,
and open a pull request that changes `data/entries.js` for you to review and merge.

# IMVU Dark — Darcula theme (Chrome extension)

Dark, Darcula-styled theme for the old IMVU website (`*.imvu.com`).
On the **statistics page** it shows a banner with a link to your own stats tool.

## Install (developer / unpacked)

1. Open Chrome → `chrome://extensions`
2. Turn on **Developer mode** (top-right toggle).
3. Click **Load unpacked**.
4. Select this folder: `imvu-dark-theme`.
5. Open IMVU (e.g. your mypage) — it should be dark now.

Works in Chrome, Edge, Brave, and Opera.

## Set your stats tool link

The tool URL starts as a placeholder. To change it:

- Click the extension icon → enter your URL → **Save** → reload the IMVU page.

(You can also hard-code it: edit `DEFAULT_TOOL_URL` near the top of `content.js`.)

## When does the banner appear?

On pages that look like statistics — currently matched by URL
(`web_mypage.php`, anything with `stat`/`analytic`) or by page text
(`statistics`, `статист`, `page views`, `просмотр`).

To target the exact stats page later, edit `STATS_URL_PATTERNS` in `content.js`.

## Fine-tuning the look

`dark-theme.css` is a broad, safe base. When you send screenshots /
specific page URLs, I can add precise rules for those pages
(e.g. a stubborn white panel) at the bottom of that file.

## Files

| File | Purpose |
|------|---------|
| `manifest.json` | Extension config (MV3) |
| `dark-theme.css` | The Darcula dark theme |
| `content.js` | Detects stats page, injects tool link |
| `popup.html` / `popup.js` | Set the tool URL |
| `icons/` | Toolbar icons |

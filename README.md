# #142 Canada Web Scraper — Intermediate

Extracts structured listings (title, city, CAD price, beds) from HTML **you paste in**, or from the built-in sample Canada rental-listings page. Real DOM extraction, zero external fetching.

## Features
- Built-in sample: 10 fictional Canadian rental listings (Toronto, Vancouver, Calgary, Montreal, Ottawa, Waterloo, Halifax, Winnipeg, Whistler) as HTML you can inspect and edit
- Paste your own listing HTML and configure CSS selectors for item/title/city/price/beds
- Real extraction with `DOMParser` + `querySelectorAll`; prices parsed to numbers (commas/`$`/`/mo` handled)
- Results table with click-to-sort columns, city filter, and stats (count, average price, lowest price, city count)
- Export to CSV or JSON; last extraction persists in `localStorage`
- Clear errors: empty input, non-HTML input, invalid selector, or selector matching nothing; empty states throughout

## Run
Open `index.html` in any browser (works from `file://`, fully offline, no dependencies).

## Tech
Single self-contained HTML file: inline CSS + vanilla JavaScript, `DOMParser`, inline SVG logo, `localStorage` only. No fetch/XHR anywhere.

## Honest limits
- It does **not fetch or scrape live websites** — browsers block cross-origin page fetching, and sites' terms often prohibit scraping. You supply the HTML; extraction happens locally.
- Sample listings are fictional. Only paste HTML from pages you have the right to use.
- Selector-based extraction breaks if the source markup uses different class names — adjust the selector fields to match.

Built by MITHAIGHAR TOUFIQ

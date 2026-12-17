# Presentation

`deck.html` is the Albanian presentation of the website: 14 slides of 1920×1080. It is published as [`prezantimi.pdf`](https://ariongj.github.io/barber/prezantimi.pdf) at the root of the site.

To rebuild it after the site changes (for example once the real prices and hours are in `js/config.js`):

```
cd presentation/build
npm install
node build.js all        # screenshots, wordmark + QR code, then the PDF
```

`build.js` serves the repository locally and drives Chromium with Playwright. Set `CHROME` to a Chromium binary if it is not the Playwright one in `/opt/pw-browsers`. Steps can be run one at a time: `shots`, `art`, `pdf`.

The stock photos are hotlinked from Unsplash and Wikimedia Commons. Where those hosts can't be reached, the screenshots show the site's striped fallback panels instead, and slides 5 and 6 say so.

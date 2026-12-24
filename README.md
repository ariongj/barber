# Privé Hair Studio

Website for [Privé Hair Studio](https://www.instagram.com/privehairstudioks/), a barber studio in Kosovo.

A fast, single-page site with no build step and no dependencies. It is in **Albanian** by default, with an **English** toggle (the choice is remembered).

## What makes it different

- **Black-to-barber-pole reveal.** The page opens on black. A moment after it loads, the black lifts away in panels with a red, white and blue edge, and the striped Privé wordmark rolls in. It goes straight to the striped wordmark for people who ask for reduced motion.
- **Fade Lab.** Choose fade height, length on top, beard and extras. A photo of the chosen fade (and beard) fills the stage when the config has one, switching instantly, while the price and time update live. "Book this cut" puts exactly that cut into the booking form.
- **Style catalogue.** 18 styles in groups (Fade & taper, Classic, Short, Long, Beard) with filter buttons, running as an endless full-width strip that keeps moving (it slows to a stop on hover, and can be dragged or swiped). Each card opens a guide: what the style is, how to ask your barber for it, who it suits, how to style it, how often it needs a touch-up, time and price, with "Book this style" and "Try it in the Fade Lab". Below, "Fade 101" shows low, mid, high and skin fades side by side, with a gauge marking where each starts.
- **Style finder.** Four quick questions (face shape, hair type, minutes in the morning, the look you want) rank the styles in the catalogue and show the top three with a match percentage and the reasons each one suits you, plus "Book", "Try it" (loads it into the Fade Lab) and "Guide".
- **The Ritual.** The 75-minute signature package told as you scroll: the section stays in place while a clock fills from 0 to 75 minutes and each step (consultation, wash, cut, beard and hot towel, mask, styling) lights up in turn, ending on "Book the Ritual". With reduced motion it is a plain list.
- **Booking page (`book.html`).** Every "Book" button opens a fast, phone-first page: service, day, time, name and phone, with a summary bar fixed at the bottom (on a computer, a card beside the form that lists every choice and the total). It arrives with the choice already made from the price list (`?s=fade`), a style guide (`?look=skin`) or the Fade Lab (`?fade=mid&top=30&beard=short&x=lineup`). Each pick moves you to the next step, slots follow the opening hours and the service length, and a confirmation card with a request number appears after sending:
  - If a WhatsApp number is set, the request opens in WhatsApp with the message written out.
  - Otherwise the message is copied and Instagram DMs open (`ig.me/m/privehairstudioks`), so booking works with only the Instagram account.
  - "Add to calendar" downloads the appointment as an `.ics` file (in the studio's time zone, with a reminder two hours before), which phones open straight into their calendar.
- **Works like an app.** On phones the site can be installed to the home screen (an "Install as an app" button appears where the browser offers it), and a small service worker (`sw.js`) keeps the pages it has seen so they open without a connection. Moving between the site and the booking page uses a smooth page transition in browsers that support it.
- **Built to stay smooth.** The moving parts (the ticker, the catalogue strip, the status light) run as GPU animations, so a page left open costs the phone almost nothing. Scroll effects use positions measured once instead of re-reading the layout on every frame, and nothing on the page jumps while it loads or scrolls.
- **Hours dial.** A 24-hour clock shows each day's opening hours and the current time in Kosovo. The header shows whether the studio is open right now.
- **Price list.** Services by category, each with its time and price; one click books it. On a computer, hovering a service shows the photo of the catalogue style it maps to (`look` in `js/config.js`) beside the cursor.
- **Questions.** Eight common questions with answers built from the site's own data, so the shortest and longest visit, the kids' cut, how often a fade needs a refresh and the booking channel stay correct when the details change. Also published to Google as FAQ data.
- **Closing and footer.** The page ends on a giant outlined PRIVÉ that fills with barber-pole stripes as you reach the bottom, with today's status, address and phone under the last button. The footer has the contact details, the week's hours with today marked, and links to every section.
- Smaller touches: a spinning barber-pole logo, a barber-pole scroll indicator, a ticker that speeds up as you scroll, a manifesto that lights up word by word, and magnetic buttons.

The site works on phones, can be used with a keyboard, and switches the motion off for people who ask their device for reduced motion. It includes search-engine data (`HairSalon` structured data), social share tags and `assets/og.png`.

## Editing the details

Everything about the shop is in **`js/config.js`**:

| Field | What it does |
| --- | --- |
| `concept` | `true` while the site is shown as a proposal: a small tag on the price list, footer and booking page says prices, hours and contact details are examples, and the address and phone stay out of the data Google reads. Set to `false` when the real details are in |
| `phone`, `whatsapp` | Show call/WhatsApp buttons. With `whatsapp` set, bookings go to WhatsApp |
| `address`, `city` | Show the address and directions link, and embed Google Maps |
| `hours` | Opening hours per day (`null` = closed). Drives the open badge, the dial and the booking slots |
| `services` | The price list: name (sq/en), description, price in €, minutes. `featured: true` adds a "Signature" tag |
| `lab` | Fade Lab prices and times: base price per fade, scissor extra for long tops, beard styles, extras |
| `lab.photos` | Real photos per fade and beard style, shown in the Fade Lab and Fade 101. A style without a photo shows its name on a striped panel |
| `lookGroups`, `looks` | The style catalogue: groups, and for each style its explanation (`d`), how to ask for it (`ask`), who it suits (`suits`), how to style it (`how`), touch-up interval (`weeks`), photo with credit, and the settings "Try it" loads into the Fade Lab |
| `looks[].fit` | What the style finder matches on: face shapes, hair types, effort (0 = under a minute, 1 = about five, 2 = ten or more) and vibe (`classic`, `modern`, `bold`). Styles without `fit` are left out of the finder |
| `ritual` | The steps of the Ritual section (minute, name and description in sq/en) and the service it books (`service`, an id from `services`) |
| `photos.gallery` | Put photos in `assets/img/` and list them. They appear under the lookbook |

Empty fields are hidden automatically. Page text lives in `index.html` (Albanian) and `js/i18n.js` (English).

> The prices, durations and opening hours currently in `config.js` are **placeholders**. Replace them with the studio's real ones before going live.

## Photo credits

The photos are stored in the repository (`assets/img/stock/`), so the site doesn't depend on another site staying reachable. They are freely licensed photos from Wikimedia Commons, used as examples and credited on each card; authors and licenses are listed in `assets/img/stock/credits.json` (for example [Fade Hair Cut](https://commons.wikimedia.org/wiki/File:Fade_Hair_Cut.jpg) by Truth678, CC BY-SA 4.0). Styles without a photo show their name on the striped panel. For the real site, replace them with the studio's own work in `js/config.js` (`lab.photos` and each look's `photo`). The licenses cover the photos, not the people in them: before the site is used to advertise the studio, swap in the studio's own photos, taken with the clients' consent.

The site used to hotlink Unsplash photos. Unsplash now answers those links with a bot check instead of the image, so browsers can't show them; that's why they were replaced.

## Files

```
index.html        main page (Albanian text)
book.html         booking page
404.html          "page not found" page (GitHub Pages serves it for any missing path)
css/styles.css    main page styling
css/book.css      booking page styling
js/config.js      shop details, prices, hours
js/i18n.js        English text + runtime strings
js/main.js        main page
js/book.js        booking page
sw.js             service worker: offline copies and "install as app"
assets/           favicon, app icons, share image, photos
site.webmanifest  name, icons and shortcuts for "Install as an app"
robots.txt, sitemap.xml   for search engines
presentation/     the PDF presentation's source and build script
prezantimi.pdf    the presentation (Albanian)
```

## Presentation

An Albanian PDF presentation of the site is published at https://ariongj.github.io/barber/prezantimi.pdf. Its source and build scripts are in `presentation/`.

## Running and publishing

Open the site through any static server, e.g. `python3 -m http.server`, then visit http://localhost:8000.

**GitHub Pages:** in the repository go to Settings → Pages. Under "Build and deployment", choose "Deploy from a branch", pick the branch and the `/ (root)` folder, and save. The site appears at `https://ariongj.github.io/barber/` after a minute. `.nojekyll` is included so files are served as-is. After a large update, change `CACHE` at the top of `sw.js` (for example to `prive-v2`) so returning visitors drop their old offline copies; the site always loads fresh from the network when it can, so this only affects offline use. If the site ends up on another address (for example a custom domain), update the `canonical` and `og:` URLs at the top of `index.html` and `book.html`, the addresses in `robots.txt` and `sitemap.xml`, and the `/barber/` folder name in the small script at the top of `404.html`.

# SHANTI – Far from ordinary. Close to home.

Bilingual **Polish / English** promotional landing page for a **student marketing campaign** introducing SHANTI Resort & SPA in Lithuania to couples from Poland.

## Edit the website

- `config.js` – target market, destination, prices, booking URLs, images and default language.
- `translations.js` – all the Polish and English copy and package inclusions.
- `style.css` – layout, visual design and colours.
- `index.html` – page layout.
- `app.js` – language switch, pricing and interactive behaviour.

The site does not use a backend. The booking buttons link to the **official SHANTI booking pages**.

**Important:** Images are illustrative Unsplash stock photos, not confirmed photographs of SHANTI. Replace with authorised real photos before an official campaign. This is an independent student prototype, **not an official SHANTI website**.

## Publish on GitHub Pages

1. Open https://github.com/emmaoldi/shanti-escape
2. Choose **Add file → Upload files**. Drag all files *from inside* this project's `shanti-escape` directory into the page, then commit changes to `main`.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then **Save**.
5. The expected address is `https://emmaoldi.github.io/shanti-escape/` after GitHub publishes the page.

## Source URLs

- https://shantiresort.lt/
- https://booking.shantiresort.lt/

The two supplied promotional prices (€159 and €349) should be reconfirmed before launch. The market is **Poland**, while the physical destination remains **Lithuania**. The Polish travel-market argument still needs researched evidence; Latvian statistics are not applicable to Poland.

## Version 2
The €399 Wednesday–Friday offer is a proposed campaign concept, not bookable. Existing €159/€349 offers are retained. External booking deep links were replaced with the official homepage because of a reported redirect loop. PL/EN buttons support `?lang=en` and `?lang=pl`. Update the campaignV2 block in translations.js and prices in config.js. Stock images remain placeholders.

## Version 3
Resort-inspired visual refresh, with official-site image URLs and official contact details. The image subjects, availability and exact official visual styling could not be independently rendered; check them before the pitch and obtain permission before public promotional use.

## V4
Cinematic entrance, scroll reveals, progress indicator, parallax, manual photo gallery and reduced-motion support. External image availability remains unverified.

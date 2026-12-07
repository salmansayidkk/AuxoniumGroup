# Auxonium website

A static multi-page site built with Vite. It covers IT, AC, Electrical and Fit-out services, and visitors reach the company mainly through WhatsApp.

## Develop

```
npm install
npm run dev        # http://127.0.0.1:5180
npm run build      # outputs dist/
npm run preview    # serves dist/ on http://127.0.0.1:5181
```

## Where things live

| Path | What it is |
|---|---|
| `index.html`, `*-services.html`, `portfolio-gallery.html`, ... | Page shells. Lines such as `<!-- @header -->` and `<!-- @service it -->` are expanded at build time by `vite.config.js`. |
| `build/render.js` | Shared HTML (head and SEO tags, header, footer, service pages, project sheets) plus the site constants: phone, WhatsApp number, email and projects. |
| `content/services.json` | All service-page copy. Edit text here, not in the HTML. |
| `src/styles/main.css` | The design system: tokens and components. See `DESIGN.md`. |
| `src/main.js` | Navigation, the WhatsApp dock, the service-page subnav and the GSAP motion. |
| `src/tools.js`, `src/forms.js` | The estimate calculator, the site-visit request (both hand off to WhatsApp) and the quote form (FormSubmit). |
| `src/i18n.js` | The English/Arabic toggle, including RTL. |
| `public/` | Files copied as-is: fonts, photos, logo, OG image, robots.txt, sitemap.xml, `.htaccess`. |
| `public/photos/` | Self-hosted WebP photos (Pexels licence). Sources are listed in `PHOTO-CREDITS.md`, and the photo for each service item is mapped by spec code at the top of `build/render.js`. To swap a photo, keep the file name and its two sizes: `-1800`/`-900` (16:9) for trade headers, `-800`/`-480` (4:3) for cards. |
| `server/` | Optional chatbot and lead API. **Not used by the site** and not deployed. It is hardened in case you deploy it later; see `server/.env.example`. |
| `legacy/` | The archived old site and guides, plus the retired 3D board (`legacy/3d-board/`). Not built or uploaded. |

## Social share image

`public/og-image.png` (1200 x 630) is a composition of the headline and the four hero photos. If you change the hero photos, regenerate it: make a 1200 x 630 HTML page that uses the same photos and fonts, open it in a browser, and screenshot it.

## Deploy (DirectAdmin / cPanel shared hosting)

Upload the **built** site, never the repository files. The source `index.html` has unexpanded placeholders such as `<!-- @header -->` and loads `/src/main.js`; uploaded as-is, it shows as an unstyled white page of text.

1. `npm run build`, then zip the **contents** of `dist/` (not the folder itself) with `.htaccess` included.
2. In DirectAdmin, go to **File Manager** and open `domains/<domain>/public_html`. Delete the old site files there, but keep `.well-known/` and `cgi-bin/` if present.
3. Upload the zip, extract it in `public_html`, then delete the zip. `index.html`, `assets/`, `photos/` and `.htaccess` must sit directly in `public_html`, not in a subfolder.
4. Check:
   - `https://auxonium.com` loads with styling.
   - `www` redirects to the bare domain.
   - The response headers include `Content-Security-Policy` and `Strict-Transport-Security`.
   - Hard-refresh (Ctrl+F5) if you still see the old page.
5. Do not upload `server/`, `legacy/`, `src/`, `node_modules/` or `.md` files. As a safeguard, `.htaccess` blocks them anyway.

## Quote form (FormSubmit)

The form posts to `https://formsubmit.co/info@auxonium.com`, which leaves the inbox address visible in the page source. Recommended changes:
- After the first confirmed submission, replace the address in the form `action` (in `index.html`) with the random alias FormSubmit emails you.
- Consider enabling `_captcha` if spam arrives. The honeypot field `_honey` is already in place.

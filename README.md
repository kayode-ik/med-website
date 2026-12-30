# Local build

- live changes - `npm run dev`
- build dist - `npm run build`
- zip dist directory

# Update CPANEL

- Go to Account -> Dashboard
- Hover over the server icon - `Go to Cpanel`
- Click file manager (Settings -> tick `Show Hidden Files (dotfiles)`)
- open `public_html` directory
- delete everything except `.htaccess` and `.well-known`
- upload zipped dist to `public_html`
- extract content to `public_html/`
- move content to `public_html/`
- the build now ships three `.htaccess` files (`.htaccess`, `assets/.htaccess`, `seo-content/.htaccess`).
  Let the extract replace the old `.htaccess`. Check that all three are there after the upload.

# SEO files

`npm run build` copies everything in `public/` into `dist/`. These files carry the SEO setup:

- `.htaccess` - one host (www goes to the bare domain), `/about/` goes to `/about`, the four
  routes go to `seo-shell.php`, a real 404 page, and security headers.
- `seo-shell.php` - sends `index.html` with the right title, description and canonical URL for
  each route. It also puts the plain-HTML text from `seo-content/` inside `<div id="root">` for
  readers that do not run JavaScript. The app replaces that text when it starts.
- `seo-content/` - that plain text for each page (`home.html`, `about.html`, `services.html`,
  `contact.html`, `_nav.html`, `_footer.html`). Edit it when the text of a page changes. The
  web cannot fetch this folder.
- `sitemap.xml`, `robots.txt`, `llms.txt`, `404.html`, `og-image.jpg`.
- `assets/.htaccess` - keeps the hashed files in the browser cache for a year.
- `index.html` (project root) - default head tags, the Google verification tag and the
  LocalBusiness JSON-LD (name, address, phone, services).
- `src/component/RouteSeo.jsx` - sets title, description and canonical when a visitor moves
  between pages.

If `seo-shell.php` is deleted, the site still works: `.htaccess` falls back to `index.html`.

## Add a page

1. Add the route in `src/App.jsx`.
2. Add its name to the two `(about|services|contact)` rewrite lines in `public/.htaccess`.
3. Add it to `$pages` in `public/seo-shell.php`, and add `public/seo-content/<name>.html`.
4. Add it to `PAGES` in `src/component/RouteSeo.jsx`.
5. Add it to `public/sitemap.xml`.

## Change the address or phone number

Update `src/component/Header.jsx`, `src/component/Footer.jsx`, `src/pages/Contacts.jsx`,
`public/seo-content/_footer.html`, the JSON-LD in `index.html`, `public/llms.txt`, and the
contact description in `src/component/RouteSeo.jsx` and `public/seo-shell.php`.

## Photos

Resize photos before adding them. The three hero pictures are 2000-2560 px wide and under
400 KB each. Give every `<img>` an `alt` and its real `width` and `height`.
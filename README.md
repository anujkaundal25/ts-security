# TS Security

A Next.js website for TS Security.

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm start
```

## Static export (Apache / cPanel / Hostinger)

1. Set `NEXT_PUBLIC_SITE_URL` in `.env.local` to the live address. The sitemap and `robots.txt` use it.
2. Run `npm run export`.
3. Upload everything inside `out`, including the hidden `.htaccess`, to `public_html`.

Edit `public/.htaccess`, not the copy in `out`: each export replaces that folder.

The enquiry form sends through EmailJS from the browser, so it also works on static hosting. The EmailJS IDs are in `components/ContactForm.jsx`.

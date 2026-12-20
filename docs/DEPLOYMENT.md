# Deploying Isla Del Café (security, speed, reliability)

The site is a static React app (`npm run build` produces the `dist/` folder). It has no server of its own, so it is
best served from a static host with a CDN. Security headers and caching are set **on the host**, not in the React code.

## 1. Pick a host

Any static host with a CDN works. Free or low-cost options that suit this site:
Cloudflare Pages, Netlify, Vercel, GitHub Pages (no custom headers, see note below), Firebase Hosting.
They all give you HTTPS, a global CDN and automatic scaling for traffic spikes, which is the best answer to
"many visitors at once" for a static site: the CDN serves the files, so there is no server to overload.

> GitHub Pages cannot set custom security headers. If you use it, put Cloudflare (free plan) in front of it.

## 2. Security headers

The ready-made set lives in `public/_headers`. It is applied automatically on **Netlify** and **Cloudflare Pages**.
On other hosts, add the same headers using the matching snippet below.

| Header | What it does |
|---|---|
| Content-Security-Policy | Only allows this site's own scripts/styles plus Google Fonts and Google Maps. Blocks injected scripts, `eval`, foreign frames and data sent to unknown domains. |
| Strict-Transport-Security | Tells browsers to always use HTTPS for one year. |
| X-Content-Type-Options | Stops browsers guessing file types. |
| X-Frame-Options / `frame-ancestors` | Stops other sites embedding yours (clickjacking). |
| Referrer-Policy | Limits what other sites learn about where visitors came from. |
| Permissions-Policy | Switches off camera, microphone, location, payment and USB access. |

**Vercel** (`vercel.json` in the project root):
```json
{
  "headers": [
    { "source": "/(.*)", "headers": [
      { "key": "Content-Security-Policy", "value": "default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self'; frame-src https://www.google.com https://maps.google.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests" },
      { "key": "Strict-Transport-Security", "value": "max-age=31536000" },
      { "key": "X-Content-Type-Options", "value": "nosniff" },
      { "key": "X-Frame-Options", "value": "DENY" },
      { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
      { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" }
    ]},
    { "source": "/assets/(.*)", "headers": [
      { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
    ]}
  ],
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

**Nginx** (inside the `server` block):
```nginx
add_header Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self'; frame-src https://www.google.com https://maps.google.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests" always;
add_header Strict-Transport-Security "max-age=31536000" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "DENY" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" always;
location /assets/ { add_header Cache-Control "public, max-age=31536000, immutable"; }
location / { try_files $uri /index.html; add_header Cache-Control "no-cache"; }
gzip on; gzip_types text/css application/javascript image/svg+xml application/json;
```

### Things that need updating when the site changes
- **Connecting the Franchise form** (`VITE_FRANCHISE_ENDPOINT`): add the address inquiries are sent to into `connect-src`
  (for example `connect-src 'self' https://formservice.example.com`). If you forget, the browser blocks the request and
  visitors see an error message instead of a success screen, so nothing is silently lost, but the form won't work.
- **Using the branch API** (`VITE_API_URL`)? Add its address to `connect-src`, e.g. `connect-src 'self' https://api.yourdomain.com`.
  If branch photos come from another domain, `img-src` already allows any https image.
- **Adding analytics, chat widgets, a form service (EmailJS, Formspree, etc.) or another embed?** Each needs its domain added to the
  matching CSP directive (`script-src`, `connect-src`, `frame-src`, `form-action`) or the browser will block it. Test after each change.
- **Strengthening HSTS** with `includeSubDomains` and `preload` is possible later, but it is hard to undo and affects every
  subdomain of your domain. Only do it once HTTPS works everywhere.

## 3. Single-page-app routing (required)

Addresses like `/menu` and `/location` only exist inside the app. The host must serve `index.html` for them, otherwise
refreshing or sharing those links shows a host "404".
- **Netlify:** create `public/_redirects` containing `/*  /index.html  200`.
- **Cloudflare Pages:** nothing to do (single-page mode is automatic when there is no `404.html`).
- **Vercel / Nginx:** covered in the snippets above.

## 4. Caching

Vite gives every built file in `/assets` a unique name, so those files are cached for a year (`immutable`) and `index.html`
is always re-checked. That is what makes repeat visits fast and keeps CDN load low. Already included in the snippets above.

## 5. Recommended extras (host settings, no code changes)
- Turn on the host's **DDoS protection / WAF / bot protection** (included free with Cloudflare, Netlify and Vercel at basic levels).
- Turn on **automatic HTTPS** and **redirect HTTP to HTTPS**.
- Turn on **Brotli/gzip compression** (usually on by default).
- Add the real domain to `public/robots.txt` as a `Sitemap:` line and publish a `sitemap.xml` listing `/`, `/menu`, `/location`, `/franchise`, `/our-story`.
- Check the result with https://securityheaders.com and https://pagespeed.web.dev once the site is live.

## 6. Before launch checklist
- [ ] The Franchise form is in **demo mode** until it is connected: it shows a visible "Demo" warning and nothing is sent.
      Set `VITE_FRANCHISE_ENDPOINT` (see `.env.example`) and add that address to `connect-src`; the warning then disappears by itself.
- [ ] Fill in the Franchise page content in `src/components/data/franchiseData.js`, then set `SHOW_PLACEHOLDER_NOTES` to `false`
      in `storyData.js`. Confirm the four "Why franchise" statements are accurate: they came from the original page.
- [ ] Replace the placeholder contact details (email and phone) in the footer and Franchise page.
- [ ] Replace the sample GrabFood/foodpanda links with each branch's official links (`locationsData.js`).
- [ ] Run `npm audit` and `npm run build` on your machine.

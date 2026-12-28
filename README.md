# Brendan's Lab (`brendanslab.com`)

Personal blog for hobbies, side projects, builds, and experiments — built with Astro 5, Tailwind CSS v4, and MDX, deployed to GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

## Build Verification

```bash
ASTRO_TELEMETRY_DISABLED=1 npm run build
```

## Switching to the Custom Domain (`brendanslab.com`)

Once `brendanslab.com` is registered, add these DNS records at your registrar:

- **A records** for `@` (apex domain):
  - `185.199.108.153`
  - `185.199.109.153`
  - `185.199.110.153`
  - `185.199.111.153`
- **CNAME record** for `www`:
  - `brendangilesca.github.io`

Then update this repo:
1. Add `public/CNAME` containing `brendanslab.com`.
2. In `astro.config.mjs`, set `site: 'https://brendanslab.com'` and remove `base: '/brendanslab-com'`.
3. In GitHub repo Settings → Pages, set Custom domain to `brendanslab.com` and enable **Enforce HTTPS**.

# aisec-landing

Static landing page for **aisec** (Automated Inspection & Security), built with pure HTML, Tailwind CSS v4, and vanilla JavaScript—ready to host directly on cPanel/Apache without any server-side build step.

## Files

- `index.html`, `contact.html`, `privacy.html`, `404.html` — Static pages
- `assets/css/styles.css` — Pre-compiled Tailwind CSS (committed so cPanel requires zero build step)
- `assets/js/main.js` — Theme toggle, interactive Workbench preview, Security Tools tabs, FAQ accordion, mobile menu, and copy-to-clipboard
- `images/` & `favicon.svg` — Static image assets
- `.htaccess` — Apache clean URLs (`/contact`, `/privacy`), HTTPS redirect, 404 handler, and protection for `.git`/`scripts`/`node_modules`

## Updating Styles Locally (Optional)

If you modify Tailwind utility classes in the HTML files locally:

```bash
npm install
npm run build:css
```

Commit and push `assets/css/styles.css` along with your HTML changes, then run `git pull` on cPanel.

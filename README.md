# Rajin Mansuri — final engineering portfolio

A complete, standalone static website ready for Vercel. It uses semantic HTML, a small JavaScript module, local fonts, CSS design tokens and the approved original illustrated portrait. No dependency installation, backend, database, API key, contact-service subscription or tracking is required. It contains six selected engineering case studies, two local interactive demos and the current downloadable full-stack résumé.

## Deployment

This repository contains the portfolio source. Review the public résumé and configure the final Vercel origin before sharing with recruiters.

### Local preview (no build step)

1. Extract the ZIP and open the `rajin-mansuri-portfolio` folder in a terminal.
2. Run:
```sh
python -m http.server 8000 --directory public
```
On Windows, use `py -m http.server 8000 --directory public` if needed.
3. Open http://localhost:8000 in a browser. Do not double-click the HTML file, because it uses root-relative asset URLs.
4. Test the website:
```sh
node --check public/script.js
node scripts/check.mjs
```

### Option A: use your existing GitHub repository (recommended for future updates)

1. Clone your existing public repository and enter the checkout:
```sh
git clone https://github.com/rajinmansuri/rajin-mansuri-portfolio.git
cd rajin-mansuri-portfolio
```
2. Copy the *contents* of the extracted ZIP project folder into this clone, including `public/`, `docs/`, `scripts/`, `README.md`, `vercel.json`, `set-site-url.mjs`, and the included dotfiles. Do not copy a `.git` directory or ZIP wrapper folder into the clone. If asked, replace existing boilerplate README/.gitignore only after reviewing them. Use Explorer/Finder and turn on hidden files as necessary. Avoid running `git init` separately.
3. Review the changes, then publish the source when ready:
```sh
git add .
git status
git diff --cached --stat
git commit -m "Build professional engineering portfolio"
git push origin main
```
4. In your Vercel account, add a project, import `rajinmansuri/rajin-mansuri-portfolio`, choose the root of the repository and use **Framework preset: Other, Build command: empty, Output directory: public**. The `vercel.json` file already sets the static build/output configuration. Do not create environment variables or add build dependencies.
5. Preview the deployed URL, and follow the canonical-domain and signed-out checks below. After configuring the actual domain locally, commit and push that change; Vercel rebuilds when you push.

### Option B: deploy directly to Vercel CLI (works without GitHub)

Use Node.js 22.19.0 or newer for the npm CLI installation. Once you've approved this redesign and are ready to publish:
```sh
npm install -g vercel@latest
vercel login
vercel
```
Run commands in the extracted project root containing `vercel.json`. Choose your own scope, link or create the desired project, and confirm the static settings above. The first command `vercel` produces a preview deployment; review it. Then deploy production:
```sh
vercel --prod
```

### Set the actual public domain and SEO metadata

No fake production domain has been inserted in the final source. After Vercel gives you the real HTTPS production origin, configure:
```sh
node set-site-url.mjs https://YOUR-REAL-VERCEL-OR-CUSTOM-DOMAIN
node scripts/check.mjs
```
Use the actual URL, with no path, query, credentials or port. The script writes the canonical link, Open Graph URL and image, Person structured data URL, sitemap.xml and robots.txt. Re-deploy (CLI `vercel --prod`, or commit and push through GitHub). The generated `public/sitemap.xml` should be included after your actual domain is set. If a custom domain is chosen later, repeat these steps.

### Confirm recruiters can access it

Open the Vercel **production** URL in a signed-out/private browser. Verify the hero, project filters, engineering cases, AI demo, PDF download, contact email and links. Check the PDF directly at `/assets/Rajin-Mansuri-Resume.pdf`, `/robots.txt`, `/sitemap.xml`, and the canonical and social preview metadata. If Vercel Deployment Protection prompts for sign-in, check project Settings → Deployment Protection and choose an appropriate public production setting for this portfolio. Do not disable protection on unrelated projects. Consider a custom domain after the production URL is confirmed.

Official references (current documentation):
- Vercel CLI overview: https://vercel.com/docs/cli
- CLI deployment: https://vercel.com/docs/cli/deploying-from-cli
- Deploy command: https://vercel.com/docs/cli/deploy
- Deployment protection: https://vercel.com/docs/deployment-protection
- Build configuration: https://vercel.com/docs/builds/configure-a-build

## Folder structure

- `public/index.html`: content, case studies, SEO metadata
- `public/styles.css`: dark/light design system, responsive layout, controls
- `public/script.js`: theme, navigation, filters, authorization demo, prompt example, copy email
- `public/assets/`: locally hosted fonts (licenses included), approved illustration, social card, verified PDF
- `vercel.json`: static configuration and basic response headers
- `set-site-url.mjs`: real deployment origin / SEO configuration
- `scripts/check.mjs`: dependency-free local structural validation
- `docs/DESIGN-SYSTEM.md`: color, type, spacing, accessibility rules
- `docs/QUALITY-ASSURANCE.md`: measured local checks, limitations and deployment checklist

The local authorization simulator and Gujarati/English prompt checklist are educational demonstrations, not production services. Never substitute them for a real security policy or disclose employer-specific source, endpoints, infrastructure or customer data.

The public website is intentionally static. A contact form is unnecessary because the verified mailto link works with the visitor's configured email client.

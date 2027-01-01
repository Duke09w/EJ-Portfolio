# Emmanuel Jean · Interactive portfolio

Next.js App Router, React, TypeScript and Tailwind. Project pages are generated at build time. The homepage and project text render on the server. React Three Fiber loads the interactive scenes in the browser. Professional view uses the same records and skips the scenes.

## Windows shortcut

For an instant offline view, extract the ZIP and double-click **Open Portfolio.html**. It includes expandable projects and works without installing anything. Regenerate it after editing portfolio data with `node scripts/offline.mjs`. For the full 3D site follow the instructions below.

Install [Node.js 24 LTS](https://nodejs.org/), extract the repository ZIP and double-click **Open Portfolio.cmd**. The first launch downloads dependencies. Keep the window open while you browse. Press Ctrl+C to stop. For a desktop shortcut, right-click the launcher and choose Show more options → Send to → Desktop (create shortcut).

## Run locally

Use Node 24 and npm with the committed lockfile.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The former single-page version is archived under `legacy/`. The new app requires a Next.js host. Opening the old HTML or serving the repository root will show the old portfolio.

## Content

Edit `app/portfolio.json` and rebuild. A project needs a unique, lowercase, URL-safe id, title, category, status, summary, architecture, result, tech array and featured boolean. Optional fields include period, contribution, challenge and next. Group links and education references must use existing ids. Changing an id changes the public URL. Check the related links before renaming it. The project route renders matching technologies first.

The JSON ships to visitors. Never put private notes, applicant records or personal identifiers there. The contact page provides a local message draft with a copy button and a LinkedIn link. It does not submit or retain messages. Add a backend only with server validation, abuse controls, rate limits and an approved delivery address.

The public résumé is a curated one-page summary. To refresh it after editing the data, install Python ReportLab, run `python3 scripts/resume.py`, and inspect the PDF before committing. Update the preview image in public when changing the visual identity. The circuit boards are original procedural illustrations. Virtual labs use simplified unsigned operations and synthetic telemetry. They do not access devices or networks.

## Production

For home hosting, follow the [Ubuntu VM and Cloudflare Tunnel guide](HOSTING.md). It uses Docker Compose and requires no inbound port forwarding. Skip the alternative Caddy setup below.

Set SITE_URL to the deployment origin including https, without a trailing slash, **before the build** for social links and the sitemap. The default is local development. There are no required API secrets.

```sh
npm run lint
npm run typecheck
SITE_URL=https://portfolio.example.org npm run build
cp -r public .next/standalone/
cp -r .next/static .next/standalone/.next/
HOSTNAME=127.0.0.1 PORT=3000 node .next/standalone/server.js
```

On a Linux server, the standalone directory can run under an unprivileged systemd service with its working directory set to the deployed folder. Use an absolute Node executable path and Restart=on-failure. Alternatively use Docker with the included multi-stage image.

```sh
docker build --build-arg SITE_URL=https://portfolio.example.org -t ej-portfolio .
docker run -d --name ej-portfolio --restart unless-stopped -p 127.0.0.1:3000:3000 ej-portfolio
```

Replace the example origin. Point DNS at the host, open ports 80 and 443, and run Caddy on the host with the supplied Caddyfile and PORTFOLIO_DOMAIN set to the bare hostname. Caddy provisions HTTPS and forwards requests to loopback. Verify the homepage, /contact, /sitemap.xml and /projects/shield. To update, rebuild and replace the running app, retaining the previous image for rollback. Plain GitHub Pages does not run this Node deployment.

## Testing

With a production instance running, install Python Playwright and Chromium. Run `TEST_URL=http://127.0.0.1:3000 CHROMIUM=/usr/bin/chromium python3 scripts/check.py`. See TESTING.md for results and limitations.

## Remaining approvals and assets

- The supplied portrait appears next to Emmanuel’s name in the introduction. Use verified photos or labeled models for project evidence.
- Keep education dates and class standing private. Verify credentials before listing them. No private phone number or personal email is published.
- Confirm detailed SHIELD ownership and physical lock feedback, offline voice startup and final model integration. Confirm the multiplier testbench outcome and any measured automation savings.
- Contact drafts stay in the browser. The visitor sends the message on LinkedIn.

For organizations using a private certificate authority, supply an approved trust bundle to Docker BuildKit with `docker build --secret id=ca_bundle,src=/path/to/approved.pem -t ej-portfolio .`. This extends certificate trust during npm installation only. The bundle is not copied into the image.

The project archive starts with all projects. Use All projects to clear filters. Search and dropdowns query the full catalog. In the terminal, type `archive` to see project ids, then enter an id to open its page. The terminal uses a fixed command list and never executes system commands. Professional view stays in browser storage. Each fresh load starts dark.

### Portfolio updates

Visit `/resume` for role-specific views, `/journal` for engineering notes and `/lab` for the interactive models. The hero uses the portrait when `public/emmanuel-jean-portrait.jpg` is present at build time.

After a production build, run `node scripts/links.mjs` to check internal targets. With the server running, use `python scripts/check-views.py` and `python scripts/check.py` for browser checks. Set `TEST_URL` to override the default local address.

### Engineering showcase

The six primary destinations keep capabilities, projects and experiments close to the introduction. Qualifications, role views and the optional portrait follow the project evidence. JH Tech House appears as pre-launch experience. The portfolio has no service catalog or commercial intake form.

- Edit the eight disciplines and five conceptual system layers in `app/disciplines.ts`. Their project IDs link to the existing catalog. The diagram explains relationships across projects and does not represent a single deployed system.
- The default dark theme and optional light palette with cyan and violet accents live in `app/style.css`. The compact view retains the same navigation. Mobile and WebGL fallback paths use a selectable HTML stack. Desktop loads Three.js on demand and respects reduced motion.
- The lab uses synthetic inputs. Reset remounts only the selected experiment. Keep objectives separate from verified results when editing `app/briefs.ts`.
- The downloadable QR files encode https://ej-portfolio-kappa.vercel.app/ with high error correction. Regenerate and scan both if the public domain changes. The center mark uses the same paths as `public/ej-mark.svg`.
- Run `node scripts/offline.mjs` after catalog changes. The offline edition is text-based and omits the interactive renderer.

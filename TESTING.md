# Verification notes

## Production application

- Next.js webpack production build, TypeScript and ESLint passed. 28 project routes generated from portfolio.json, plus the home and contact pages. Run `node scripts/content-check.mjs` to check data links and required project fields.
- The development environment reported zero known production dependency vulnerabilities from `npm audit --omit=dev`. This is a point-in-time registry check.
- Playwright with Chromium checked the archive against all 28 titles and summaries, filters, search, skills, mobile menu, professional view, theme switch, terminal help and escape, keyboard comparator interaction, contact draft, and SHIELD event sequence. Tested both software WebGL and WebGL disabled. No console errors in the passing run.
- Tested layout widths of 320, 390, 768, 1024 and 1280 CSS pixels. Manually reviewed renders at desktop and phone sizes. Automated checks are not a complete screen reader audit or testing on physical phones.
- Additional local checks covered the résumé, favicon, preview, sitemap, robots and internal links. Logic demonstrations are teaching models, not hardware validation. SHIELD figures are historical project information, not portfolio test counts.
- Local Chromium with software WebGL recorded a 236 ms first contentful paint in a 390 px viewport in one warm navigation. Device, server cache and network conditions affect this number. The first HTML response was about 10 KB transferred locally with compression. WebGL code is dynamically imported. The homepage stops rendering frames offscreen and the network unmounts away from the skills section.
- The linked GitHub and LinkedIn profiles are user-supplied destinations. No message was sent. There is no public deployment, production DNS or HTTPS endpoint in these tests.
- The final Docker image built with the approved CA bundle and ran on loopback. Both browser modes passed against the container. All 66 internal destinations checked successfully. A separate local desktop Chromium run recorded a 1,052 ms first contentful paint under concurrent testing.

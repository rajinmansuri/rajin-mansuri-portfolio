# Quality assurance · final local review

## Actual tests

Tested the complete standalone project through the supported local browser preview (Chromium). Existing privately hosted V9 was not changed.

| Check | Result |
|---|---|
| Desktop layout | 1363px browser viewport; document width 1348px after scrollbar, no horizontal overflow |
| Phone layout | 390px iframe, body width and scrollWidth both 375px (scrollbar accounted for) |
| Tablet layout | 768px iframe, body width and scrollWidth both 753px |
| Dark/light | Dark default, light toggle works and persists after reload; returned to dark |
| Active nav | Projects active after jumping/scrolling; mobile menu opens and closes on selection |
| Case studies | Six cases visible initially; production filter 5, exploration filter 1, all restored; case disclosure opens |
| Authorization simulation | Cross-tenant: 403 and role check skipped; restricted member settings: 403; admin in same tenant: 200; allowed read: 200 |
| Bilingual workflow | English toggle and structured checklist expansion work; Gujarati default preserved |
| Résumé download | Browser download completed for reviewed build; public PDF re-rendered with email-only contact, one page verified (SHA-256 aa451391aa3fe111a0e04dae982a6b7cc9458781474e848d47c3edc6617cd737) |
| Links | Internal anchors/local files verified by static check; GitHub profile/repo separately verified; LinkedIn link supplied but profile not independently inspected; mailto uses the verified address |
| Keyboard | Tab moves to brand link with visible indigo outline; native details, select and button controls; skip link and Escape-menu behavior included |
| Reduced motion | Explicit CSS media query removes animation/transition and disables smooth scroll; not a comprehensive assistive-technology audit |
| Source checks | Node syntax OK; 39 unique IDs, 32 linked references and 6 project cards; one H1; parsed Person data; no private ChatGPT URL or placeholder web domain |
| SEO URL script | Tested only in an isolated copy with an example origin; canonical, Open Graph image URL, Person URL, sitemap and robots metadata generated correctly. Actual production origin awaits deployment |

## Local performance measurement

Single Chromium desktop load of an otherwise identical temporary local measurement page with buffered browser PerformanceObserver and Navigation Timing API. No throttling, hosting/CDN, Lighthouse exercise or real-user traffic. This is a local observation, not a public deployment score:

- Largest Contentful Paint: **508 ms**
- Cumulative Layout Shift: **0.0006**
- DOMContentLoaded: **425 ms**
- Load event end: **428 ms**
- Resource transfer size (fonts, image, CSS, JS, SVG): **225,235 bytes**, excluding HTML navigation and downloaded PDF; local transfer includes resource headers.
- Core HTML/CSS/JS uncompressed size: **64,822 bytes**. Optimized avatar: **77,458 bytes**; Reviewed PDF: **43,099 bytes**; public version: **43,056 bytes**.

The temporary measurement code and responsive harness are not in this ZIP. Event Timing produced no observed qualifying event in the measurement sample, so INP cannot be responsibly reported. Lighthouse is not installed in this environment; no scores claimed. The user’s target of 95+ Lighthouse categories and public Core Web Vitals must be tested with representative network/mobile conditions after Vercel deployment.

## Contrast calculations

WCAG relative-luminance ratio checks on selected actual token pairs:

| Combination | Ratio |
|---|---:|
| Dark main text/background | 19.06:1 |
| Dark secondary text/surface | 7.36:1 |
| Dark secondary text/panel | 6.91:1 |
| Dark accent/background | 6.67:1 |
| Dark accent/chip | 4.84:1 |
| Dark primary CTA | 6.67:1 |
| Light main text/background | 16.97:1 |
| Light secondary text/surface | 7.73:1 |
| Light accent/background | 7.57:1 |
| Light accent/chip | 6.80:1 |
| Light primary CTA | 7.90:1 |
| Dark success/panel | 7.78:1 |
| Dark deny/result surface | 8.08:1 |
| Light success/result surface | 6.49:1 |
| Light deny/result surface | 6.80:1 |
| Dark control outline/panel (improved after check) | 3.67:1 |
| Light control outline/surface | 4.42:1 |

Selected normal text pairs clear a 4.5:1 AA threshold and checked control outlines clear 3:1. Decorative lines are intentionally subtle; UI states include text, not color alone. This is not a full WCAG AA certification (a comprehensive audit with assistive technologies, browser zoom and varied devices is still recommended).

## Before publishing

1. Public version omits the phone number and retains email and LinkedIn.
2. Source is ready for deployment from the public portfolio repository.
3. Configure actual HTTPS origin using `set-site-url.mjs`; verify public signed-out production access, canonical, OG preview, robots and sitemap.
4. Run Lighthouse (mobile and desktop) against deployed production URL. Inspect low-scoring categories, verify LCP/CLS/INP with representative conditions, and test at normal and increased browser zoom.
5. Verify other major browsers, touch navigation, keyboard-only route, external links, QR/social preview if used. No cross-browser compliance claim was made by this local Chromium check.
6. Monitor and maintain the portfolio only with the owner’s approval.

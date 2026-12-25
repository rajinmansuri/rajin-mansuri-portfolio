# Design system · Rajin Mansuri

## Visual direction

Minimal product-quality editorial layout. Dark-first surfaces and restrained indigo signal software engineering, while the existing original illustrated character gives a memorable human identity. Use hierarchy and whitespace rather than ornamental motion, gradients or a fake terminal. No arbitrary skill scores or activity graphs.

| Token | Dark | Light | Purpose |
|---|---|---|---|
| Background | #09090B | #FAFAFA | Page canvas |
| Surface | #111113 | #FFFFFF | Content groups |
| Panel | #18181B | #F2F2F6 | Tags, code-adjacent controls |
| Primary text | #FAFAFA | #18181B | Headlines, primary copy |
| Secondary text | #A1A1AA | #52525B | Body copy and labels |
| Decorative border | #27272A | #D9D9DF | Layout structure |
| Control outline | #71717A | #777783 | Interactive component boundary |
| Accent | #818CF8 | #4338CA | Primary button, links, focus |
| Accent text | #09090B | #FFFFFF | Filled accent buttons |
| Success | #22C55E | #166534 | Verified local policy result |

Typography: Manrope for headings, DM Sans for readable body and controls, Gujarati font for the bilingual prompt, system monospace only for ordered technical steps and response code. All fonts are served locally; no remote font request. Use 16px body, ~44px minimum interactive target, fluid headline and section typography. Titles use synthetic bold only where the supplied local regular font is the available weight. Avoid overly compressed lettering.

Components: native nav links, button variants, responsive proof strip, timeline, editorial case study block, four-step numbered reference diagram, impact and skill groups, native details, policy form and readable status output. No backend or animations that hide required content. Transitions occur only when controls change; active section indicator and smooth scroll respect reduced motion. Keyboard focus is indigo with high contrast.

Responsive: desktop uses two-column hero and case studies, then progressively shifts to single columns at smaller breakpoints. Mobile keeps the original illustration compact, places primary recruiter actions early and uses an accessible expandable menu. Grid children use minimum-width zero, wrap and flow without horizontal scrolling.

WCAG checks: selected actual text pairs and component outlines have calculated ratios in the QA report; color is never the sole status indicator because labels accompany pass/deny. This is a targeted contrast and keyboard review, not a complete conformance certification or full screen-reader audit.

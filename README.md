# 9 to 5 Technologies — V3 portfolio update

A responsive static website starter for 9 to 5 Technologies, with an interactive demo portfolio.

## Open locally
1. Extract this ZIP into a new folder.
2. Open `index.html` in a browser.
3. Scroll to **Work** and select **View demo** on a portfolio card.
4. Keep the folder structure intact; the mini-sites use relative links and a shared stylesheet.

## What's new in V3
- Replaced the unfinished concept-preview cards with four separate mini-sites:
  - `demos/business-website/` — fictional café website with menu and contact interaction.
  - `demos/online-store/` — fictional store with a working demo cart and simulated checkout.
  - `demos/business-dashboard/` — fictional dashboard with period filters and CSV export of sample data.
  - `demos/sms-studio/` — sample SMS composer with live preview and estimated segment count.
- Each mini-site has a visible demo banner and a link back to the main website.
- Portfolio mockups and data are illustrative, not real client work.

## Important demo limitations
The storefront does not process payments; the dashboard uses fictional data; the messaging studio does not import contacts or send SMS; and the café details are fictional. Do not present these as completed client projects.

## Before publishing the main site
- The project enquiry form is configured for the business WhatsApp number `+233 55 131 5703` (stored in international digits-only format in `script.js`).
- Starter and Business starting prices have been approved: Starter from GHS 1,500 and Business from GHS 3,000. Final project prices depend on scope and are confirmed in a written quotation.
- No business email or custom domain has been supplied yet, so neither is invented or displayed.
- Only advertise integrations that have been implemented and tested.
- Test the whole site on phone and desktop.

## GitHub Pages
Upload all files and folders in this ZIP to the repository root. Then go to **Settings → Pages** and select the publishing branch and root folder. Preserve the `demos/` folder structure so links work. This is a static site; no backend or live integrations are included.


## Legal pages
- Added `privacy-policy.html` and `terms-of-service.html`, linked from the homepage footer.
- These are general website drafts and should be reviewed by a qualified legal professional before launch.

## FAQ update
The homepage now includes an expandable FAQ section using native HTML details/summary elements. It works without JavaScript and preserves the existing V3 demo pages and interactions.


## Brand identity update
The site now uses the approved minimal `9↗5 Technologies` identity and the tagline “Build. Integrate. Grow.” Brand assets are included as SVG files: `logo-primary.svg`, `logo-dark-background.svg`, `logo-monochrome.svg`, and `favicon.svg`. The approved palette is navy `#0B1F4D`, blue `#2563EB`, cyan `#06B6D4`, pale blue `#EAF4FF`, and white `#FFFFFF`. Headings use Poppins and body copy uses Inter.


### Latest responsive polish
- Uses the supplied full 9 to 5 Technologies logo in the header and footer.
- Mobile hero service tiles use a spaced two-column layout to prevent Web Solutions and Google Business cards from touching.
- Arrow icons use consistent inline SVG sizing/strokes for more reliable iOS rendering.

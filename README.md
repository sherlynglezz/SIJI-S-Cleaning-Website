# SIJI’S Luxe & Sparkle Cleaning

Module 3 Website Development Project Prep Work. This informational website builds on the Module 2 desktop and mobile homepage wireframe.

## Files

- `index.html` contains the homepage content and semantic structure.
- `styles.css` provides the colors, typography, and responsive layouts.
- `script.js` controls the mobile navigation menu.
- `clean-home.svg` is an original living room illustration for this project.

Open `index.html` in a browser to preview locally. No installation or build is needed. Keep all four website files together.

## Wireframe implementation

The homepage includes the business name and navigation, a heading and quote link beside a visual, three service cards, service areas, contact information, and a footer. At 700px and below, the columns stack and the navigation becomes a menu. The illustration fills the wireframe's photo position.

## Accessibility features

The page includes English language metadata, a descriptive title, header/navigation/main/footer landmarks, an ordered heading hierarchy, a skip link, descriptive image alternative text, visible keyboard focus, readable colors, responsive text, and a mobile menu button with `aria-controls` and synchronized `aria-expanded`. Decorative service symbols are hidden from assistive technology. Navigation remains usable when JavaScript is disabled. Links describe their destinations.

## Contact information

The contact section currently has a clearly labeled placeholder for the business phone and email. Replace that paragraph with verified contact details before using the site for customer inquiries. The quote link takes visitors to this section. This static class project has no booking form or message submission service.

## Publishing on GitHub Pages

Use the existing `SIJI-S-Cleaning-Website` repository. Upload `index.html`, `styles.css`, `script.js`, and `clean-home.svg` into the repository root. Upload this README if desired. The new index replaces the original coming-soon page. Preserve unrelated existing repository files.

In Settings > Pages, select Deploy from a branch, main, and / (root), then Save. Wait for GitHub's deployment to finish and open the published URL shown there.

Repository: https://github.com/sherlynglezz/SIJI-S-Cleaning-Website

Expected Pages URL: https://sherlynglezz.github.io/SIJI-S-Cleaning-Website/

Submit both URLs in Canvas after confirming the deployed page loads. Follow the assignment's zyBook sandbox practice requirement before uploading.

## Manual checks

- Use Tab and Enter to follow the skip link, navigation, and quote link.
- At a narrow viewport, open and close the menu and try Escape while a menu link has focus.
- Resize the page and confirm the cards stack and the page has no horizontal scrolling.
- Zoom to 200% and confirm text and links remain usable.
- Disable JavaScript and confirm the navigation links remain visible.

Reference: https://docs.github.com/en/pages/quickstart

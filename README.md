# Document accessibility website

The ZIP root is the publishing directory. Extract the files and serve that directory on any static host. For local preview run `python3 -m http.server 8000` and open http://localhost:8000/index.html. No build or package installation is required.

## Before publishing

1. **Name** — The brand name is written directly in the HTML of every page (header, footer and the end of each <title>). To rename, find and replace `Docuramp` in all .html files, then replace `assets/img/og-image.png` with a 1200 × 630 PNG showing the new name on navy #102841.
2. **Address** — Replace every occurrence of `https://docuramp.github.io` in all HTML files, sitemap.xml and robots.txt with the deployed site address, without a trailing slash. For a project site include the repository path, e.g. `https://your-account.github.io/your-project`. Use the complete address for the sharing image. The 404 page also reads its directory from this metadata when served at nested paths. Normal page links and asset references are relative. On a shared host a crawler looks for robots.txt at the domain root. Manage the root file separately if you control it.
3. **Form** — Create a Formspree form and verify the receiving address. In contact.html replace YOUR_FORM_ID in the form action with the actual form ID. Leave the check in main.js unchanged. Until configured, the form validates locally and reports that it sent nothing. After configuration only an explicit valid submission sends a POST to Formspree. This is the only external service request. No document upload is offered. Test with made-up details and verify delivery before launch.
4. **Policies** — Complete the marked paragraphs in privacy.html and accessibility-statement.html. Confirm actual transfer, AI data use, retention, hosting and review practices, including those of service providers. Have your advisers review the published text for your organisation. The sample report is fictional.
5. **GitHub Pages** — Publish these files at the root of the selected Pages source, keeping the assets directory intact. No custom domain file is included. Check a missing nested URL, social preview and all navigation on the deployed site. The 404 page is intentionally excluded from indexing and the sitemap. Both footer policies are linked throughout the site.
6. **Accessibility** — Before launch check keyboard and screen reader behaviour, including the report table, responsive menu, form errors and submission announcements. Test zoom, text spacing, high contrast and the final content on desktop and mobile. Automated checks cannot establish conformance by themselves.

## Optional share image refresh

Run this in the developer console on your local site after updating the name. Move the downloaded file to assets/img/.

```js
const canvas = document.createElement('canvas');
canvas.width = 1200;
canvas.height = 630;
const ctx = canvas.getContext('2d');
ctx.fillStyle = '#102841';
ctx.fillRect(0, 0, 1200, 630);
ctx.fillStyle = 'white';
ctx.textBaseline = 'middle';
ctx.textAlign = 'center';
ctx.font = '700 126px system-ui';
ctx.fillText('Docuramp', 600, 315, 1080);
const download = document.createElement('a');
download.href = canvas.toDataURL('image/png');
download.download = 'og-image.png';
download.click();
```

## Technical references

- W3C WCAG overview — https://www.w3.org/WAI/standards-guidelines/wcag/
- PDF/UA-1 — https://www.iso.org/standard/64599.html
- Ontario accessibility rules for businesses and non-profits — https://www.ontario.ca/page/accessibility-rules-businesses-and-non-profits

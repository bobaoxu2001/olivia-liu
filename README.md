# Olivia Liu’s portfolio

GitHub Pages serves the repository root at https://olivialiu.me. The source modules generate the home page, the four project pages and the sitemap. No package installation or client-side framework is required.

## Editing

Use Node.js 20 or newer. Update the relevant source file, run `node build.mjs` and then `node --test site.test.mjs`. Commit the generated HTML and sitemap with the source. Changes to `main.js` and `styles.css` also require a build to refresh the asset version. Serve the root locally with `python3 -m http.server 4382 --bind 127.0.0.1`.

- `profile.mjs` contains experience, focus tags and skills.
- `projects.mjs` holds the case studies, illustration names, dates and methods. Keep each published slug stable.
- `build.mjs` contains the shared layout, education, contact details and portfolio views. Each view sets its introduction, ordered project selection and PDF.
- `main.js` handles filtering, URL state, navigation and copy feedback. Static HTML includes all four studies and a no-script résumé list.
- `assets/` includes the original portrait, illustrative AI-generated project covers and skyline, locally served Newsreader and DM Sans fonts, and Lucide icons. Font and icon licenses are in the respective folders.

The root and unfiltered project pages present a résumé chooser. The seven tailored views download a single PDF directly from both the header and footer. Use `?focus=biz`, `?focus=data`, `?focus=finance`, `?focus=fpa`, `?focus=risk`, `?focus=controls` or `?focus=treasury`. Previously shared `?focus=fin` links continue to select FP&A.

The approved filenames and SHA-256 hashes are recorded in `resume/manifest.json`. Update both the file and its hash when replacing an approved résumé. A build checks each PDF and versions the links so returning visitors get the new file. Keep `CNAME`, `.nojekyll`, existing résumé paths and the published section IDs in place. Everything in this repository is public.

# Sagar Lekhak — personal academic website

A responsive, static personal website for GitHub Pages. No installation, framework, API key, database, or build service is required.

## Preview

Open `index.html` in a browser. For a local HTTP preview, run `python -m http.server 8000` in this directory, then open `http://localhost:8000`.

## Publish on GitHub

1. Create a repository named **sagarlekhak.github.io** under the **SagarLekhak** account. If it already exists, review its contents before replacing anything.
2. Upload the contents of this folder, including `assets` and `.github/workflows/deploy.yml`, to the repository's `main` branch. The `index.html` file belongs at the repository root.
3. In **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source.
4. Run the **Deploy personal website to GitHub Pages** workflow from the Actions tab if necessary. Future pushes to `main` deploy automatically.
5. When deployment succeeds, the intended website address is **https://sagarlekhak.github.io/**.

Alternative: without the workflow, choose **Deploy from a branch → main → /(root)** in Pages settings. The root-level files work directly. Choose one deployment method.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Update the content

- **Biography, capabilities, recent work, fieldwork, awards, education, links:** edit `index.html`. Recent-work highlights should match the status and links in `publications.js`.
- **Publications and status:** edit `publications.js`. The site provides filters and per-paper BibTeX copying. Also update `assets/publications.bib` and each stored `bibtex` entry when changing citation metadata. Complete BibTeX is currently available for nine works with verified author lists.
- **Portrait:** replace `assets/portrait.jpg`.
- **CV:** replace the PDF in `assets/`, and update the links and date labels in `index.html`. The supplied PDF is the latest CV provided by the author on November 14, 2026, saved as `assets/Sagar_Lekhak_CV.pdf`.
- **Colors, layout, typography:** edit `styles.css`.
- **Custom domain or repository URL:** update the canonical URL, social image URL, JSON-LD, `sitemap.xml`, and `robots.txt` together. Add a `CNAME` file only when a domain has actually been configured.

Two works in preparation and the submitted collaborative UAS/vegetation manuscript are listed without invented author lists. The ROCX title is explicitly a working title. The domain-adaptation and collaborative LiDAR articles include verified publisher metadata and DOIs, reviewed December 11, 2026.

The website self-hosts DM Sans and Manrope, with system-font fallbacks and their open-font licenses in `assets/fonts/`. All images and the CV are local, so they do not depend on third-party image hosting. The spectral cube is drawn with CSS. There is no analytics, contact-form backend, or tracking code.

## Content and media provenance

See `CONTENT_SOURCES.md` for sources and outstanding content updates.

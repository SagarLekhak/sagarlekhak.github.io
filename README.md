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
- **CV:** the current CV is `assets/Sagar_Lekhak_CV.pdf`, updated December 11, 2026 from the author-supplied November CV, available recent research discussions, the revised doctoral proposal, and verified publication records. Edit `cv/Sagar_Lekhak_CV.tex`, compile with the command below, and update the CV link version and date labels in `index.html` when replacing the PDF.
- **Colors, layout, typography:** edit `styles.css`.
- **Custom domain or repository URL:** update the canonical URL, social image URL, JSON-LD, `sitemap.xml`, and `robots.txt` together. Add a `CNAME` file only when a domain has actually been configured.

Two works in preparation and the submitted collaborative UAS/vegetation manuscript are listed without invented author lists. The ROCX title is explicitly a working title. The domain-adaptation and collaborative LiDAR articles include verified publisher metadata and DOIs, reviewed December 11, 2026.

The website self-hosts DM Sans and Manrope, with system-font fallbacks and their open-font licenses in `assets/fonts/`. All images and the CV are local, so they do not depend on third-party image hosting. The spectral cube is drawn with CSS. There is no analytics, contact-form backend, or tracking code.

## Content and media provenance

See `CONTENT_SOURCES.md` for sources and outstanding content updates.

## Rebuild the CV

With TeX Live installed, run from the repository root:

```bash
mkdir -p .qa/cv-build
pdflatex -interaction=nonstopmode -halt-on-error -output-directory=.qa/cv-build cv/Sagar_Lekhak_CV.tex
pdflatex -interaction=nonstopmode -halt-on-error -output-directory=.qa/cv-build cv/Sagar_Lekhak_CV.tex
cp .qa/cv-build/Sagar_Lekhak_CV.pdf assets/Sagar_Lekhak_CV.pdf
```

The CV uses the author's earlier two-page format: Latin Modern serif text, a centered contact header, uppercase section headings with black rules, and compact spacing. Keep this format for future content updates. Review both pages before publishing. The Pages workflow includes the compiled PDF; it does not deploy the CV source or local QA archives.

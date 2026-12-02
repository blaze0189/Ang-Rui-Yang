# Ang Rui Yang Portfolio

Portfolio V0.4 is a static website for my computing studies, professional experience and independent Aerotech project. It uses HTML, shared CSS and vanilla JavaScript. Navigation, page content and links to full-size approved images work with JavaScript disabled. No build step, framework or service is required. See the [changelog](CHANGELOG.md) and [content guide](CONTENT_GUIDE.md).

## Local preview

Open `index.html` directly in your browser to review the public-source version. For an HTTP preview, serve an isolated copy containing only the website files. Run this command from that copy:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/). Stop the server with Ctrl+C. Keep the raw intake and local review records outside the served directory. Python's simple server returns its own missing-page response. GitHub Pages uses `404.html` with recovery links under `/Ang-Rui-Yang/`, including when a missing URL is deeply nested. Update those two links if the hosting base path changes.

## Site structure

| File | Purpose |
| --- | --- |
| `index.html` | Homepage and previews of Aerotech, the internship and the expedition |
| `about.html` | Educational journey, interests and technical development |
| `projects.html` and `projects/aerotech.html` | Project listing and Aerotech case study |
| `experience.html` | Internship, service-learning and technical experience |
| `credentials.html` | Education, recognition, credential collection and testimonial availability |
| `cv.html` | Professional introduction and CV release status |
| `404.html` and `.nojekyll` | Custom missing-page response and static GitHub Pages serving |
| `css/style.css` and `js/main.js` | Shared layout, mobile navigation, image viewer and optional credential filtering |
| `assets/icons/` | Original portfolio favicon and optimised Aerotech project logo |
| `.gitignore` | Local tooling and private file safeguards |

Edit content directly in its HTML page. Keep each page's title, description and H1 distinct. The header and footer are ordinary HTML so visitors can use them without JavaScript. If navigation changes, update each copy and its current-page marker. Use paths relative to the HTML file, including `../` from the case study.

## Add a project

Copy the `article.project-card` in `projects.html` and replace its media, title, dates, status and summary. Create the corresponding detail page under `projects/` using the Aerotech page as a starting point. Add only real projects with details you have cleared for public sharing. The homepage can continue featuring just one project.

## Add an Aerotech development entry

Replace the empty journal notice with a reviewed entry inside `.journal`. Copy this pattern for each approved entry and add the most recent entries first. Use the actual ISO date in the `datetime` attribute. If a field does not apply, omit it.

```html
<details class="journal-entry">
  <summary><time datetime="YYYY-MM-DD">Display date</time> · Version · Entry title</summary>
  <div class="entry-body">
    <p class="meta">Development status and milestone</p>
    <h3>Technical summary</h3>
    <p>What was done and what the evidence supports.</p>
    <h3>Design decisions</h3>
    <p>Public rationale for the choices made.</p>
    <!-- Insert approved figures or video here. -->
    <h3>Observations and limitations</h3>
    <p>Separate observed issues and measured results from assumptions and limitations.</p>
    <h3>Lessons learned</h3>
    <p>What changed in the approach.</p>
    <h3>Next objectives</h3>
    <p>What is planned and what remains unverified.</p>
  </div>
</details>
```

## Add approved images and video

Review raw media in the ignored intake first. Prepare optimised copies in a separate local preview. After explicit approval, copy only the derivatives into versioned folders under `assets/`. Use `figure`, `figcaption`, descriptive alternatives, width and height and lazy loading below the fold. See the [content guide](CONTENT_GUIDE.md) for markup and review steps.

For video, use `<video controls playsinline preload="metadata">` with an approved browser-compatible source and a genuine poster frame. Supply captions for informative audio and describe silent footage in text. The historical Fusion 360 animation shows **AOT V1.1**. AOT V0.1 is the earlier Onshape concept. V1.2 is the current development and requires individual asset clearance.

## Credentials and branding

The separate credential preview features the two ITE Director’s List awards, groups the two Fun Wheels records under one entry, and links the expedition certificate to the Experience page. The collection supports search by title, issuer, year and category as well as category filtering and date sorting. The publishing source keeps certificate and identifiable-photo material separate pending clearance. See the content guide for the audit and card structure.

The supplied ICO is the shared browser favicon. The matching Aerotech wordmark image appears within its project page. The personal site navigation keeps its text wordmark. The custom 404 favicon uses the Pages base path to resolve from nested missing URLs.

## Update the CV

Review a copy of the selected CV for private contacts, referee details, hidden attachments and metadata. Once the exact PDF is approved for public use, place it at `assets/documents/ang-rui-yang-cv.pdf`. Update the status panel in `cv.html` to include an accessible preview (for example, a titled `iframe.cv-preview`) and an ordinary download link. Keep the download link outside the preview so it works on mobile or when PDF embedding is unavailable. Add a last-updated date only if known.

## Publish approved changes

1. Review `git status --short`, the diffs and every file proposed for publishing. Confirm all media and documents are approved.
2. After the owner approves publication, commit the reviewed site files and push them to the branch configured as the Pages publishing source.
3. In GitHub **Settings → Pages**, check whether the existing source serves this branch from `/(root)`. If establishing branch-based publishing for this checkout, select the approved branch and the repository root. Check the published URL and the 404 page after the deployment completes.

See GitHub’s [publishing source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) and [custom 404 guide](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site).

## Privacy

Keep original CAD files, drawings, raw journals, budgets, supplier records, personal documents and secrets outside the website. The raw media intake and local review record are ignored. Files already tracked can remain in Git history. Inspect derivatives for visible private details, hidden content and metadata. Named testimonial quotations require the relevant author's approval of public attribution. Retain the neutral availability statement until that approval is confirmed.

## Content awaiting input

- Review the historical media integrated into the homepage and project pages before deploying.
- Approved expedition photographs and permission to publish identifiable people.
- A public-approved CV E, with its contact, graduation and portfolio placeholders resolved as appropriate.
- Confirmation of both referees’ approval for public quotation and attribution. Add certifications or awards only when evidence is supplied.
- Approval of individual certificate summaries and redacted images, including any verification links.
- Selected journal entries and any reviewed experimental results. V1.2 mechanical media requires separate approval.

The public source contains one case study and placeholders for assets awaiting approval. The private review copy is kept separate from the publishing source. The site has no backend.

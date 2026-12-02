# Ang Rui Yang Portfolio

Portfolio V0.1 is a static website for my computing studies, professional experience and independent Aerotech project. It uses HTML, shared CSS and a small vanilla JavaScript module. Navigation, page content and expandable sections work with JavaScript disabled. No build step, framework or service is required.

## Local preview

Open a terminal in this checkout in VS Code. Run:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/). Stop the server with Ctrl+C. The regular pages can also be opened directly from `index.html`. Python's simple server returns its own error page for missing URLs. GitHub Pages uses `404.html`; the custom 404 recovery links use the repository prefix `/Ang-Rui-Yang/` so they also work when a missing URL is deeply nested. If the site ever moves to a different base path or custom domain, update those two links.

## Site structure

| File | Purpose |
| --- | --- |
| `index.html` | Homepage and previews of Aerotech, the internship and the expedition |
| `about.html` | Educational journey, interests and technical development |
| `projects.html` and `projects/aerotech.html` | Project listing and Aerotech case study |
| `experience.html` | Internship, service-learning and technical experience |
| `credentials.html` | Education, recognition, certifications and testimonial availability |
| `cv.html` | Professional introduction and CV release status |
| `404.html` and `.nojekyll` | Custom missing-page response and static GitHub Pages serving |
| `css/style.css` and `js/main.js` | Shared layout, reusable components and mobile navigation |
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
    <p class="meta">Development status</p>
    <h3>Technical summary</h3>
    <p>What was done and what the evidence supports.</p>
    <h3>Design decisions</h3>
    <p>Public rationale for the choices made.</p>
    <!-- Insert approved figures or video here. -->
    <h3>Lessons learned</h3>
    <p>What changed in the approach.</p>
    <h3>Next objectives</h3>
    <p>What is planned and what remains unverified.</p>
  </div>
</details>
```

## Add approved images and video

Create `assets/images/aerotech/`, `assets/images/expedition/` or `assets/videos/` when there is an approved file to place there. Add the original media in the relevant card, gallery or case-study section. Use `figure` and `figcaption` for captions, `alt` for meaningful images and `loading="lazy"` for below-the-fold images. Put gallery figures inside a `div.gallery-grid` within the corresponding expandable gallery.

For video, use `<video controls playsinline preload="metadata">` with an approved MP4 or WebM source. Supply captions when the audio carries information, and provide enough text to explain silent footage. Label the historical CAD video **AOT V1.0** regardless of its source filename. Identify the version, what the media shows and whether it depicts a CAD concept, physical prototype or test. Leave the V1.2 placeholder in place until a specific asset is approved.

## Update the CV

Review a copy of the selected CV for private contacts, referee details, hidden attachments and metadata. Once the exact PDF is approved for public use, place it at `assets/documents/ang-rui-yang-cv.pdf`. Update the status panel in `cv.html` to include an accessible preview (for example, a titled `iframe.cv-preview`) and an ordinary download link. Keep the download link outside the preview so it works on mobile or when PDF embedding is unavailable. Add a last-updated date only if known.

## Publish approved changes

1. Review `git status --short`, the diffs and every file proposed for publishing. Confirm all media and documents are approved.
2. After the owner approves publication, commit the reviewed site files and push them to the branch configured as the Pages publishing source.
3. In GitHub **Settings → Pages**, check whether the existing source serves this branch from `/(root)`. If establishing branch-based publishing for this checkout, select the approved branch and the repository root. Check the published URL and the 404 page after the deployment completes.

See GitHub’s [publishing source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) and [custom 404 guide](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site).

## Privacy

Keep original CAD, drawings, raw journals, budgets, supplier records, personal documents and secrets outside the checkout. The ignore rules reduce accidental staging. Files that have already been tracked can still remain in Git history. Inspect exports for hidden content and metadata. Review expedition images for consent and remove identifying details that are outside the approval. Publish only selected, approved testimonial excerpts and omit contact details, signatures and the original PDFs.

## Content awaiting input

- Approved V1.0 CAD stills or footage, with captions and any selected development notes.
- Approved expedition photographs and permission to publish identifiable people.
- A public-approved CV E, with its contact, graduation and portfolio placeholders resolved as appropriate.
- Approved testimonial excerpts and verified evidence for any additional certifications, awards or achievements.
- Selected journal entries and any reviewed experimental results. V1.2 mechanical media requires separate approval.

V0.1 has one project and text-only placeholders for pending assets. The journal, gallery and CV preview are ready for approved content. There is no contact form, analytics or backend.

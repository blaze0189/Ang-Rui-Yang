# Portfolio Content Guide

## Update the relevant pages

| New information | Update |
| --- | --- |
| Aerotech CAD or prototype media | Aerotech timeline and relevant gallery. Update Projects and the homepage only when the featured asset changes. |
| Experimental results | Experimental validation and the reviewed development journal. Change project status only when evidence supports it. |
| Education, awards or certifications | Credentials and CV. Update About if the educational narrative changes. |
| Internship or employment | Experience, homepage preview and CV. |
| Computing or engineering project | Projects, a dedicated case study and the relevant technical experience section. |
| Overseas programme or volunteering | Experience and any approved photographs or reflections. |
| New CV | CV preview and download. Check the website for conflicting dates, qualifications and project versions. |

Start by inspecting the existing page, new source evidence and permissions. Preserve confirmed history, terminology and the shared design. Keep edits scoped, test locally, record the change in the changelog and report open questions. Publication requires the owner's explicit approval.

## Media intake and clearance

1. Place originals in the local ignored intake and preserve their filenames. Record the original filename, project or experience, confirmed version, proposed public filename, approval state, privacy checks and caption in the local ignored media review record.
2. Review what each image actually shows. For CAD, check version, account names, document labels, private dimensions and implementation detail. Review photo backgrounds, handwriting and consent for identifiable participants, especially children.
3. Make derivatives in a separate local preview. Keep the image uncropped unless a specific privacy edit is agreed. Preserve the test prints' surface details and annotations. Apply the original image orientation and strip location and other embedded metadata.
4. Once approved, copy only the derivative under `assets/images/aerotech/v0.1/`, `assets/images/aerotech/v1.1/cad/`, `assets/images/aerotech/v1.1/prototypes/`, `assets/videos/aerotech/v1.1/` or the appropriate approved experience folder. Create directories as needed.

Use `div.gallery-grid.evidence-grid[data-gallery]` with one figure per item. The anchor can also be followed without JavaScript. Use actual pixel dimensions and the correct relative asset path:

```html
<figure>
  <a class="media-link" href="../assets/images/example.webp" data-enlarge>
    <img src="../assets/images/example.webp" width="1600" height="900"
         alt="Describe the visible component and view" loading="lazy" decoding="async">
  </a>
  <figcaption>AOT version and observed subject.</figcaption>
</figure>
```

Use an approved genuine poster for a video and enable `controls`, `playsinline` and `preload="metadata"`. Leave autoplay off. Flag any filename whose version conflicts with the confirmed case-study history.

## Certificate workflow

1. Read the certificate and record its title, issuer, recipient, date or period, programme, award type, duration and stated outcome. Compare copies for duplicates. Record uncertain fields locally rather than inferring them.
2. Use the source distinction between an award, a course completion, competition participation and service. Include documented learning areas without claiming a qualification or mastery. Use a brief factual summary where the source contains limited detail.
3. Prepare a local rendered preview for PDFs, or an orientation-corrected derivative for image sources. On a separate review copy, permanently mask signatures, private identifiers, codes and other restricted text. Visually verify the masks and the remaining facts, remove metadata, and prepare a smaller thumbnail and a legible enlargement.
4. After explicit clearance, add the exact approved text and derivatives to Credentials. Use one `article.credential-card` per distinct credential with `data-category`, sortable `data-date` and `data-search` containing title, issuer, year and category. Group multiple supporting images for one entry under a single `data-gallery` viewer. Place the summary in `.certificate-copy`. Keep the category selectors aligned with the cards. Do not include verification URLs without separate approval.
5. Check reset to all categories, date ordering, empty results, no-script reading, overlay focus return and the full-size link. Check whether the change merits a selective CV mention rather than duplicating the complete credential list.

The four review categories are Academic Achievements & Competitions, Computing & Technical Learning, Leadership & Professional Development, and Volunteering & Community Service. Keep filename mappings and approval notes in the ignored local record. Keep both named testimonials and identifiable participant photos in local review until the applicable permissions are confirmed.

## Projects and journal

Copy the existing project-card structure and create a corresponding case study. Add timeline stages only when the version, material and sequence are confirmed. Keep V0.1, V1.1 and V1.2 evidence labelled separately. For a journal entry, use the expandable pattern in the README. Include an actual date, version, milestone, technical summary, design rationale, approved original media, observations, limitations, lessons and next objectives. Clearly mark completed work, observed issues, proposed adjustments, planned tests, measured results and unverified assumptions.

## Testimonials and CV

Keep the neutral availability statement until each referee approves their exact excerpt, name, role and relationship for public use. Then use a `figure.endorsement` with a `blockquote` and a `figcaption`; put the full attribution and context on Credentials. The homepage should stay compact. Keep original PDFs, signatures and private contact details outside the website.

Confirm the exact public CV file, check dates and project versions, resolve unfinished placeholders and review visible information, metadata and attachments. Copy only the approved PDF. Add a descriptive download link and a titled preview. Test the download independently of the embedded viewer.

## Pre-publication review

- Check desktop, tablet and mobile, keyboard navigation, Escape and focus return in galleries, and reduced motion. Give images meaningful alternatives and add captions to video when the audio carries information.
- Check internal paths, pictures, playback and any PDF links in the local preview. Verify the custom 404 at the intended GitHub Pages base path.
- Review every staged file. The ignored intake and local review records must stay out of Git. Check tracked paths and repository history if a sensitive file was ever added. Keep unapproved derivatives and named quotations outside the public source.
- Confirm the exact scope approved for publication before committing or pushing.

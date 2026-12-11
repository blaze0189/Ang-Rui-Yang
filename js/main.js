const toggle = document.querySelector(".nav-toggle");
const navigation = document.getElementById("site-nav");
const header = toggle?.closest(".site-header");

if (toggle && navigation && header) {
  const mobileLayout = window.matchMedia("(max-width: 46rem)");

  function setMenu(open) {
    navigation.hidden = mobileLayout.matches && !open;
    toggle.setAttribute("aria-expanded", String(mobileLayout.matches && open));
  }

  function syncLayout() {
    const focusInsideMenu = navigation.contains(document.activeElement);
    const focusOnToggle = document.activeElement === toggle;
    toggle.hidden = !mobileLayout.matches;
    setMenu(false);

    if (mobileLayout.matches && focusInsideMenu) {
      toggle.focus();
    } else if (!mobileLayout.matches && focusOnToggle) {
      navigation.querySelector("a").focus();
    }
  }

  navigation.classList.add("is-enhanced");
  header.classList.add("is-enhanced");
  syncLayout();

  if (typeof ResizeObserver !== "undefined") {
    const headerSize = new ResizeObserver(([entry]) => {
      const height = entry.borderBoxSize?.[0]?.blockSize ?? header.offsetHeight;
      document.documentElement.style.setProperty("--site-header-height", `${Math.ceil(height)}px`);
    });
    headerSize.observe(header, { box: "border-box" });
  }
  mobileLayout.addEventListener("change", syncLayout);

  toggle.addEventListener("click", () => {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });

  header.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !document.querySelector("dialog[open]") &&
        toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });
}

const galleries = document.querySelectorAll("[data-gallery]");
if (galleries.length && typeof HTMLDialogElement !== "undefined" &&
    typeof HTMLDialogElement.prototype.showModal === "function") {
  const viewer = document.createElement("dialog");
  viewer.className = "image-viewer";
  viewer.setAttribute("aria-label", "Enlarged gallery image");
  viewer.innerHTML = `
    <div class="viewer-controls">
      <button type="button" data-move="-1">Previous</button>
      <button type="button" data-move="1">Next</button>
      <a class="viewer-full" target="_blank" rel="noopener">Open full size <span class="sr-only">(new tab)</span></a>
      <button type="button" class="viewer-close" autofocus>Close image</button>
    </div>
    <figure><img alt=""><figcaption class="viewer-caption" aria-live="polite"></figcaption></figure>`;
  document.body.append(viewer);

  const photo = viewer.querySelector("img");
  const caption = viewer.querySelector("figcaption");
  const previous = viewer.querySelector("[data-move='-1']");
  const next = viewer.querySelector("[data-move='1']");
  const close = viewer.querySelector(".viewer-close");
  const full = viewer.querySelector(".viewer-full");
  let items = [];
  let current = 0;
  let opener;

  function show(index) {
    current = Math.max(0, Math.min(index, items.length - 1));
    const item = items[current];
    const thumbnail = item.querySelector("img");
    photo.src = item.href;
    full.href = item.href;
    photo.alt = thumbnail.alt;
    const detail = item.closest("figure").querySelector("figcaption").textContent.trim();
    caption.textContent = (items.length > 1 ? `${current + 1} of ${items.length}. ` : "") + detail;
    const focused = document.activeElement;
    previous.disabled = current === 0;
    next.disabled = current === items.length - 1;
    if ((focused === previous && previous.disabled) || (focused === next && next.disabled)) {
      (previous.disabled && next.disabled ? close : previous.disabled ? next : previous).focus();
    }
  }

  galleries.forEach(gallery => {
    const links = [...gallery.querySelectorAll("a[data-enlarge]")];
    links.forEach((link, index) => {
      link.addEventListener("click", event => {
        if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        items = links;
        opener = link;
        show(index);
        viewer.showModal();
        close.focus();
      });
    });
  });

  previous.addEventListener("click", () => show(current - 1));
  next.addEventListener("click", () => show(current + 1));
  close.addEventListener("click", () => viewer.close());
  viewer.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      show(current + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });
  viewer.addEventListener("close", () => {
    photo.removeAttribute("src");
    opener?.focus();
  });
}

const credentialControls = document.querySelector(".credential-controls");
const credentialList = document.querySelector(".credential-list");
if (credentialControls && credentialList) {
  const cards = [...credentialList.querySelectorAll(".credential-card")];
  const search = credentialControls.querySelector("input");
  const category = credentialControls.querySelector("[data-category-filter]");
  const order = credentialControls.querySelector("[data-order]");
  const results = document.querySelector(".credential-results");

  function updateCredentials() {
    const terms = search.value.trim().toLocaleLowerCase("en-SG").split(/\s+/).filter(Boolean);
    const sorted = [...cards];
    if (order.value !== "featured") {
      const direction = order.value === "newest" ? -1 : 1;
      sorted.sort((a, b) => direction * a.dataset.date.localeCompare(b.dataset.date));
    }
    let visible = 0;
    for (const card of sorted) {
      const matchesCategory = !category.value || card.dataset.category === category.value;
      const searchText = card.dataset.search.toLocaleLowerCase("en-SG");
      card.hidden = !matchesCategory || !terms.every(term => searchText.includes(term));
      if (!card.hidden) visible++;
    }
    credentialList.append(...sorted);
    results.textContent = visible ? `${visible} of ${cards.length} credentials shown` : "No matching credentials.";
  }

  search.addEventListener("input", updateCredentials);
  category.addEventListener("change", updateCredentials);
  order.addEventListener("change", updateCredentials);
  credentialControls.hidden = false;
  updateCredentials();
}

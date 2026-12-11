(() => {
  const key = "portfolio-theme";
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const root = document.documentElement;
  let preference = readPreference();
  let select;

  function readPreference() {
    try {
      const saved = localStorage.getItem(key);
      return saved === "light" || saved === "dark" ? saved : "system";
    } catch {
      return "system";
    }
  }

  function applyTheme() {
    root.dataset.theme = preference === "system"
      ? (systemTheme.matches ? "dark" : "light")
      : preference;
  }

  function syncPreference() {
    preference = readPreference();
    if (select) select.value = preference;
    applyTheme();
  }

  // Set the theme before the stylesheet loads, including on a repeat visit.
  applyTheme();
  systemTheme.addEventListener("change", applyTheme);
  window.addEventListener("storage", (event) => {
    if (event.key === key || event.key === null) syncPreference();
  });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) syncPreference();
  });

  document.addEventListener("DOMContentLoaded", () => {
    const label = document.createElement("label");
    const caption = document.createElement("span");
    select = document.createElement("select");
    label.className = "theme-control";
    caption.textContent = "Theme";
    select.className = "theme-select";
    select.setAttribute("aria-label", "Colour theme");
    select.add(new Option("System", "system"));
    select.add(new Option("Light", "light"));
    select.add(new Option("Dark", "dark"));
    select.value = preference;
    label.append(caption, select);

    const navigation = document.querySelector(".header-row .site-nav");
    if (navigation) navigation.before(label);
    else document.querySelector("main")?.append(label);

    select.addEventListener("change", () => {
      preference = select.value;
      applyTheme();
      try {
        if (preference === "system") localStorage.removeItem(key);
        else localStorage.setItem(key, preference);
      } catch {
        // The current page can still change theme when storage is unavailable.
      }
    });
  });
})();

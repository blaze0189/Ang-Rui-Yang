const toggle = document.querySelector(".nav-toggle");
const navigation = document.getElementById("site-nav");

if (toggle && navigation) {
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
  syncLayout();
  mobileLayout.addEventListener("change", syncLayout);

  toggle.addEventListener("click", () => {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });
}

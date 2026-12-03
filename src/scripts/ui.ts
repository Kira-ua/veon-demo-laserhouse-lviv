// Mobile menu sheet and the phone action bar. Without scripts the page still works: anchors, links and the bar stay visible.

const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const sheet = document.querySelector<HTMLElement>("[data-menu-sheet]");

function setMenu(open: boolean): void {
  if (!toggle || !sheet) return;
  toggle.setAttribute("aria-expanded", String(open));
  sheet.hidden = !open;
  document.documentElement.classList.toggle("menu-open", open);
  if (!open) return;
  sheet.querySelector<HTMLElement>("a, [tabindex]")?.focus();
}

if (toggle && sheet) {
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  sheet.addEventListener("click", (e) => {
    const link = (e.target as HTMLElement).closest("a");
    if (link) setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 1180px)").addEventListener("change", (m) => { if (m.matches) setMenu(false); });
}

// Bar: slides in once the hero has left the screen (concept 8.7, effect 5).
const bar = document.querySelector<HTMLElement>("[data-mobile-bar]");
const hero = document.getElementById("hero");
if (bar && hero && "IntersectionObserver" in window) {
  const show = (on: boolean) => {
    bar.classList.toggle("is-shown", on);
    if (on) bar.removeAttribute("inert"); else bar.setAttribute("inert", "");
  };
  show(false);
  bar.classList.add("is-ready");
  new IntersectionObserver(([entry]) => show(!entry.isIntersecting), { threshold: 0 }).observe(hero);
}

// Linked highlight on touch screens: tapping a price row marks its point on the scale (effect 2).
document.querySelectorAll<HTMLElement>(".zone").forEach((row) => {
  row.addEventListener("click", () => {
    const on = !row.classList.contains("is-active");
    document.querySelectorAll(".zone.is-active").forEach((r) => r.classList.remove("is-active"));
    row.classList.toggle("is-active", on);
  });
});

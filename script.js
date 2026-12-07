const searchInput = document.querySelector("#news-search");
const filterButtons = [...document.querySelectorAll(".filter-chip")];
const newsCards = [...document.querySelectorAll(".news-card")];
const emptyState = document.querySelector("#empty-state");
const menuToggle = document.querySelector("#menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

let activeFilter = "semua";

function filterNews() {
  const query = searchInput.value.trim().toLocaleLowerCase("id");
  let visibleCount = 0;

  newsCards.forEach((card) => {
    const matchesCategory = activeFilter === "semua" || card.dataset.category === activeFilter;
    const searchableText = `${card.dataset.search} ${card.textContent}`.toLocaleLowerCase("id");
    const matchesQuery = !query || searchableText.includes(query);
    const isVisible = matchesCategory && matchesQuery;

    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  emptyState.hidden = visibleCount > 0;
}

function updateJakartaClock() {
  const now = new Date();
  const date = new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(now);
  const time = new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).format(now);
  const dateElement = document.querySelector("#top-date");
  const yearElement = document.querySelector("#current-year");

  dateElement.textContent = `${date} · ${time} WIB`;
  dateElement.dateTime = now.toISOString();
  yearElement.textContent = new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    year: "numeric"
  }).format(now);
}

searchInput.addEventListener("input", filterNews);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((filterButton) => {
      const isSelected = filterButton === button;
      filterButton.classList.toggle("selected", isSelected);
      filterButton.setAttribute("aria-pressed", String(isSelected));
    });
    filterNews();
  });
});

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Buka navigasi" : "Tutup navigasi");
  primaryNav.classList.toggle("nav-open", !isExpanded);
});

primaryNav.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    primaryNav.classList.remove("nav-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka navigasi");
  });
});

document.addEventListener("keydown", (event) => {
  const isTyping = event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement;

  if (event.key === "/" && !isTyping && window.matchMedia("(min-width: 651px)").matches) {
    event.preventDefault();
    searchInput.focus();
  }
});

updateJakartaClock();
window.setInterval(updateJakartaClock, 60_000);
// DARK MODE & LIGHT MODE
const themeToggle = document.getElementById("theme-toggle");
const htmlElement = document.documentElement;

function updateThemeButton() {
  const isDark = htmlElement.getAttribute("data-theme") === "dark";

  themeToggle.textContent = isDark ? "☀️" : "🌙";
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Aktifkan light mode" : "Aktifkan dark mode"
  );
}

updateThemeButton();

themeToggle.addEventListener("click", () => {
  const currentTheme = htmlElement.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";

  htmlElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);

  updateThemeButton();
});

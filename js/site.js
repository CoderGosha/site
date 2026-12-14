// Переключатель темы и мобильное меню.
// Начальную тему ставит скрипт в <head>: выбор посетителя, иначе тема системы.
(function () {
  const root = document.documentElement;
  const THEME_KEY = "cg-theme";
  const themeToggle = document.querySelector(".theme-toggle");

  function savedTheme() {
    try {
      const value = localStorage.getItem(THEME_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch (error) {
      return null;
    }
  }

  function syncThemeButton() {
    if (!themeToggle) return;
    const isDark = root.dataset.theme === "dark";
    const label = isDark ? themeToggle.dataset.labelLight : themeToggle.dataset.labelDark;
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", label);
    themeToggle.title = label;
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (error) {
        // Выбор просто не запомнится.
      }
      syncThemeButton();
    });
  }

  // Пока посетитель сам не выбрал тему, она следует за системой.
  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
      if (savedTheme()) return;
      root.dataset.theme = event.matches ? "dark" : "light";
      syncThemeButton();
    });
  }

  syncThemeButton();

  const menuToggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".menu");

  if (menuToggle && menu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        menu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }
})();

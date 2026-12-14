// Переключатели эскиза: пометки и варианты блоков.
// Выбор запоминается в браузере, чтобы при обновлении страницы не сбрасывался.
(function () {
  const STORE_KEY = "cg-sketch-v1";
  const state = {};
  let saved = {};

  try {
    saved = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
  } catch (error) {
    saved = {};
  }

  // Параметры в адресе (?theme=marking&notes=off) важнее сохранённого выбора:
  // так удобно делиться ссылкой на конкретный вариант.
  const params = new URLSearchParams(window.location.search);

  function apply(group, value) {
    state[group] = value;

    if (group === "notes") {
      document.body.classList.toggle("sk-notes-off", value === "off");
    }

    // Элемент виден, только когда выбран его вариант.
    document.querySelectorAll(`[data-variant-group="${group}"]`).forEach((element) => {
      element.hidden = element.dataset.variant !== value;
    });

    document.querySelectorAll(`.sk-seg[data-group="${group}"] button`).forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.value === value));
    });

    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (error) {
      // Без хранилища эскиз просто не запомнит выбор.
    }
  }

  document.querySelectorAll(".sk-seg").forEach((segment) => {
    const group = segment.dataset.group;
    const buttons = segment.querySelectorAll("button");
    const isKnown = (value) => value && segment.querySelector(`[data-value="${value}"]`);
    const initial = [params.get(group), saved[group]].find(isKnown) || buttons[0].dataset.value;

    buttons.forEach((button) => {
      button.type = "button";
      button.addEventListener("click", () => apply(group, button.dataset.value));
    });

    apply(group, initial);
  });

  // Переключатель темы. Начальную тему ставит скрипт в <head>; здесь — нажатие
  // и слежение за темой системы, пока посетитель сам ничего не выбрал.
  const root = document.documentElement;
  const themeToggle = document.querySelector(".theme-toggle");
  const THEME_KEY = "cg-theme";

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
    const label = isDark ? "Включить светлую тему" : "Включить тёмную тему";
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
  }
})();

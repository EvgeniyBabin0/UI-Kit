// ============================================================
// UI Kit — интерактив для компонентов (Navbar, Dropdown)
// Работает без зависимостей.
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Navbar: гамбургер-меню ---------- */
  document.querySelectorAll(".navbar__toggle").forEach((toggle) => {
    const navbar = toggle.closest(".navbar");
    toggle.addEventListener("click", () => {
      const isOpen = navbar.classList.toggle("navbar--open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  });

  /* ---------- Dropdown: открытие/закрытие и выбор ---------- */
  const dropdowns = document.querySelectorAll(".dropdown");

  dropdowns.forEach((dropdown) => {
    const toggle = dropdown.querySelector(".dropdown__toggle");
    const label = dropdown.querySelector(".dropdown__label");
    const items = dropdown.querySelectorAll(".dropdown__item");

    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      // Закрываем остальные открытые списки
      dropdowns.forEach((d) => d !== dropdown && d.classList.remove("dropdown--open"));
      dropdown.classList.toggle("dropdown--open");
    });

    items.forEach((item) => {
      item.addEventListener("click", () => {
        items.forEach((i) => i.classList.remove("dropdown__item--active"));
        item.classList.add("dropdown__item--active");
        if (label) label.textContent = item.textContent;
        dropdown.classList.remove("dropdown--open");
      });
    });
  });

  // Клик вне выпадающего списка — закрыть
  document.addEventListener("click", () => {
    dropdowns.forEach((d) => d.classList.remove("dropdown--open"));
  });
});

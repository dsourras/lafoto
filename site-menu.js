(() => {
  const menu = document.querySelector(".site-menu");
  if (!menu) return;
  const toggle = menu.querySelector("summary");

  document.addEventListener("click", event => {
    if (menu.open && (!menu.contains(event.target) || event.target.closest(".site-menu-panel nav a"))) {
      if (menu.contains(document.activeElement)) toggle.focus({ preventScroll: true });
      menu.open = false;
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !menu.open) return;
    event.preventDefault();
    if (menu.contains(document.activeElement)) toggle.focus({ preventScroll: true });
    menu.open = false;
  });
})();

(() => {
  const toolbar = document.querySelector(".book-toolbar");
  const spreads = Array.from(document.querySelectorAll(".book-spread"));
  const picker = toolbar?.querySelector(".book-picker");
  if (!picker || spreads.length === 0) return;

  const previous = toolbar.querySelector(".book-previous");
  const next = toolbar.querySelector(".book-next");
  let activeSpread = 0;

  function showPosition(index) {
    activeSpread = index;
    picker.value = String(index);
    previous.disabled = index === 0;
    next.disabled = index === spreads.length - 1;
  }

  function goTo(index) {
    const spread = spreads[index];
    if (!spread) return;
    showPosition(index);
    spread.scrollIntoView({ block: "start" });
    history.replaceState(null, "", "#" + spread.id);
  }

  picker.addEventListener("change", () => goTo(Number(picker.value)));
  previous.addEventListener("click", () => goTo(activeSpread - 1));
  next.addEventListener("click", () => goTo(activeSpread + 1));
  showPosition(Math.max(0, spreads.findIndex(spread => "#" + spread.id === location.hash)));
  toolbar.hidden = false;

  if ("IntersectionObserver" in window) {
    const positions = new Map(spreads.map((spread, index) => [spread, index]));
    const visible = new Set();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      if (visible.size === 0 || visible.has(spreads[activeSpread])) return;
      const target = Array.from(visible).reduce((first, spread) =>
        positions.get(spread) < positions.get(first) ? spread : first
      );
      showPosition(positions.get(target));
    }, { rootMargin: "-66px 0px -110px 0px" });
    spreads.forEach(spread => observer.observe(spread));
  }

  const dialog = document.querySelector(".book-zoom");
  if (!dialog || typeof dialog.showModal !== "function") return;
  const display = dialog.querySelector(".book-zoom-image");
  for (const spread of spreads) {
    const link = spread.querySelector("a");
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const original = link.querySelector("img");
      const picture = new Image(original.width, original.height);
      picture.alt = original.alt;
      picture.src = link.href;
      display.replaceChildren(picture);
      dialog.showModal();
    });
  }
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => display.replaceChildren());
})();


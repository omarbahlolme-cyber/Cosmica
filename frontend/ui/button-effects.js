/* Shared decorative button glass. No changes to actions, focus, or pointer targets. */
(() => {
  const controls = "button, a.primary, a.secondary, a.button, .actions a, [role='button']";
  const decorate = (button) => {
    if (button.matches(".cs-galaxy-button, .home-mimi-guide, #homeMenuBackdrop, .ux-text-button, .account-inline-link, #uxBack, [role='link']") || button.closest("footer, .footer")) return;
    if (button.matches(".account-close, .ux-close, #uxMapView") && !button.querySelector(".button-close-icon")) {
      const icon = document.createElement("span");
      icon.className = "button-close-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.innerHTML = '<svg viewBox="0 0 16 16" width="14" height="14" focusable="false"><path d="M4 4L12 12M12 4L4 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
      button.replaceChildren(icon);
    }
    const surface = button.matches(".account-close") ? button.firstElementChild || button : button;
    if (surface.querySelector(":scope > .button-glass")) return;
    button.classList.add("glass-button");
    if (getComputedStyle(button).position === "static") button.classList.add("glass-button-position");
    const glass = document.createElement("span");
    glass.className = "button-glass";
    glass.setAttribute("aria-hidden", "true");
    surface.append(glass);
  };
  const visit = (root) => {
    if (!(root instanceof Element)) return;
    if (root.matches(controls)) decorate(root);
    root.querySelectorAll(controls).forEach(decorate);
  };
  visit(document.body);
  const pending = new Set();
  let queued = false;
  new MutationObserver((records) => {
    for (const record of records) {
      if (record.target instanceof Element && record.target.matches(controls)) pending.add(record.target);
      for (const node of record.addedNodes) {
        if (node instanceof Element && !node.matches(".button-glass")) pending.add(node);
      }
    }
    if (queued || !pending.size) return;
    queued = true;
    queueMicrotask(() => {
      queued = false;
      pending.forEach(visit);
      pending.clear();
    });
  }).observe(document.body, { childList: true, subtree: true });
})();

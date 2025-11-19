// src/scripts/view-transitions.js
if (document.startViewTransition) {
  // Enhance link navigation
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    if (a.target === "_blank") return;
    if (a.href === window.location.href) return;

    e.preventDefault();
    document.startViewTransition(() => {
      window.location = a.href;
    });
  });
}

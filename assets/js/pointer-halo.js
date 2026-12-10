/* Draws a soft circle that trails the mouse. See assets/css/pointer-halo.css.
   Skipped entirely on touch-only devices and when the visitor has asked for
   reduced motion, so nothing is created that could not be used. */
(function pointerHalo() {
  var hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var wantsCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!hasMouse || wantsCalm) return;

  /* How far the halo closes the gap to the cursor each frame.
     Lower trails further behind; 1 would pin it to the cursor exactly. */
  var EASE = 0.14;

  var halo = document.createElement("div");
  halo.className = "pointer-halo";
  halo.setAttribute("aria-hidden", "true");
  document.body.appendChild(halo);

  var target = { x: 0, y: 0 };
  var shown = { x: 0, y: 0 };
  var running = false;

  function render() {
    shown.x += (target.x - shown.x) * EASE;
    shown.y += (target.y - shown.y) * EASE;
    halo.style.setProperty("--halo-x", shown.x + "px");
    halo.style.setProperty("--halo-y", shown.y + "px");
    requestAnimationFrame(render);
  }

  window.addEventListener("pointermove", function (event) {
    if (event.pointerType !== "mouse") return;

    target.x = event.clientX;
    target.y = event.clientY;

    if (!running) {
      running = true;
      shown.x = target.x; /* start under the cursor instead of flying in */
      shown.y = target.y;
      requestAnimationFrame(render);
    }

    halo.classList.add("is-visible");
  });

  /* Hide while the mouse is outside the window. Any move brings it back. */
  document.addEventListener("mouseleave", function () {
    halo.classList.remove("is-visible");
  });

  /* Grow a little over anything clickable. */
  document.addEventListener("pointerover", function (event) {
    if (event.target.closest("a")) halo.classList.add("is-hovering");
  });

  document.addEventListener("pointerout", function (event) {
    if (event.target.closest("a")) halo.classList.remove("is-hovering");
  });
})();

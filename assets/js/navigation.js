/* Navigation behaviour, shared by every page.

   Each page names itself with data-page on <body>; each link names the page it
   points to with data-nav. The markup works on its own, so everything here is
   an enhancement: without it the links stay visible and the Course Outcomes
   dropdown still opens, since it is a native <details> element. */
(function siteNavigation() {
  var header = document.querySelector("[data-site-header]");
  var nav = document.querySelector("[data-site-nav]");
  if (!header || !nav) return;

  /* ---- Underline the link for the current page ---------------------------- */

  var page = document.body.dataset.page;
  var current = page && nav.querySelector('[data-nav="' + page + '"]');

  if (current) {
    current.setAttribute("aria-current", "page");

    /* Also mark the dropdown when the page lives inside it. */
    var group = current.closest(".site-nav__group");
    if (group) group.classList.add("is-current");
  }

  /* ---- Collapse the links behind a Menu button on narrow screens ---------- */

  var toggle = document.createElement("button");
  toggle.className = "site-nav-toggle";
  toggle.type = "button";
  toggle.textContent = "Menu";
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", nav.id);

  header.insertBefore(toggle, nav);
  header.setAttribute("data-nav-collapsible", "");

  function setMenuOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    if (open) {
      header.setAttribute("data-nav-open", "");
    } else {
      header.removeAttribute("data-nav-open");
    }
  }

  toggle.addEventListener("click", function () {
    setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  /* ---- Dismiss open menus ------------------------------------------------- */

  var dropdown = nav.querySelector(".site-nav__group");

  function closeEverything() {
    setMenuOpen(false);
    if (dropdown) dropdown.open = false;
  }

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    closeEverything();
    toggle.blur();
  });

  document.addEventListener("click", function (event) {
    if (!header.contains(event.target)) closeEverything();
  });
})();

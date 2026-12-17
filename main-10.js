/* phone hero: its own portrait background art, same treatment as the desktop sky layer */
(function () {
  var CSS = [
    "@media (max-width:899px){",
    "  html body .pf #pf-sky{",
    "    background-image:url('/preview/hero-phone.jpg') !important;",
    "    background-size:cover !important;",
    "    background-position:50% 100% !important;",
    "    background-repeat:no-repeat !important;",
    "  }",
    "  html body .pf .pf-avatar-stage{position:relative !important;z-index:3 !important}",
    "}"
  ].join("\n");
  var s = document.getElementById("m10");
  if (s) s.remove();
  s = document.createElement("style");
  s.id = "m10";
  s.textContent = CSS;
  document.head.appendChild(s);
})();

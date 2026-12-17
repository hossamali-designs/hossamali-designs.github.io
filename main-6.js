/* phone gallery deck: card sizing so the picture fills the card */
(function () {
  var CSS = [
    "html body .pf .m4-deck{align-items:center}",
    "html body .pf .m4-deck figure{height:auto;align-items:center}",
    "html body .pf .m4-deck img{width:100%;height:auto;max-height:72vh;object-fit:contain}"
  ].join("\n");
  var s = document.getElementById("m6");
  if (s) s.remove();
  s = document.createElement("style");
  s.id = "m6";
  s.textContent = CSS;
  document.head.appendChild(s);
})();

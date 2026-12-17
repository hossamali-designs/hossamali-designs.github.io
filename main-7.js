/* phone gallery deck: card width measured against the screen, so one card fills it */
(function () {
  var CSS = [
    "html body .pf .m4-deck{padding-left:7vw;padding-right:7vw}",
    "html body .pf .m4-deck figure{flex:0 0 86vw;max-width:86vw}",
    "html body .pf .m4-deck img{width:100%;height:auto;max-height:70vh;object-fit:contain}"
  ].join("\n");
  var s = document.getElementById("m7");
  if (s) s.remove();
  s = document.createElement("style");
  s.id = "m7";
  s.textContent = CSS;
  document.head.appendChild(s);
})();

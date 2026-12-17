/* phone gallery deck: landscape cards scale down, nothing is ever cropped */
(function () {
  function tune() {
    var d = document.querySelector(".m4-deck");
    if (!d) return;
    for (var i = 0; i < d.children.length; i++) {
      var f = d.children[i];
      var im = f.querySelector("img");
      if (!im || !im.naturalWidth || !im.naturalHeight) continue;
      var r = im.naturalWidth / im.naturalHeight, w;
      if (r > 1.85) w = 56;
      else if (r > 1.45) w = 64;
      else if (r > 1.15) w = 74;
      else w = 86;
      var v = w + "vw";
      if (f.style.flexBasis !== v) {
        f.style.flex = "0 0 " + v;
        f.style.maxWidth = v;
      }
    }
  }
  document.addEventListener("load", tune, true);
  document.addEventListener("DOMContentLoaded", tune);
  setInterval(tune, 700);
})();

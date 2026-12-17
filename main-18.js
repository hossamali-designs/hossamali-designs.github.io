/* phone: Core Services in his mock's order, his lightbulb on step 02, tool badges in their own colours, no doubled contact icons */
(function () {
  var CSS = [
    "@media (max-width:899px){",
    "  html body .pf #services .pf-services>.pf-reveal:nth-child(1){order:1!important}",
    "  html body .pf #services .pf-services>.pf-reveal:nth-child(2){order:4!important}",
    "  html body .pf #services .pf-services>.pf-reveal:nth-child(3){order:2!important}",
    "  html body .pf #services .pf-services>.pf-reveal:nth-child(4){order:5!important}",
    "  html body .pf #services .pf-services>.pf-reveal:nth-child(5){order:3!important}",
    "  html body .pf #process .pf-step>.m15-ic.m18-ic{-webkit-mask-size:210%!important;mask-size:210%!important;-webkit-mask-position:center!important;mask-position:center!important}",
    "  html body .pf #services .pf-chip .m15-ic.m18-chip-ic{background-color:transparent!important;-webkit-mask-image:none!important;mask-image:none!important;background-size:contain!important;background-position:center!important;background-repeat:no-repeat!important}",
    "  html body .pf .pf-c2-chips>*>img:not(.m17-ic),html body .pf .pf-c2-tiles>*>img:not(.m17-ic),html body .pf .pf-c2-contacts a>img:not(.m17-ic),html body .pf .pf-c2-contacts button>img:not(.m17-ic){display:none!important}",
    "}"
  ].join("\n");
  var s = document.getElementById("m18");
  if (s) s.remove();
  s = document.createElement("style");
  s.id = "m18";
  s.textContent = CSS;
  document.head.appendChild(s);

  function urlOf(el) {
    var m = el.style.maskImage || el.style.webkitMaskImage || getComputedStyle(el).maskImage || "";
    var hit = m.match(/url\(["']?([^"')]+)["']?\)/);
    return hit ? hit[1] : "";
  }

  function bulb() {
    if (!window.matchMedia("(max-width:899px)").matches) return;
    var steps = document.querySelectorAll("#process .pf-step");
    if (steps.length < 2) return;
    var step = steps[1];
    if (!step || step.querySelector(":scope > .m18-ic")) return;
    var i = document.createElement("i");
    i.className = "m15-ic m18-ic";
    var u = 'url("/preview/assets/ic-05.svg")';
    i.style.setProperty("-webkit-mask-image", u);
    i.style.setProperty("mask-image", u);
    step.insertBefore(i, step.firstChild);
  }

  function badges() {
    if (!window.matchMedia("(max-width:899px)").matches) return;
    var chips = document.querySelectorAll("#services .pf-chip");
    for (var c = 0; c < chips.length; c++) {
      var ic = chips[c].querySelector(":scope > .m15-ic");
      if (!ic || ic.classList.contains("m18-chip-ic")) continue;
      var u = urlOf(ic);
      if (!u) continue;
      ic.classList.add("m18-chip-ic");
      ic.style.setProperty("background-image", 'url("' + u + '")');
    }
  }

  function tick() { bulb(); badges(); }
  tick();
  if (window.MutationObserver) new MutationObserver(tick).observe(document.body, { childList: true, subtree: true });
  setInterval(tick, 1200);
})();

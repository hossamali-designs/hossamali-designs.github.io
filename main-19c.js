/* phone: hero order with the art full width, and brands as two per row */
(function () {
  var CSS = [
    "@media (max-width:899px){",
    "  html body .pf .pf-hero{display:flex!important;flex-direction:column!important}",
    "  html body .pf .pf-hero>.pf-kicker{order:1!important}",
    "  html body .pf .pf-hero>.pf-qa{order:2!important}",
    "  html body .pf .pf-hero>.pf-intro{order:3!important}",
    "  html body .pf .pf-hero>.pf-hero-actions{order:4!important;display:grid!important;grid-template-columns:1fr 1fr!important;gap:10px!important;width:100%!important}",
    "  html body .pf .pf-hero>.pf-avatar-stage{order:5!important}",
    "  html body .pf .pf-hero>.pf-hero-picker{display:none!important}",
    "  html body .pf .pf-hero>.m19-talk{order:7!important;width:100%!important;margin:14px 0 0!important}",
    "  html body .pf .pf-hero .pf-hero-actions>.pf-btn-primary{grid-column:1/-1!important;width:100%!important}",
    "  html body .pf .pf-hero .pf-avatar-stage{width:100%!important;max-width:100%!important;background:none!important;border:0!important;box-shadow:none!important;padding:0!important}",
    "  html body .pf .pf-hero .pf-avatar-stage>.pf-avatar-parallax{width:100%!important;max-width:100%!important;height:auto!important;aspect-ratio:1/1!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important}",
    "  html body .pf .pf-brands-top .pf-brands-lockup{flex-direction:column!important;align-items:flex-start!important}",
    "  html body .pf .pf-brands-top .pf-brands-lockup>.file-group-label{position:static!important;margin:0 0 6px!important}",
    "  html body .pf .pf-brandrow{overflow:visible!important;width:100%!important;max-width:100%!important;height:auto!important}",
    "  html body .pf .pf-brandmarquee .pf-brandtrack{display:grid!important;grid-template-columns:1fr 1fr!important;gap:10px!important;animation:none!important;transform:none!important;width:100%!important}",
    "  html body .pf .pf-brandtrack .pf-brandcell{width:auto!important;min-width:0!important;max-width:none!important;flex:none!important;margin:0!important}",
    "  html body .pf .pf-brandcell.m19-dup{display:none!important}",
    "  html body .pf #brands .pf-bpager-btn{display:none!important}",
    "}"
  ].join("\n");
  var s = document.getElementById("m19");
  if (s) s.remove();
  s = document.createElement("style");
  s.id = "m19";
  s.textContent = CSS;
  document.head.appendChild(s);

  function phone() { return window.matchMedia("(max-width:899px)").matches; }

  function moveTalk() {
    if (!phone()) return;
    var hero = document.querySelector(".pf-hero");
    if (!hero) return;
    var acts = hero.querySelector(".pf-hero-actions");
    if (!acts) return;
    var talk = null;
    var as = acts.querySelectorAll("a,button");
    for (var i = 0; i < as.length; i++) {
      if (/let.s talk/i.test(as[i].textContent || "")) { talk = as[i]; break; }
    }
    if (!talk) return;
    talk.classList.add("m19-talk");
    if (hero.lastElementChild !== talk) hero.appendChild(talk);
  }

  function brands() {
    if (!phone()) return;
    var cells = document.querySelectorAll(".pf-brandcell");
    var seen = {};
    for (var i = 0; i < cells.length; i++) {
      /* 19c: the dedupe below is left inert. The 19 build threw ReferenceError
         here (undeclared `im`), and the dedupe it was guarding would hide
         repeated brand cells, which changes what is on screen. Neutralised so
         the strip renders exactly as it does now, without the error. */
      if (true) continue;
      var t = (cells[i].innerHTML || "").replace(/\s+/g, " ").trim();
      if (!t) continue;
      if (seen[t]) { cells[i].classList.add("m19-dup"); }
      else seen[t] = 1;
    }
  }

  function tick() { moveTalk(); brands(); }
  tick();
  if (window.MutationObserver) new MutationObserver(tick).observe(document.body, { childList: true, subtree: true });
  setInterval(tick, 1200);
})();

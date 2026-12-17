/* phone: one side padding across the page, hero measured to his mock, brands shown once each */
(function () {
  var CSS = [
    "@media (max-width:899px){",
    "  html body main.file-card{padding-left:30px!important;padding-right:30px!important}",
    "  html body .pf{padding-left:0!important;padding-right:0!important}",
    "  html body .pf #pf-sky,html body .pf #brands,html body .pf #services,html body .pf #process,html body .pf #work,html body .pf #about,html body .pf #contact,html body .pf .file-group,html body .pf section{padding-left:0!important;padding-right:0!important;margin-left:0!important;margin-right:0!important}",
    "  html body .pf .pf-hero{padding-top:64px!important;padding-bottom:36px!important}",
    "  html body .pf .pf-hero .pf-kicker{font-size:10.5px!important;line-height:1.25!important;letter-spacing:.2em!important;margin:0 0 16px!important}",
    "  html body .pf .pf-hero .pf-qa{font-size:36px!important;line-height:1.06!important;margin:0!important}",
    "  html body .pf .pf-hero .pf-intro{font-size:14.5px!important;line-height:1.5!important;margin:14px 0 0!important}",
    "  html body .pf .pf-hero .pf-hero-actions{margin:18px 0 0!important;gap:10px!important}",
    "  html body .pf .pf-hero .pf-hero-actions>.pf-btn{height:36px!important;min-height:36px!important;border-radius:999px!important;font-size:14px!important;padding:0 16px!important;display:flex!important;align-items:center!important;justify-content:center!important}",
    "  html body .pf .pf-hero .pf-hero-actions>.pf-btn-ghost{height:34px!important;min-height:34px!important;font-size:13.5px!important}",
    "  html body .pf .pf-hero .pf-avatar-stage{margin:16px 0 0!important}",
    "  html body .pf .pf-hero .pf-avatar-stage>.pf-avatar-parallax{width:100%!important;height:240px!important;min-height:240px!important;aspect-ratio:auto!important;overflow:hidden!important}",
    "  html body .pf .pf-hero>.m19-talk{width:134px!important;min-width:134px!important;max-width:134px!important;height:36px!important;min-height:36px!important;margin:32px auto 0!important;padding:0 18px!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;border-radius:999px!important;font-size:14px!important}",
    "  html body #brands .pf-brandcell[data-m20dup]{display:none!important}",
    "  html body .pf-brandcell[data-m20dup]{display:none!important}",
    "}"
  ].join("\n");
  var s = document.getElementById("m20");
  if (s) s.remove();
  s = document.createElement("style");
  s.id = "m20";
  s.textContent = CSS;
  document.head.appendChild(s);

  function dedupe() {
    if (!window.matchMedia("(max-width:899px)").matches) return;
    var cells = document.querySelectorAll(".pf-brandcell");
    var seen = {};
    for (var i = 0; i < cells.length; i++) {
      var im = cells[i].querySelector("img");
      var key = im && im.getAttribute("src") ? im.getAttribute("src") : (cells[i].textContent || "").replace(/\s+/g, " ").trim();
      if (!key) continue;
      if (seen[key]) { if (!cells[i].hasAttribute("data-m20dup")) cells[i].setAttribute("data-m20dup", "1"); }
      else { seen[key] = 1; if (cells[i].hasAttribute("data-m20dup")) cells[i].removeAttribute("data-m20dup"); }
    }
  }
  dedupe();
  if (window.MutationObserver) new MutationObserver(dedupe).observe(document.body, { childList: true, subtree: true });
  setInterval(dedupe, 1200);
})();

(function(){
var css=[
"html body .pf-hero .pf-avatar-stage{height:240px!important;min-height:240px!important;overflow:hidden!important;margin-top:14px!important}",
"html body .pf-hero .pf-avatar-stage .pf-avatar-parallax{transform:none!important;height:240px!important;overflow:hidden!important}",
"html body .pf-hero .pf-avatar-stage .pf-avatar-tilt,html body .pf-hero .pf-avatar-stage .pf-avatar-idle{height:240px!important}",
"html body .pf-hero .pf-avatar-stage img{height:240px!important;width:100%!important;object-fit:cover!important;border-radius:14px!important}",
"html body .pf-hero .pf-avatar-stage .pf-avatar-idle{width:100%!important;left:0!important;right:0!important}",
"html body .pf-hero .pf-avatar-stage .pf-avatar-tilt{width:100%!important}"
].join("\n");
var st=document.createElement("style"); st.setAttribute("data-m20b","1"); st.textContent=css; document.head.appendChild(st);
})();

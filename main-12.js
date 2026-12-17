/* phone Skills & Tools layout */
(function () {
  var CSS = [
    "@media (max-width:899px){",
    "  html body .pf #services .file-group-label{display:flex!important;align-items:center!important;gap:10px!important;font-size:10px!important;letter-spacing:.22em!important;text-transform:uppercase!important;color:rgba(255,255,255,.8)!important}",
    "  html body .pf #services .file-group-label:before{content:''!important;display:block!important;width:22px!important;height:1px!important;background:#e8352f!important}",
    "  html body .pf #services .file-group-heading{font-size:34px!important;line-height:1.1!important;margin:8px 0 18px!important}",
    "  html body .pf #services .file-group-heading em{font-style:italic!important;color:#e8352f!important}",
    "  html body .pf #services .pf-statgrid{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:9px!important}",
    "  html body .pf #services .pf-stat{width:auto!important;height:auto!important;min-height:0!important;padding:15px 8px 13px!important;border:1px solid rgba(232,53,47,.42)!important;border-radius:14px!important;background:rgba(232,53,47,.05)!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:6px!important;text-align:center!important}",
    "  html body .pf #services .pf-statnum{font-size:23px!important;line-height:1!important;font-weight:600!important;color:#fff!important}",
    "  html body .pf #services .pf-statlabel{font-size:8.5px!important;line-height:1.45!important;letter-spacing:.11em!important;text-transform:uppercase!important;color:rgba(255,255,255,.66)!important}",
    "  html body .pf #services .pf-capability{display:flex!important;align-items:center!important;gap:9px!important;font-size:12.5px!important;line-height:1.5!important;margin:20px 0 4px!important;color:rgba(255,255,255,.85)!important}",
    "  html body .pf #services .pf-capability-num{font-size:25px!important;line-height:1!important;font-style:italic!important;color:#e8352f!important;font-family:'Playfair Display',Georgia,serif!important}",
    "  html body .pf #services .pf-subhead{display:flex!important;align-items:center!important;gap:10px!important;font-size:10px!important;letter-spacing:.22em!important;text-transform:uppercase!important;color:rgba(255,255,255,.8)!important;margin:30px 0 10px!important}",
    "  html body .pf #services .pf-subhead:before{content:''!important;display:block!important;width:22px!important;height:1px!important;background:#e8352f!important}",
    "  html body .pf #services .pf-services{gap:0!important}",
    "  html body .pf #services .pf-service{display:flex!important;flex-direction:column!important;gap:4px!important;padding:14px 0!important;border-bottom:1px solid rgba(255,255,255,.08)!important}",
    "  html body .pf #services .pf-service-name{font-size:14.5px!important;line-height:1.35!important;font-weight:600!important;color:#fff!important}",
    "  html body .pf #services .pf-service-detail{font-size:12px!important;line-height:1.6!important;color:rgba(255,255,255,.58)!important}",
    "  html body .pf #services .pf-tools{display:flex!important;flex-wrap:wrap!important;gap:8px!important}",
    "  html body .pf #services .pf-chip{font-size:11.5px!important;padding:9px 13px!important;border:1px solid rgba(255,255,255,.14)!important;border-radius:999px!important}",
    "}"
  ].join("\n");
  var s = document.getElementById("m12");
  if (s) s.remove();
  s = document.createElement("style");
  s.id = "m12";
  s.textContent = CSS;
  document.head.appendChild(s);

  function build() {
    if (!window.matchMedia("(max-width:899px)").matches) return;
    var sec = document.querySelector("#services");
    if (!sec) return;
    var h = sec.querySelector(".file-group-heading");
    if (h && !h.querySelector("em") && /skills & tools/i.test(h.textContent)) {
      h.innerHTML = "Skills & <em>Tools</em>";
    }
  }
  build();
  if (window.MutationObserver) new MutationObserver(build).observe(document.body, { childList: true, subtree: true });
  setInterval(build, 900);
})();

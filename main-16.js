/* phone: 3-up stats + Selected Work cards */
(function () {
  var CSS = [
    "@media (max-width:899px){",
    "  html body .pf #services .pf-statgrid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:9px!important}",
    "  html body .pf #services .pf-stat{grid-column:auto!important;grid-row:auto!important;width:auto!important;min-width:0!important}",
    "  html body .pf .pf-selected-work .file-group-label{display:flex!important;align-items:center!important;gap:10px!important;font-size:10px!important;letter-spacing:.22em!important;text-transform:uppercase!important;color:rgba(255,255,255,.8)!important}",
    "  html body .pf .pf-selected-work .file-group-label:before{content:''!important;display:block!important;width:22px!important;height:1px!important;background:#e8352f!important}",
    "  html body .pf .pf-selected-work .file-group-heading{font-size:34px!important;line-height:1.1!important;margin:8px 0 10px!important}",
    "  html body .pf .pf-selected-work .file-group-heading em{color:#e8352f!important;font-style:italic!important}",
    "  html body .pf .pf-selected-work .pf-work-intro{border-left:1px solid rgba(255,255,255,.28)!important;padding-left:12px!important;font-size:13px!important;line-height:1.6!important;color:rgba(255,255,255,.72)!important;margin:0 0 20px!important}",
    "  html body .pf .pf-work-grid{display:flex!important;flex-direction:column!important;gap:26px!important}",
    "  html body .pf .pf-work-grid>div{width:100%!important;height:auto!important;min-height:0!important}",
    "  html body .pf .pf-work-card{display:flex!important;flex-direction:column!important;width:100%!important;height:auto!important;text-align:left!important;border:0!important;background:transparent!important;padding:0!important}",
    "  html body .pf .pf-work-imgwrap{position:relative!important;display:flex!important;flex-direction:column!important;width:100%!important;height:auto!important;overflow:visible!important;border-radius:0!important}",
    "  html body .pf .pf-work-imgwrap img{width:100%!important;height:auto!important;aspect-ratio:4/3!important;object-fit:cover!important;display:block!important;border-radius:18px!important}",
    "  html body .pf .pf-shade{display:none!important}",
    "  html body .pf .pf-work-name{position:static!important;order:2!important;display:block!important;font-family:'Playfair Display',Georgia,serif!important;font-size:22px!important;line-height:1.2!important;color:#fff!important;padding:14px 0 0!important;text-align:left!important}",
    "  html body .pf .pf-work-meta{display:grid!important;grid-template-columns:1fr auto!important;column-gap:14px!important;row-gap:6px!important;padding:8px 0 0!important;width:100%!important}",
    "  html body .pf .pf-work-tag{grid-column:1!important;font-size:9px!important;letter-spacing:.16em!important;text-transform:uppercase!important;color:rgba(255,255,255,.55)!important}",
    "  html body .pf .pf-work-desc{grid-column:1!important;font-size:12.5px!important;line-height:1.5!important;color:rgba(255,255,255,.8)!important}",
    "  html body .pf .pf-work-view{grid-column:2!important;grid-row:1 / span 2!important;align-self:center!important;width:38px!important;height:38px!important;border-radius:50%!important;border:1px solid rgba(232,53,47,.6)!important;font-size:0!important;position:relative!important;display:block!important}",
    "  html body .pf .pf-work-view:after{content:'\\2192'!important;font-size:15px!important;line-height:1!important;color:#e8352f!important;position:absolute!important;inset:0!important;display:flex!important;align-items:center!important;justify-content:center!important}",
    "}"
  ].join("\n");
  var s = document.getElementById("m16");
  if (s) s.remove();
  s = document.createElement("style");
  s.id = "m16";
  s.textContent = CSS;
  document.head.appendChild(s);
})();

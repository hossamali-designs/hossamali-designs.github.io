/* phone: hero sky fix + Creative Process timeline */
(function () {
  var CSS = [
    "@media (max-width:899px){",
    "  html body #pf-sky{background-image:none !important;background-color:#0e0b0c !important}",
    "  html body .pf #process .file-group-label{display:flex!important;align-items:center!important;gap:10px!important;font-size:10px!important;letter-spacing:.22em!important;text-transform:uppercase!important;color:rgba(255,255,255,.8)!important}",
    "  html body .pf #process .file-group-label:before{content:''!important;display:block!important;width:22px!important;height:1px!important;background:#e8352f!important}",
    "  html body .pf #process .pf-process-display{font-size:34px!important;line-height:1.1!important;margin:8px 0 6px!important}",
    "  html body .pf #process .pf-process-display em{font-style:italic!important;color:#e8352f!important}",
    "  html body .pf #process .pf-process-heading{margin-bottom:6px!important}",
    "  html body .pf #process .pf-process{position:relative!important;padding-left:36px!important;margin-top:14px!important}",
    "  html body .pf #process .pf-process:before{content:''!important;position:absolute!important;left:13px!important;top:18px!important;bottom:18px!important;width:1px!important;background:rgba(232,53,47,.45)!important}",
    "  html body .pf #process .pf-process>div{position:relative!important}",
    "  html body .pf #process .pf-step{position:relative!important;display:flex!important;flex-direction:column!important;gap:5px!important;padding:16px 16px 16px 18px!important;margin:0 0 14px!important;border:1px solid rgba(255,255,255,.10)!important;border-radius:16px!important;background:rgba(255,255,255,.02)!important}",
    "  html body .pf #process .pf-step-n{position:absolute!important;left:-36px!important;top:16px!important;width:27px!important;height:27px!important;border-radius:50%!important;border:1px solid rgba(232,53,47,.55)!important;background:#0a0a0b!important;display:flex!important;align-items:center!important;justify-content:center!important;font-size:10px!important;color:#e8352f!important;letter-spacing:.02em!important;margin:0!important;padding:0!important}",
    "  html body .pf #process .pf-step-name{font-size:19px!important;line-height:1.25!important;font-weight:500!important;color:#fff!important;margin:0!important}",
    "  html body .pf #process .pf-step-detail{font-size:12.5px!important;line-height:1.6!important;color:rgba(255,255,255,.6)!important;margin:0!important}",
    "  html body .pf #process .pf-process-avatar{margin:0 auto!important}",
    "}"
  ].join("\n");
  var s = document.getElementById("m13");
  if (s) s.remove();
  s = document.createElement("style");
  s.id = "m13";
  s.textContent = CSS;
  document.head.appendChild(s);
})();

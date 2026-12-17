/* phone: place the site's own icon set in Skills & Tools and Creative Process */
(function () {
  var CSS = [
    "@media (max-width:899px){",
    "  html body .pf .m15-ic{display:block!important;background-color:#e8352f!important;-webkit-mask-position:center!important;mask-position:center!important;-webkit-mask-size:contain!important;mask-size:contain!important;-webkit-mask-repeat:no-repeat!important;mask-repeat:no-repeat!important;flex:0 0 auto!important}",
    "  html body .pf #services .pf-stat .m15-ic{width:26px!important;height:26px!important;margin:0 auto 4px!important}",
    "  html body .pf #services .pf-service{display:grid!important;grid-template-columns:34px 1fr!important;grid-template-areas:'ic name' 'ic detail'!important;column-gap:12px!important;row-gap:3px!important;align-items:start!important;padding:14px 0!important;border-bottom:1px solid rgba(255,255,255,.08)!important}",
    "  html body .pf #services .pf-service>.m15-ic{grid-area:ic!important;width:24px!important;height:24px!important;margin-top:2px!important}",
    "  html body .pf #services .pf-service-name{grid-area:name!important;font-size:14.5px!important;line-height:1.35!important;font-weight:600!important;color:#fff!important}",
    "  html body .pf #services .pf-service-detail{grid-area:detail!important;font-size:12px!important;line-height:1.6!important;color:rgba(255,255,255,.58)!important}",
    "  html body .pf #services .pf-chip{display:inline-flex!important;align-items:center!important;gap:7px!important;font-size:11.5px!important;padding:9px 13px!important;border:1px solid rgba(255,255,255,.14)!important;border-radius:999px!important}",
    "  html body .pf #services .pf-chip .m15-ic{width:15px!important;height:15px!important;background-color:#fff!important}",
    "  html body .pf #process .pf-step{display:grid!important;grid-template-columns:26px 1fr!important;grid-template-areas:'ic name' 'ic detail'!important;column-gap:12px!important;row-gap:4px!important;align-items:start!important;padding:16px 16px 16px 18px!important;margin:0 0 14px!important;border:1px solid rgba(255,255,255,.10)!important;border-radius:16px!important;background:rgba(255,255,255,.02)!important}",
    "  html body .pf #process .pf-step>.m15-ic{grid-area:ic!important;width:24px!important;height:24px!important;margin-top:2px!important}",
    "  html body .pf #process .pf-step-name{grid-area:name!important;font-size:19px!important;line-height:1.25!important;font-weight:500!important;color:#fff!important;margin:0!important}",
    "  html body .pf #process .pf-step-detail{grid-area:detail!important;font-size:12.5px!important;line-height:1.6!important;color:rgba(255,255,255,.6)!important;margin:0!important}",
    "}"
  ].join("\n");
  var s = document.getElementById("m15");
  if (s) s.remove();
  s = document.createElement("style");
  s.id = "m15";
  s.textContent = CSS;
  document.head.appendChild(s);

  var BASE = "/preview/assets/ic-";

  function icon(name) {
    var i = document.createElement("i");
    i.className = "m15-ic";
    var u = 'url("' + BASE + name + '.svg")';
    i.style.setProperty("-webkit-mask-image", u);
    i.style.setProperty("mask-image", u);
    return i;
  }

  function put(el, name) {
    if (!el || el.querySelector(":scope > .m15-ic")) return;
    el.insertBefore(icon(name), el.firstChild);
  }

  function build() {
    if (!window.matchMedia("(max-width:899px)").matches) return;

    var stats = document.querySelectorAll("#services .pf-stat");
    var statIcons = ["08", "13", "03"];
    for (var i = 0; i < stats.length && i < statIcons.length; i++) put(stats[i], statIcons[i]);

    var svcs = document.querySelectorAll("#services .pf-service");
    var svcIcons = ["14", "15", "16", "17", "18"];
    for (var j = 0; j < svcs.length; j++) {
      var name = (svcs[j].querySelector(".pf-service-name") || {}).textContent || "";
      var k = j;
      if (/advertising/i.test(name)) k = 0;
      else if (/packaging/i.test(name)) k = 1;
      else if (/3d/i.test(name)) k = 2;
      else if (/photo/i.test(name)) k = 3;
      else if (/brand/i.test(name)) k = 4;
      put(svcs[j], svcIcons[k] || "14");
    }

    var chips = document.querySelectorAll("#services .pf-chip");
    for (var c = 0; c < chips.length; c++) {
      var t = (chips[c].textContent || "").toLowerCase(), ic = null;
      if (/photoshop/.test(t)) ic = "12";
      else if (/illustrator/.test(t)) ic = "11";
      else if (/blender/.test(t)) ic = "10";
      else if (/ai|assisted/.test(t)) ic = "09";
      if (ic) put(chips[c], ic);
    }

    var steps = document.querySelectorAll("#process .pf-step");
    var stepIcons = ["01", "", "02", "07"];
    for (var p = 0; p < steps.length && p < stepIcons.length; p++) {
      if (!stepIcons[p]) continue;
      put(steps[p], stepIcons[p]);
    }
  }

  build();
  if (window.MutationObserver) new MutationObserver(build).observe(document.body, { childList: true, subtree: true });
  setInterval(build, 1000);
})();

/* phone: contact panel icons from the site's own set */
(function () {
  var CSS = [
    "@media (max-width:899px){",
    "  html body .pf .pf-c2-chips .m17-ic,html body .pf .pf-c2-tiles .m17-ic,html body .pf .pf-c2-contacts .m17-ic{width:18px!important;height:18px!important;display:block!important;object-fit:contain!important;flex:0 0 auto!important}",
    "  html body .pf .pf-c2-tiles .m17-ic{width:22px!important;height:22px!important}",
    "  html body .pf .pf-c2-chips>*{display:flex!important;align-items:center!important;gap:8px!important}",
    "  html body .pf .pf-c2-contacts a,html body .pf .pf-c2-contacts button{display:inline-flex!important;align-items:center!important;gap:8px!important}",
    "}"
  ].join("\n");
  var s = document.getElementById("m17");
  if (s) s.remove();
  s = document.createElement("style");
  s.id = "m17";
  s.textContent = CSS;
  document.head.appendChild(s);

  var BASE = "/preview/assets/icons/";

  function add(el, file) {
    if (!el || el.querySelector("img.m17-ic, svg")) return;
    var i = document.createElement("img");
    i.className = "m17-ic";
    i.src = BASE + file + ".svg";
    i.alt = "";
    el.insertBefore(i, el.firstChild);
  }

  function pick(text) {
    var t = (text || "").toLowerCase();
    if (/creative/.test(t)) return "creative-direction";
    if (/quality/.test(t)) return "high-quality-visuals";
    if (/on-?time/.test(t)) return "on-time-delivery";
    if (/advertising/.test(t)) return "advertising-campaign";
    if (/product/.test(t)) return "product-visuals";
    if (/photo/.test(t)) return "photo-manipulation";
    if (/3d/.test(t)) return "3d-cgi";
    if (/brand/.test(t)) return "branding";
    if (/something/.test(t)) return "something-else";
    if (/whatsapp/.test(t)) return "whatsapp";
    if (/behance/.test(t)) return "behance";
    if (/linkedin/.test(t)) return "linkedin";
    if (/email/.test(t)) return "email";
    return null;
  }

  function build() {
    if (!window.matchMedia("(max-width:899px)").matches) return;
    var groups = [".pf-c2-chips > *", ".pf-c2-tiles > *", ".pf-c2-contacts > *"];
    for (var g = 0; g < groups.length; g++) {
      var els = document.querySelectorAll(groups[g]);
      for (var i = 0; i < els.length; i++) {
        var f = pick(els[i].textContent);
        if (f) add(els[i], f);
      }
    }
  }

  build();
  if (window.MutationObserver) new MutationObserver(build).observe(document.body, { childList: true, subtree: true });
  setInterval(build, 1200);
})();

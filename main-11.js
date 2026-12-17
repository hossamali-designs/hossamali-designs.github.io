/* phone About: portrait card, quote, ABOUT ME, heading, bio, timeline, CTA */
(function () {
  var CSS = [
    "@media (max-width:899px){",
    "  html body .pf #about{display:flex!important;flex-direction:column!important;padding-top:8px!important}",
    "  html body .pf #about .pf-about-photo{width:100%!important;height:auto!important;max-height:none!important;border-radius:0!important;box-shadow:none!important;display:block!important;margin:0 auto 0!important}",
    "  html body .pf #about .pf-about-motto{position:static!important;left:auto!important;top:auto!important;width:auto!important;display:block!important;text-align:center!important;font-style:italic!important;font-family:'Playfair Display',Georgia,serif!important;font-size:21px!important;line-height:1.35!important;color:#fff!important;margin:26px auto 0!important;max-width:330px!important;padding:0!important}",
    "  html body .pf #about .m11-label{display:flex!important;align-items:center!important;gap:10px!important;margin:34px 0 12px!important;font-size:10px!important;letter-spacing:.22em!important;text-transform:uppercase!important;color:rgba(255,255,255,.82)!important}",
    "  html body .pf #about .m11-label i{display:block!important;width:22px!important;height:1px!important;background:#e8352f!important}",
    "  html body .pf #about h2{font-size:30px!important;line-height:1.18!important;margin:0 0 16px!important;letter-spacing:-.01em!important}",
    "  html body .pf #about h2 em{font-style:italic!important;color:#e8352f!important}",
    "  html body .pf #about .file-text{display:flex!important;flex-direction:column!important;gap:14px!important}",
    "  html body .pf #about .file-text .file-p{font-size:13.5px!important;line-height:1.75!important;color:rgba(255,255,255,.72)!important;margin:0!important}",
    "  html body .pf #about .m11-exp{display:flex!important;align-items:center!important;gap:14px!important;margin:30px 0 6px!important;font-size:17px!important;font-weight:600!important;color:#fff!important}",
    "  html body .pf #about .m11-exp i{display:block!important;width:56px!important;height:1px!important;background:#e8352f!important}",
    "  html body .pf #about .file-rows{position:relative!important;padding-left:26px!important;margin-top:6px!important}",
    "  html body .pf #about .file-rows:before{content:''!important;position:absolute!important;left:5px!important;top:14px!important;bottom:14px!important;width:1px!important;background:rgba(255,255,255,.16)!important}",
    "  html body .pf #about .file-row{position:relative!important;padding:14px 0!important;border-bottom:1px solid rgba(255,255,255,.07)!important}",
    "  html body .pf #about .file-row:before{content:''!important;position:absolute!important;left:-25px!important;top:21px!important;width:9px!important;height:9px!important;border-radius:50%!important;background:#5c5c5c!important}",
    "  html body .pf #about .file-row:first-child:before{background:#e8352f!important;box-shadow:0 0 0 4px rgba(232,53,47,.16)!important}",
    "  html body .pf #about .file-row-body{display:flex!important;justify-content:space-between!important;align-items:flex-start!important;gap:12px!important}",
    "  html body .pf #about .file-row-main{display:flex!important;flex-direction:column!important;gap:3px!important}",
    "  html body .pf #about .file-strong{font-size:14.5px!important;font-weight:600!important;color:#fff!important}",
    "  html body .pf #about .file-row-detail{font-size:12px!important;color:rgba(255,255,255,.55)!important}",
    "  html body .pf #about .file-row-value{font-size:12px!important;color:rgba(255,255,255,.6)!important;white-space:nowrap!important;padding-top:2px!important}",
    "  html body .pf #about .m11-cta{display:flex!important;align-items:center!important;justify-content:center!important;gap:10px!important;width:100%!important;margin:26px 0 4px!important;padding:15px 18px!important;border:1px solid rgba(232,53,47,.6)!important;border-radius:999px!important;background:rgba(232,53,47,.06)!important;color:#fff!important;font-size:14px!important;text-decoration:none!important}",
    "}"
  ].join("\n");
  var s = document.getElementById("m11");
  if (s) s.remove();
  s = document.createElement("style");
  s.id = "m11";
  s.textContent = CSS;
  document.head.appendChild(s);

  function build() {
    if (!window.matchMedia("(max-width:899px)").matches) return;
    var about = document.querySelector("#about");
    if (!about || about.dataset.m11 === "1") return;
    var photo = about.querySelector(".pf-about-photo");
    var h2 = about.querySelector("h2");
    var motto = about.querySelector(".pf-about-motto");
    var rows = about.querySelector(".file-rows");
    if (!photo || !h2 || !rows) return;

    about.dataset.m11 = "1";

    if (motto) {
      motto.textContent = "\u201CTurning Ideas Into Visual Impact.\u201D";
      if (h2.parentNode) h2.parentNode.insertBefore(motto, h2);
    }
    var person = about.querySelector(".pf-about-person");
    if (person && !person.textContent.trim()) person.style.display = "none";

    if (!about.querySelector(".m11-label")) {
      var lab = document.createElement("div");
      lab.className = "m11-label";
      lab.innerHTML = "<i></i>About me";
      h2.parentNode.insertBefore(lab, h2);
    }

    if (h2.textContent.indexOf("pixels") > -1 && !h2.querySelector("em")) {
      h2.innerHTML = "The person behind the <em>pixels</em>";
    }

    if (!about.querySelector(".m11-exp")) {
      var ex = document.createElement("div");
      ex.className = "m11-exp";
      ex.innerHTML = "Work Experience <i></i>";
      rows.parentNode.insertBefore(ex, rows);
    }

    if (!about.querySelector(".m11-cta")) {
      var src = null;
      var cands = document.querySelectorAll(".pf-hero-actions .pf-btn-ghost");
      for (var i = 0; i < cands.length; i++) {
        if (/talk/i.test(cands[i].textContent)) { src = cands[i]; break; }
      }
      var a = document.createElement("a");
      a.className = "pf-btn pf-btn-ghost m11-cta";
      a.href = "#contact";
      a.innerHTML = src ? src.innerHTML : "Let\u2019s Talk";
      rows.parentNode.insertBefore(a, rows.nextSibling);
    }
  }

  build();
  if (window.MutationObserver) {
    new MutationObserver(build).observe(document.body, { childList: true, subtree: true });
  }
  setInterval(build, 900);
})();

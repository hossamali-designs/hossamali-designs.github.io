/* phone gallery: swipe deck (one big card, neighbours peeking) */
(function () {
  var CSS = [
    "html body .pf .m4-deckwrap{width:100%;display:block;margin:4px 0 0}",
    "html body .pf .m4-deck{display:flex;gap:12px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;padding:0 7vw 4px;box-sizing:border-box;width:100%;scrollbar-width:none}",
    "html body .pf .m4-deck::-webkit-scrollbar{display:none;width:0;height:0}",
    "html body .pf .m4-deck figure{flex:0 0 86%;scroll-snap-align:center;margin:0;height:62vh;display:flex;align-items:center;justify-content:center;background:transparent}",
    "html body .pf .m4-deck img{max-width:100%;max-height:100%;width:auto;height:auto;display:block;border-radius:12px;object-fit:contain}",
    "html body .pf .pf-album-m img.pf-album-img{display:none!important}",
    "html body .pf .m4-count{text-align:center;font-size:11px;letter-spacing:.16em;color:rgba(255,255,255,.55);padding:16px 0 26px}"
  ].join("\n");
  var s = document.getElementById("m5");
  if (s) s.remove();
  s = document.createElement("style");
  s.id = "m5";
  s.textContent = CSS;
  document.head.appendChild(s);

  var MQ = window.matchMedia("(max-width:899px)");

  function keyOf(alb) {
    var imgs = alb.querySelectorAll("img.pf-album-img");
    var a = [];
    for (var i = 0; i < imgs.length; i++) a.push(imgs[i].currentSrc || imgs[i].getAttribute("src") || "");
    return a.join("|");
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function build() {
    if (!MQ.matches) return;
    var alb = document.querySelector(".pf-album-m");
    if (!alb) return;
    var k = keyOf(alb);
    var have = alb.querySelector(".m4-deckwrap");
    if (have && have.getAttribute("data-k") === k) return;
    if (have) have.parentNode.removeChild(have);
    if (!k) return;
    var srcs = k.split("|").filter(Boolean);
    if (!srcs.length) return;

    var wrap = document.createElement("div");
    wrap.className = "m4-deckwrap";
    wrap.setAttribute("data-k", k);
    var strip = document.createElement("div");
    strip.className = "m4-deck";
    for (var i = 0; i < srcs.length; i++) {
      var fig = document.createElement("figure");
      var im = document.createElement("img");
      im.src = srcs[i];
      im.alt = "";
      im.decoding = "async";
      fig.appendChild(im);
      strip.appendChild(fig);
    }
    var count = document.createElement("div");
    count.className = "m4-count";
    wrap.appendChild(strip);
    wrap.appendChild(count);

    var head = alb.querySelector(".pf-album-head");
    if (head && head.nextSibling) alb.insertBefore(wrap, head.nextSibling);
    else alb.appendChild(wrap);

    function upd() {
      var cx = strip.scrollLeft + strip.clientWidth / 2;
      var best = 1e9, idx = 0;
      for (var j = 0; j < strip.children.length; j++) {
        var f = strip.children[j];
        var c = f.offsetLeft + f.offsetWidth / 2;
        var d = Math.abs(c - cx);
        if (d < best) { best = d; idx = j; }
      }
      count.textContent = pad(idx + 1) + " / " + pad(srcs.length);
    }
    strip.addEventListener("scroll", function () { window.requestAnimationFrame(upd); }, { passive: true });
    window.addEventListener("resize", upd);
    setTimeout(upd, 60);
    setTimeout(upd, 400);
  }

  function boot() {
    build();
    if (window.MutationObserver) {
      new MutationObserver(function () { build(); }).observe(document.body, { childList: true, subtree: true });
    }
    if (MQ.addEventListener) MQ.addEventListener("change", build);
    setInterval(build, 1200);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

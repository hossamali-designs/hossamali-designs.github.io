/* main-phone.js - the phone layer's one script.
   Replaces main-21 .. main-29: nine scripts that each injected a <style> and
   re-ran their own layout pass on timers, intervals and mutation observers,
   which is what made the phone page re-lay itself out in visible steps.
   This runs one pass, once, after the page is built and before the preloader
   lifts. The only things that keep running are the brand rows (a constant
   horizontal travel, only while they are on screen) and one scroll handler
   that flips a single avatar state.
   Phone only. Desktop untouched. */
(function () {
  var W = 899;
  function phone() { return window.innerWidth <= W; }
  window.__pfPhoneReady = !phone();

  function set(el, decls) {
    if (!el) return;
    for (var k in decls) el.style.setProperty(k, decls[k], "important");
  }
  function each(list, fn) { Array.prototype.forEach.call(list, fn); }
  function px(n) { return n.toFixed(1) + "px"; }


  /* one canvas measurement: the longest line ("impossible to ignore.") is set
     to 96% of the column, so the heading is always the same three lines */
  function fitHeading(qa, vw) {
    var fallback = (9.43 * vw).toFixed(2) + "px";
    if (!qa) return fallback;
    var em = qa.querySelector("em");
    var col = qa.getBoundingClientRect().width;
    if (!em || !col) return fallback;
    try {
      var cs = getComputedStyle(em);
      var cv = document.createElement("canvas").getContext("2d");
      cv.font = cs.fontStyle + " " + cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
      var base = parseFloat(cs.fontSize) || 16;
      var w = cv.measureText("impossible to ignore.").width;
      if (!w) return fallback;
      var size = (col * 0.96) / (w / base);
      var cap = 9.6 * vw;
      if (size > cap) size = cap;
      return size.toFixed(2) + "px";
    } catch (e) { return fallback; }
  }

  /* ---------- hero: one screen tall, avatar the last thing on it ---------- */
  function hero() {
    var vw = window.innerWidth / 100;

    set(document.querySelector(".m19-talk"), { display: "none" });
    set(document.querySelector(".pf-swash-box"), { display: "none" });
    set(document.querySelector(".pf-swash"), { display: "none" });

    var whead = document.querySelector("#work .file-group-head");
    set(whead, { "padding-left": "0", "padding-right": "0", width: "100%", "max-width": "100%", "text-align": "left", "margin-left": "0" });
    each(document.querySelectorAll("#work .file-group-label, #work .file-group-heading"), function (el) {
      set(el, { width: "100%", "max-width": "100%", "text-align": "left", "margin-left": "0", "padding-left": "0" });
    });

    var bar = document.querySelector(".pf-topbar");
    set(bar, {
      height: px(13.3 * vw), padding: "0 8%", display: "flex",
      "align-items": "center", "justify-content": "space-between", "box-sizing": "border-box"
    });
    var pill = document.querySelector(".pf-nav-talk");
    if (pill && bar && pill.parentElement !== bar) bar.appendChild(pill);
    if (pill) {
      set(pill, {
        display: "flex", "align-items": "center", "justify-content": "center",
        position: "absolute", right: "15vw", top: "50%", transform: "translateY(-50%)",
        height: px(8.6 * vw), padding: "0 " + px(3.4 * vw), "border-radius": "999px",
        "font-size": (3.2 * vw).toFixed(2) + "px", margin: "0", "z-index": "4", overflow: "visible"
      });
      each(pill.querySelectorAll("span"), function (s) { set(s, { "font-size": (3.2 * vw).toFixed(2) + "px" }); });
      each(pill.querySelectorAll("svg"), function (s) { set(s, { width: px(3.6 * vw), height: px(3.6 * vw) }); });
    }

    each(document.querySelectorAll("main.file-card section, #root section, section"), function (sec) {
      set(sec, {
        width: "100%", "max-width": "100%", "min-width": "0",
        "margin-left": "0", "margin-right": "0", "box-sizing": "border-box",
        "padding-left": "8%", "padding-right": "8%", "background-color": "transparent"
      });
    });
    set(document.querySelector("main.file-card"), {
      padding: "0", width: "100%", "max-width": "100%", margin: "0", "box-sizing": "border-box"
    });

    set(document.querySelector(".pf-hero"), {
      "background-color": "transparent", "background-image": "none",
      "padding-top": px(13.3 * vw), "padding-bottom": "0",
      "padding-left": "8%", "padding-right": "8%",
      height: "100svh", "min-height": "100svh", "max-height": "100svh",
      display: "flex", "flex-direction": "column", "align-items": "stretch",
      overflow: "hidden", "box-sizing": "border-box", "margin-top": "0", "margin-bottom": "0"
    });

    set(document.querySelector(".pf-kicker"), {
      "font-size": (2.7 * vw).toFixed(2) + "px", "letter-spacing": "0.05em", "white-space": "nowrap",
      "margin-top": px(4.6 * vw), "margin-bottom": "0", position: "static", display: "block", width: "100%"
    });

    var qa = document.querySelector(".pf-qa");
    var fs = fitHeading(qa, vw);
    set(qa, {
      "margin-top": px(4.3 * vw), "font-size": fs, "line-height": "1.02",
      "letter-spacing": "-0.02em", width: "100%", "max-width": "100%",
      "white-space": "normal", "text-wrap": "wrap"
    });
    if (qa) {
      each(qa.querySelectorAll(".pf-line, .pf-line > span, em, em > span"), function (el) {
        set(el, { display: "block", "white-space": "normal", "font-size": fs, "line-height": "1.02", "letter-spacing": "-0.02em" });
      });
      each(qa.querySelectorAll("br"), function (br) { set(br, { display: "none" }); });
    }

    set(document.querySelector(".pf-intro"), {
      "margin-top": px(2.8 * vw), "font-size": (3.2 * vw).toFixed(2) + "px",
      "line-height": "1.17", "max-width": "100%"
    });

    set(document.querySelector(".pf-hero-actions"), {
      "margin-top": px(3.2 * vw), display: "grid", "grid-template-columns": "1fr 1fr",
      gap: px(1.7 * vw), width: "100%", "z-index": "3", position: "relative"
    });
    set(document.querySelector(".pf-hero-actions .pf-btn-primary"), {
      "grid-column": "1 / -1", height: px(9 * vw), "min-height": "0", "max-height": "none",
      "border-radius": "999px", "font-size": (3.4 * vw).toFixed(2) + "px", display: "flex",
      "align-items": "center", "justify-content": "center", width: "100%"
    });
    each(document.querySelectorAll(".pf-hero-actions .pf-btn-ghost"), function (g) {
      set(g, {
        height: px(8.6 * vw), "min-height": "0", "max-height": "none", width: "100%",
        border: "1px solid rgba(244,239,236,0.28)", "border-left": "1px solid rgba(244,239,236,0.28)",
        "border-radius": "999px", background: "transparent", "box-shadow": "none",
        "font-size": (3.2 * vw).toFixed(2) + "px", display: "flex", "align-items": "center",
        "justify-content": "center", gap: px(1.6 * vw), padding: "0 " + px(2 * vw), "margin-left": "0"
      });
    });

    /* avatar: a square stage sitting at the bottom of the screen, one face at a
       time, the question mark beside the head and clear of it */
    var stage = document.querySelector(".pf-hero .pf-avatar-stage");
    var size = px(52 * vw);
    set(stage, {
      margin: "auto auto " + px(5 * vw), width: size, "max-width": "220px",
      height: size, "max-height": "220px", "min-height": "0", "aspect-ratio": "1 / 1",
      "z-index": "0", position: "relative", overflow: "visible", transform: "none",
      flex: "0 0 auto", "align-self": "center"
    });
    if (stage) {
      each(stage.querySelectorAll(".pf-avatar-parallax, .pf-avatar-tilt"), function (n) {
        set(n, { transform: "none", width: "100%", height: "100%", "max-height": "none", left: "0", right: "0", top: "0", overflow: "visible", position: "relative" });
      });
      each(stage.querySelectorAll(".pf-avatar-idle"), function (n) {
        set(n, { transform: "none", width: "100%", height: "100%", "max-height": "none", left: "0", right: "0", top: "0", bottom: "0", overflow: "visible", position: "absolute" });
      });
      each(stage.querySelectorAll(".pf-avatar-idle > .pf-avatar-img"), function (img) {
        set(img, {
          position: "absolute", inset: "0", width: "100%", height: "100%",
          "max-width": "none", "max-height": "none", "object-fit": "contain",
          "object-position": "center bottom", top: "0", left: "0", right: "auto", bottom: "auto",
          scale: "none", translate: "none", transform: "none",
          transition: "opacity .55s ease", "will-change": "opacity", "z-index": "1"
        });
      });
      each(stage.querySelectorAll(".pf-avatar-fx"), function (fx) {
        if (!fx.classList.contains("pf-fx-mark")) set(fx, { display: "none" });
      });
      var mark = stage.querySelector(".pf-fx-mark");
      if (mark) {
        set(mark, {
          display: "block", position: "absolute",
          left: "calc(100% + " + px(2 * vw) + ")", right: "auto", top: px(1 * vw), bottom: "auto",
          width: px(11 * vw), height: "auto", "max-width": "none", "max-height": "none",
          "object-fit": "contain", "object-position": "left top",
          "transform-origin": "0% 100%", "z-index": "3", "pointer-events": "none",
          transition: "opacity .26s ease, transform .55s cubic-bezier(.34,1.56,.64,1)"
        });
      }
    }
    pose();
  }

  /* the crossfade: one face reads at a time, and the mark grows out of the
     avatar's shoulder instead of landing on top of it */
  function pose() {
    var stage = document.querySelector(".pf-hero .pf-avatar-stage");
    var heroEl = document.querySelector(".pf-hero");
    if (!stage || !heroEl) return;
    var root = document.getElementById("root");
    var scroller = root && root.scrollHeight > root.clientHeight + 20 ? root : window;
    var top = scroller === window ? window.scrollY : root.scrollTop;
    var heroTop = heroEl.getBoundingClientRect().top + top;
    var p = (top - heroTop) / Math.max(1, heroEl.offsetHeight * 0.55);
    var curious = p > 0.22;
    each(stage.querySelectorAll(".pf-avatar-idle > .pf-avatar-img"), function (img, i) {
      var on = curious ? i === 1 : i === 0;
      img.style.setProperty("opacity", on ? "1" : "0", "important");
      img.style.setProperty("z-index", on ? "2" : "1", "important");
    });
    var mark = stage.querySelector(".pf-fx-mark");
    if (mark) {
      var vw = window.innerWidth / 100;
      mark.style.setProperty("opacity", curious ? "1" : "0", "important");
      mark.style.setProperty("transform", curious
        ? "scale(1) translate(0,0)"
        : "scale(.42) translate(-" + px(2 * vw) + "," + px(2 * vw) + ")", "important");
    }
  }

  /* ---------- brand rows: constant travel, no touch control ---------- */
  var off = 0, last = 0, raf = 0, lens = [], SPEED = 38, onScreen = false;

  function makeCard(src) {
    var d = document.createElement("div");
    d.className = "m26-card";
    var im = src.querySelector("img");
    if (im) {
      var i2 = document.createElement("img");
      i2.src = im.getAttribute("src") || "";
      i2.alt = im.getAttribute("alt") || "";
      i2.loading = "lazy";
      i2.decoding = "async";
      d.appendChild(i2);
    } else {
      d.innerHTML = src.innerHTML;
    }
    return d;
  }

  function rows() {
    if (!phone()) return;
    var mq = document.querySelector("#brands .pf-brandmarquee");
    if (!mq || mq.getAttribute("data-m26rows")) return;
    var src = [].filter.call(document.querySelectorAll("#brands .pf-brandcell"), function (c) {
      return !!c.querySelector("img");
    });
    if (src.length < 3) return;
    var vw = window.innerWidth / 100;
    var perRow = Math.ceil(src.length / 3);
    var wrap = document.createElement("div");
    wrap.className = "m26-rows";
    lens = [];
    for (var r = 0; r < 3; r++) {
      var row = document.createElement("div");
      row.className = "m26-row";
      var items = src.slice(r * perRow, (r + 1) * perRow);
      if (!items.length) items = src.slice(0, perRow);
      for (var copy = 0; copy < 2; copy++) {
        items.forEach(function (c) { row.appendChild(makeCard(c)); });
      }
      lens.push(items.length * 42.6 * vw);
      wrap.appendChild(row);
    }
    mq.appendChild(wrap);
    mq.setAttribute("data-m26rows", "1");
    set(document.querySelector("#brands"), {
      overflow: "hidden", contain: "paint", isolation: "isolate",
      position: "relative", "z-index": "0"
    });
    set(mq, { overflow: "hidden", contain: "paint", "max-height": px(54.4 * vw) });
    set(wrap, { overflow: "hidden", "max-height": px(54.4 * vw) });
    set(mq, {
      height: px(54.4 * vw), padding: "0", margin: "0", display: "block",
      overflow: "hidden", "box-sizing": "border-box", position: "relative", "touch-action": "pan-y"
    });
    set(wrap, { height: px(54.4 * vw) });
    each(wrap.children, function (row) { set(row, { height: px(16.4 * vw) }); });
    each(wrap.querySelectorAll(".m26-card"), function (c) {
      set(c, { width: px(40 * vw), height: px(16.4 * vw), "border-radius": px(3.4 * vw) });
    });
  }

  function paint() {
    var wrap = document.querySelector("#brands .m26-rows");
    if (!wrap || !lens.length) return;
    var rowsEl = wrap.children;
    for (var i = 0; i < rowsEl.length; i++) {
      var len = lens[i] || 1;
      var dir = i === 1 ? 1 : -1;
      var x = ((off * dir) % len + len) % len;
      rowsEl[i].style.transform = "translate3d(" + (-x).toFixed(2) + "px,0,0)";
    }
  }

  function tick(ts) {
    raf = requestAnimationFrame(tick);
    if (!last) last = ts;
    var dt = Math.min(64, ts - last) / 1000;
    last = ts;
    if (!onScreen || !phone() || !lens.length) return;
    off += SPEED * dt;
    paint();
  }

  function watchRows() {
    var mq = document.querySelector("#brands .pf-brandmarquee");
    if (!mq || !window.IntersectionObserver) { onScreen = true; return; }
    new IntersectionObserver(function (es) {
      onScreen = !!es[0].isIntersecting;
    }, { rootMargin: "120px" }).observe(mq);
  }

  /* ---------- Latest Projects: the desktop card depth, on touch ---------- */
  function tilt() {
    var vp = document.querySelector(".pf-cav-vp");
    if (!vp || vp.getAttribute("data-tilt")) return;
    vp.setAttribute("data-tilt", "1");
    var lock = 0;
    function move(e) {
      if (lock) return;
      var r = vp.getBoundingClientRect();
      if (!r.width || !r.height) return;
      lock = requestAnimationFrame(function () {
        lock = 0;
        var dx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        var dy = ((e.clientY - r.top) / r.height - 0.5) * 2;
        if (dx < -1) dx = -1; if (dx > 1) dx = 1;
        if (dy < -1) dy = -1; if (dy > 1) dy = 1;
        vp.classList.add("pf-tilting");
        var ty = (dx * 7).toFixed(2), tx = (2 - dy * 5).toFixed(2);
        vp.style.setProperty("--pf-ty", ty + "deg");
        vp.style.setProperty("--pf-tx", tx + "deg");
        each(vp.querySelectorAll(".pf-cav-card"), function (c) {
          c.style.setProperty("transform", "perspective(1100px) rotateX(" + tx + "deg) rotateY(" + ty + "deg)", "important");
        });
      });
    }
    function rest() {
      vp.classList.remove("pf-tilting");
      vp.style.setProperty("--pf-ty", "0deg");
      vp.style.setProperty("--pf-tx", "2deg");
      each(vp.querySelectorAll(".pf-cav-card"), function (c) {
        c.style.setProperty("transform", "perspective(1100px) rotateX(2deg) rotateY(0deg)", "important");
      });
    }
    vp.addEventListener("pointermove", move, { passive: true });
    vp.addEventListener("pointerdown", move, { passive: true });
    vp.addEventListener("pointerup", rest, { passive: true });
    vp.addEventListener("pointercancel", rest, { passive: true });
    vp.addEventListener("pointerleave", rest, { passive: true });
  }


  /* ---------- Latest Projects: the desktop coverflow, on phone ---------- */
  function cover() {
    var vp = document.querySelector(".pf-cav-vp");
    if (!vp || vp.getAttribute("data-cover")) return;
    var slots = [].slice.call(vp.querySelectorAll(".pf-cav-slot"));
    if (slots.length < 2) return;
    vp.setAttribute("data-cover", "1");
    var lastSig = "";
    function paint() {
      var ai = -1;
      for (var i = 0; i < slots.length; i++) if (slots[i].classList.contains("m4-on")) { ai = i; break; }
      if (ai < 0) return;
      var sig = ai + ":" + vp.clientWidth + "x" + vp.clientHeight;
      if (sig === lastSig) return;
      lastSig = sig;
      vp.style.setProperty("perspective", "1200px", "important");
      slots.forEach(function (s, i) {
        var d = i - ai;
        if (d < -1) d += slots.length;
        if (d > 1) d -= slots.length;
        var near = Math.abs(d) <= 1;
        s.style.setProperty("display", near ? "block" : "none", "important");
        if (!near) return;
        s.style.setProperty("left", "50%", "important");
        s.style.setProperty("top", "0", "important");
        s.style.setProperty("margin-left", "0", "important");
        s.style.setProperty("opacity", d === 0 ? "1" : "0.55", "important");
        s.style.setProperty("z-index", d === 0 ? "3" : "1", "important");
        s.style.setProperty("transform",
          "translateX(-50%) translateX(" + (d * 62) + "%) scale(" + (d === 0 ? 1 : 0.62) + ") rotateY(" + (d * -26) + "deg)", "important");
        s.style.setProperty("transform-origin", "50% 50%", "important");
        s.style.setProperty("transition", "transform .6s cubic-bezier(.22,.61,.36,1),opacity .45s ease", "important");
        s.style.setProperty("filter", d === 0 ? "none" : "brightness(.45)", "important");
        s.style.setProperty("pointer-events", d === 0 ? "auto" : "none", "important");
      });
    }
    paint();
    var ticks = 0;
    (function loop() {
      ticks++;
      try { paint(); } catch (e) {}
      if (ticks < 5400) requestAnimationFrame(loop);
    })();
  }

  /* ---------- services: his own icon set ---------- */
  var ICONS = [
    { match: /Photo Manipulation/i, icon: "ic-03.svg" },
    { match: /Advertising/i, icon: "ic-14.svg" },
    { match: /Packaging/i, icon: "ic-15.svg" },
    { match: /Brand Identity/i, icon: "ic-18.svg" },
    { match: /3D Modeling/i, icon: "ic-16.svg" }
  ];

  function icons() {
    if (!phone()) return;
    each(document.querySelectorAll("#services .pf-service"), function (svc) {
      var name = (svc.querySelector(".pf-service-name") || {}).textContent || "";
      var i = svc.querySelector("i");
      if (!i) return;
      for (var k = 0; k < ICONS.length; k++) {
        if (ICONS[k].match.test(name)) {
          var url = 'url("./assets/' + ICONS[k].icon + '")';
          i.style.setProperty("-webkit-mask-image", url, "important");
          i.style.setProperty("mask-image", url, "important");
          return;
        }
      }
    });
  }

  /* the 50+ figure must never be left sitting at 0 */
  function stat() {
    var d = document.querySelector("#brands .pf-brands-stat-digits");
    if (d && d.textContent !== "50") d.textContent = "50";
  }

  /* ---------- one pass, once ---------- */
  var done = false;
  function boot() {
    if (done || !phone()) return;
    done = true;
    try { hero(); } catch (e) {}
    try { rows(); } catch (e) {}
    try { watchRows(); } catch (e) {}
    try { icons(); } catch (e) {}
    try { tilt(); } catch (e) {}
    /* coverflow on the phone deck is a separate build; the tilt above is live */
    if (!raf) raf = requestAnimationFrame(tick);
    setTimeout(stat, 2600);
    setTimeout(stat, 5200);
    window.__pfPhoneReady = true;
  }

  function whenFonts(cb) {
    var fired = false;
    function go() { if (fired) return; fired = true; cb(); }
    var t = setTimeout(go, 700);
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(function () { clearTimeout(t); go(); });
    }
  }
  var tries = 0;
  (function wait() {
    if (document.querySelector(".pf-hero") && document.querySelector("#brands .pf-brandcell")) {
      whenFonts(boot); return;
    }
    if (tries++ < 900) requestAnimationFrame(wait);
  })();

  /* one scroll handler, one state flip, rAF-throttled */
  var ticking = false;
  function onScroll() {
    if (ticking || !done) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; try { pose(); } catch (e) {} });
  }
  window.addEventListener("scroll", onScroll, { passive: true, capture: true });
  window.addEventListener("orientationchange", onScroll);
  var rt = document.getElementById("root");
  if (rt) rt.addEventListener("scroll", onScroll, { passive: true });

  var rto;
  window.addEventListener("resize", function () {
    clearTimeout(rto);
    rto = setTimeout(function () {
      if (!phone()) return;
      if (!done) { boot(); return; }
      try { hero(); } catch (e) {}
      try { rows(); } catch (e) {}
      try { fill(); } catch (e) {}
      last = 0;
    }, 250);
  });


  /* ---------- distribute the brands screen and narrow the deck's active card ---------- */
  var bootT = Date.now();
  var settled = 0;
  function settleCounter() {
    if (settled > 40) return;
    settled++;
    var d = document.querySelector("#brands .pf-brands-stat-digits");
    if (d && d.textContent !== "50") d.textContent = "50";
  }
  setTimeout(settleCounter, 4200);
  setTimeout(settleCounter, 6000);

  function fill() {
    if (!phone()) return;
    var mq = document.querySelector("#brands .pf-brandmarquee");
    if (mq) {
      if (mq.style.top !== "0px") {
        mq.style.setProperty("top", "0px", "important");
        mq.style.setProperty("margin-top", "8vw", "important");
        mq.style.setProperty("margin-bottom", "0px", "important");
      }
      if (mq.style.height !== "90vw") {
        mq.style.setProperty("height", "90vw", "important");
        mq.style.setProperty("max-height", "90vw", "important");
      }
    }
    var rs = document.querySelector("#brands .m26-rows");
    if (rs && rs.style.height !== "90vw") {
      rs.style.setProperty("height", "90vw", "important");
      rs.style.setProperty("max-height", "90vw", "important");
      rs.style.setProperty("row-gap", "4vw", "important");
    }
    var rows = document.querySelectorAll("#brands .m26-row");
    for (var i = 0; i < rows.length; i++) if (rows[i].style.height !== "26vw") rows[i].style.setProperty("height", "26vw", "important");
    var cards = document.querySelectorAll("#brands .m26-card");
    for (var j = 0; j < cards.length; j++) {
      if (cards[j].style.height !== "26vw") {
        cards[j].style.setProperty("height", "26vw", "important");
        cards[j].style.setProperty("width", "44vw", "important");
      }
    }
    var card = document.querySelector(".pf-cav-slot.m4-on .pf-cav-card");
    if (card && card.style.width !== "79%") {
      card.style.setProperty("width", "79%", "important");
      card.style.setProperty("margin-left", "auto", "important");
      card.style.setProperty("margin-right", "auto", "important");
    }
  }

  /* ---------- Latest Projects: side cards on the phone deck (additive) ---------- */
  (function sides() {
    var STYLE_ID = "pf-sides-style";
    function ensureStyle() {
      if (document.getElementById(STYLE_ID)) return;
      var st = document.createElement("style");
      st.id = STYLE_ID;
      st.textContent = ".pf-cav-vp{position:relative!important;overflow:hidden!important;perspective:1100px!important;transform-style:preserve-3d!important}"
        + ".pf-cav-vp>.pf-side{position:absolute;top:50%;pointer-events:none;overflow:hidden;border-radius:14px;box-shadow:0 14px 30px rgba(0,0,0,.55);z-index:0!important}"
        + ".pf-cav-vp>.pf-side>img{width:100%;height:100%;object-fit:cover;display:block}"
        + ".pf-cav-vp>.pf-side::after{content:\"\";position:absolute;inset:0}"
        + ".pf-cav-vp>.pf-side-l::after{background:linear-gradient(to right,rgba(10,8,9,.72) 0%,rgba(10,8,9,.28) 100%)}"
        + ".pf-cav-vp>.pf-side-r::after{background:linear-gradient(to left,rgba(10,8,9,.72) 0%,rgba(10,8,9,.28) 100%)}"
        + ".pf-cav-vp>.pf-cav-slot{position:relative!important;z-index:1!important}"
        + ".pf-cav-vp>.pf-cav-slot.m4-on{position:relative!important;z-index:5!important}";
      document.head.appendChild(st);
    }
    function paint() {
      if (!phone()) return;
      var vp = document.querySelector(".pf-cav-vp");
      if (!vp) return;
      var slots = [].slice.call(vp.querySelectorAll(".pf-cav-slot"));
      if (slots.length < 2) return;
      var on = -1;
      for (var i = 0; i < slots.length; i++) if (slots[i].classList.contains("m4-on")) { on = i; break; }
      if (on < 0) return;
      var card = slots[on].querySelector(".pf-cav-card") || slots[on];
      var cr = card.getBoundingClientRect();
      if (cr.width < 40) return;
      ensureStyle();
      if (vp.style.perspective !== "1100px") vp.style.setProperty("perspective", "1100px", "important");
      var cw = cr.width, ch = cr.height;
      var sw = Math.round(cw * 0.62), sh = Math.round(ch * 0.62);
      var vpr = vp.getBoundingClientRect();
      var cx = vpr.width / 2;
      var off = Math.round(cw * 0.70);
      function src(i) {
        var s = slots[(i + slots.length) % slots.length];
        var im = s.querySelector("img");
        return im ? (im.currentSrc || im.src) : "";
      }
      [["pf-side-l", on - 1, -1], ["pf-side-r", on + 1, 1]].forEach(function (p) {
        var el = vp.querySelector("." + p[0]);
        var url = src(p[1]);
        if (!el) {
          el = document.createElement("div");
          el.className = "pf-side " + p[0];
          el.setAttribute("aria-hidden", "true");
          vp.appendChild(el);
        }
        if (!url) { el.style.display = "none"; return; }
        el.style.display = "block";
        el.style.width = sw + "px";
        el.style.height = sh + "px";
        el.style.left = Math.round(cx + p[2] * off - sw / 2) + "px";
        el.style.transform = "translateY(-50%) rotateY(" + (p[2] < 0 ? 30 : -30) + "deg) scale(.94)";
        el.style.opacity = ".9";
        var im = el.firstChild;
        if (!im || im.getAttribute("src") !== url) {
          el.innerHTML = "";
          im = document.createElement("img");
          im.src = url;
          im.alt = "";
          el.appendChild(im);
        }
      });
    }
    var seen = "";
    function tick() {
      try { fill(); } catch (e) {}
      try { if (Date.now() - bootT > 4200) settleCounter(); } catch (e) {}
      var vp = document.querySelector(".pf-cav-vp");
      if (!vp) return;
      var s = [].slice.call(vp.querySelectorAll(".pf-cav-slot")).map(function (x) {
        return x.classList.contains("m4-on") ? "1" : "0";
      }).join("");
      s += "|" + Math.round(vp.getBoundingClientRect().width);
      if (s === seen) return;
      seen = s;
      try { paint(); } catch (e) {}
    }
    setInterval(tick, 400);
    setTimeout(tick, 1200);
    document.addEventListener("click", function () { setTimeout(tick, 550); }, true);
  })();

})();

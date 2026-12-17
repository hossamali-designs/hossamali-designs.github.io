/* phone: dots only on Latest Projects, brands as a moving draggable row */
(function () {
  var CSS = [
    "html body .pf .pf-cav-btn{display:none!important}",
    "html body .pf .pf-cav-count{display:none!important}",
    "html body .pf .pf-cav-dots{display:flex!important;justify-content:center!important;margin:16px auto 0!important;height:auto!important;gap:7px!important}",
    "html body .pf .pf-cav-dot{width:6px!important;height:6px!important;min-width:6px!important;border-radius:50%!important}",
    "html body .pf .pf-bpager-count{display:none!important}",
    "html body .pf .pf-bpager-btn{display:none!important}",
    "html body .pf .pf-brandrow{overflow-x:auto!important;overflow-y:hidden!important;-webkit-overflow-scrolling:touch!important;scrollbar-width:none!important;-ms-overflow-style:none!important}",
    "html body .pf .pf-brandrow::-webkit-scrollbar{display:none!important;width:0!important;height:0!important}",
    "html body .pf .pf-brandtrack{animation:none!important;transform:none!important;will-change:auto!important}"
  ].join("\n");
  var s = document.getElementById("m9");
  if (s) s.remove();
  s = document.createElement("style");
  s.id = "m9";
  s.textContent = CSS;
  document.head.appendChild(s);

  var MQ = window.matchMedia("(max-width:899px)");
  var rows = [];
  var paused = 0;

  function hideArrows() {
    var scope = document.querySelector("#brands") || document.querySelector(".pf-brands") || document.querySelector(".pf-work-anchor");
    if (scope) {
      var btns = scope.querySelectorAll("button");
      for (var i = 0; i < btns.length; i++) {
        var b = btns[i];
        var cls = (b.className || "").toString();
        if (/arrow|prev|next|nav|pager/i.test(cls) && !b.closest(".pf-brandcell")) b.style.display = "none";
      }
    }
    var counts = document.querySelectorAll(".pf-bpager-count, .pf-cav-count");
    for (var j = 0; j < counts.length; j++) counts[j].style.display = "none";
  }

  function setup(row) {
    var track = row.querySelector(".pf-brandtrack");
    if (!track) return null;
    if (!row.dataset.m9) {
      row.dataset.m9 = "1";
      track.innerHTML = track.innerHTML + track.innerHTML;
      row.scrollLeft = 0;
    }
    return {
      row: row,
      track: track,
      rev: /rev/.test(row.className),
      half: function () { return track.scrollWidth / 2; }
    };
  }

  function collect() {
    if (!MQ.matches) return;
    var list = document.querySelectorAll(".pf-brandrow");
    rows = [];
    for (var i = 0; i < list.length; i++) {
      var r = setup(list[i]);
      if (r) rows.push(r);
      list[i].addEventListener("touchstart", hold, { passive: true });
      list[i].addEventListener("touchend", release, { passive: true });
      list[i].addEventListener("pointerdown", hold);
      list[i].addEventListener("pointerup", release);
      list[i].addEventListener("pointercancel", release);
    }
    hideArrows();
  }

  function hold() { paused = Date.now() + 2600; }
  function release() { paused = Date.now() + 2600; }

  var SPEED = 0.32;
  function tick() {
    if (MQ.matches && Date.now() > paused) {
      for (var i = 0; i < rows.length; i++) {
        var o = rows[i];
        if (!o.row.isConnected) continue;
        var h = o.half();
        if (!h) continue;
        var x = o.row.scrollLeft;
        x += o.rev ? -SPEED : SPEED;
        if (x >= h) x -= h;
        if (x <= 0) x += h;
        o.row.scrollLeft = x;
      }
    }
    window.requestAnimationFrame(tick);
  }

  var n = 0;
  var iv = setInterval(function () {
    collect();
    if (rows.length && ++n > 2) clearInterval(iv);
    if (++n > 60) clearInterval(iv);
  }, 400);
  window.requestAnimationFrame(tick);
  if (MQ.addEventListener) MQ.addEventListener("change", function () { n = 0; collect(); });
})();

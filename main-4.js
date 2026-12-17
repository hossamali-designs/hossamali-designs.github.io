/* mobile pass layer: styles + carousel logic for phones */
(function(){
var CSS=`/* main-4.css — phone layer (max-width:899px). Loaded after main-3.css.
   One place for the phone layout: it wins over every earlier layer, and every
   rule here is inside a max-width:899px block so desktop is untouched. */

@media (max-width:899px){

  /* ---------- foundation: one natural scroll, full-width column ---------- */
  #root{
    scroll-snap-type:none!important;
    scroll-behavior:auto!important;
    scroll-padding-top:56px!important;
    -webkit-overflow-scrolling:touch!important;
  }
  html,body{overflow-x:hidden!important}
  body .pf{
    width:100%!important;max-width:100%!important;
    margin:0!important;padding:0 18px 24px!important;
    box-sizing:border-box!important;
    background:#0e0b0c!important;
  }
  /* no artboard heights on the phone: every section grows with its content */
  body .pf > section,
  body .pf > .pf-work-anchor,
  body .pf > .pf-reveal,
  body .pf > .pf-work-anchor > section{
    height:auto!important;min-height:0!important;max-height:none!important;
    overflow:visible!important;
    box-sizing:border-box!important;
    scroll-snap-align:none!important;
  }
  body .pf > section,
  body .pf > .pf-work-anchor{
    padding:54px 0!important;
  }
  body .pf > section + section,
  body .pf > .pf-work-anchor + .pf-work-anchor{border-top:1px solid rgba(255,255,255,.06)!important}
  body .pf section.file-group > *{max-width:100%!important}
  body .pf .pf-footer-logo{min-height:0!important;padding:0!important;margin:0!important}
  body .pf .pf-footer-logo img{display:block!important;width:100%!important;max-width:100%!important;height:auto!important}

  /* ---------- top bar: one line, 52px, logo left, talk + burger right ---------- */
  body .pf .pf-topbar{
    position:fixed!important;top:0!important;left:0!important;right:0!important;
    width:100%!important;height:52px!important;min-height:52px!important;max-height:52px!important;
    padding:0 16px!important;box-sizing:border-box!important;
    display:flex!important;align-items:center!important;
    background:rgba(9,7,8,.94)!important;
    -webkit-backdrop-filter:blur(14px)!important;backdrop-filter:blur(14px)!important;
    border-bottom:1px solid rgba(255,255,255,.07)!important;
    z-index:70!important;
  }
  body .pf .pf-topbar .pf-wordmark-logo,
  body .pf .pf-topbar img{height:22px!important;width:auto!important;max-height:22px!important;max-width:150px!important}
  body .pf .pf-topbar .pf-nav .pf-nav-cv.pf-nav-talk{
    position:absolute!important;right:58px!important;top:50%!important;transform:translateY(-50%)!important;
    height:30px!important;min-height:30px!important;max-height:30px!important;
    padding:0 14px!important;font-size:12px!important;gap:6px!important;border-radius:999px!important;
  }
  body .pf .pf-topbar .pf-nav .pf-nav-talk svg{width:12px!important;height:12px!important}
  body .pf .pf-topbar .pf-nav-toggle{
    position:absolute!important;right:16px!important;top:50%!important;transform:translateY(-50%)!important;
    width:30px!important;height:30px!important;padding:0!important;margin:0!important;
    display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:5px!important;
    background:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;
  }
  body .pf .pf-topbar .pf-nav-toggle span,
  body .pf .pf-topbar .pf-nav-toggle::after{
    content:""!important;display:block!important;width:19px!important;height:1.5px!important;
    background:#fff!important;border:0!important;border-radius:0!important;margin:0!important;
  }
  body .pf .pf-topbar .pf-nav-toggle span:nth-child(3){display:none!important}
  /* the open menu drops under the bar, full width */
  body .pf .pf-topbar.pf-nav-open .pf-nav{
    position:absolute!important;left:-16px!important;right:-16px!important;top:52px!important;
    display:block!important;background:#0e0b0c!important;
    border-bottom:1px solid rgba(255,255,255,.1)!important;
    padding:10px 18px 18px!important;
  }
  body .pf .pf-topbar.pf-nav-open .pf-nav .pf-nav-link{
    display:block!important;position:static!important;background:none!important;border:0!important;
    padding:12px 0!important;font-size:17px!important;
  }
  body .pf .pf-topbar.pf-nav-open .pf-nav .pf-nav-cv.pf-nav-talk{
    position:static!important;transform:none!important;margin:10px 0 0!important;height:40px!important;font-size:14px!important;
  }

  /* ---------- section heads: one phone scale ---------- */
  body .pf .file-group-label,
  body .pf .pf-subhead{
    font-size:11px!important;line-height:1.4!important;letter-spacing:.18em!important;
    text-transform:uppercase!important;margin:0 0 12px!important;column-gap:9px!important;
  }
  body .pf .file-group-heading{
    font-size:30px!important;line-height:1.1!important;letter-spacing:-.01em!important;margin:0!important;
  }
  body .pf .file-group-head{margin:0 0 26px!important;display:block!important}
  body .pf .pf-work-intro{font-size:13.5px!important;line-height:1.5!important;margin:10px 0 0!important;color:rgba(255,255,255,.6)!important}

  /* ---------- hero ---------- */
  body .pf .pf-hero{
    display:block!important;height:auto!important;min-height:0!important;margin:0!important;
    padding:72px 0 40px!important;background:#000!important;overflow:visible!important;
  }
  /* the About art is a JS-injected layer: on the phone it would sit above the page */
  #pf-aboutbg{display:none!important}
  #pf-sky{position:absolute!important;left:0!important;right:0!important;pointer-events:none!important}
  body .pf .pf-hero > *{max-width:100%!important;width:auto!important;margin-left:0!important;margin-right:0!important;left:auto!important;right:auto!important}
  body .pf .pf-hero .pf-kicker{
    display:block!important;margin:0!important;width:100%!important;max-width:100%!important;
    font-size:11.5px!important;line-height:1.5!important;letter-spacing:.14em!important;
  }
  body .pf .pf-hero .pf-kicker br{display:none!important}
  body .pf .pf-hero .pf-qa{
    position:relative!important;margin:14px 0 0!important;padding:0!important;
    height:auto!important;width:100%!important;
  }
  html body .pf .pf-hero .pf-qa.pf-qa .pf-display.pf-display,
  html body .pf .pf-hero .pf-qa.pf-qa .pf-display.pf-display *{
    font-size:40px!important;line-height:38px!important;letter-spacing:-.02em!important;
    margin:0!important;max-width:100%!important;width:100%!important;height:auto!important;
  }
  html body .pf .pf-hero .pf-qa.pf-qa .pf-display em{display:block!important}
  html body .pf .pf-hero .pf-qa.pf-qa{height:auto!important;min-height:0!important}
  body .pf .pf-hero .pf-swash-box{
    position:relative!important;inset:auto!important;display:block!important;
    width:132px!important;height:auto!important;margin:10px 0 0 auto!important;
    transform:none!important;z-index:3!important;
  }
  body .pf .pf-hero .pf-swash-box img{position:static!important;width:100%!important;height:auto!important;display:block!important}
  body .pf .pf-hero .pf-intro{
    position:relative!important;top:auto!important;
    font-size:14px!important;line-height:19px!important;max-width:100%!important;
    margin:16px 0 0!important;color:rgba(255,255,255,.66)!important;
  }
  body .pf .pf-hero .pf-hero-actions{
    display:grid!important;grid-template-columns:1fr 1fr!important;gap:10px!important;
    margin:22px 0 0!important;width:100%!important;height:auto!important;
  }
  body .pf .pf-hero .pf-hero-actions .pf-btn{
    grid-column:1/-1!important;width:100%!important;
    height:46px!important;min-height:46px!important;max-height:46px!important;
    font-size:15px!important;border-radius:999px!important;padding:0 18px!important;
    box-shadow:none!important;animation:none!important;
  }
  body .pf .pf-hero .pf-hero-actions .pf-btn-ghost{
    grid-column:auto!important;height:20px!important;min-height:20px!important;max-height:20px!important;
    width:auto!important;font-size:13px!important;padding:0!important;gap:8px!important;
    background:none!important;border:0!important;border-radius:0!important;
    display:flex!important;align-items:center!important;justify-content:flex-start!important;
  }
  body .pf .pf-hero .pf-hero-actions .pf-btn-ghost[data-goatcounter-click="click-download-cv-hero"]{
    justify-content:flex-end!important;border-left:1px solid rgba(255,255,255,.16)!important;padding-left:12px!important;
  }
  body .pf .pf-hero .pf-hero-actions .pf-btn-ghost::before{width:16px!important;height:16px!important;flex:0 0 16px!important}
  body .pf .pf-hero .pf-avatar-stage{
    position:relative!important;inset:auto!important;
    height:200px!important;max-height:200px!important;width:100%!important;
    margin:18px 0 0!important;padding:0!important;overflow:visible!important;
    display:flex!important;align-items:flex-end!important;justify-content:center!important;
    transform:none!important;
  }
  body .pf .pf-hero .pf-avatar-stage > *{height:100%!important;max-height:100%!important;width:auto!important;position:relative!important}
  body .pf .pf-hero .pf-avatar-stage img{height:100%!important;width:auto!important;max-width:none!important;object-fit:contain!important}
  body .pf .pf-hero .pf-avatar-fx{display:none!important}
  body .pf .pf-hero-dots,body .pf .pf-dots-new,body .pf .pf-pager{display:none!important}
  body .pf .pf-hero .pf-hero-picker{margin:8px 0 0!important;padding:0!important;display:block!important;height:auto!important}
  body .pf .pf-hero .pf-picker-label{
    font-size:17px!important;line-height:1.2!important;margin:0 0 14px!important;
    text-transform:none!important;letter-spacing:0!important;color:#fff!important;opacity:1!important;
  }
  body .pf .pf-hero .pf-picker-options{
    display:flex!important;flex-wrap:wrap!important;gap:8px!important;height:auto!important;max-height:none!important;
  }
  body .pf .pf-hero .pf-picker-chip{
    flex:0 0 auto!important;width:auto!important;
    height:42px!important;min-height:42px!important;max-height:42px!important;
    flex-direction:row!important;align-items:center!important;justify-content:center!important;
    gap:7px!important;padding:0 14px!important;border-radius:999px!important;
    font-size:13px!important;white-space:nowrap!important;
  }
  body .pf .pf-hero .pf-picker-chip svg{width:15px!important;height:15px!important;flex:0 0 15px!important}
}

@media (max-width:899px){
  /* the desktop hero places every child in artboard pixels: on the phone they
     stack in the document's own order, with no offsets left over */
  html body .pf .pf-hero.pf-hero{margin:0!important;top:auto!important}
  html body .pf .pf-hero.pf-hero > *{
    position:relative!important;
    top:auto!important;bottom:auto!important;left:auto!important;right:auto!important;
    translate:none!important;transform:none!important;
    width:100%!important;max-width:100%!important;
    margin-left:0!important;margin-right:0!important;
  }
  html body .pf .pf-hero.pf-hero .pf-qa > *{
    position:relative!important;
    top:auto!important;bottom:auto!important;left:auto!important;right:auto!important;
  }
  html body .pf .pf-hero.pf-hero .pf-qa.pf-qa .pf-display.pf-display{position:static!important}
  html body .pf .pf-hero.pf-hero .pf-swash-box{
    position:relative!important;inset:auto!important;display:block!important;
    width:132px!important;max-width:132px!important;height:auto!important;
    margin:6px 0 0 auto!important;transform:none!important;
  }
  html body .pf .pf-hero.pf-hero .pf-avatar-stage{
    position:relative!important;inset:auto!important;
    height:200px!important;max-height:200px!important;width:100%!important;
    margin:14px 0 0!important;transform:none!important;
  }
}

@media (max-width:899px){
  /* every artboard height off: sections grow with their content */
  html body .pf > section,
  html body .pf > section.file-group,
  html body .pf > div.pf-work-anchor,
  html body .pf > div.pf-work-anchor > section.file-group,
  html body .pf > div.pf-reveal,
  html body .pf > div.pf-reveal > section.pf-cta{
    height:auto!important;min-height:0!important;max-height:none!important;
    overflow:visible!important;
  }
  html body .pf > section.file-group,
  html body .pf > div.pf-work-anchor{
    padding:52px 0!important;
  }
  html body .pf > div.pf-work-anchor > section.file-group{padding:0!important}
  /* ---- Latest Projects: one card at a time, swipeable, sized to the screen ---- */
  html body .pf .pf-work-stage.pf-cav-on{
    position:relative!important;inset:auto!important;
    width:100%!important;max-width:100%!important;height:auto!important;
    margin:0!important;display:block!important;
  }
  html body .pf .pf-work-stage .pf-cav,
  html body .pf .pf-cav.pf-cav-phone{
    position:relative!important;width:100%!important;max-width:100%!important;height:auto!important;
    margin:0!important;padding:0!important;transform:none!important;
    background:none!important;-webkit-mask-image:none!important;mask-image:none!important;
  }
  html body .pf .pf-cav-vp{
    position:relative!important;width:100%!important;max-width:100%!important;
    height:auto!important;overflow:visible!important;padding:0!important;perspective:none!important;
  }
  html body .pf .pf-cav-track{
    display:block!important;transform:none!important;transition:none!important;
    width:100%!important;position:relative!important;height:auto!important;
  }
  html body .pf .pf-cav-panel{
    display:none!important;position:relative!important;width:100%!important;max-width:100%!important;
    transform:none!important;height:auto!important;
  }
  html body .pf .pf-cav-panel.on{display:block!important}
  html body .pf .pf-cav-face{
    width:100%!important;height:auto!important;aspect-ratio:4/5!important;
    border-radius:16px!important;overflow:hidden!important;
    box-shadow:0 0 0 1px rgba(255,255,255,.14),0 18px 44px rgba(0,0,0,.6)!important;
  }
  html body .pf .pf-cav-face img{width:100%!important;height:100%!important;object-fit:cover!important}
  html body .pf .pf-cav-refl,html body .pf .pf-cav-refl2,
  html body .pf .pf-cav-side,html body .pf .pf-cav-main{display:none!important}
  html body .pf .pf-cav-foot{display:flex!important;flex-direction:column!important;align-items:flex-start!important;text-align:left!important;gap:0!important;margin:16px 0 0!important}
  html body .pf .pf-cav-meta{align-items:flex-start!important;text-align:left!important;gap:8px!important}
  html body .pf .pf-cav-name{font-size:26px!important;line-height:1.1!important}
  html body .pf .pf-cav-bar{order:2!important;display:flex!important;align-items:center!important;justify-content:space-between!important;width:100%!important;margin:18px 0 0!important;gap:0!important}
  html body .pf .pf-cav-dots{display:flex!important;align-items:center!important;justify-content:center!important;gap:7px!important;margin:16px 0 0!important}
  html body .pf .pf-cav-dot{width:7px!important;height:7px!important}
  html body .pf .pf-cav-btn{width:40px!important;height:40px!important;border-radius:50%!important}
}

@media (max-width:899px){
  html body .pf > section.file-group.file-group,
  html body .pf > div.pf-work-anchor.pf-work-anchor,
  html body .pf > div.pf-reveal.pf-reveal,
  html body .pf > div.pf-work-anchor.pf-work-anchor > section.file-group.file-group,
  html body .pf > div.pf-reveal.pf-reveal > section.pf-cta.pf-cta{
    height:auto!important;min-height:0!important;max-height:none!important;overflow:visible!important;
  }
  html body .pf .pf-work-stage.pf-cav-on.pf-cav-on,
  html body .pf .pf-cav-clip,
  html body .pf .pf-cav-vp{
    width:100%!important;max-width:100%!important;height:auto!important;
    margin-left:0!important;margin-right:0!important;left:auto!important;right:auto!important;
    position:relative!important;
  }
  html body .pf .pf-cav-vp{min-height:0!important}
  html body .pf .pf-cav-foot{
    position:relative!important;inset:auto!important;transform:none!important;
    width:100%!important;max-width:100%!important;margin:18px 0 0!important;
    display:flex!important;flex-direction:column!important;align-items:flex-start!important;text-align:left!important;
  }
  html body .pf .pf-cav-dots{width:100%!important;max-width:100%!important;justify-content:flex-start!important;margin:14px 0 0!important}
  html body .pf .pf-cav-count{display:none!important;position:static!important;font-size:12px!important;letter-spacing:.14em!important;color:rgba(255,255,255,.55)!important;margin:6px 0 0!important}
  html body .pf .pf-cav-meta{gap:6px!important;max-width:100%!important}
  html body .pf .pf-cav-name{font-size:30px!important;line-height:1.05!important}
  html body .pf .pf-cav-cat{font-size:11px!important;letter-spacing:.16em!important}
  html body .pf .pf-cav-tag{font-size:13px!important;color:rgba(255,255,255,.75)!important}
  html body .pf .pf-cav-view{font-size:11px!important;letter-spacing:.14em!important;color:#e8352f!important}
  html body .pf .pf-cav-btn.pf-cav-prev{left:6px!important}
  html body .pf .pf-cav-btn.pf-cav-next{right:6px!important}
}

/* ===== Latest Projects on the phone: one card at a time, swipeable =====
   The desktop coverflow keeps its own JS; here only the card that the
   carousel marks as current (z-index 3) is shown, at full width. */
@media (max-width:899px){
  html body .pf > #work .pf-cav-clip,
  html body .pf > #work .pf-cav-vp{
    width:100%!important;max-width:100%!important;height:auto!important;min-height:0!important;
    margin:0!important;left:auto!important;right:auto!important;
    perspective:none!important;overflow:visible!important;
  }
  html body .pf > #work .pf-cav-vp{padding:0!important}
  html body .pf > #work .pf-cav-slot{
    display:none!important;
    position:relative!important;inset:auto!important;
    width:100%!important;max-width:100%!important;height:auto!important;
    transform:none!important;opacity:1!important;z-index:1!important;
  }
  html body .pf > #work .pf-cav-slot.m4-on{display:block!important}
  html body .pf > #work .pf-cav-slot .pf-cav-card{
    position:relative!important;inset:auto!important;
    width:100%!important;height:auto!important;aspect-ratio:4/5!important;
    border-radius:16px!important;overflow:hidden!important;
    box-shadow:0 0 0 1px rgba(255,255,255,.14),0 18px 44px rgba(0,0,0,.55)!important;
  }
  html body .pf > #work .pf-cav-slot .pf-cav-card img{
    width:100%!important;height:100%!important;object-fit:cover!important;display:block!important;
  }
  html body .pf > #work .pf-cav-refl{display:none!important}
  html body .pf > #work .pf-cav{position:relative!important;width:100%!important;max-width:100%!important;margin:0!important;padding:0!important;background:none!important;-webkit-mask-image:none!important;mask-image:none!important}
  html body .pf > #work .pf-cav-btn{display:none!important}
  html body .pf > #work .pf-cav-btn svg{width:16px!important;height:16px!important}
  html body .pf > #work .pf-cav-btn.pf-cav-prev{left:8px!important;right:auto!important}
  html body .pf > #work .pf-cav-btn.pf-cav-next{right:8px!important;left:auto!important}
  html body .pf > #work .pf-cav-dots{display:flex!important;align-items:center!important;justify-content:center!important;gap:7px!important;width:100%!important;margin:14px 0 0!important}
  html body .pf > #work .pf-cav-dot{width:7px!important;height:7px!important;padding:0!important;border:0!important;border-radius:50%!important;background:rgba(255,255,255,.3)!important}
  html body .pf > #work .pf-cav-dot.on{background:#e8352f!important}
}

@media (max-width:899px){
  /* section heads, phone scale (id-proof) */
  html body .pf .file-group-label.file-group-label,
  html body .pf .pf-subhead.pf-subhead{
    font-size:11px!important;line-height:1.4!important;letter-spacing:.18em!important;
    margin:0 0 10px!important;column-gap:9px!important;
  }
  html body .pf .file-group-heading.file-group-heading{
    font-size:30px!important;line-height:1.12!important;letter-spacing:-.01em!important;margin:0!important;
  }
  html body .pf .file-group-head.file-group-head{margin:0 0 24px!important;display:block!important}

  /* Latest Projects: the caption sits under the card, not over it */
  html body .pf > #work .pf-cav-foot{
    position:relative!important;inset:auto!important;transform:none!important;
    width:100%!important;max-width:100%!important;margin:16px 0 0!important;
    display:flex!important;flex-direction:column!important;align-items:flex-start!important;text-align:left!important;
  }
  html body .pf > #work .pf-cav-meta{align-items:flex-start!important;text-align:left!important;gap:6px!important;max-width:100%!important}
  html body .pf > #work .pf-cav-dots{justify-content:center!important;width:100%!important;margin:12px 0 0!important}
  html body .pf > #work .pf-cav-count{display:none!important;position:static!important;font-size:12px!important;letter-spacing:.14em!important;color:rgba(255,255,255,.55)!important;margin:8px 0 0!important}
  html body .pf > #work .pf-cav-view{color:#e8352f!important;font-size:11px!important;letter-spacing:.14em!important}
  html body .pf > #work .pf-work-intro{font-size:13.5px!important;line-height:1.5!important;color:rgba(255,255,255,.62)!important;margin:10px 0 0!important}
}

/* ===== About on the phone: portrait, quote, then the copy in one column ===== */
@media (max-width:899px){
  html body .pf > #about{display:block!important;padding:52px 0!important}
  html body .pf > #about .pf-about-photo{
    position:relative!important;inset:auto!important;display:block!important;
    width:100%!important;max-width:100%!important;height:auto!important;max-height:none!important;
    margin:0 0 22px!important;border-radius:14px!important;object-fit:cover!important;
  }
  html body .pf > #about .file-group-heading{
    font-size:30px!important;line-height:1.12!important;margin:0 0 18px!important;
  }
  html body .pf > #about .pf-about-grid{display:block!important;width:100%!important;height:auto!important}
  html body .pf > #about .pf-about-person{display:block!important;width:100%!important;height:auto!important;margin:0!important}
  html body .pf > #about .pf-about-card{display:none!important}
  html body .pf > #about .pf-about-motto{
    position:relative!important;inset:auto!important;display:block!important;
    width:100%!important;max-width:100%!important;height:auto!important;
    margin:0 0 20px!important;font-size:21px!important;line-height:1.35!important;
  }
  html body .pf > #about .pf-about{display:block!important;width:100%!important;height:auto!important;margin:0!important}
  html body .pf > #about .pf-about .file-text{width:100%!important;max-width:100%!important}
  html body .pf > #about .pf-about .file-p{
    width:100%!important;max-width:100%!important;
    font-size:14.5px!important;line-height:1.65!important;margin:0 0 16px!important;
  }
  html body .pf > #about .pf-about .file-rows{width:100%!important;max-width:100%!important;margin:10px 0 0!important;display:block!important}
  html body .pf > #about .pf-about .file-row{
    display:block!important;width:100%!important;height:auto!important;
    padding:14px 0!important;border-top:1px solid rgba(255,255,255,.09)!important;
  }
  html body .pf > #about .pf-about .file-row-body{
    display:block!important;width:100%!important;height:auto!important;
    font-size:13.5px!important;line-height:1.5!important;
  }
  html body .pf > #about .pf-about .file-row-body > *{font-size:13.5px!important;line-height:1.5!important}
}

/* ===== Contact on the phone: the panel stacks, the four steps run full width ===== */
@media (max-width:899px){
  html body .pf > div.pf-reveal.pf-reveal > section.pf-cta.pf-cta{
    position:relative!important;height:auto!important;min-height:0!important;
    padding:52px 0!important;display:block!important;
  }
  html body .pf .pf-contact2{
    position:relative!important;inset:auto!important;transform:none!important;zoom:1!important;
    width:100%!important;max-width:100%!important;height:auto!important;margin:0!important;
  }
  html body .pf .pf-c2-panel{
    position:relative!important;inset:auto!important;
    width:100%!important;max-width:100%!important;height:auto!important;
    display:block!important;padding:0!important;margin:0!important;
    background:none!important;border:0!important;box-shadow:none!important;overflow:visible!important;
  }
  html body .pf .pf-c2-divider,html body .pf .pf-c2-glow{display:none!important}
  html body .pf .pf-c2-left{
    position:relative!important;inset:auto!important;
    width:100%!important;height:auto!important;display:block!important;
  }
  html body .pf .pf-c2-head{
    position:relative!important;inset:auto!important;display:block!important;
    width:132px!important;height:132px!important;margin:0 0 10px!important;
  }
  html body .pf .pf-c2-bulb{
    position:absolute!important;left:104px!important;top:0!important;
    width:30px!important;height:36px!important;margin:0!important;
  }
  html body .pf .pf-c2-kicker{
    position:relative!important;inset:auto!important;display:block!important;
    width:100%!important;height:auto!important;margin:0!important;
    font-size:11px!important;letter-spacing:.16em!important;
  }
  html body .pf .pf-c2-rule{display:none!important}
  html body .pf .pf-c2-title{
    position:relative!important;inset:auto!important;display:block!important;
    width:100%!important;max-width:100%!important;height:auto!important;margin:8px 0 0!important;
    font-size:34px!important;line-height:1.08!important;letter-spacing:-.01em!important;
  }
  html body .pf .pf-c2-chips{
    position:relative!important;inset:auto!important;
    display:flex!important;flex-wrap:wrap!important;gap:7px!important;
    width:100%!important;height:auto!important;margin:16px 0 0!important;
  }
  html body .pf .pf-c2-chip{
    flex:0 0 auto!important;width:auto!important;
    height:40px!important;min-height:40px!important;padding:0 12px!important;gap:7px!important;
    border-radius:999px!important;
  }
  html body .pf .pf-c2-chip .pf-c2-chip-label{font-size:12px!important;line-height:1.2!important}
  html body .pf .pf-c2-chip img{width:16px!important;height:16px!important;flex:0 0 16px!important}

  html body .pf .pf-c2-right{
    position:relative!important;inset:auto!important;
    width:100%!important;max-width:100%!important;height:auto!important;
    display:block!important;margin:30px 0 0!important;
  }
  html body .pf .pf-c2-step,
  html body .pf .pf-c2-h3,
  html body .pf .pf-c2-sub,
  html body .pf .pf-c2-prog,
  html body .pf .pf-c2-tiles,
  html body .pf .pf-c2-nextrow,
  html body .pf .pf-c2-contacts,
  html body .pf .pf-c2-email,
  html body .pf .pf-c2-divline{
    position:relative!important;inset:auto!important;
    width:100%!important;max-width:100%!important;height:auto!important;
    margin:0!important;
  }
  html body .pf .pf-c2-step{font-size:11px!important;letter-spacing:.16em!important;margin:0 0 12px!important}
  html body .pf .pf-c2-prog{display:flex!important;gap:8px!important;margin:0 0 20px!important}
  html body .pf .pf-c2-progcol{flex:1 1 0!important;width:auto!important;height:auto!important;min-width:0!important}
  html body .pf .pf-c2-nodelabel{font-size:10px!important;letter-spacing:.02em!important;line-height:1.25!important}
  html body .pf .pf-c2-h3{font-size:22px!important;line-height:1.2!important;margin:0 0 6px!important}
  html body .pf .pf-c2-sub{font-size:13px!important;line-height:1.45!important;margin:0 0 14px!important;color:rgba(255,255,255,.6)!important}
  html body .pf .pf-c2-tiles{
    display:grid!important;grid-template-columns:1fr 1fr!important;gap:8px!important;
    margin:0 0 4px!important;
  }
  html body .pf .pf-c2-tile{
    width:100%!important;height:54px!important;min-height:54px!important;
    padding:0 10px!important;gap:8px!important;border-radius:12px!important;
  }
  html body .pf .pf-c2-tile .pf-c2-tile-label{font-size:11.5px!important;line-height:1.2!important}
  html body .pf .pf-c2-tile img{width:18px!important;height:18px!important;flex:0 0 18px!important}
  html body .pf .pf-c2-pills{grid-template-columns:1fr 1fr!important;gap:8px!important}
  html body .pf .pf-c2-nextrow{display:flex!important;align-items:center!important;gap:10px!important;margin:18px 0 0!important;flex-wrap:wrap!important}
  html body .pf .pf-c2-next{height:44px!important;padding:0 22px!important;font-size:14px!important}
  html body .pf .pf-c2-back,html body .pf .pf-c2-copy{height:44px!important;padding:0 18px!important;font-size:14px!important}
  html body .pf .pf-c2-notsure{font-size:12px!important}
  html body .pf .pf-c2-contacts{display:flex!important;flex-wrap:wrap!important;gap:8px!important;margin:18px 0 0!important}
  html body .pf .pf-c2-pill,html body .pf .pf-c2-cv{height:36px!important;font-size:12px!important;padding:0 12px!important;border-radius:9px!important}
  html body .pf .pf-c2-email{margin:14px 0 0!important;font-size:12px!important;word-break:break-all!important}
  html body .pf .pf-c2-body{
    position:relative!important;inset:auto!important;
    width:100%!important;max-width:100%!important;height:auto!important;
    margin:0!important;padding:0!important;
  }
  html body .pf .pf-c2-row{display:block!important}
  html body .pf .pf-c2-col{width:100%!important;margin:0 0 10px!important}
  html body .pf .pf-c2-field{height:44px!important;font-size:15px!important}
  html body .pf .pf-c2-area{height:96px!important}
  html body .pf .pf-c2-summary{width:100%!important;max-width:100%!important}
  html body .pf .pf-c2-error-1{position:relative!important;inset:auto!important;width:100%!important;margin:10px 0 0!important}
}

@media (max-width:899px){
  /* the About artboard is a 1920x1080 composition: on the phone the portrait is
     cropped to a card and the section sits on plain black, so his red light
     streaks never cut across the copy */
  html body .pf > #about#about{background-image:none!important;background-color:#0e0b0c!important}
  html body .pf > #about .pf-about-photo.pf-about-photo{
    width:100%!important;max-width:100%!important;
    aspect-ratio:4/5!important;height:auto!important;max-height:none!important;
    object-fit:cover!important;object-position:24% 45%!important;
    border-radius:16px!important;margin:0 0 24px!important;
  }
}

@media (max-width:899px){
  /* the portrait comes from a 1920x1080 artboard: a 430px band, cropped to the
     person, fills the phone column the way his mock does */
  html body .pf > #about .pf-about-photo.pf-about-photo{
    height:430px!important;aspect-ratio:auto!important;
    object-fit:cover!important;object-position:8% 42%!important;
  }
}

@media (max-width:899px){
  /* the capability line: one sentence, the 360 mark inline with it */
  html body .pf .pf-capability{
    font-size:22px!important;line-height:1.4!important;letter-spacing:-.01em!important;
    margin:0!important;
  }
  html body .pf .pf-capability .pf-capability-num{
    display:inline-block!important;width:auto!important;height:1.35em!important;
    vertical-align:-.18em!important;margin:0 .18em 0 0!important;font-size:22px!important;
  }
  html body .pf .pf-capability .pf-capability-num svg,
  html body .pf .pf-capability .pf-capability-num img{height:100%!important;width:auto!important;display:inline-block!important}
  /* FAQ: one column, readable answers */
  html body .pf .pf-faq-item{width:100%!important}
  html body .pf .pf-faq-q{font-size:15px!important;line-height:1.35!important;padding:16px 0!important;width:100%!important}
  html body .pf .pf-faq-a{font-size:13.5px!important;line-height:1.55!important}
  html body .pf .pf-faq-a > *{font-size:13.5px!important;line-height:1.55!important}
  /* closing line and footer mark */
  html body .pf .file-closing{font-size:11.5px!important;padding:18px 0 8px!important;text-align:center!important}
}

@media (max-width:899px){
  /* one rhythm down the page: no inherited desktop margins, one section gap */
  html body .pf > section.file-group.file-group,
  html body .pf > div.pf-work-anchor.pf-work-anchor,
  html body .pf > div.pf-reveal.pf-reveal{
    margin:0!important;
    padding-top:52px!important;padding-bottom:52px!important;
    padding-left:0!important;padding-right:0!important;
  }
  html body .pf > #brands.pf-work-anchor,
  html body .pf > #work.pf-work-anchor{padding-top:52px!important;padding-bottom:52px!important}
  html body .pf .pf-footer-logo{display:block!important;width:100%!important;height:auto!important;margin:0!important;padding:0!important}
  html body .pf .pf-footer-logo img{display:block!important;width:100%!important;max-width:100%!important;height:auto!important}
}

@media (max-width:899px){
  /* one headline size on the phone, whatever desktop rule claims it */
  html body .pf section.file-group .file-group-head .file-group-heading.file-group-heading.file-group-heading,
  html body .pf section.file-group .file-group-heading.file-group-heading.file-group-heading,
  html body .pf .pf-brands-lockup .file-group-heading.file-group-heading.file-group-heading{
    font-size:30px!important;line-height:1.12!important;letter-spacing:-.01em!important;
    margin:0!important;position:relative!important;left:auto!important;top:auto!important;
    text-align:left!important;
  }
  html body .pf .pf-brands-lockup .file-group-heading.file-group-heading.file-group-heading::before,
  html body .pf .pf-brands-lockup .file-group-heading.file-group-heading.file-group-heading::after{
    font-size:30px!important;line-height:1.12!important;
  }
  /* brands: the moving rows stay inside the phone column instead of running off it */
  html body .pf > #brands .pf-brandmarquee,
  html body .pf > #brands .pf-brandrow{
    width:100%!important;max-width:100%!important;overflow:hidden!important;
    box-sizing:border-box!important;
  }
  html body .pf > #brands .pf-brandcell{height:auto!important}
  html body .pf > #brands .pf-brands-lockup{
    position:relative!important;inset:auto!important;width:100%!important;height:auto!important;
    margin:0 0 22px!important;
  }
  html body .pf > #brands .pf-brands-statcell{
    position:relative!important;inset:auto!important;width:100%!important;height:auto!important;margin:0!important;
  }
  html body .pf > #brands .pf-brands-top{
    display:block!important;width:100%!important;height:auto!important;
  }
  html body .pf > #brands .pf-brands-para{
    position:relative!important;inset:auto!important;
    width:100%!important;max-width:100%!important;height:auto!important;
    margin:18px 0 0!important;padding:0 0 0 14px!important;
    font-size:13px!important;line-height:1.5!important;
  }
  html body .pf > #brands .pf-brands-para::before{height:auto!important;top:2px!important;bottom:2px!important;width:1px!important}
  html body .pf > #brands .pf-brands-intro{font-size:15px!important;line-height:1.3!important;white-space:normal!important;margin:0!important}
  html body .pf > #brands .pf-brands-intro .pf-statnum{display:block!important;font-size:64px!important;line-height:1!important;margin:0 0 6px!important}
  html body .pf > #brands .pf-brandspager{justify-content:flex-start!important;margin:20px 0 0!important;gap:14px!important}
  html body .pf > #brands .pf-brands-note{margin:14px 0 0!important;font-size:11px!important;line-height:1.4!important}
}

@media (max-width:899px){
  html body .pf > #work .pf-cav-count b{display:inline!important;color:#e8352f!important;font-weight:600!important}
  html body .pf > #work .pf-cav-count{color:rgba(255,255,255,.6)!important}
}

/* ===== mobile album (the app's own phone gallery) ===== */
@media (max-width:899px){
  html body .pf .pf-album-m{
    width:100%!important;display:flex!important;flex-direction:column!important;
    gap:10px!important;padding:0 0 46px!important;background:#08080a!important;
  }
  html body .pf .pf-album-back{
    position:sticky!important;top:10px!important;left:12px!important;margin:10px 0 -54px 12px!important;
    z-index:30!important;width:40px!important;height:40px!important;border-radius:50%!important;
    background:rgba(14,14,16,.62)!important;backdrop-filter:blur(14px)!important;
    border:1px solid rgba(255,255,255,.14)!important;
  }
  html body .pf .pf-album-head{
    padding:0 18px 12px!important;gap:5px!important;align-items:flex-start!important;
    text-align:left!important;margin-top:0!important;
  }
  html body .pf .pf-album-name{font-size:23px!important;line-height:1.22!important;font-weight:500!important;letter-spacing:-.015em!important;color:#fff!important}
  html body .pf .pf-album-cat{font-size:9.5px!important;letter-spacing:.15em!important;text-transform:uppercase!important;color:#e8352f!important;line-height:1.5!important}
  html body .pf .pf-album-sum{font-size:13px!important;line-height:1.5!important;color:rgba(255,255,255,.74)!important}
  html body .pf .pf-album-detail{font-size:11px!important;line-height:1.65!important;color:rgba(255,255,255,.42)!important;letter-spacing:.01em!important}
  html body .pf .pf-album-img{
    width:calc(100% - 24px)!important;height:auto!important;margin:0 12px!important;
    border-radius:12px!important;object-fit:cover!important;display:block!important;
  }
  html body .pf .pf-gx-arrow{display:none!important}
  html body .pf .pf-lightbox-caption{display:none!important}
  html body .pf .pf-lightbox-figure{padding:0!important;align-items:stretch!important}
  html body .pf .pf-lightbox-figure>.pf-album-m{margin:0!important}
}

@media (max-width:899px){
  html body .pf .pf-album-head{padding-top:56px!important}
}

@media (max-width:899px){
  html body .pf .pf-brands-statcell-inner .pf-brands-stat-num{display:block!important;line-height:1!important;margin:0 0 3px!important}
}
`;
var s=document.getElementById('m4');
if(s)s.remove();
s=document.createElement('style');s.id='m4';s.textContent=CSS;document.head.appendChild(s);
try{
/* main-4.js — phone behaviour for the Latest Projects carousel.
   Desktop is untouched: everything here returns early at 900px and wider.
   1. the carousel shows the card it already treats as current (z-index 3) and
      hides the rest, so the phone gets one full-width card;
   2. a finger swipe moves to the next or previous card;
   3. the autoplay is stopped for good, as agreed for the phone. */
(function () {
  'use strict';
  var MQ = window.matchMedia('(max-width: 899px)');

  function carousel() {
    return document.querySelector('#work .pf-cav');
  }

  function mark() {
    var cav = carousel();
    if (!cav) return false;
    var vp = cav.querySelector('.pf-cav-vp');
    if (!vp) return false;
    var slots = vp.querySelectorAll('.pf-cav-slot');
    if (!slots.length) return false;
    var best = null, bestZ = -1;
    for (var i = 0; i < slots.length; i++) {
      var z = parseInt(slots[i].style.zIndex, 10);
      if (isNaN(z)) z = 0;
      if (z > bestZ) { bestZ = z; best = slots[i]; }
    }
    for (var j = 0; j < slots.length; j++) {
      slots[j].classList.toggle('m4-on', slots[j] === best);
    }
    return true;
  }

  function stopAuto(cav) {
    if (!cav || cav.dataset.m4auto) return;
    cav.dataset.m4auto = '1';
    try {
      cav.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    } catch (e) {
      var ev = document.createEvent('Event');
      ev.initEvent('pointerdown', true, true);
      cav.dispatchEvent(ev);
    }
  }

  function swipe(cav) {
    if (cav.dataset.m4swipe) return;
    cav.dataset.m4swipe = '1';
    var x0 = 0, y0 = 0, t0 = 0;
    cav.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now();
    }, { passive: true });
    cav.addEventListener('touchend', function (e) {
      var t = e.changedTouches && e.changedTouches[0];
      if (!t) return;
      var dx = t.clientX - x0, dy = t.clientY - y0, dt = Date.now() - t0;
      if (Math.abs(dx) < 42 || Math.abs(dx) < Math.abs(dy) || dt > 900) return;
      var btn = cav.querySelector(dx < 0 ? '.pf-cav-next' : '.pf-cav-prev');
      if (btn) { btn.click(); }
    }, { passive: true });
  }

  function watch() {
    var cav = carousel();
    if (!cav) return false;
    var vp = cav.querySelector('.pf-cav-vp');
    if (!vp) return false;
    if (!MQ.matches) return true;
    stopAuto(cav);
    swipe(cav);
    mark();
    if (!vp.dataset.m4obs) {
      vp.dataset.m4obs = '1';
      if (window.MutationObserver) {
        new MutationObserver(function () { mark(); })
          .observe(vp, { attributes: true, attributeFilter: ['style'], subtree: true });
      }
      Array.prototype.forEach.call(vp.querySelectorAll('.pf-cav-slot'), function (s) {
        if (window.MutationObserver) {
          new MutationObserver(function () { mark(); }).observe(s, { attributes: true, attributeFilter: ['style'] });
        }
      });
    }
    return true;
  }

  function boot() {
    var n = 0;
    var iv = setInterval(function () {
      if (watch() || ++n > 80) clearInterval(iv);
    }, 250);
    if (MQ.addEventListener) MQ.addEventListener('change', function () { if (MQ.matches) watch(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

}catch(e){}
window.dispatchEvent(new Event('resize'));
})();

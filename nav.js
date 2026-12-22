/* Portfolio nav + hero wiring (preview build) */
(function(){
  var ICON={
    layers:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 3 3 7.5l9 4.5 9-4.5L12 3Z"/><path d="M3 12.2 12 16.7l9-4.5"/><path d="M3 16.7 12 21.2l9-4.5"/></svg>',
    mega:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M4 10v4a1 1 0 0 0 1 1h2l6 4V5L7 9H5a1 1 0 0 0-1 1Z"/><path d="M17 9.5a4 4 0 0 1 0 5"/></svg>',
    cube:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 2.8 20.5 7v10L12 21.2 3.5 17V7L12 2.8Z"/><path d="M3.5 7 12 11.4 20.5 7M12 11.4v9.8"/></svg>',
    image:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="8.7" cy="9.7" r="1.4"/><path d="m4.5 17 4.8-4.4 3.3 2.9 3-2.6 4 3.7"/></svg>',
    tag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M20.2 12.6 12.7 20a1.8 1.8 0 0 1-2.5 0L3.8 13.6a1.8 1.8 0 0 1-.5-1.3l.2-6.1a1.8 1.8 0 0 1 1.7-1.7l6.1-.2a1.8 1.8 0 0 1 1.3.5l6.4 6.4a1.8 1.8 0 0 1 0 2.5Z"/><circle cx="8.4" cy="8.4" r="1.3"/></svg>'
  };
  var CHIP=[['All','layers','All'],['Advertising','mega','Advertising Campaigns'],['3D & CGI','cube','3D & CGI'],['Photo Manipulation','image','Photo Manipulation'],['Branding','tag','Branding']];

  function buildNav(top){
    if(top.querySelector('.pf-nav')) return;
    var nav=document.createElement('nav');
    nav.className='pf-nav'; nav.setAttribute('aria-label','Sections');
    [['Home','#hero'],['Work','#work'],['Services','#services'],['Process','#process'],['About','#about'],['FAQ','#faq'],['Contact','#contact']].forEach(function(it){
      var a=document.createElement('a'); a.className='pf-nav-link'; a.href=it[1]; a.textContent=it[0]; nav.appendChild(a);
    });
    var cv=document.createElement('a'); cv.className='pf-nav-cv'; cv.href='./Hossam_Ali_CV.pdf'; cv.setAttribute('download','Hossam_Ali_CV.pdf');
    cv.className='pf-nav-cv pf-nav-talk'; cv.href='#contact'; cv.removeAttribute('download');
    cv.innerHTML='<span>Let\'s Talk</span><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 18 18 6M9 6h9v9"/></svg>';
    nav.appendChild(cv); top.appendChild(nav);
    var t=document.createElement('button'); t.className='pf-nav-toggle'; t.type='button'; t.setAttribute('aria-label','Menu'); t.setAttribute('aria-expanded','false');
    t.innerHTML='<span></span><span></span>';
    t.addEventListener('click',function(){ var o=top.classList.toggle('pf-nav-open'); t.setAttribute('aria-expanded',o?'true':'false'); });
    top.appendChild(t);
    nav.addEventListener('click',function(e){ if(e.target.closest('a')){ top.classList.remove('pf-nav-open'); t.setAttribute('aria-expanded','false'); } });
  }
  function tagTop(){
    var bar=document.querySelector('.pf-topbar');
    if(bar&&!document.getElementById('top')){bar.id='top';}
  }
  function tagIds(){
    var hero=document.querySelector('.pf-hero'); if(hero&&!hero.id) hero.id='hero';
    var secs=[].slice.call(document.querySelectorAll('.pf > *'));
    [['services','Skills & Tools'],['process','Creative process'],['about','The person behind the pixels'],['faq','Questions, answered']].forEach(function(p){
      if(document.getElementById(p[0])) return;
      for(var i=0;i<secs.length;i++){ if((secs[i].textContent||'').slice(0,400).indexOf(p[1])>-1){ secs[i].id=p[0]; return; } }
    });
  }
  function heroBits(){
    var hero=document.querySelector('.pf-hero'); if(!hero) return;
    var acts=hero.querySelector('.pf-hero-actions');
    if(acts){
      var b=acts.querySelector('.pf-btn-primary:not([href])'); if(b&&b.textContent.trim()!=='Explore My Work') b.textContent='Explore My Work';
      var a=acts.querySelector('a.pf-btn-primary'); if(a&&a.textContent.trim()!=="Let's Talk") a.textContent="Let's Talk";
    }
    // phone hero: no avatar pager at all (no arrows, no dots); the avatar is a single static image
    var chips=[].slice.call(hero.querySelectorAll('.pf-picker-chip'));
    chips.forEach(function(ch,i){
      var m=CHIP[i]; if(!m) return;
      if(ch.getAttribute('data-herochip')!==m[0]){
        ch.setAttribute('data-herochip',m[0]);
        ch.setAttribute('data-filter-key',m[2]);
        ch.innerHTML=ICON[m[1]]+'<span>'+m[0]+'</span>';
        if(m[2]!==m[0] && m[2]!=='All'){
          ch.addEventListener('click',function(e){
            e.stopPropagation(); e.preventDefault();
            var wf=[].slice.call(document.querySelectorAll('#work .pf-filter-chip')).filter(function(x){return x.textContent.trim()===m[2];})[0];
            if(wf) wf.click();
            var w=document.getElementById('work'); if(w) w.scrollIntoView({block:'start'});
          },true);
        }
      }
      if(ch.classList.contains('pf-chip-on')||ch.getAttribute('aria-pressed')==='true') ch.classList.add('pf-hero-chip-on');
    });
    var first=chips[0]; if(first) first.classList.add('pf-hero-chip-on');
  }

  function kickerBreak(){
    var k=document.querySelector('.pf-hero .pf-kicker'); if(!k) return;
    var t=(k.textContent||'').replace(/\s+/g,' ').trim();
    if(/^SENIOR GRAPHIC DESIGNER/i.test(t)&&k.getAttribute('data-kb')!=='1'){
      k.innerHTML='SENIOR GRAPHIC DESIGNER &amp; <br>VISUAL ARTIST';
      k.setAttribute('data-kb','1');
    }
  }
  function splitEm(){
    var em=document.querySelector('.pf-hero .pf-display em');
    if(!em||em.getAttribute('data-split')==='1') return;
    var t=em.textContent.replace(/\s+/g,' ').trim();
    var i=t.indexOf('impossible');
    if(i<0) return;
    em.innerHTML='<span>'+t.slice(0,i).trim()+'</span> <span>'+t.slice(i)+'</span>';
    em.setAttribute('data-split','1');
  }

  function swash(){
    var qa=document.querySelector('.pf-hero .pf-qa');
    if(!qa||qa.querySelector('.pf-swash-box')) return;
    var box=document.createElement('div'); box.className='pf-swash-box';
    var img=document.createElement('img');
    img.className='pf-swash'; img.src='./assets/swash-stroke.webp'; img.alt=''; img.setAttribute('aria-hidden','true'); img.decoding='async';
    box.appendChild(img); qa.appendChild(box);
  }

  function placeSwash(){
    /* the swash box sits in flow right under the headline, so it can never strike through
       the glyphs. Size and right-align it to the last line, not to the whole block. */
    var qa=document.querySelector('.pf-hero .pf-qa');
    var box=qa&&qa.querySelector('.pf-swash-box'), em=qa&&qa.querySelector('.pf-display em');
    if(!box||!em) return;
    var qaR=qa.getBoundingClientRect(), emR=em.getBoundingClientRect();
    if(!qaR.width||!emR.width) return;
    var mob=window.innerWidth<900;
    var all=document.querySelectorAll('.pf-hero .pf-swash');
    for(var q=0;q<all.length;q++){ if(!all[q].closest('.pf-swash-box')) all[q].style.setProperty('display',mob?'none':'block','important'); }
    if(mob){
      box.style.setProperty('width',Math.round(emR.width*0.30)+'px','important');
      box.style.setProperty('right','0','important');
      box.style.setProperty('left','auto','important');
      box.style.setProperty('bottom',Math.round(-qaR.height*0.055)+'px','important');
      box.style.setProperty('top','auto','important');
    } else {
      /* desktop: sit under the last line, right-aligned to its right end */
      /* measure the word "ignore." itself, not the whole line */
      var last=null;
      var tw=document.createTreeWalker(em, NodeFilter.SHOW_TEXT, null, false), n=null, tn=null;
      while((n=tw.nextNode())){ if(n.nodeValue&&n.nodeValue.replace(/\s+/g,'')) tn=n; }
      if(tn){
        var txt=tn.nodeValue, ix=txt.toLowerCase().lastIndexOf('ignore');
        if(ix>-1){
          var wr=document.createRange();
          wr.setStart(tn,ix); wr.setEnd(tn,Math.min(txt.length,ix+7));
          var wrr=[].slice.call(wr.getClientRects()).filter(function(x){return x.width>2;});
          if(wrr.length) last=wrr[wrr.length-1];
        }
      }
      if(!last){
        var rng=document.createRange(); rng.selectNodeContents(em);
        var rcs=[].slice.call(rng.getClientRects()).filter(function(x){return x.width>2;});
        last=rcs.length?rcs[rcs.length-1]:emR;
      }
      var pfEl=document.querySelector('.pf');
      var zm=parseFloat(getComputedStyle(pfEl).zoom)||1;
      var bw=Math.round(last.width*1.12/zm);
      box.style.setProperty('width',bw+'px','important');
      box.style.setProperty('margin-left',Math.round((last.right-qaR.left)/zm-bw)+'px','important');
      box.style.setProperty('margin-right','0','important');
    }
    var bi=box.querySelector('img');
    if(bi&&mob){
      ['top','left','transform','margin-top','margin-left'].forEach(function(k){ bi.style.setProperty(k,'auto','important'); });
      bi.style.setProperty('transform','none','important');
      bi.style.setProperty('position','static','important');
      bi.style.setProperty('width','100%','important');
      bi.style.setProperty('height','auto','important');
    }
    if(mob){ box.style.setProperty('margin-right',Math.max(0,((qaR.right-emR.right)/qaR.width)*100)+'%','important'); }
  }

  /* the page is rendered inside a zoomed wrapper, so 100vw is not the viewport.
     measure the zoom and size the hero in its own units, then correct the left edge. */
  function bleed(){
    var hero=document.querySelector('.pf-hero'), pf=document.querySelector('.pf');
    if(!hero||!pf) return;
    if(window.innerWidth<900){
      hero.style.width='';hero.style.marginLeft='';hero.style.marginRight='';
      var zm=parseFloat(getComputedStyle(pf).zoom)||1;
      if(Math.abs(zm-1)>0.001) document.documentElement.style.setProperty('--pfz','1'); else document.documentElement.style.removeProperty('--pfz');
      return;
    }
    var z=parseFloat(getComputedStyle(pf).zoom)||1;
    if(Math.abs(z-1)>0.001) document.documentElement.style.setProperty('--pfz','1'); else document.documentElement.style.removeProperty('--pfz');
    if(!hero.dataset.bl){hero.dataset.bl='1';hero.style.marginLeft='0px';hero.style.marginRight='0px';}
    hero.style.width=(window.innerWidth/z)+'px';
    var r=hero.getBoundingClientRect();
    if(Math.abs(r.left)>0.5){hero.style.marginLeft=((parseFloat(hero.style.marginLeft)||0)-r.left/z)+'px';}
  }
  function scroller(){
    var e=document.querySelector('.pf-hero');
    while(e&&e!==document.body){var cs=getComputedStyle(e);if(/(auto|scroll)/.test(cs.overflowY)&&e.scrollHeight>e.clientHeight+4)return e;e=e.parentElement;}
    return null;
  }
  var ACTIVE=['hero','work','services','process','about','faq','contact'];
  function setActive(id){
    var links=document.querySelectorAll('.pf-nav-link');
    for(var i=0;i<links.length;i++){links[i].classList.toggle('is-active',links[i].getAttribute('href')==='#'+id);}
  }
  function followScroll(){
    var sc=scroller(), h=sc?sc.clientHeight:window.innerHeight;
    var top=sc?sc.getBoundingClientRect().top:0;
    var st=sc?sc.scrollTop:(window.pageYOffset||document.documentElement.scrollTop||0);
    var line=st+h*0.28, cur=ACTIVE[0], best=-1e9;
    /* measure each section inside the scroller's own content, so a sticky header at the
       viewport top cannot win the comparison for the whole page */
    for(var i=0;i<ACTIVE.length;i++){
      /* the hero carries the id now, so Home measures the hero itself */
      var el=document.getElementById(ACTIVE[i]);
      if(!el) continue;
      var t=el.getBoundingClientRect().top-top+st;
      if(t<=line && t>best){ best=t; cur=ACTIVE[i]; }
    }
    setActive(cur);
  }
  var raf=0;
  function onScroll(){ if(raf) return; raf=requestAnimationFrame(function(){ raf=0; followScroll(); }); }
  if(!window.__pfDotBound){
    window.__pfDotBound=1;
    window.addEventListener('scroll',onScroll,true);
    window.addEventListener('resize',onScroll);
    document.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('.pf-nav-link');
      if(a&&a.getAttribute('href')&&a.getAttribute('href').charAt(0)==='#'){ setActive(a.getAttribute('href').slice(1)); }
    },true);
  }

  /* the FAQ accordion changes the page height, so the active link is measured
     again after every toggle and whenever that section resizes. Without this
     an expanded answer could leave the nav pointing at the section above it. */
  function spyAfterLayout(){
    var faq=document.getElementById('faq');
    if(!faq||faq.dataset.pfSpy==='1') return;
    faq.dataset.pfSpy='1';
    document.addEventListener('click',function(e){
      if(e.target.closest&&e.target.closest('.pf-faq-q')){
        setTimeout(followScroll,60); setTimeout(followScroll,320); setTimeout(followScroll,700);
      }
    },true);
    if(window.ResizeObserver){ new ResizeObserver(function(){ followScroll(); }).observe(faq); }
  }

  /* hash jumps land before the app has settled, so re-apply the position once it has */
  function snapToHash(){
    var h=(location.hash||'').slice(1); if(!h) return;
    var el=document.getElementById(h); if(!el) return;
    var sc=scroller(); if(!sc) return;
    var rootEl=document.getElementById('root');
    var pad=parseFloat(getComputedStyle(rootEl).scrollPaddingTop)||0;
    var d=el.getBoundingClientRect().top-pad;
    if(Math.abs(d)>1) sc.scrollTop+=d;
  }
  window.addEventListener('load',function(){ setTimeout(snapToHash,250); });
  setTimeout(snapToHash,1500);
  setTimeout(snapToHash,3000);

  /* ---- brands section: his mock's text layout, marquee left alone ---- */
  function brands(){
    var sec=document.getElementById('brands');
    if(!sec||sec.dataset.pfTop) return;
    var head=sec.querySelector('.file-group-head');
    var statWrap=sec.querySelector('.pf-reveal');
    var marquee=sec.querySelector('.pf-brandmarquee');
    if(!head||!statWrap||!marquee||!marquee.parentNode) return;
    var label=head.querySelector('.file-group-label');
    var h2=head.querySelector('.file-group-heading');
    if(!label||!h2) return;
    var top=document.createElement('div'); top.className='pf-brands-top';
    var lock=document.createElement('div'); lock.className='pf-brands-lockup';
    var stat=document.createElement('div'); stat.className='pf-brands-statcell';
    var para=document.createElement('p'); para.className='pf-brands-para';
    para.textContent="I've had the opportunity to collaborate with global and regional brands across different industries.";
    stat.appendChild(statWrap);
    top.appendChild(lock); top.appendChild(stat); top.appendChild(para);
    marquee.parentNode.insertBefore(top, marquee);
    h2.innerHTML='Trusted by<br>Leading <em class="pf-brands-accent">Brands.</em>';
    lock.appendChild(label); lock.appendChild(h2);
    if(head.parentNode) head.parentNode.removeChild(head);
    statWrap.className='pf-brands-statcell-inner';
    var statnum=statWrap.querySelector('.pf-statnum');
    if(statnum){
      for(var n=statnum.nextSibling;n;n=n.nextSibling){ if(n.nodeType===3&&n.textContent.trim()){ n.textContent=' brands & counting.'; break; } }
    }
    if(!sec.querySelector('.pf-brands-note')){
      var note=document.createElement('p'); note.className='pf-brands-note';
      note.innerHTML='<span>A SELECTION OF BRANDS I\'VE WORKED WITH.</span>';
      if(marquee.parentNode) marquee.parentNode.insertBefore(note, marquee.nextSibling);
    }
    sec.dataset.pfTop='1';
  }

  function heroPager(){
    return; // phone avatar pager removed on request
    if(window.innerWidth>=900) return;
    var d=document.querySelector('.pf-hero .pf-dots-new');
    if(!d||!d.parentNode||d.parentNode.classList.contains('pf-pager')) return;
    var wrap=document.createElement('div'); wrap.className='pf-pager';
    var prev=document.createElement('button'); prev.type='button'; prev.className='pf-pager-arrow'; prev.setAttribute('aria-label','Previous pose');
    prev.textContent='\u2039';
    var next=document.createElement('button'); next.type='button'; next.className='pf-pager-arrow'; next.setAttribute('aria-label','Next pose');
    next.textContent='\u203A';
    d.parentNode.insertBefore(wrap,d);
    wrap.appendChild(prev); wrap.appendChild(d); wrap.appendChild(next);
    function sync(){
      var imgs=[].slice.call(document.querySelectorAll('.pf-avatar-idle .pf-avatar-img'));
      var on=imgs.findIndex(function(i){return i.classList.contains('pf-pose-on');});
      var dots=[].slice.call(d.children);
      dots.forEach(function(x,i){ x.classList.toggle('on', i===Math.max(0,on)); });
    }
    function tap(){
      var btn=document.querySelector('.pf-avatar-tilt');
      if(btn) btn.click();
      setTimeout(sync,60); setTimeout(sync,260);
    }
    prev.addEventListener('click',function(e){ e.stopPropagation(); tap(); });
    next.addEventListener('click',function(e){ e.stopPropagation(); tap(); });
    sync();
    setInterval(sync,700);
  }
  function brandsPager(){
    var mq=document.querySelector('.pf-brandmarquee');
    if(!mq||!mq.parentNode||document.querySelector('.pf-brandspager')) return;
    var wrap=document.createElement('div'); wrap.className='pf-brandspager';
    var prev=document.createElement('button'); prev.type='button'; prev.className='pf-bpager-btn'; prev.setAttribute('aria-label','Previous brands');
    prev.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var next=document.createElement('button'); next.type='button'; next.className='pf-bpager-btn'; next.setAttribute('aria-label','Next brands');
    next.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var cnt=document.createElement('span'); cnt.className='pf-bpager-count'; cnt.innerHTML='<b>01</b> / 50+';
    wrap.appendChild(prev); wrap.appendChild(cnt); wrap.appendChild(next);
    var foot=document.createElement('div'); foot.className='pf-brands-foot';
    var note=mq.parentNode.querySelector('.pf-brands-note');
    if(note&&note.parentNode){ note.parentNode.insertBefore(foot, note); foot.appendChild(wrap); foot.appendChild(note); }
    else { mq.parentNode.insertBefore(wrap, mq.nextSibling); }
    var tracks=[].slice.call(document.querySelectorAll('.pf-brandtrack'));
    var TOTAL=50, idx=1, last=1;
    function step(){
      var c=document.querySelector('.pf-brandmarquee .pf-brandcell');
      if(!c) return 128;
      var tr=tracks[0];
      var g=tr?(parseFloat(getComputedStyle(tr).columnGap)||parseFloat(getComputedStyle(tr).gap)||0):0;
      return Math.round(c.getBoundingClientRect().width+g)||128;
    }
    function setCount(n){ if(n===last) return; last=n; cnt.innerHTML='<b>'+('0'+n).slice(-2)+'</b> / 50+'; }
    function shift(d){
      idx=Math.min(TOTAL,Math.max(1,idx+d));
      var x=-(idx-1)*step();
      for(var i=0;i<tracks.length;i++){ tracks[i].style.animation='none'; tracks[i].style.marginLeft=x+'px'; }
      last=0; setCount(idx);
    }
    prev.addEventListener('click',function(){ shift(-1); });
    next.addEventListener('click',function(){ shift(1); });
  }
  function workHead(){
    var h=document.querySelector('#work .file-group-heading');
    if(!h||h.getAttribute('data-pfwh')==='1') return;
    var t=(h.textContent||'').replace(/\s+/g,' ').trim();
    if(/^Latest Projects$/i.test(t)){ h.innerHTML='Latest <em>Projects</em>'; h.setAttribute('data-pfwh','1'); }
  }
  /* Selected Work: its own section, editorial cards from his mock */
  function selectedWork(){
    var grid=document.querySelector('.pf-work-grid');
    if(!grid) return;

    if(!document.querySelector('.pf-selected-work')){
      var old=grid.closest('section');
      var wrap=document.createElement('div'); wrap.className='pf-work-anchor';
      var sel=document.createElement('section'); sel.className='file-group pf-selected-work';
      var head=document.createElement('hgroup'); head.className='file-group-head';
      var lab=document.createElement('p'); lab.className='file-group-label'; lab.textContent='Portfolio';
      var h2=document.createElement('h2'); h2.className='file-group-heading'; h2.innerHTML='Selected <em>Work</em>';
      var intro=document.createElement('p'); intro.className='pf-work-intro';
      intro.textContent='A curated selection of standout projects that showcase strategy, design, and visual storytelling.';
      head.appendChild(lab); head.appendChild(h2); head.appendChild(intro);
      sel.appendChild(head);
      grid.parentNode.removeChild(grid);
      sel.appendChild(grid);
      wrap.appendChild(sel);
      var host=(old&&old.closest('.pf-work-anchor'))||old;
      if(host&&host.parentNode) host.parentNode.insertBefore(wrap, host.nextSibling);
      else document.querySelector('.pf').appendChild(wrap);
    }

    /* ---- Dec 22 2026: two content changes, made before anything counts the
       collection. Dreem and Dreem Fit are separate cards now, and Care joins
       the Cavilo cards. The compiled build only knows the projects it shipped
       with, so a new card forwards its click to the project that holds its
       work: the Dreem set for the two Dreem cards, the Cavilo gallery for Care. */
    function cardNamed(re){
      var found=null;
      [].slice.call(grid.querySelectorAll('.pf-work-card')).forEach(function(c){
        var n=c.querySelector('.pf-work-name');
        if(n&&re.test(n.textContent.replace(/\s+/g,' ').trim())) found=c;
      });
      return found;
    }
    function newCard(src,opt){
      var b=src.cloneNode(true);
      b.removeAttribute('data-pfcard');
      b.setAttribute('aria-label','Open '+opt.name+' project');
      var nm=b.querySelector('.pf-work-name'); if(nm) nm.textContent=opt.name;
      var tg=b.querySelector('.pf-work-tag'); if(tg&&opt.tag) tg.textContent=opt.tag;
      var ds=b.querySelector('.pf-work-desc'); if(ds&&opt.desc) ds.textContent=opt.desc;
      var im=b.querySelector('img');
      if(im&&opt.img){ im.removeAttribute('srcset'); im.setAttribute('src',opt.img); im.setAttribute('loading','lazy'); }
      if(im&&opt.alt) im.setAttribute('alt',opt.alt);
      var vw=b.querySelector('.pf-work-view'); if(vw) vw.textContent='View Project \u2197';
      var open=('open' in opt)?opt.open:src;
      if(open) b.addEventListener('click',function(e){ e.preventDefault(); e.stopPropagation(); open.click(); });
      var wrap=document.createElement('div');
      wrap.className='pf-reveal pf-in';
      wrap.style.transitionDelay='0ms';
      wrap.appendChild(b);
      return wrap;
    }

    /* Dreem and Dreem Fit are two projects in the data, each with its own
       gallery of its own brand's images. The cards only need the artwork from
       his Drive folders and the campaign line. */
    function dressDreemCard(name,img,desc,alt){
      var c=cardNamed(new RegExp('^'+name+'$'));
      if(!c) return null;
      var im=c.querySelector('img');
      if(im){ im.removeAttribute('srcset'); im.setAttribute('src',img); im.setAttribute('loading','lazy'); im.setAttribute('alt',alt); }
      var ds=c.querySelector('.pf-work-desc'); if(ds) ds.textContent=desc;
      c.setAttribute('aria-label','Open '+name+' project');
      return c;
    }
    dressDreemCard('Dreem','./assets/dreem-post9.webp','Pancake mix campaign','Dreem pancake mix campaign visual');
    dressDreemCard('Dreem Fit','./assets/dreemfit-photo3.webp','Fit pancake mix campaign','Dreem Fit pancake mix campaign visual');
dressDreemCard('Care','./assets/care-p10.webp','Body care campaign, Cavilo','Care body care campaign visual');

    /* page one in the order he set: Pura Dor, Sleek, Care / Dreem, Wonder,
       Ahlawy Dueto. Everything else keeps the order it already had. */
    (function(){
      var want=['Pura Dor','Sleek','Care','Dreem','Wonder','Ahlawy Dueto'];
      var nameOf=function(w){ var n=w.querySelector('.pf-work-name'); return n?n.textContent.replace(/\s+/g,' ').trim():''; };
      var cells=[].slice.call(grid.children);
      var first=[], rest=[];
      cells.forEach(function(w){ var nm=nameOf(w); if(want.indexOf(nm)>-1) first.push({nm:nm,w:w}); else rest.push(w); });
      if(first.length!==want.length) return;
      first.sort(function(a,b){ return want.indexOf(a.nm)-want.indexOf(b.nm); });
      first.map(function(o){ return o.w; }).concat(rest).forEach(function(w){ grid.appendChild(w); });
    })();

    var cards=[].slice.call(grid.querySelectorAll('.pf-work-card'));
    /* Dec 22 2026: he took Matrix Cola out of the collection, so the grid holds
       twelve projects and the third page disappears with it. The card's reveal
       wrapper goes too, or an empty grid cell would keep its slot. */
    cards=cards.filter(function(c){
      var nm=c.querySelector('.pf-work-name');
      if(!nm||!/^matrix\s*cola$/i.test(nm.textContent.replace(/\s+/g,' ').trim())) return true;
      var wrap=c.closest('.pf-reveal')||c;
      if(wrap.parentNode) wrap.parentNode.removeChild(wrap);
      return false;
    });
    for(var i=0;i<cards.length;i++){
      var c=cards[i];
      var iw=c.querySelector('.pf-work-imgwrap');
      var nm=c.querySelector('.pf-work-name');
      if(iw&&nm&&nm.parentNode!==iw){
        if(!iw.querySelector('.pf-shade')){
          var sh=document.createElement('span'); sh.className='pf-shade'; iw.appendChild(sh);
        }
        iw.appendChild(nm);
      }
      c.setAttribute('data-pfcard','1');
    }

    /* six at a time, paged in place: the section keeps its one screen, the cards swap
       where they stand, and the sets wrap so there is always another one to show */
    var perPage=6;
    var oldBtn=document.querySelector('.pf-load-more');
    if(oldBtn) oldBtn.parentNode.removeChild(oldBtn);
    var gridHost=grid.parentNode;
    var prevBtn=document.querySelector('.pf-sw-prev'), nextBtn=document.querySelector('.pf-sw-next');
    function makeArrow(cls,label,path,insert,ref){
      var b=document.createElement('button');
      b.type='button'; b.className='pf-cav-btn '+cls; b.setAttribute('aria-label',label);
      b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>';
      insert.insertBefore(b,ref);
      return b;
    }
    if(!prevBtn) prevBtn=makeArrow('pf-sw-prev','Previous projects','M15 5l-7 7 7 7',gridHost,grid);
    if(!nextBtn) nextBtn=makeArrow('pf-sw-next','Next projects','M9 5l7 7-7 7',gridHost,grid.nextSibling);
    var swDots=document.querySelector('.pf-sw-dots');
    if(!swDots){ swDots=document.createElement('div'); swDots.className='pf-sw-dots'; gridHost.appendChild(swDots); }
    function buildDots(){
      var n=nextBtn.__pfpages||1;
      if(swDots.childNodes.length!==n){
        swDots.innerHTML='';
        for(var i=0;i<n;i++){
          (function(ix){
            var d=document.createElement('button');
            d.type='button'; d.className='pf-sw-dot';
            d.textContent=(ix+1<10?'0':'')+(ix+1);
            d.setAttribute('aria-label','Projects, page '+(ix+1)+' of '+n);
            d.addEventListener('click',function(){ nextBtn.__pfpage=ix; paint(); });
            swDots.appendChild(d);
          })(i);
        }
      }
      var cur=nextBtn.__pfpage||0;
      for(var i=0;i<swDots.childNodes.length;i++){ swDots.childNodes[i].classList.toggle('on', i===cur); }
    }
    function cellsOf(){ var o=[]; for(var k=0;k<cards.length;k++){ o.push(cards[k].closest('.pf-reveal')||cards[k]); } return o; }
    function applyPage(){
      /* the original grid: six projects at a time, in order, the last page shows
         only what is left - no project is ever shown on two pages */
      var start=(nextBtn.__pfpage||0)*perPage;
      var pages=Math.max(1,Math.ceil(cards.length/perPage));
      if(start>=cards.length) start=Math.max(0,(pages-1)*perPage);
      for(var k=0;k<cards.length;k++){
        var vis=(k>=start && k<start+perPage);
        cards[k].classList.toggle('pf-card-hidden',!vis);
        if(vis){ var rv=cards[k].closest('.pf-reveal'); if(rv) rv.classList.add('pf-in'); }
      }
      /* a short last page must not collapse the section: the grid keeps the
         height of a full two-row page, measured once from the real cards */
      if(!grid.__pfMinH){
        var rr=getComputedStyle(grid).gridTemplateRows.split(' ').map(parseFloat).filter(function(v){return v>0;});
        var gap=parseFloat(getComputedStyle(grid).rowGap)||0;
        if(rr.length){ grid.__pfMinH=Math.round(rr[0]*2+gap); grid.style.minHeight=grid.__pfMinH+'px'; }
      }
      buildDots();
    }
    function placeArrows(){
      if(!prevBtn||!nextBtn) return;
      if(window.matchMedia('(max-width:899px)').matches) return;
      /* rects come back in screen pixels, already multiplied by the artboard zoom,
         while top on these buttons is written in artboard pixels: divide the
         measurement back out or everything sits high on any width below 1920 */
      var pfEl=document.querySelector('.pf');
      var z=pfEl?(parseFloat(getComputedStyle(pfEl).zoom)||1):1;
      if(!(z>0)) z=1;
      var box=gridHost.getBoundingClientRect(), gr=grid.getBoundingClientRect();
      var mid=(gr.top-box.top+gr.height/2)/z;
      prevBtn.style.top=Math.round(mid)+'px';
      nextBtn.style.top=Math.round(mid)+'px';
      if(swDots) swDots.style.top=Math.round((gr.bottom-box.top+12)/z)+'px';
    }
    /* below the desktop artboard the circles do not fit in the gutter, so the same
       two buttons and the numbered indicator become one control row under the grid */
    function layoutNav(){
      /* this build can run many times on the page's own timers, so work from what is
         in the document rather than a variable: reuse the row that holds the buttons
         and throw away any empty leftovers from an earlier pass */
      var narrow=window.matchMedia('(max-width:899px)').matches;
      var mine=null;
      [].slice.call(document.querySelectorAll('.pf-sw-nav')).forEach(function(r){
        if(r.contains(prevBtn)||r.contains(nextBtn)){ mine=r; }
        else if(r.parentNode){ r.parentNode.removeChild(r); }
      });
      if(narrow){
        if(!mine){ mine=document.createElement('div'); mine.className='pf-sw-nav'; }
        if(prevBtn.parentNode!==mine){
          mine.appendChild(prevBtn); if(swDots) mine.appendChild(swDots); mine.appendChild(nextBtn);
        }
        if(mine.parentNode!==gridHost) gridHost.appendChild(mine);
      } else if(mine && mine.parentNode){
        gridHost.insertBefore(prevBtn,grid);
        gridHost.insertBefore(nextBtn,grid.nextSibling);
        if(swDots) gridHost.appendChild(swDots);
        mine.parentNode.removeChild(mine);
        placeArrows();
      }
    }
    function paint(instant){
      var wrap=cellsOf();
      var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if(instant||reduce){
        applyPage();
        for(var i=0;i<wrap.length;i++){ wrap[i].style.transition=''; wrap[i].style.transitionDelay=''; wrap[i].style.opacity=''; wrap[i].style.transform=''; }
        return;
      }
      var cur=[];
      for(var k=0;k<cards.length;k++){ if(!cards[k].classList.contains('pf-card-hidden')) cur.push(wrap[k]); }
      cur.forEach(function(el,i){
        el.style.transition='opacity .11s ease, transform .11s ease';
        el.style.transitionDelay=(i*18)+'ms';
        el.style.opacity='0';
        el.style.transform='translateY(-8px)';
      });
      setTimeout(function(){
        applyPage();
        var nxt=[];
        for(var k=0;k<cards.length;k++){ if(!cards[k].classList.contains('pf-card-hidden')) nxt.push(wrap[k]); }
        nxt.forEach(function(el){
          el.style.transition='none'; el.style.transitionDelay='0ms';
          el.style.opacity='0'; el.style.transform='translateY(14px)';
        });
        void grid.offsetWidth;
        nxt.forEach(function(el,i){
          el.style.transition='opacity .19s cubic-bezier(.2,.7,.2,1), transform .19s cubic-bezier(.2,.7,.2,1)';
          el.style.transitionDelay=(i*22)+'ms';
          el.style.opacity='1';
          el.style.transform='translateY(0)';
        });
        setTimeout(function(){
          nxt.forEach(function(el){ el.style.transition=''; el.style.transitionDelay=''; el.style.opacity=''; el.style.transform=''; });
        },320);
      },200);
    }
    if(!nextBtn.__pfpages){ nextBtn.__pfpages=Math.max(1,Math.ceil(cards.length/perPage)); nextBtn.__pfpage=0; }
    function step(dir){
      var n=nextBtn.__pfpages||1;
      nextBtn.__pfpage=((nextBtn.__pfpage||0)+dir+n)%n;
      paint();
    }
    if(!nextBtn.__pfbound){
      nextBtn.__pfbound=1;
      prevBtn.addEventListener('click',function(){ step(-1); });
      nextBtn.addEventListener('click',function(){ step(1); });
      window.addEventListener('resize',function(){ layoutNav(); placeArrows(); });
    }
    /* the skills blocks carry inline margins from the build, so the one rhythm has to
       be written from script to outrank them */
    function evenSkills(){
      var sec=[].slice.call(document.querySelectorAll('.pf section')).filter(function(s){return s.querySelector('.pf-stats');})[0];
      if(!sec) return;
      sec.style.setProperty('display','flex','important');
      sec.style.setProperty('flex-direction','column','important');
      sec.style.setProperty('gap','28px','important');
      [].slice.call(sec.children).forEach(function(c){ c.style.setProperty('margin','0','important'); });
    }
    evenSkills();
    setTimeout(evenSkills,2500);
    setTimeout(evenSkills,6000);
    window.addEventListener('resize',evenSkills);
    paint(true);
    layoutNav();
    placeArrows();
  }
  function dropGalleryBtn(){
    var btns=[].slice.call(document.querySelectorAll('button,a'));
    for(var i=0;i<btns.length;i++){
      var t=(btns[i].textContent||'').trim();
      if(/^View Cavilo gallery$/i.test(t)){ btns[i].style.display='none'; btns[i].setAttribute('data-pfdropped','1'); }
    }
  }
  function apply(){ selectedWork(); workHead(); dropGalleryBtn(); bleed(); tagTop(); brands(); splitEm(); swash(); placeSwash(); followScroll(); var top=document.querySelector('.pf-topbar'); if(top) buildNav(top); tagIds(); spyAfterLayout(); heroBits(); kickerBreak(); heroPager(); brandsPager(); }
  var tries=0;
  var iv=setInterval(function(){ apply(); if(++tries>40) clearInterval(iv); },350);
  window.addEventListener('resize',function(){ bleed(); placeSwash(); });
  if(document.readyState!=='loading') apply(); else document.addEventListener('DOMContentLoaded',apply);
})();

/* ===== Cavilo featured block: three panels in the DOM (left, centre, right), one image each ===== */
(function(){
  var IMGS=['./assets/opt/sw-care-shower.webp','./assets/opt/sw-care-facial.webp','./assets/opt/sw-pura-cover.webp','./assets/opt/sw-pura-frangi.webp','./assets/sw-sleek.jpg',
            './assets/opt/sw-care-nature.webp','./assets/opt/sw-care-radiance.webp'];
  /* per-image fit: the Sleek lineup must not be trimmed at all (its client block and
     copyright line sit near the edges), so it is contained on a background sampled from
     the artwork instead of being cropped; the rest are within a couple of percent of the
     panel shape and only lose empty studio background at the sides */
  var FIT={'./assets/sw-sleek.jpg':{fit:'contain',bg:'linear-gradient(180deg,#f1f1f1,#d2d2d2)'},
           './assets/opt/sw-pura-frangi.webp':{fit:'cover',pos:'50% 58%'},
           './assets/opt/sw-care-nature.webp':{fit:'contain',bg:'#f6f6f6'},
           './assets/opt/sw-care-radiance.webp':{fit:'contain',bg:'#f7f6f5'}};
  var idx=0, timer=null, built=null, els=null;
  function el(tag,cls,txt){ var e=document.createElement(tag); if(cls) e.className=cls; if(txt!=null) e.textContent=txt; return e; }
  function build(){
    var st=document.querySelector('.pf-work-stage'); if(!st||st.querySelector('.pf-cav')) return;
    var wrap=el('div','pf-cav pf-cav-noanim');
    var clip=el('div','pf-cav-clip');
    var vp=el('div','pf-cav-vp');
    var slots=[];
    for(var i=0;i<IMGS.length;i++){
      var s=el('div','pf-cav-slot');
      var card=el('div','pf-cav-card');
      var im=el('img');
      im.src=IMGS[i]; im.decoding='async';
      if(i===0){ im.alt='Cavilo campaign visual'; } else { im.alt=''; im.setAttribute('aria-hidden','true'); }
      var f=FIT[IMGS[i]];
      if(f){ if(f.fit) im.style.setProperty('object-fit',f.fit,'important');
             if(f.pos) im.style.setProperty('object-position',f.pos,'important');
             if(f.bg) card.style.setProperty('background',f.bg,'important'); }
      card.appendChild(im);
      var refl=el('div','pf-cav-refl');
      var rm=el('img'); rm.src=IMGS[i]; rm.alt=''; rm.setAttribute('aria-hidden','true'); rm.decoding='async';
      if(f){ if(f.fit) rm.style.setProperty('object-fit',f.fit,'important');
             if(f.pos) rm.style.setProperty('object-position',f.pos,'important');
             if(f.bg) refl.style.setProperty('background',f.bg,'important'); }
      refl.appendChild(rm);
      s.appendChild(card); s.appendChild(refl);
      vp.appendChild(s); slots.push(s);
    }
    var dots=el('div','pf-cav-dots');
    IMGS.forEach(function(_,i){ var d=el('button','pf-cav-dot'); d.type='button'; d.setAttribute('aria-label','Panel '+(i+1));
      d.addEventListener('click',function(){ go(i); stopAuto(); }); dots.appendChild(d); });
    var foot=el('div','pf-cav-foot');
    var meta=el('div','pf-cav-meta');
    var nm=el('span','pf-cav-name','Cavilo');
    var lg=el('img','pf-cav-logo'); lg.src='./assets/cavilo-wordmark.png'; lg.alt='Cavilo'; lg.decoding='async';
    var det=el('div','pf-cav-details');
    var cat=el('span','pf-cav-cat','ADVERTISING CAMPAIGNS \u00b7 3D & CGI');
    var tag=el('span','pf-cav-tag','Skincare & body care campaign');
    var view=el('a','pf-cav-view','VIEW CASE STUDY \u2197'); view.href='https://www.behance.net/gallery/255011037/Hossam_Ali_Portfolio_2026'; view.target='_blank'; view.rel='noopener noreferrer';
    det.appendChild(cat); det.appendChild(tag); det.appendChild(view);
    meta.appendChild(nm); meta.appendChild(lg); meta.appendChild(det);
    var prev=el('button','pf-cav-btn pf-cav-prev'), next=el('button','pf-cav-btn pf-cav-next');
    var cnt=el('span','pf-cav-count');
    prev.type='button'; next.type='button'; prev.setAttribute('aria-label','Previous panel'); next.setAttribute('aria-label','Next panel');
    prev.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
    next.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';
    clip.appendChild(vp);
    foot.appendChild(meta);
    wrap.appendChild(clip); wrap.appendChild(dots); wrap.appendChild(foot); wrap.appendChild(prev); wrap.appendChild(next);
    foot.appendChild(cnt);
    cnt.innerHTML='<b>01</b> / '+String(slots.length).padStart(2,'0');
    st.appendChild(wrap); st.classList.add('pf-cav-on');
    built=wrap; els={vp:vp,slots:slots,dots:dots,prev:prev,next:next};
    var geo={off:0,off2:0}, lastW=0;
    /* every panel stays mounted; advancing glides all of them one step along the same path */
    function place(){
      var n=slots.length;
      for(var i=0;i<n;i++){
        var d=i-idx; if(d>n/2) d-=n; if(d<-n/2) d+=n;
        var s=slots[i], X, A, S, O, D;
        /* depth carries the stacking order: the centre sits nearest, so the browser
           always draws it in front of both flankers and nothing can pop over it */
        if(d===0){ X=0; A=0; S=1; O=1; D=0; }
        else if(d===-1){ X=-geo.off; A=46; S=0.86; O=1; D=-240; }
        else if(d===1){ X=geo.off; A=-46; S=0.86; O=1; D=-240; }
        else if(d<0){ X=-geo.off2; A=52; S=0.8; O=(d===-2?0.16:0); D=-460; }
        else { X=geo.off2; A=-52; S=0.8; O=(d===2?0.16:0); D=-460; }
        var tf='translate3d('+X+'px,0,'+D+'px) rotateY('+A+'deg) scale('+S+')';
        var z=(d===0?3:(Math.abs(d)===1?2:1));
        var prev=s.__cavd, jump=(prev!==undefined && Math.abs(d-prev)>1);
        if(jump){
          /* the panel swapped sides: put it there with no travel and fade it back in,
             so nothing ever slides across the fan or lands on top of the centre */
          s.style.transition='none';
          s.style.transform=tf;
          s.style.opacity='0';
          s.style.zIndex=z;
          void s.offsetWidth;
          s.style.transition='';
          (function(node,target){ requestAnimationFrame(function(){ node.style.opacity=target; }); })(s,O);
        } else {
          s.style.transform=tf;
          s.style.opacity=O;
          s.style.zIndex=z;
        }
        s.__cavd=d;
      }
    }
    function size(){
      var phone=window.matchMedia('(max-width:899px)').matches;
      var W=vp.clientWidth, P, H;
      lastW=W;
      if(phone){ P=Math.round(W*0.567); H=Math.round(P*0.805); }
      else { P=Math.round(W*0.615); H=Math.round(P/1.77); }
      wrap.classList.toggle('pf-cav-phone',phone);
      var gap=Math.round(H*0.016), reflH=Math.round(H*0.19);
      vp.style.height=(H+gap+reflH+10)+'px';
      vp.style.setProperty('--pw',P+'px');
      vp.style.setProperty('--ph',H+'px');
      vp.style.setProperty('--cavr',Math.round(P*0.0596)+'px');
      vp.style.setProperty('--cavg',gap+'px');
      var mid=Math.round((W-P)/2);
      for(var i=0;i<slots.length;i++){
        slots[i].style.width=P+'px'; slots[i].style.height=H+'px'; slots[i].style.left=mid+'px';
      }
      geo.off=Math.round(P*(phone?0.42:0.55)); geo.off2=Math.round(P*(phone?0.98:0.86));
      var bs=Math.max(40,Math.round(W*(phone?0.115:0.046)));
      prev.style.setProperty('--bs',bs+'px'); next.style.setProperty('--bs',bs+'px');
      prev.style.top=Math.round(H/2-bs/2)+'px'; next.style.top=Math.round(H/2-bs/2)+'px';
      var edge=Math.round(W*(phone?0.02:0.007));
      prev.style.left=edge+'px'; next.style.right=edge+'px';
      place();
    }
    function render(){
      place();
      if(cnt) cnt.innerHTML='<b>'+String(idx+1).padStart(2,'0')+'</b> / '+String(slots.length).padStart(2,'0');
      var ds=els.dots.querySelectorAll('.pf-cav-dot');
      for(var d=0;d<ds.length;d++) ds[d].classList.toggle('on',d===idx);
    }
    function go(n){ idx=(n+slots.length)%slots.length; render(); }
    /* autoplay runs until the person takes over: any click inside the carousel stops it for good */
    var taken=false, arm=null;
    function stopAuto(){ if(timer){ clearInterval(timer); timer=null; } if(arm){ clearTimeout(arm); arm=null; } }
    prev.addEventListener('click',function(){ taken=true; go(idx-1); stopAuto(); });
    next.addEventListener('click',function(){ taken=true; go(idx+1); stopAuto(); });
    wrap.addEventListener('pointerdown',function(){ taken=true; stopAuto(); });
    wrap.addEventListener('touchstart',function(){ taken=true; stopAuto(); },{passive:true});
    /* Dec 15 2026: nothing starts on page load, so nobody arrives at the hero
       with the carousel already mid-cycle. Dec 22 2026: the moment the section
       is in front of the visitor the panels start moving, then advance every
       three seconds. The arrows work from the first moment and still stop the
       autoplay for good. */
    function restart(force,now){
      if(taken) return;
      /* reduced motion: never start by itself; a visitor can still press play */
      if(!force && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      stopAuto();
      function begin(){
        if(taken) return;
        go(idx+1);
        timer=setInterval(function(){ go(idx+1); },3000);
      }
      /* in view: the show moves straight away with no idle beat first; a resume
         after a hover or a focus visit keeps its short pause on the way out */
      if(now){ begin(); return; }
      arm=setTimeout(function(){ arm=null; begin(); },2000);
    }
    /* the polish layer builds the play/pause control from this API */
    wrap.__cav={ pause:stopAuto, resume:function(){ taken=false; restart(true); },
                 isPlaying:function(){ return !taken&&(!!timer||!!arm); },
                 isTaken:function(){ return taken; } };
    window.addEventListener('resize',size);
    /* the page zoom settles after load, so keep the panels in step with the real width */
    if(window.ResizeObserver){
      var ro=new ResizeObserver(function(){ if(Math.abs(vp.clientWidth-lastW)>1) size(); });
      ro.observe(vp);
    }
    size();
    /* the clock starts when the section first comes into view, not on load */
    (function(){
      var sec=wrap.closest('section')||wrap, armed=false;
      function armAuto(){ if(armed) return; armed=true; restart(false,true); }
      if(!window.IntersectionObserver){ armAuto(); return; }
      var io=new IntersectionObserver(function(es){
        for(var i=0;i<es.length;i++){ if(es[i].isIntersecting){ io.disconnect(); armAuto(); break; } }
      },{threshold:0.25});
      io.observe(sec);
    })();
    [250,700,1500,2600].forEach(function(ms){ setTimeout(function(){ if(Math.abs(vp.clientWidth-lastW)>1) size(); },ms); });
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ wrap.classList.remove('pf-cav-noanim'); }); });
  }
  function brandEager(){
    var imgs=document.querySelectorAll('.pf-brandcell img, .pf-brandrow img');
    for(var i=0;i<imgs.length;i++){ var im=imgs[i];
      if(im.getAttribute('loading')==='lazy') im.setAttribute('loading','eager');
      if(!im.complete){ var src=im.getAttribute('src'); if(src){ im.setAttribute('src',src); } }
    }
  }
  function tick(){ if(built&&!built.isConnected){ built=null; els=null; } build(); }
  var n=0; var iv=setInterval(function(){ tick(); brandEager(); if(++n>40) clearInterval(iv); },350);
  [300,900,1800,3000].forEach(function(ms){ setTimeout(brandEager,ms); });
  window.addEventListener('load',brandEager);
  window.addEventListener('scroll',brandEager,{passive:true});
  if(document.readyState!=='loading') tick(); else document.addEventListener('DOMContentLoaded',tick);
})();

/* Contact slice 1: the new panel and its left column, built beside the old section.
   Hidden until the whole panel is finished and swapped in. */
function buildContact2(){
  var sec=document.querySelector('.pf-cta'); if(!sec||document.querySelector('.pf-contact2')) return false;
  function el(t,c,x){ var e=document.createElement(t); if(c)e.className=c; if(x!=null)e.textContent=x; return e; }
  var root=el('div','pf-contact2');
  var panel=el('div','pf-c2-panel');
  panel.appendChild(el('div','pf-c2-glow'));
  panel.appendChild(el('div','pf-c2-divider'));
  var left=el('div','pf-c2-left');
  var head=el('img','pf-c2-head'); head.src='./assets/opt/avatar-idea.webp'; head.alt='';
  var bulb=el('img','pf-c2-bulb'); bulb.src='./assets/opt/idea-lightbulb.webp'; bulb.alt='';
  var kick=el('p','pf-c2-kicker','HAVE A PROJECT IN MIND?');
  var rule=el('span','pf-c2-rule');
  var title=el('h2','pf-c2-title'); title.innerHTML='Let\u2019s talk about your <em>next big idea.</em>';
  var chips=el('div','pf-c2-chips');
  [['creative-direction','Creative Direction'],['high-quality-visuals','High-Quality Visuals'],['on-time-delivery','On-Time Delivery']].forEach(function(p){
    var c=el('div','pf-c2-chip'); var i=el('img'); i.src='./assets/icons/'+p[0]+'.svg'; i.alt='';
    c.appendChild(i); c.appendChild(el('span','pf-c2-chip-label',p[1])); chips.appendChild(c);
  });
  left.appendChild(head); left.appendChild(bulb); left.appendChild(kick); left.appendChild(rule);
  left.appendChild(title); left.appendChild(chips);
  panel.appendChild(left);

  /* right column */
  var right=el('div','pf-c2-right');
  right.appendChild(el('p','pf-c2-step','STEP 1 OF 4'));
  var prog=el('div','pf-c2-prog');
  [['Project Type',1,1],['Details',0,0],['Timeline',0,0],['Contact',0,0]].forEach(function(st){
    var col=el('div','pf-c2-progcol'+(st[1]?' is-on':'')+(st[2]?' is-done':''));
    col.appendChild(el('span','pf-c2-node'));
    col.appendChild(el('span','pf-c2-nodelabel',st[0]));
    prog.appendChild(col);
  });
  right.appendChild(prog);
  right.appendChild(el('h3','pf-c2-h3','What do you need?'));
  right.appendChild(el('p','pf-c2-sub','Choose one or more to get started.'));
  var tiles=el('div','pf-c2-tiles');
  [['advertising-campaign','Advertising Campaign'],['product-visuals','Product Visuals'],['photo-manipulation','Photo Manipulation'],['3d-cgi','3D & CGI'],['branding','Branding'],['something-else','Something Else']].forEach(function(t){
    var tile=el('button','pf-c2-tile'); tile.type='button';
    var i=el('img'); i.src='./assets/icons/'+t[0]+'.svg'; i.alt='';
    tile.appendChild(i); tile.appendChild(el('span','pf-c2-tile-label',t[1]));
    tile.appendChild(el('span','pf-c2-tick','\u2713'));
    tile.addEventListener('click',function(){ tile.classList.toggle('is-on'); });
    tiles.appendChild(tile);
  });
  right.appendChild(tiles);
  var nextrow=el('div','pf-c2-nextrow');
  var nextbtn=el('button','pf-c2-next'); nextbtn.type='button';
  nextbtn.appendChild(el('span',null,'Next Step'));
  var arrow=document.createElementNS('http://www.w3.org/2000/svg','svg');
  arrow.setAttribute('viewBox','0 0 16 16'); arrow.setAttribute('class','pf-c2-arrow');
  var path=document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d','M2 8h11M9 3.5 13.5 8 9 12.5'); path.setAttribute('fill','none');
  path.setAttribute('stroke','currentColor'); path.setAttribute('stroke-width','1.7');
  path.setAttribute('stroke-linecap','round'); path.setAttribute('stroke-linejoin','round');
  arrow.appendChild(path); nextbtn.appendChild(arrow);
  nextrow.appendChild(nextbtn);
  var notsure=el('a','pf-c2-notsure',"Not sure? Let's talk directly.");
  notsure.href='https://wa.me/201289656044?text=Hi+Hossam%2C+I+saw+your+portfolio+and+I%27d+love+to+discuss+a+project.';
  notsure.target='_blank'; notsure.rel='noopener';
  nextrow.appendChild(notsure);
  right.appendChild(nextrow);
  right.appendChild(el('div','pf-c2-divline'));
  var contacts=el('div','pf-c2-contacts');
  [['whatsapp','WhatsApp','https://wa.me/201289656044?text=Hi+Hossam%2C+I+saw+your+portfolio+and+I%27d+love+to+discuss+a+project.'],
   ['behance','Behance','https://www.behance.net/hoossamaly'],
   ['linkedin','LinkedIn','https://www.linkedin.com/in/hoossam-aly-514844204'],
   ['email','Email','mailto:hoossamaly44@gmail.com']].forEach(function(c){
    var a=el('a','pf-c2-pill'); a.href=c[2]; a.target='_blank'; a.rel='noopener';
    var i=el('img'); i.src='./assets/icons/'+c[0]+'.svg'; i.alt='';
    a.appendChild(i); a.appendChild(el('span',null,c[1])); contacts.appendChild(a);
  });
  var cv=el('a','pf-c2-cv','Download CV'); cv.href='./Hossam_Ali_CV.pdf'; cv.setAttribute('download','Hossam_Ali_CV.pdf');
  var cvicon=document.createElementNS('http://www.w3.org/2000/svg','svg');
  cvicon.setAttribute('viewBox','0 0 16 16'); cvicon.setAttribute('class','pf-c2-dlicon');
  var cvp=document.createElementNS('http://www.w3.org/2000/svg','path');
  cvp.setAttribute('d','M8 2v8M4.5 7 8 10.5 11.5 7M3 13.5h10'); cvp.setAttribute('fill','none');
  cvp.setAttribute('stroke','currentColor'); cvp.setAttribute('stroke-width','1.5');
  cvp.setAttribute('stroke-linecap','round'); cvp.setAttribute('stroke-linejoin','round');
  cvicon.appendChild(cvp); cv.appendChild(cvicon);
  contacts.appendChild(cv);
  right.appendChild(contacts);
  var email=el('p','pf-c2-email');
  var ei=el('img'); ei.src='./assets/icons/email.svg'; ei.alt='';
  email.appendChild(ei); email.appendChild(el('span',null,'Email me at '));
  var ea=el('a',null,'hoossamaly44@gmail.com'); ea.href='mailto:hoossamaly44@gmail.com';
  email.appendChild(ea);
  right.appendChild(email);
  panel.appendChild(right);
  root.appendChild(panel);
  sec.appendChild(root);
  return true;
}
if(!buildContact2()){ var _cn=0; var _civ=setInterval(function(){ if(buildContact2()||++_cn>80) clearInterval(_civ); },200); }

/* the Selected Work heading is built inside the Latest Projects section as a stray copy; hide it */
(function(){
  function hideStraySelectedWorkHeading(){
    var anchors=document.querySelectorAll('.pf-work-anchor');
    if(anchors.length<3) return;
    var target=anchors[2];
    var fg=target.querySelector('.file-group');
    if(!fg) return;
    var labels=document.querySelectorAll('.pf-work-intl-label');
    for(var i=0;i<labels.length;i++){
      var el=labels[i];
      if(!target.contains(el) && /Selected Work/i.test(el.textContent||'')){
        /* the section carries its own heading, so this one is a stray copy: hide it rather than show it twice */
        el.style.display='none';
        return;
      }
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', hideStraySelectedWorkHeading);
  else hideStraySelectedWorkHeading();
  setTimeout(hideStraySelectedWorkHeading, 1500);
})();

/* Creative process: the 3D head drifts with the scroll and leans toward the pointer,
   so it moves like the rest of the page instead of standing still. */
(function(){
  function bind(){
    var proc=document.querySelector('.pf-process');
    if(!proc) return;
    var sec=proc.closest('section'); if(!sec) return;
    var av=sec.querySelector('.pf-process-avatar'); if(!av) return;
    if(av.dataset.pfm==='1') return;
    av.dataset.pfm='1';
    var raf=0;
    function drift(){
      raf=0;
      var r=sec.getBoundingClientRect();
      var vh=window.innerHeight||1;
      var p=((vh/2)-(r.top+r.height/2))/(r.height||1);
      if(p>1) p=1; if(p<-1) p=-1;
      av.style.setProperty('--pfav',(p*26).toFixed(1)+'px');
    }
    function queue(){ if(!raf) raf=requestAnimationFrame(drift); }
    drift();
    window.addEventListener('scroll',queue,{passive:true});
    document.addEventListener('scroll',queue,{passive:true,capture:true});
    window.addEventListener('resize',queue);
    sec.addEventListener('pointermove',function(e){
      if(e.pointerType==='touch') return;
      var r=av.getBoundingClientRect();
      var dx=(e.clientX-(r.left+r.width/2))/r.width;
      var dy=(e.clientY-(r.top+r.height/2))/r.height;
      if(dx>1) dx=1; if(dx<-1) dx=-1; if(dy>1) dy=1; if(dy<-1) dy=-1;
      av.style.setProperty('--pfay',(dx*7).toFixed(2)+'deg');
      av.style.setProperty('--pfax',(-dy*5).toFixed(2)+'deg');
    });
    sec.addEventListener('pointerleave',function(){
      av.style.setProperty('--pfay','0deg');
      av.style.setProperty('--pfax','0deg');
    });
  }
  bind();
  setTimeout(bind,1200); setTimeout(bind,3000); setTimeout(bind,6000);
})();

/* About: his portrait and his background arrive as two files, so they are placed as
   two layers over the section instead of one flattened image. */
(function(){
  function build(){
    var grid=document.querySelector('.pf-about-grid');
    if(!grid) return;
    var sec=grid.closest('section');
    if(!sec||sec.dataset.abl==='1') return;
    sec.dataset.abl='1';
    var img=document.createElement('img');
    img.className='pf-about-photo'; img.src='./assets/opt/about-photo.webp';
    img.alt=''; img.setAttribute('aria-hidden','true'); img.decoding='async';
    /* no frame and no clip: his photo sits on the artboard and keeps its own baked fade */
    sec.insertBefore(img,sec.firstChild);
    /* his layers are drawn on the artboard from x=0, so place the photo on that grid */
    function align(){
      var pf=document.querySelector('.pf');
      var z=parseFloat(getComputedStyle(pf).zoom)||1;
      var r=sec.getBoundingClientRect();
      var padL=parseFloat(getComputedStyle(sec).paddingLeft)||0;
      var padT=parseFloat(getComputedStyle(sec).paddingTop)||0;
      var bT=parseFloat(getComputedStyle(sec).borderTopWidth)||0;
      var leftArt=(r.left/z);
      sec.style.setProperty('--abl',leftArt.toFixed(1)+'px');
      if(img){
        /* his photo at its natural size, anchored to the section's own origin so the
           letterbox on wide windows cannot shift it */
        img.style.setProperty('left','0px','important');
        img.style.setProperty('top',(-bT).toFixed(1)+'px','important');
        img.style.width='calc(1920px / var(--pfz))';
        img.style.height='calc(1080px / var(--pfz))';
      }
      /* Dec 22 2026: he removed the red-arcs background layer, so it is no longer
         created here; the portrait layer and the quote keep their own positions */
      var staleBg=document.getElementById('pf-aboutbg');
      if(staleBg&&staleBg.parentNode) staleBg.parentNode.removeChild(staleBg);
      var motto=sec.querySelector('.pf-about-motto');
      if(motto&&motto.offsetParent){
        var pr=motto.offsetParent.getBoundingClientRect();
        motto.style.setProperty('left',(150-((pr.left-r.left)/z)).toFixed(1)+'px','important');
        motto.style.setProperty('top',(862+((r.top-pr.top)/z)).toFixed(1)+'px','important');
        motto.style.setProperty('width','calc(430px / var(--pfz))','important');
      }
    }
    align();
    window.addEventListener('resize',align);
    setTimeout(align,1500); setTimeout(align,4000); setTimeout(align,7000);
  }
  build();
  setTimeout(build,1200); setTimeout(build,3000); setTimeout(build,6000);
})();

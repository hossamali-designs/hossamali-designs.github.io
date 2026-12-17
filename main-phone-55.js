(function(){
  if(!document.getElementById('pf-mark-css')){
    var s0=document.createElement('style');
    s0.id='pf-mark-css';
    s0.textContent='@keyframes pf-mark-bob{0%,100%{translate:0 0}50%{translate:0 -9px}}';
    s0.textContent=s0.textContent+'@keyframes pf-mark-bob-s{0%,100%{translate:0 0}50%{translate:0 -2px}}';
    document.head.appendChild(s0);
  }
  var fl=document.querySelector('.pf-footer-logo');
  if(fl&&fl.parentNode) fl.parentNode.removeChild(fl);

  function set(el,prop,val){ if(el) el.style.setProperty(prop,val,'important'); }

  function hero(){
    var h=document.querySelector('.pf-hero');
    if(!h) return;
    set(h,'justify-content','flex-start');
    var qa=h.querySelector('.pf-qa'), intro=h.querySelector('.pf-intro'), act=h.querySelector('.pf-hero-actions');
    set(qa,'margin-top','44px'); set(intro,'margin-top','34px'); set(act,'margin-top','76px');
    var st=h.querySelector('.pf-avatar-stage');
    if(!st) return;
    var shortH=window.innerHeight<820;
    var w=Math.min(330, Math.round(window.innerWidth*(shortH?0.73:0.80)));
    set(st,'width',w+'px');
    set(st,'height',w+'px');
    set(st,'max-width',w+'px');
    set(st,'max-height',w+'px');
    set(st,'transform','none');
    set(st,'transform-origin','50% 100%');
    var img=st.querySelector('.pf-avatar-img.pf-pose-on')||st.querySelector('.pf-avatar-img');
    var mk=st.querySelector('.pf-fx-mark');
    if(mk && mk.parentNode!==st){ st.appendChild(mk); }
    var par=st.querySelector('.pf-avatar-parallax'), idle=st.querySelector('.pf-avatar-idle');
    if(par) set(par,'z-index','1');
    if(idle) set(idle,'z-index','1');
  }

  function mark(){
    var st=document.querySelector('.pf-avatar-stage'), mk=document.querySelector('.pf-fx-mark');
    if(!st||!mk) return;
    if(mk.parentNode!==st) st.appendChild(mk);
    var w=Math.round(parseFloat(st.style.width)||st.offsetWidth);
    if(!w) return;
    var shortH=window.innerHeight<820;
    set(mk,'left','17%');
    set(mk,'top','auto');
    set(mk,'right','auto');
    set(mk,'bottom','calc(100% + 6px)');
    set(mk,'width',Math.round(w*(shortH?0.13:0.17))+'px');
    set(mk,'height','auto');
    set(mk,'max-width','none');
    set(mk,'max-height','none');
    set(mk,'translate','none');
    set(mk,'transform','none');
    set(mk,'transform-origin','50% 50%');
    set(mk,'opacity','1');
    set(mk,'visibility','visible');
    set(mk,'z-index','30');
    set(mk,'pointer-events','none');
    set(mk,'filter','drop-shadow(0 0 14px rgba(255,214,90,.5))');
    set(mk,'animation',(shortH?'pf-mark-bob-s':'pf-mark-bob')+' 3.6s ease-in-out infinite');
  }

  function guard(el,prop,val){
    if(!el) return;
    set(el,prop,val);
    if(el.__pfG&&el.__pfG[prop]) return;
    if(!el.__pfG) el.__pfG={};
    el.__pfG[prop]=val;
    if(!el.__pfObs){
      el.__pfObs=new MutationObserver(function(){
        for(var p in el.__pfG){ if(el.style.getPropertyValue(p)!==el.__pfG[p]) set(el,p,el.__pfG[p]); }
      });
      el.__pfObs.observe(el,{attributes:true,attributeFilter:['style']});
    }
  }

  function setIcon(el,name){
    if(!el) return;
    var u="url('./assets/icons/"+name+".svg')";
    guard(el,'-webkit-mask-image',u);
    guard(el,'mask-image',u);
    guard(el,'-webkit-mask-size','contain');
    guard(el,'mask-size','contain');
    guard(el,'-webkit-mask-position','center');
    guard(el,'mask-position','center');
    guard(el,'-webkit-mask-repeat','no-repeat');
    guard(el,'mask-repeat','no-repeat');
  }

  function icons(){
    var s=document.getElementById('services');
    if(s){
      var rows=s.querySelectorAll('.pf-service');
      var rn=['advertising-campaign','photo-manipulation','product-visuals','branding','3d-cgi'];
      for(var i=0;i<rows.length&&i<rn.length;i++){ setIcon(rows[i].querySelector('i'),rn[i]); }
      var stats=s.querySelectorAll('.pf-stat');
      var sn=['creative-direction','branding','on-time-delivery'];
      for(var j=0;j<stats.length&&j<sn.length;j++){ setIcon(stats[j].querySelector('i'),sn[j]); }
    }
    var p=document.getElementById('process');
    if(p){
      var st=p.querySelectorAll('.pf-step');
      var tn=['something-else','creative-direction','high-quality-visuals','on-time-delivery'];
      for(var k=0;k<st.length&&k<tn.length;k++){ setIcon(st[k].querySelector('i'),tn[k]); }
    }
  }

  function services(){
    /* fit asserted by guard */
    var sec=document.getElementById('services');
    if(!sec) return;
    if(window.innerHeight>900){ set(sec,'gap','10px'); return; }
    for(var c=0;c<sec.children.length;c++){ set(sec.children[c],'margin-top','0'); set(sec.children[c],'margin-bottom','0'); }
    var rows=sec.querySelectorAll('.pf-service');
    for(var r=0;r<rows.length;r++){ set(rows[r],'padding-top','2px'); set(rows[r],'padding-bottom','2px'); }
    var gaps=[14,12,10,8,6,4,2,0];
    var fits=false;
    for(var i=0;i<gaps.length;i++){
      set(sec,'gap',gaps[i]+'px');
      if(sec.scrollHeight<=sec.clientHeight+1){ fits=true; break; }
    }
    if(!fits){
      for(var r2=0;r2<rows.length;r2++){ set(rows[r2],'padding-top','0px'); set(rows[r2],'padding-bottom','0px'); }
      var sg=sec.querySelector('.pf-statgrid');
      if(sg){ set(sg,'padding-top','0px'); set(sg,'padding-bottom','0px'); }
      var heads=sec.querySelectorAll('.file-group-head, .pf-subhead');
      for(var hd=0;hd<heads.length;hd++){ set(heads[hd],'padding-top','0px'); set(heads[hd],'padding-bottom','0px'); }
      for(var i2=0;i2<gaps.length;i2++){
        set(sec,'gap',gaps[i2]+'px');
        if(sec.scrollHeight<=sec.clientHeight+1) break;
      }
    }
    if(window.innerHeight>=820){
      var rows=sec.querySelectorAll('.pf-service');
      for(var ri=0;ri<rows.length;ri++){ guard(rows[ri],'row-gap','0px'); guard(rows[ri],'gap','0px'); }
      var tw=sec.querySelector('.pf-tools');
      if(tw){ guard(tw,'row-gap','4px'); guard(tw,'gap','4px');
        var ch=tw.querySelectorAll('span');
        for(var ci=0;ci<ch.length;ci++){ guard(ch[ci],'padding-top','5px'); guard(ch[ci],'padding-bottom','5px'); }
      }
    }
      var csf=getComputedStyle(sec);
    var avail=sec.clientHeight-parseFloat(csf.paddingTop||0)-parseFloat(csf.paddingBottom||0);
    var sum=0;
    for(var k=0;k<sec.children.length;k++){ sum+=sec.children[k].offsetHeight; }
    var gg=Math.max(6, Math.min(28, Math.floor((avail-sum)/Math.max(1,sec.children.length-1))));
    if(window.innerHeight>=820){ gg=20; }
    var over0=sec.scrollHeight-sec.clientHeight;
    if(over0>1){ gg=Math.max(8, gg-Math.ceil(over0/Math.max(1,sec.children.length-1))); }
    guard(sec,'gap',gg+'px');
    guard(sec,'row-gap',gg+'px');
    if(window.innerHeight<820){
      guard(sec.querySelector('.file-group-heading'),'font-size','30px');
      guard(sec.querySelector('.file-group-heading'),'line-height','1.08');
      var st0=sec.querySelector('.pf-stat');
      guard(st0,'padding-top','4px');
      guard(st0,'padding-bottom','4px');
    }
  }

  function skillsFit(){
    var sec=document.getElementById('services');
    if(!sec) return;
    var over=sec.scrollHeight-sec.clientHeight;
    if(over>1){
      var n=Math.max(1,sec.children.length-1);
      var cur=parseFloat(getComputedStyle(sec).rowGap)||10;
      var g2=Math.max(8, Math.floor(cur-Math.ceil(over/n)));
      guard(sec,'gap',g2+'px');
      guard(sec,'row-gap',g2+'px');
    }
  }

  function processFit(){
    var p=document.getElementById('process');
    if(!p) return;
    var av=p.querySelector('.pf-process-avatar');
    if(av){
      guard(av,'height',(window.innerHeight<820?140:160)+'px');
      guard(av,'min-height','0px');
      guard(av,'max-height','none');
    }
    guard(p,'justify-content','space-between');
  }

  function closing(){
    var cta=document.querySelector('.pf > .pf-reveal .pf-cta');
    if(!cta) return;
    var hh=Math.max(0, Math.round(window.innerHeight)-52);
    set(cta,'min-height','0');
    set(cta,'height',hh+'px');
    set(cta,'max-height',hh+'px');
  }

  function unsnap(){
    var root=document.getElementById('root');
    if(root){ root.style.setProperty('scroll-snap-type','none','important'); root.style.setProperty('scroll-behavior','auto','important'); }
    var all=document.querySelectorAll('#root *');
    for(var i=0;i<all.length;i++){
      all[i].style.setProperty('scroll-snap-align','none','important');
      all[i].style.setProperty('scroll-snap-stop','normal','important');
    }
  }
  unsnap();
  setTimeout(unsnap,600);
  setTimeout(unsnap,2000);

  function proc(){
    var p=document.getElementById('process');
    if(!p) return;
    var steps=p.querySelectorAll('.pf-step');
    if(!steps.length) return;
    var mb=window.innerHeight<820?6:14;
    for(var i=0;i<steps.length;i++){ set(steps[i],'margin-bottom',mb+'px'); }
  }

  function brands(){
    var b=document.getElementById('brands'); if(!b) return;
    var H=window.innerHeight;
    guard(b,'min-height',H+'px');
    var g=b.querySelector('.file-group');
    if(g){
      guard(g,'min-height',Math.max(0,H-104)+'px');
      guard(g,'justify-content','space-between');
    }
    var mq=b.querySelector('.pf-brandmarquee');
    if(mq){ guard(mq,'min-height','340px'); }
  }
  function fix(){ unsnapRootOnly(); hero(); mark(); services(); proc(); processFit(); icons(); closing(); brands(); }
  function unsnapRootOnly(){
    var root=document.getElementById('root');
    if(root) root.style.setProperty('scroll-snap-type','none','important');
  }
  fix();
  setInterval(fix,700);
  window.addEventListener('resize',fix);
})();

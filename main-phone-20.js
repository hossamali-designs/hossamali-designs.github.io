(function(){
  function setAll(sel,props,root){
    var list=(root||document).querySelectorAll(sel);
    for(var i=0;i<list.length;i++){
      for(var k in props){ list[i].style.setProperty(k,props[k],'important'); }
    }
  }
  function fix(){
    var s=document.querySelector('.pf-services');
    if(s){
      s.style.setProperty('height','auto','important');
      s.style.setProperty('max-height','none','important');
      s.style.setProperty('overflow','visible','important');
    }
    var sec=document.getElementById('services');
    if(sec){ sec.style.setProperty('gap','10px','important'); }
    var dup=document.querySelector('#about .pf-about-cta');
    if(dup&&dup.parentNode){ dup.parentNode.removeChild(dup); }
    var a=document.getElementById('about');
    if(!a) return;
    var person=a.querySelector('.pf-about-person');
    if(person && a.firstElementChild!==person){ a.insertBefore(person, a.firstElementChild); }
    var rows=a.querySelector('.file-rows');
    if(!rows) return;
    setAll('.file-row-body',{display:'grid','grid-template-columns':'1fr auto','align-items':'baseline','column-gap':'10px',height:'auto','min-height':'0'},rows);
    setAll('.file-row-main',{display:'block',height:'auto','min-height':'0'},rows);
    setAll('.file-strong',{display:'block','line-height':'1.25'},rows);
    setAll('.file-row-detail',{display:'block','line-height':'1.3'},rows);
    setAll('.file-row-value',{'grid-column':'2','grid-row':'1','justify-self':'end','align-self':'baseline',padding:'0','white-space':'nowrap'},rows);
  }
  fix();
  setInterval(fix,700);
})();

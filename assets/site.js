(function(){
  'use strict';
  var head=document.querySelector('.site-head');
  var btn=document.querySelector('.menu-btn');
  var mnav=document.getElementById('mnav');
  if(btn&&mnav){
    btn.addEventListener('click',function(){
      var open=mnav.getAttribute('data-open')==='true';
      mnav.setAttribute('data-open',open?'false':'true');
      btn.setAttribute('aria-expanded',open?'false':'true');
    });
  }
  var grid=document.getElementById('apps-grid');
  if(grid){
    var input=document.getElementById('app-search');
    var chips=Array.prototype.slice.call(document.querySelectorAll('[data-sector]'));
    var count=document.getElementById('app-count');
    var moreWrap=document.getElementById('apps-more-wrap');
    var moreBtn=document.getElementById('apps-more');
    var empty=document.getElementById('app-empty');
    var cards=Array.prototype.slice.call(grid.querySelectorAll('[data-app]'));
    var sector='all', expanded=false, LIMIT=12;
    function narrow(){return window.matchMedia('(max-width:60rem)').matches;}
    function norm(s){return (s||'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[\u064B-\u0652]/g,'').toLowerCase();}
    cards.forEach(function(c){c.dataset.search=norm(c.getAttribute('data-name')+' '+c.getAttribute('data-sector-label'));});
    function apply(){
      var q=norm(input?input.value.trim():'');
      var matches=[];
      cards.forEach(function(c){
        var okSector=(sector==='all'||c.getAttribute('data-sector')===sector);
        var okQuery=(!q||c.dataset.search.indexOf(q)>-1);
        if(okSector&&okQuery) matches.push(c);
      });
      var capped=narrow()&&!expanded&&sector==='all'&&!q&&matches.length>LIMIT;
      cards.forEach(function(c){
        var i=matches.indexOf(c);
        c.hidden=(i<0)||(capped&&i>=LIMIT);
      });
      if(moreWrap) moreWrap.hidden=!capped;
      var shown=matches.length;
      function ar(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d];});}
      var word=shown===1?'تطبيق واحد':(shown===2?'تطبيقين':(shown<=10?ar(shown)+' تطبيقات':ar(shown)+' تطبيق'));
      if(count) count.textContent=shown===0?'مفيش نتايج':word;
      if(empty) empty.hidden=shown!==0;
    }
    if(moreBtn){moreBtn.addEventListener('click',function(){expanded=true;apply();});}
    window.addEventListener('resize',apply);
    var pre=new URLSearchParams(location.search).get('sector');
    if(pre && chips.some(function(c){return c.getAttribute('data-sector')===pre;})){
      sector=pre;
      chips.forEach(function(o){o.setAttribute('aria-pressed',o.getAttribute('data-sector')===pre?'true':'false');});
    }
    if(input){input.addEventListener('input',apply);}
    chips.forEach(function(ch){
      ch.addEventListener('click',function(){
        sector=ch.getAttribute('data-sector');
        chips.forEach(function(o){o.setAttribute('aria-pressed',o===ch?'true':'false');});
        apply();
      });
    });
    apply();
  }
  var tabs=Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  tabs.forEach(function(t){
    t.addEventListener('click',function(){
      tabs.forEach(function(o){o.setAttribute('aria-selected',o===t?'true':'false');});
    });
  });
  var demo=document.getElementById('toast-demo');
  if(demo){
    demo.addEventListener('click',function(){
      var t=document.getElementById('toast');
      if(!t) return;
      t.hidden=false;
      setTimeout(function(){t.hidden=true;},2600);
    });
  }
})();

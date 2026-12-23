
(function(){
var $=function(id){return document.getElementById(id)};
var mobile=function(){return window.matchMedia('(max-width:920px)').matches};

/* ---------- navigation ---------- */
window.goPage=function(id){
  document.querySelectorAll('.page').forEach(function(p){p.classList.remove('active')});
  var pg=$('page-'+id); if(pg) pg.classList.add('active');
  document.querySelectorAll('.sb-tab').forEach(function(t){t.classList.toggle('active',t.dataset.page===id)});
  $('sbnav').hidden=(id!=='notes');
  var tb=document.querySelector('.tb-title'); var at=document.querySelector('.sb-tab[data-page="'+id+'"] span');
  if(tb&&at) tb.textContent=at.textContent;
  try{localStorage.setItem('bmPage',id)}catch(e){}
  window.scrollTo({top:0,left:0,behavior:'instant'});
  if(window.onPageShow) window.onPageShow(id);
  if(mobile()) document.body.classList.remove('sb-open');
};
window.goSec=function(id){
  if(!$('page-notes').classList.contains('active')) goPage('notes');
  if(mobile()) document.body.classList.remove('sb-open');
  setTimeout(function(){var el=$(id); if(el) el.scrollIntoView({behavior:'smooth',block:'start'})},60);
};
window.toggleSidebar=function(){
  if(mobile()) document.body.classList.toggle('sb-open');
  else{document.body.classList.toggle('sb-closed'); setTimeout(function(){if($('page-mindmaps').classList.contains('active')&&window.mm2Draw)window.mm2Draw()},280)}
};
window.showQ=function(id,btn){
  document.querySelectorAll('.qsection').forEach(function(s){s.classList.remove('active')});
  document.querySelectorAll('.qtab').forEach(function(t){t.classList.remove('active')});
  $(id).classList.add('active'); btn.classList.add('active');
};

/* ---------- SL / HL ---------- */
window.setLevel=function(l){
  document.body.setAttribute('data-level',l);
  document.querySelectorAll('.lv-sl').forEach(function(b){b.classList.toggle('on',l==='sl')});
  document.querySelectorAll('.lv-hl').forEach(function(b){b.classList.toggle('on',l==='hl')});
  try{localStorage.setItem('bmLevel',l)}catch(e){}
  if(window.onLevelChange) window.onLevelChange(l);
};

/* ---------- theme ---------- */
function effective(){var a=document.documentElement.getAttribute('data-theme');if(a)return a;return window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}
function themeIcon(){
  var d=effective()==='dark';
  document.querySelectorAll('.themebtn:not(.palbtn)').forEach(function(b){
    b.innerHTML=d?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
    b.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode');b.title=b.getAttribute('aria-label');
  });
}
window.toggleDark=function(){
  var n=effective()==='dark'?'light':'dark';
  document.documentElement.setAttribute('data-theme',n);
  try{localStorage.setItem('bmTheme',n)}catch(e){}
  themeIcon();
};

/* ---------- AO map filter ---------- */
var aoSel={};
window.aoF=function(b){var f=b.dataset.f;aoSel[f]=!aoSel[f];b.classList.toggle('on',aoSel[f]);aoApply()};
window.aoApply=function(){
  var on=Object.keys(aoSel).filter(function(k){return aoSel[k]}),q=($('aoq').value||'').toLowerCase();
  document.querySelectorAll('#page-aomap .aor').forEach(function(r){
    var a=r.dataset.ao,ok=(!on.length||on.some(function(x){return a.indexOf(x)>-1}))&&(!q||r.textContent.toLowerCase().indexOf(q)>-1);
    r.classList.toggle('dim',!ok)});
  document.querySelectorAll('#page-aomap .aoh').forEach(function(h){
    var n=h.nextElementSibling,any=false;
    while(n&&n.classList.contains('aor')){if(!n.classList.contains('dim'))any=true;n=n.nextElementSibling}
    h.classList.toggle('dim',!any)});
};

/* ---------- small enhancements ---------- */
function enhance(){
  document.querySelectorAll('.tbl table').forEach(function(t){
    var r=t.querySelector('tr');if(!r)return;var c=0;
    r.querySelectorAll('th,td').forEach(function(x){c+=+(x.getAttribute('colspan')||1)});
    if(c>=4)t.style.minWidth=Math.min(c*150,760)+'px';else if(c===3)t.style.minWidth='420px';
  });
  var tips={ak:'K: knowledge and terminology',aapp:'App: application to the case',ae:'E: explanation and reasoning',aev:'Ev: evaluation and judgement'};
  Object.keys(tips).forEach(function(c){document.querySelectorAll('.'+c).forEach(function(s){s.title=tips[c]})});
}

/* ---------- active section in the index ---------- */
var ticking=false;
window.addEventListener('scroll',function(){
  if(ticking)return;ticking=true;
  requestAnimationFrame(function(){
    ticking=false;
    if(!$('page-notes').classList.contains('active'))return;
    var cur='';
    document.querySelectorAll('#page-notes .section').forEach(function(s){if(s.offsetParent!==null&&s.getBoundingClientRect().top<=120)cur=s.id});
    document.querySelectorAll('.sb-link').forEach(function(l){l.classList.toggle('active',!!cur&&l.dataset.sec===cur)});
  });
},{passive:true});

/* ---------- boot ---------- */
var lv='hl',th=null,pg='home';
try{lv=localStorage.getItem('bmLevel')||'hl';th=localStorage.getItem('bmTheme');pg=localStorage.getItem('bmPage')||'home'}catch(e){}
document.documentElement.setAttribute('data-theme',th==='dark'?'dark':'light');
setLevel(lv);themeIcon();enhance();
if(!$('page-'+pg))pg='home';
goPage(pg);
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',themeIcon);
})();



(function(){var h=document.querySelector('header[data-pre]');if(h)h.remove();document.documentElement.classList.add('booted')})();

/* =====================================================================
   v2 shell: top bar, contents, one-topic reader, glossary, term sheet,
   search, videos. Builds on the existing goPage / goSec / setLevel.
   ===================================================================== */
(function(){
var $=function(id){return document.getElementById(id)};
var V2=window.V2, TOP=V2.topics, TI={}, GL=V2.gl, GI={}, AL={};
var LS={get:function(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},
        set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function norm(s){return String(s).toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}
function slug(s){return norm(s).replace(/ /g,'-')}
TOP.forEach(function(t,i){t.i=i;TI[t.id]=t});
GL.forEach(function(g){g.id=slug(g.t);GI[g.id]=g;[g.t].concat(g.al||[]).forEach(function(a){var k=norm(a);if(k&&!AL[k])AL[k]=g.id})});
var UNITS={1:'Introduction to business management',2:'Human resource management',3:'Finance and accounts',4:'Marketing',5:'Operations management',t:'Toolkit',x:'Exam skills'};
function unitOf(tid){if(tid==='ut'||tid==='uth')return 't';if(tid==='exam')return 'x';return +String(tid).charAt(1)}
function ucol(u){return 'var(--u'+(u==='t'||u==='x'?'t':u)+')'}
function utint(u){return 'var(--u'+(u==='t'||u==='x'?'t':u)+'t)'}
function tlabel(tid){var t=TI[tid];if(t)return t.n;if(tid==='exam')return 'Exam';return ''}
var level=function(){return document.body.getAttribute('data-level')||'hl'};
var I={
 search:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
 x:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 cards:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="7" width="14" height="12" rx="2"/><path d="M7 7V5h14v12h-4"/></svg>',
 pen:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1-4L16 5l3 3L8 19z"/></svg>',
 book:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/></svg>',
 play:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z"/></svg>',
 check:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 bulb:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/></svg>',
 link:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>'
};
var PLAY='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M8 5v14l11-7z" fill="#fff"/></svg>';
var done=LS.get('bmV2Done',{});

/* ---------------------------------------------------------------- top bar */
var NAV=[['home','Contents'],['notes','Notes'],['glossary','Glossary'],['flashcards','Practice'],['formulas','Formulas'],['diagrams','Diagrams'],['case','Exams'],['toolkit','Toolkit'],['resources','Resources']];
var C=V2.counts;
var bar=document.createElement('header');bar.id='v2top';
bar.innerHTML='<div class="v2-tick"><div class="v2-tick-in"><span>IB BM Notes · DP2</span><span>Cards <b>'+C.cards.toLocaleString('en')+'</b></span><span>Terms <b>'+GL.length+'</b></span><span>Topics <b>'+TOP.length+'</b></span><span>Exam questions <b>'+C.practice+'</b></span><span>Diagrams <b>'+C.diagrams+'</b></span><span>Formulas <b>'+C.formulas+'</b></span><span id="v2tick-p">Read <b>0%</b></span></div></div>'+
 '<div class="v2-row"><button type="button" class="v2-brand" onclick="goPage(\'home\')" aria-label="IB BM Notes Business Management, go to contents"><span class="v2-logo" aria-hidden="true"><svg viewBox="0 0 32 32" width="32" height="32"><path d="M11.5 9V6.8A2.3 2.3 0 0 1 13.8 4.5h4.4a2.3 2.3 0 0 1 2.3 2.3V9" fill="none" stroke="#5A3A1E" stroke-width="2.4" stroke-linecap="round"/><rect x="3" y="9" width="26" height="19" rx="3.5" fill="#9A6234"/><path d="M3 16.5h26" stroke="#5A3A1E" stroke-width="2"/><rect x="13.5" y="14" width="5" height="5" rx="1.2" fill="#E2B46B" stroke="#5A3A1E" stroke-width="1.4"/></svg></span><span><b>IB BM Notes</b> <small>Business Management</small></span></button>'+
 '<nav class="v2-nav" aria-label="Sections">'+NAV.map(function(n){return '<button type="button" data-p="'+n[0]+'">'+n[1]+'</button>'}).join('')+'</nav>'+
 '<div class="v2-tools"><button type="button" class="v2-search" id="v2-open-search" aria-label="Search notes and terms">'+I.search+'<span>Search</span><kbd>/</kbd></button>'+
 '<div class="v2-lvl" role="group" aria-label="Course level"><button type="button" class="lv-sl" onclick="setLevel(\'sl\')">SL</button><button type="button" class="lv-hl" onclick="setLevel(\'hl\')">HL</button></div>'+
 '<button type="button" class="themebtn palbtn" id="v2-pal" aria-label="Change colour palette" title="Change colour palette"><span></span></button><button type="button" class="themebtn" id="v2-theme" onclick="toggleDark()"></button></div></div>';
var mw=$('mainwrap');mw.insertBefore(bar,mw.firstChild);
bar.querySelectorAll('.v2-nav button').forEach(function(b){b.onclick=function(){if(b.dataset.p==='notes')openTopic(LS.get('bmV2Last','u11'));else if(b.dataset.p==='home'&&$('page-notes').classList.contains('active'))goToc(LS.get('bmV2Last','u11'));else if(b.dataset.p==='toolkit')openTopic('ut');else goPage(b.dataset.p)}});
function markNav(id){var _o=id;setTimeout(function(){var x=document.querySelector('#page-'+_o+' .ex-tabs .on');if(x&&x.parentNode.scrollWidth>x.parentNode.clientWidth)x.parentNode.scrollLeft=Math.max(0,x.offsetLeft-40)},0);if(id==='answers'||id==='aomap')id='case';bar.querySelectorAll('.v2-nav button').forEach(function(b){if(b.dataset.p===id){b.setAttribute('aria-current','page');var nv=b.parentNode;if(nv.scrollWidth>nv.clientWidth)nv.scrollLeft=Math.max(0,b.offsetLeft-nv.clientWidth/2+b.offsetWidth/2)}else b.removeAttribute('aria-current')})}
function themeIcon(){var d=(document.documentElement.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'))==='dark';var b=$('v2-theme');
 b.innerHTML=d?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
 b.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode');b.title=b.getAttribute('aria-label')}
/* colour palettes (light mode) */
var PALS=[['sunny','Sunny'],['sky','Sky'],['mint','Mint'],['bubblegum','Bubblegum']];
function setPal(p){document.documentElement.setAttribute('data-pal',p);LS.set('bmPal',p);var b=$('v2-pal');if(b){var n=PALS.filter(function(x){return x[0]===p})[0][1];b.title='Palette: '+n+' (click to change)';b.setAttribute('aria-label','Colour palette: '+n+'. Click to change')}}
(function(){var p=LS.get('bmPal','sunny');if(!PALS.some(function(x){return x[0]===p}))p='sunny';setPal(p);
 $('v2-pal').onclick=function(){var cur=document.documentElement.getAttribute('data-pal'),i=PALS.map(function(x){return x[0]}).indexOf(cur);var nx=PALS[(i+1)%PALS.length];setPal(nx[0]);
  var t=$('v2-paltoast');if(!t){t=document.createElement('div');t.id='v2-paltoast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent='Palette: '+nx[1];t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(function(){t.classList.remove('on')},1400)}})();
function setRead(m){document.documentElement.setAttribute('data-read',m);LS.set('bmRead',m);document.querySelectorAll('.rd-tog').forEach(function(b){b.setAttribute('aria-pressed',m==='textbook'?'true':'false')})}
setRead(LS.get('bmRead','summary')==='textbook'?'textbook':'summary');
var _td=window.toggleDark;window.toggleDark=function(){_td();themeIcon()};themeIcon();
document.querySelectorAll('.lv-sl').forEach(function(b){b.classList.toggle('on',level()==='sl')});
document.querySelectorAll('.lv-hl').forEach(function(b){b.classList.toggle('on',level()==='hl')});

/* ---------------------------------------------------------------- navigation */
var _go=window.goPage;
window.goPage=function(id){
  if(id==='mindmaps')id='home';
  if(!$('page-'+id))id='home';
  _go(id);markNav(id);closeSheet();
  if(id==='home')renderHome();
  if(id==='glossary')renderGlossary();
  if(id==='notes'&&!curTopic)showTopic(LS.get('bmV2Last','u11'));
  if(['case','resources','formulas','diagrams','answers','aomap','mindmaps'].indexOf(id)>-1&&$('page-'+id))linkTermsIn($('page-'+id),true);
  setHash(id==='notes'&&curTopic?'notes/'+curTopic:id);
};
var _gs=window.goSec;
window.goSec=function(id){
  var el=$(id);if(!el)return;
  var sec=el.classList&&el.classList.contains('section')?el:el.closest('.section');
  if(sec){ if(!$('page-notes').classList.contains('active'))window.goPage('notes'); showTopic(sec.id, el===sec?null:id); }
  else _gs(id);
};
function openTopic(tid,sub){showTopic(tid,sub);if(!$('page-notes').classList.contains('active'))_go('notes');markNav(/^ut/.test(tid)?'toolkit':'notes');window.scrollTo({top:0,behavior:'instant'});setHash('notes/'+tid)}
window.bmOpenTopic=openTopic;
var _routing=false;function setHash(h){try{var nh='#/'+h;if(location.hash===nh)return;if(_routing||!location.hash)history.replaceState(null,'',nh);else history.pushState(null,'',nh)}catch(e){}}

/* ---------------------------------------------------------------- home: contents */
function sectionsRead(tid){var d=done[tid];return d?d.length:0}
function subsOf(tid){return (V2.subs[tid]||[])}
function pct(){var tot=0,got=0;TOP.forEach(function(t){if(t.hl&&level()==='sl')return;var n=subsOf(t.id).length;tot+=n;got+=Math.min(n,sectionsRead(t.id))});return tot?Math.round(got/tot*100):0}
function updTick(){var p=$('v2tick-p');if(p)p.innerHTML='Read <b>'+pct()+'%</b>'}
function renderHome(){
  var host=$('v2home');if(!host)return;
  var last=LS.get('bmV2Last',null),lt=last&&TI[last];
  var units=[1,2,3,4,5,'t'];
  var t0=lt||TI.u11,n0=subsOf(t0.id).length,r0=sectionsRead(t0.id);
  var stick='<div class="co-stk" aria-hidden="true">'+[2,3,4,5,1].map(function(u,i){return '<span class="co-st co-st'+i+'" style="--c:'+ucol(u)+'">'+bmIco(u,26,'#fff')+'</span>'}).join('')+'</div>';
  var h='<section class="co-hero"><div class="co-hero-in">'+stick+
   '<div class="co-hero-main"><span class="co-eb">IB Diploma · SL and HL · exams from 2024</span>'+
   '<h1 class="co-h1">Business <span>Management</span></h1>'+
   '<p class="co-lede">All five units and the toolkit: '+TOP.length+' topics in plain words, with practice that marks you like the exam.</p>'+
   '<button type="button" class="co-search" onclick="var b=document.getElementById(\'v2-open-search\');if(b)b.click()">'+I.search+'<span>Search a term, a theory or a whole question</span><kbd>/</kbd></button></div>'+
   '<aside class="co-resume"><small>'+(lt?'Pick up where you left off':'Where to start')+'</small><b>'+esc(t0.n+' '+t0.t)+'</b><p>'+r0+' of '+n0+' sections read</p>'+
   '<div class="co-segs" aria-hidden="true" style="grid-template-columns:repeat('+Math.max(n0,1)+',1fr)">'+subsOf(t0.id).map(function(s,i){return '<i class="'+(i<r0?'on':'')+'"></i>'}).join('')+'</div>'+
   '<button type="button" class="co-go" data-open="'+t0.id+'">'+(r0?'Keep going':'Start reading')+' <span aria-hidden="true">→</span></button>'+
   '<div class="co-quick"><button type="button" data-fc="'+t0.id+'" data-mode="write">'+bmIco('cards',18)+'Write definitions</button><button type="button" onclick="bmQB(\''+t0.id+'\')">'+bmIco('doc',18)+'Exam questions</button></div></aside></div></section>';
  // scrolling strip of key terms (tap one to open its definition)
  var pool=GL.filter(function(g){return g.t.length<26&&!g.nl&&(g.ck||g.hg||g.e)});if(pool.length<40)pool=GL.filter(function(g){return g.t.length<26});
  var day=Math.floor(Date.now()/864e5),pick=[];for(var i=0;i<28&&pool.length;i++){pick.push(pool[(day*7+i*37)%pool.length])}
  var strip=pick.map(function(g){return '<button type="button" data-term="'+esc(g.id||'')+'">'+esc(g.t)+'</button>'}).join('<span aria-hidden="true">✱</span>');
  h+='<div class="co-marq'+(LS.get('bmMarqStop',false)?' stopped':'')+'" aria-label="Key terms"><button type="button" class="co-marq-pp" aria-pressed="'+(LS.get('bmMarqStop',false)?'true':'false')+'" aria-label="Pause the moving key terms"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path class="pp-pause" d="M8 5h3v14H8zM13 5h3v14h-3z" fill="currentColor"/><path class="pp-play" d="M8 5v14l11-7z" fill="currentColor"/></svg></button><div class="co-marq-in">'+strip+'<span aria-hidden="true">✱</span>'+strip.replace(/<button /g,'<button tabindex="-1" aria-hidden="true" ')+'<span aria-hidden="true">✱</span></div></div>';
  h+='<div class="v2-page co-page">';
  function tile(p,ic,col,t,d){return '<button type="button" class="co-tile" data-tool="'+p+'"><span class="co-ic" style="--c:'+col+'">'+bmIco(ic,22,'#fff')+'</span><span><b>'+t+'</b><span>'+d+'</span></span></button>'}
  h+='<section class="co-sec"><div class="co-head"><h2 class="co-h2">Revise</h2><p>Also here: <button type="button" class="co-lnk" data-tool="diagrams">Diagrams</button> · <button type="button" class="co-lnk" data-tool="answers">Exam skills</button> · <button type="button" class="co-lnk" data-tool="toolkit">Toolkit</button> · <button type="button" class="co-lnk" data-tool="resources">Videos and resources</button></p></div><div class="co-tiles">'+
   tile('flashcards','cards','var(--u2)','Practice',C.cards.toLocaleString('en')+' flashcards, '+C.practice+' exam questions and full practice papers')+
   tile('case','doc','var(--u4)','Exams','Papers 1, 2 and 3 and the IA, explained')+
   tile('glossary','book','var(--u1)','Glossary',GL.length+' terms with full-mark definitions')+
   tile('formulas','calc','var(--u3)','Formulas',C.formulas+' formulas, the exam sheet first')+
  '</div></section>';
  // departments: pick one, see its topics as tiles that light up as you read
  var hu=LS.get('bmHomeUnit',null);if(units.indexOf(hu)<0)hu=t0.u;
  function upct(u){var tot=0,got=0;TOP.forEach(function(t){if(t.u!==u||(t.hl&&level()==='sl'))return;var n=subsOf(t.id).length;tot+=n;got+=Math.min(n,sectionsRead(t.id))});return tot?Math.round(got/tot*100):0}
  h+='<section class="co-sec" id="co-company"><div class="co-head"><h2 class="co-h2">Contents</h2><p>Five units and the toolkit, '+TOP.length+' topics. Pick a unit; each topic fills up as you read it. <span class="hlp">HL</span> marks Higher Level.</p></div>'+
   '<div class="dp-tabs" role="tablist" aria-label="Units">'+units.map(function(u){var pc=upct(u),on=u===hu;
     return '<button type="button" role="tab" class="dp-tab" id="dp-tab-'+u+'" data-u="'+u+'" aria-selected="'+on+'" aria-controls="dp-panel" tabindex="'+(on?0:-1)+'" style="--uc:'+ucol(u)+';--ut2:'+utint(u)+'"><span class="co-ic">'+bmIco(u,22,'#fff')+'</span><span class="dp-tt"><small>'+(u==='t'?'Toolkit':'Unit '+u)+'</small><b>'+(u==='t'?'Business management toolkit':UNITS[u])+'</b></span><span class="dp-pc" aria-label="'+pc+'% read"><i style="width:'+pc+'%"></i></span></button>'}).join('')+'</div>'+
   '<div class="dp-panel" id="dp-panel" role="tabpanel"></div></section>';
  h+='<footer class="co-foot"><span>Follows the IB Business Management guide, first assessment 2024. Definitions checked against the Cambridge (Stimpson and Smith) and Hodder (Surridge, Gillespie and Mills) textbooks.</span><span>Reading progress is saved in this browser</span></footer></div>';
  host.innerHTML=h;updTick();
  function panel(u,focus){
    hu=u;LS.set('bmHomeUnit',u);
    host.querySelectorAll('.dp-tab').forEach(function(b){var on=b.dataset.u===String(u);b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;if(on&&focus)b.focus()});
    var P=$('dp-panel');if(!P)return;
    var ts=TOP.filter(function(t){return t.u===u}),sl=level()==='sl',vis=ts.filter(function(t){return !(sl&&t.hl)}),hl=sl?0:ts.filter(function(t){return t.hl}).length,pc=upct(u),uu=u==='t'?'t':String(u);
    P.style.setProperty('--uc',ucol(u));P.style.setProperty('--ut2',utint(u));P.setAttribute('aria-labelledby','dp-tab-'+u);
    P.innerHTML='<div class="dp-ph"><span class="co-ic">'+bmIco(u,26,'#fff')+'</span><div class="dp-pt"><small>'+(u==='t'?'Toolkit':'Unit '+u)+' · '+vis.length+' topic'+(vis.length===1?'':'s')+(hl?' · '+hl+' HL':'')+'</small><h3>'+esc(u==='t'?'Business management toolkit':UNITS[u])+'</h3></div><span class="dp-big">'+pc+'<small>% read</small></span></div>'+
     '<ol class="v2-toc dp-grid">'+ts.map(function(t){var n=subsOf(t.id).length,r=Math.min(n,sectionsRead(t.id)),d=n&&r>=n,segs='';
       for(var i=0;i<n;i++)segs+='<i class="'+(i<r?'on':'')+'"></i>';
       return '<li class="'+(t.hl?'hlt':'')+'"><button type="button" class="dp-tile'+(d?' lit':r?' dim':'')+'" data-open="'+t.id+'" title="'+esc(t.sum||t.t)+'"><span class="dp-top"><span class="dp-n">'+esc(t.n)+'</span>'+(t.hl?'<span class="hlp">HL</span>':'')+'<span class="dp-st">'+(d?'Done ✓':r?r+' of '+n:'New')+'</span></span><b>'+esc(t.short)+'</b><span class="dp-segs" aria-hidden="true">'+segs+'</span></button></li>'}).join('')+'</ol>'+
     '<div class="dp-act"><span>Practise '+(u==='t'?'the toolkit':'Unit '+u)+':</span><button type="button" data-ua="cards">'+bmIco('cards',16)+'Flashcards</button><button type="button" data-ua="qs">'+bmIco('doc',16)+'Exam questions</button></div>';
    P.querySelectorAll('[data-open]').forEach(function(b){b.onclick=function(){openTopic(b.dataset.open)}});
    P.querySelectorAll('[data-ua]').forEach(function(b){b.onclick=function(){var a=b.dataset.ua;
      if(a==='cards'){goPage('flashcards');if(window.bmPxTab)bmPxTab('cards');if(window.bmFc&&bmFc.openUnit)bmFc.openUnit(uu)}
      else if(window.bmQBUnit)bmQBUnit(uu,a==='mini'?'paper':'')}});
  }
  window.bmHomeUnit=function(u){hu=u;LS.set('bmHomeUnit',u);if($('dp-panel'))panel(u)};
  host.querySelectorAll('.dp-tab').forEach(function(b){b.onclick=function(){panel(b.dataset.u==='t'?'t':+b.dataset.u)}});
  var tl=host.querySelector('.dp-tabs');if(tl)tl.onkeydown=function(e){var k=e.key,i=units.indexOf(hu);if(k==='ArrowRight'||k==='ArrowDown')i=(i+1)%units.length;else if(k==='ArrowLeft'||k==='ArrowUp')i=(i+units.length-1)%units.length;else if(k==='Home')i=0;else if(k==='End')i=units.length-1;else return;e.preventDefault();panel(units[i],true)};
  panel(hu);
  host.querySelectorAll('[data-open]').forEach(function(b){b.onclick=function(){openTopic(b.dataset.open)}});
  host.querySelectorAll('[data-fc]').forEach(function(b){b.onclick=function(){fc(b.dataset.fc,b.dataset.mode)}});
  host.querySelectorAll('[data-tool]').forEach(function(b){b.onclick=function(){goPage(b.dataset.tool)}});
  host.querySelectorAll('[data-term]').forEach(function(b){b.onclick=function(){b.blur();if(window.bmOpenTerm&&b.dataset.term)window.bmOpenTerm(b.dataset.term)}});
}
function tool(p,ic,t,d){return '<button type="button" class="v2-tool" data-tool="'+p+'">'+ic.replace('width="16" height="16"','width="28" height="28"')+'<span><b>'+t+'</b><span>'+d+'</span></span></button>'}
function fc(tid,mode){if(window.bmFc&&window.bmFc.openTopic){window.bmFc.openTopic(tid,mode||'flash')}goPage('flashcards')}

/* ---------------------------------------------------------------- topic reader */
var notes=$('page-notes'),content=notes.querySelector('.content');
var band=document.createElement('div');band.className='tband';band.id='tband';
var reader=document.createElement('div');reader.className='treader';
var tmain=document.createElement('div');tmain.className='tmain';tmain.id='tmain';
var taside=document.createElement('aside');taside.className='taside';taside.id='taside';taside.setAttribute('aria-label','In this topic');
while(content.firstChild)tmain.appendChild(content.firstChild);
reader.appendChild(tmain);reader.appendChild(taside);content.appendChild(band);content.appendChild(reader);
var curTopic=null,prepared={};
function prepTopic(sec){
  if(prepared[sec.id])return;prepared[sec.id]=1;
  var t=TI[sec.id],card=sec.querySelector('.card')||sec;
  sec.style.setProperty('--uc',ucol(t.u));
  var mapH=$(sec.id+'-map');
  if(mapH&&!mapH.dataset.wrapped){mapH.dataset.wrapped='1';var det=document.createElement('details');det.className='smap';det.innerHTML='<summary><b>Syllabus checklist</b><span>What the IB guide says you must be able to do, and how it can be asked</span></summary>';
    var nx=mapH.nextElementSibling,mv=[];while(nx&&!(nx.tagName==='H3'&&nx.classList.contains('sub'))){mv.push(nx);nx=nx.nextElementSibling}
    mapH.parentNode.insertBefore(det,mapH);mv.forEach(function(e){det.appendChild(e)});mapH.hidden=true}
  sec.querySelectorAll('dl.defs').forEach(function(dl){if(dl.dataset.cl)return;dl.dataset.cl='1';var n=dl.children.length;if(n<=6)return;dl.classList.add('clamp');
    var b=document.createElement('button');b.type='button';b.className='defs-more';b.textContent='Show all '+n+' key terms';b.setAttribute('aria-expanded','false');b.onclick=function(){var open=dl.classList.toggle('clamp')===false;b.textContent=open?'Show fewer key terms':'Show all '+n+' key terms';b.setAttribute('aria-expanded',open?'true':'false');if(!open){var h=dl.closest('section,.sec')||dl;var y=h.getBoundingClientRect().top+scrollY-130;if(h.getBoundingClientRect().top<0)scrollTo({top:y})}};dl.parentNode.insertBefore(b,dl.nextSibling)});
  var subs=subsOf(sec.id);
  subs.forEach(function(s,i){
    var h=$(s[0]);if(!h)return;
    var sn=document.createElement('span');sn.className='snum';sn.textContent='Section '+String(i+1).padStart(2,'0')+(s[2]?' · HL':'');h.insertBefore(sn,h.firstChild);
    var px=V2.plain[s[0]];
    if(px){var box=document.createElement('div');box.className='v2x';
      var tx=(V2.tx||{})[h.id];
      box.innerHTML='<div class="pw"><div class="pw-h">'+I.bulb+'In plain words</div><p>'+esc(px[0])+'</p>'+(tx&&tx.some(function(p){return /^<h4/.test(p)})?'<button type="button" class="pw-more" data-s="'+h.id+'">'+I.book+'<span>Read the full explanation</span><i aria-hidden="true">→</i></button>':'')+'</div><div class="txb"><p class="txb-lead">'+esc(px[0])+'</p>'+(tx?tx.map(function(p){return /^<(h4|div|aside|ul|ol|p |figure|table)/.test(p)?p:'<p>'+p+'</p>'}).join(''):'')+'</div>'+(px[1]?'<aside class="tl"><div class="tl-h">Think of it like</div><p>'+esc(px[1])+'</p></aside>':'')+(tx?'<div class="txb-sum">Summary and exam notes</div>':'');
      h.parentNode.insertBefore(box,h.nextSibling)}
  });
  // start-here box + videos at the top of the card
  var x=V2.intro[sec.id];
  var top=document.createElement('div');
  var tc=C.byTopic[sec.id]||0;
  top.innerHTML='<div class="ttools">'+(tc?'<button type="button" data-a="flash">'+I.cards+'Flashcards <span>'+tc+'</span></button>'+((V2.counts.pq||{})[sec.id]?'<button type="button" data-a="qs"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4M10 12h6M10 16h6"/></svg>Exam questions <span>'+V2.counts.pq[sec.id]+'</span></button>':'')+'<button type="button" data-a="write">'+I.pen+'Write definitions</button>':((V2.counts.pq||{})[sec.id]?'<button type="button" data-a="qs"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4M10 12h6M10 16h6"/></svg>Exam questions <span>'+V2.counts.pq[sec.id]+'</span></button>':''))+'<button type="button" data-a="vids">'+I.play+'Videos <span>'+((V2.vids[sec.id]||[]).length)+'</span></button><button type="button" class="rd-tog" data-a="read" aria-pressed="false">'+I.book+'Textbook view</button></div>'+
   (x?'<div class="tstart"><div class="v2-eyebrow">Start here · no prior knowledge needed</div><h2>What this topic is about</h2><p>'+esc(x[1])+'</p><div class="tout"><b style="color:var(--tx2)">By the end you can:</b></div><ul>'+x[2].map(function(l){return '<li>'+esc(l)+'</li>'}).join('')+'</ul></div>':'')+
   videoBlock(sec.id);
  card.insertBefore(top,card.firstChild);
  setRead(document.documentElement.getAttribute('data-read')||'summary');
  top.querySelectorAll('[data-a]').forEach(function(b){b.onclick=function(){var a=b.dataset.a;
    if(a==='read'){setRead(document.documentElement.getAttribute('data-read')==='textbook'?'summary':'textbook');return}
    if(a==='gloss'){glState.topic=sec.id;glState.unit='all';goPage('glossary')}
    else if(a==='vids'){var v=sec.querySelector('.tvids');if(v)v.scrollIntoView({behavior:'smooth',block:'start'})}else if(a==='qs'){if(window.bmQB)window.bmQB(sec.id)}else if(a==='mini'){if(window.bmMini)window.bmMini(sec.id)}
    else fc(sec.id,a)}});
  // footer
  var i=t.i,prev=TOP[i-1],next=TOP[i+1];
  while(next&&next.hl&&level()==='sl'){next=TOP[next.i+1]}
  var foot=document.createElement('div');
  foot.innerHTML='<div class="tdone"><b>Finished '+esc(t.n)+'?</b><span style="color:var(--tx3);font-size:14px">Check yourself with the flashcards, then move on.</span><span class="sp"></span>'+(tc?'<button type="button" class="v2-btn" data-a="flash">'+I.cards+'Flashcards</button>':'')+'<button type="button" class="v2-btn pri" data-a="mark">'+I.check+'Mark as read</button></div>'+
   '<nav class="tnext" aria-label="Next and previous topic">'+(prev?'<button type="button" data-go="'+prev.id+'"><span>← Previous</span><b>'+esc(prev.n+' '+prev.short)+'</b></button>':'<span></span>')+(next?'<button type="button" class="nx" data-go="'+next.id+'"><span>Next →</span><b>'+esc(next.n+' '+next.short)+'</b></button>':'')+'</nav>';
  card.appendChild(foot);
  foot.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){openTopic(b.dataset.go)}});
  foot.querySelectorAll('[data-a="flash"]').forEach(function(b){b.onclick=function(){fc(sec.id,'flash')}});
  foot.querySelector('[data-a="mark"]').onclick=function(){done[sec.id]=subs.map(function(s){return s[0]});LS.set('bmV2Done',done);renderBand(sec.id);updTick();this.innerHTML=I.check+'Read';};
  // key-term lists: make dt open the sheet
  sec.querySelectorAll('.defs dt').forEach(function(dt){var id=AL[norm(dt.textContent)];if(id){dt.innerHTML='<button type="button" class="gt" data-t="'+id+'">'+dt.innerHTML+'</button>'}});
  stackTables(sec);
  linkTermsIn(sec,false);
}
function goToc(tid){if(window.bmHomeUnit&&TI[tid])window.bmHomeUnit(TI[tid].u);goPage('home');try{history.replaceState(null,'','#/home/'+tid)}catch(e){}setTimeout(function(){var b=document.querySelector('#v2home .v2-toc [data-open="'+tid+'"]');if(!b)return;
  document.querySelectorAll('#v2home li.here').forEach(function(x){x.classList.remove('here')});b.parentNode.classList.add('here');
  var y=b.getBoundingClientRect().top+scrollY-innerHeight*0.35;window.scrollTo({top:Math.max(0,y),behavior:'instant'});b.focus({preventScroll:true})},30)}
window.bmGoToc=goToc;
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a.xref');if(!a)return;e.preventDefault();var t=a.dataset.xt,sid=a.dataset.xs;window.bmOpenTopic(t);if(sid)setTimeout(function(){var h=document.getElementById(sid);if(h){var _tb=document.getElementById('tsticky'),st=(document.getElementById('v2top')||{offsetHeight:61}).offsetHeight+(_tb?_tb.offsetHeight:56)+18;scrollTo({top:h.getBoundingClientRect().top+scrollY-st,behavior:'instant'})}},320)});document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.pw-more');if(!b)return;var h=document.getElementById(b.dataset.s);setRead('textbook');if(h){var _tb=document.getElementById('tsticky'),st=(document.getElementById('v2top')||{offsetHeight:61}).offsetHeight+(_tb?_tb.offsetHeight:56)+18;scrollTo({top:h.getBoundingClientRect().top+scrollY-st,behavior:'instant'})}});function stickyBar(tid,next){var sb=$('tsticky');if(!sb){sb=document.createElement('div');sb.id='tsticky';var _w=document.createElement('div');_w.id='tsw';_w.appendChild(sb);var _hd=$('v2top');if(_hd&&_hd.parentNode)_hd.parentNode.insertBefore(_w,_hd.nextSibling);else document.body.appendChild(_w);
   var upd=function(){var pg=$('page-notes'),band=pg&&pg.querySelector('.tband');var show=pg&&pg.classList.contains('active')&&band&&band.getBoundingClientRect().bottom<($('v2top').offsetHeight+4);
     var _hh=$('v2top').offsetHeight;if(sb.parentNode.id==='tsw')sb.parentNode.style.top=_hh+'px';else sb.style.top=_hh+'px';sb.classList.toggle('on',!!show);document.documentElement.style.setProperty('--stick-top',($('v2top').offsetHeight+(show?sb.offsetHeight:0)+14)+'px');
     if(show){var on=band.querySelector('.tsteps button.on'),lab=sb.querySelector('.ts-cur .ts-cs');if(lab)lab.textContent=on?on.textContent.replace(/^\s*\d+(\s*·\s*HL)?\s*/,''):'Sections'}
     else{var m=sb.querySelector('.ts-menu');if(m)m.hidden=true}};
   var _ut;window.addEventListener('scroll',function(){upd();clearTimeout(_ut);_ut=setTimeout(upd,220)},{passive:true});window.addEventListener('resize',upd);sb._upd=upd;var _v2=$('v2top');if(window.ResizeObserver&&_v2)new ResizeObserver(function(){upd()}).observe(_v2);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(upd);
   document.addEventListener('click',function(e){if(!sb.contains(e.target)){var m=sb.querySelector('.ts-menu');if(m&&!m.hidden){m.hidden=true;sb.querySelector('.ts-cur').setAttribute('aria-expanded','false')}}})}
  var t=TI[tid],subs=subsOf(tid);
  sb.innerHTML='<div class="ts-in"><button type="button" class="ts-back" aria-label="Back to contents"><i aria-hidden="true">←</i><span>Contents</span></button><b class="ts-title">'+esc(t.n)+' <span>'+esc(t.short)+'</span></b>'+
   '<div class="ts-read" role="group" aria-label="How to show the notes"><button type="button" data-m="summary" title="Cheat sheet">'+I.cards+'<span>Cheat sheet</span></button><button type="button" data-m="textbook" title="Textbook">'+I.book+'<span>Textbook</span></button></div>'+'<div class="ts-sec"><button type="button" class="ts-cur" aria-haspopup="true" aria-expanded="false"><span class="ts-tk">'+esc(t.n+' '+t.short)+'</span><span class="ts-cs">Sections</span><i aria-hidden="true">▾</i></button><div class="ts-menu" hidden>'+subs.map(function(s,i){return '<button type="button" data-s="'+s[0]+'"><small>'+String(i+1).padStart(2,'0')+'</small>'+esc(s[1])+'</button>'}).join('')+'</div></div>'+
   (next?'<button type="button" class="ts-next" aria-label="Next topic: '+esc(next.n+' '+next.short)+'"><span>'+esc(next.n===t.n?next.n+' '+(/HL/.test(next.short)?'HL':next.short):next.n)+'</span> →</button>':'')+'</div>';
  sb.querySelector('.ts-back').onclick=function(){goToc(tid)};
  var nx=sb.querySelector('.ts-next');if(nx)nx.onclick=function(){openTopic(next.id)};
  sb.querySelectorAll('.ts-read button').forEach(function(b){b.onclick=function(){var hs=[].slice.call(document.querySelectorAll('.page.active h3.sub')),cur=null;hs.forEach(function(h){if(h.offsetParent&&h.getBoundingClientRect().top<180)cur=h});var off=cur?cur.getBoundingClientRect().top:0;setRead(b.dataset.m);if(cur)scrollTo({top:cur.getBoundingClientRect().top+scrollY-off})}});
  var cur=sb.querySelector('.ts-cur'),menu=sb.querySelector('.ts-menu');
  cur.onclick=function(){menu.hidden=!menu.hidden;cur.setAttribute('aria-expanded',menu.hidden?'false':'true')};
  menu.querySelectorAll('button').forEach(function(b){b.onclick=function(){menu.hidden=true;cur.setAttribute('aria-expanded','false');var s=document.querySelector('.tband .tsteps [data-s="'+b.dataset.s+'"]');if(s)s.click()}});
  sb._upd();
}
function videoBlock(tid){
  var vs=V2.vids[tid]||[],R=(V2.res||{})[tid]||[],nq=(V2.counts.pq||{})[tid]||0;
  if(!vs.length&&!R.length&&!nq)return '';
  var h='<section class="tvids" aria-label="Videos and resources"><div class="tvids-h"><b>Videos and resources</b><span>Links open in a new tab</span></div>';
  if(vs.length)h+='<div class="vcards">'+vs.slice(0,6).map(function(v){
    var url='https://www.youtube.com/watch?v='+v.id+(v.s?'&t='+v.s+'s':'');
    return '<a class="vcard" href="'+url+'" target="_blank" rel="noopener"><span class="vplay">'+PLAY+'</span><span><b>'+esc(v.t)+'</b><small>'+esc(v.ch)+'</small>'+(v.n?'<em>'+esc(v.n)+'</em>':'')+'</span></a>'}).join('')+'</div>'+(vs.length>3?'<button type="button" class="vmore" data-n="'+Math.min(6,vs.length)+'" onclick="var a=this.parentNode.classList.toggle(\'all\');this.textContent=a?\'Show fewer videos\':\'Show all \'+this.dataset.n+\' videos\'">Show all '+Math.min(6,vs.length)+' videos</button>':'');
  h+='<div class="tres"><span class="tres-l">Practise and read more</span>'+(nq?'<button type="button" class="tres-b" onclick="bmQB(\''+tid+'\')">'+nq+' exam questions on this site <span aria-hidden="true">→</span></button>':'')+
    R.map(function(r){return '<a class="tres-a" href="'+r[1]+'" target="_blank" rel="noopener">'+esc(r[0])+' <span aria-hidden="true">↗</span></a>'}).join('')+'</div>';
  return h+'</section>';
}
function renderBand(tid){
  var t=TI[tid],u=t.u,subs=subsOf(tid),r=done[tid]||[];
  band.style.setProperty('--uc',ucol(u));
  var next=TOP[t.i+1];while(next&&next.hl&&level()==='sl')next=TOP[next.i+1];
  band.innerHTML='<div class="tband-in"><div class="tband-top"><span>'+(u==='t'?'Toolkit':'Unit '+u+' · '+esc(UNITS[u]))+' · topic '+(TOP.filter(function(x){return x.u===u}).indexOf(t)+1)+' of '+TOP.filter(function(x){return x.u===u}).length+'</span><span style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" data-b="home">← Contents</button>'+(next?'<button type="button" data-b="next">Next: '+esc(next.n+' '+next.short)+' →</button>':'')+'</span></div>'+
   '<div class="tband-main"><span class="tband-ic">'+bmIco(u,32,'currentColor')+'</span><div class="tband-num">'+esc(t.n)+'</div><div class="tband-t"><h1>'+esc(t.t)+(t.hl?' <span class="hlp">HL</span>':'')+'</h1><p>'+esc(t.sum)+'</p></div></div>'+
   '<nav class="tsteps" aria-label="Sections in this topic">'+subs.map(function(s,i){return '<button type="button" data-s="'+s[0]+'" class="'+(r.indexOf(s[0])>-1?'done':'')+(s[2]?' hls':'')+'"><small>'+String(i+1).padStart(2,'0')+(s[2]?' · HL':'')+'</small>'+esc(s[1])+'</button>'}).join('')+'</nav></div>';
  band.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){var el=$(b.dataset.s);if(el)el.scrollIntoView({behavior:'smooth',block:'start'})}});
  band.querySelector('[data-b="home"]').onclick=function(){goToc(tid)};
  stickyBar(tid,next);
  var nb=band.querySelector('[data-b="next"]');if(nb)nb.onclick=function(){openTopic(next.id)};
  if(level()==='sl')band.querySelectorAll('.hls').forEach(function(b){b.hidden=true});
}
function renderAside(tid){
  var subs=subsOf(tid);var terms=GL.filter(function(g){return g.u===tid&&!(g.h&&level()==='sl')});
  taside.innerHTML='<div class="tsidebox"><h4>In this topic</h4><ul class="toutline">'+subs.filter(function(s){return !(s[2]&&level()==='sl')}).map(function(s){return '<li><button type="button" data-s="'+s[0]+'">'+esc(s[1])+'</button></li>'}).join('')+'</ul></div>'+
   (terms.length?'<div class="tsidebox tkt"><div class="tkt-h"><h4>Key terms · '+terms.length+'</h4><button type="button" class="tkt-gl" onclick="goPage(\'glossary\')">Glossary →</button></div><div class="tterms">'+terms.map(function(g){return '<button type="button" data-t="'+g.id+'">'+esc(g.t)+'</button>'}).join('')+'</div></div>':'');
  taside.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){var el=$(b.dataset.s);if(el)el.scrollIntoView({behavior:'smooth',block:'start'})}});
}
function showTopic(tid,sub){
  var sec=$(tid);if(!sec||!TI[tid])tid='u11',sec=$(tid);
  document.querySelectorAll('#page-notes .section').forEach(function(s){s.classList.toggle('cur',s===sec)});
  curTopic=tid;LS.set('bmV2Last',tid);
  prepTopic(sec);renderBand(tid);renderAside(tid);
  if(sub){setTimeout(function(){var el=$(sub);if(el)el.scrollIntoView({behavior:'smooth',block:'start'})},40)}
  else window.scrollTo({top:0,behavior:'instant'});
  setHash('notes/'+tid);spy();
}
window.bmV2Show=showTopic;
// scroll spy: highlight current section, record sections read
var spyT=null;
function spy(){
  if(!curTopic||!notes.classList.contains('active'))return;
  var subs=subsOf(curTopic),cur=null;
  subs.forEach(function(s){var el=$(s[0]);if(el&&el.offsetParent&&el.getBoundingClientRect().top<window.innerHeight*0.35)cur=s[0]});
  band.querySelectorAll('[data-s]').forEach(function(b){b.classList.toggle('on',b.dataset.s===cur)});
  taside.querySelectorAll('[data-s]').forEach(function(b){b.classList.toggle('on',b.dataset.s===cur)});
  if(cur){var d=done[curTopic]||(done[curTopic]=[]);var idx=subs.findIndex(function(s){return s[0]===cur});
    for(var k=0;k<idx;k++){if(d.indexOf(subs[k][0])<0){d.push(subs[k][0]);var b=band.querySelector('[data-s="'+subs[k][0]+'"]');if(b)b.classList.add('done')}}
    LS.set('bmV2Done',done)}
  var on=band.querySelector('.tsteps button.on');
  if(on){var nav=on.parentNode,l=on.offsetLeft-nav.offsetLeft;if(l<nav.scrollLeft||l+on.offsetWidth>nav.scrollLeft+nav.clientWidth)nav.scrollTo({left:l-20,behavior:'smooth'})}
}
window.addEventListener('scroll',function(){if(spyT)return;spyT=setTimeout(function(){spyT=null;spy()},120)},{passive:true});

/* tables that turn into cards on phones */
function stackTables(root){
  root.querySelectorAll('.tbl table').forEach(function(tb){
    if(tb.classList.contains('stackable'))return;
    var hr=tb.querySelector('thead tr')||tb.querySelector('tr');if(!hr)return;
    var ths=[].map.call(hr.children,function(c){return c.textContent.trim()});
    if(ths.length<2||ths.length>5||tb.querySelector('[colspan],[rowspan]'))return;
    tb.querySelectorAll('tbody tr').forEach(function(tr){[].forEach.call(tr.children,function(td,i){if(ths[i])td.setAttribute('data-label',ths[i])})});
    if(tb.querySelector('thead'))tb.classList.add('stackable');
  });
}

/* ---------------------------------------------------------------- glossary links inside text */
var STOP={};('business,businesses,people,place,change,range,mean,mode,data,define,describe,state,explain,analyse,apply,comment,evaluate,discuss,recommend,justify,examine,calculate,construct,outline,suggest,compare,contrast,identify,distinguish,process,processes,service,services,structure,knowledge,company,companies,core,control,speed,purpose,internal,external,vertical,horizontal,formal,informal,lean,security,output,outputs,inputs,target,launch,introduction,development,decline,maturity,saturation,application,evaluation,assessment,assessment objectives,case study,command terms,needs,wants,share,accounts,motivate,motivated,demotivated,AI,IP,IoT,VR,EV,HP,IA,AOs,AO1,AO2,AO3,AO4,EST,LFT,medium,focus').split(',').forEach(function(w){STOP[norm(w)]=1});
var ACRO={};['NPV','ARR','PED','USP','MNC','FDI','ROCE','TQM','JIT','JIC','CSR','BCG','STEEPLE','SWOT','MIS','CRM','IPO','NGO','ESG','PLC','PRP','NBV','CPA','PPP','QA','QC','NEV','NMV'].forEach(function(a){ACRO[a]=1});
var NLKEEP={'Share':1,'Interest':1,'Superior':1,'Planning (management function)':1,'Organising (management function)':1,'Commanding (management function)':1,'Coordinating (management function)':1,'Controlling (management function)':1,'Activity (critical path)':1};
var termRe=null,termMap={};
function buildRe(){
  var keys=[];
  function add(k0,id){var k=norm(k0);if(!k||termMap[k])return;termMap[k]=id;keys.push(k0)}
  GL.forEach(function(g){if(g.nl&&NLKEEP[g.t])return;[g.t].concat(g.al||[]).forEach(function(a){
    var clean=a.replace(/\s*\((?:HL|SL)\)\s*$/,'').replace(/\s*\([^)]*\)\s*$/,'').trim();
    var k=norm(clean);if(!k||k.length<4||STOP[k])return;
    add(clean,g.id);
    if(/[^aeiou]y$/i.test(clean))add(clean.slice(0,-1)+'ies',g.id);
  })});
  Object.keys(ACRO).forEach(function(a){var id=AL[norm(a)];if(id){termMap[norm(a)]=id;keys.push(a)}});
  keys.sort(function(a,b){return b.length-a.length});
  var pat=keys.map(function(k){return k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/\s+/g,'[\\s\\-]+')}).join('|');
  termRe=new RegExp('(^|[^A-Za-z0-9])((?:'+pat+')(?:e?s)?)(?![A-Za-z0-9])','gi');
}
function lookTerm(w){var k=norm(w),id=termMap[k];if(id)return id;
  if(/ies$/.test(k)&&termMap[k.slice(0,-3)+'y'])return termMap[k.slice(0,-3)+'y'];
  if(/es$/.test(k)&&termMap[k.slice(0,-2)])return termMap[k.slice(0,-2)];
  if(/s$/.test(k)&&termMap[k.slice(0,-1)])return termMap[k.slice(0,-1)];
  return AL[k]&&!STOP[k]?AL[k]:null}
var GT_SKIP='h1,h2,h3,h4,h5,h6,summary,button,a,svg,code,kbd,b.k,[role=button],.gt,script,style,textarea,input,select,option,label,.ttools,.tstart,.tvids,.tdone,.tnext,.annotated-answer,.model,.fbox,.feq,.cs-steps,.tsteps,.tsidebox,.ts-menu,.anum,.badge,.hltag,.ex-tabs,.chs>i,.rst i,.steps5 i,.calc-steps,.v2-eyebrow,.pagehead h2,.mem,.dt-key,.swq-t,.icard-h,.rph-h,.e3c>b,.steps5 b,.stp-word,.sw-mem,.swot-tbl th,.kc-h,.kc-links,.sic,.txex-h,.txk,[data-nogl]';
var GT_BLK='p,li,td,th,dd,dt,figcaption,blockquote,.ibox,.ex-q,.acont,.cbody,.fig-note,.e3c,.rph,.lb-h,.fx-use,.fx-ex,.pcb,.case,div';
function linkTermsIn(root,once){
  if(!root||root.dataset.gl)return;root.dataset.gl='1';
  if(window.bmChain)window.bmChain(root);
  if(window.bmCaseLink)window.bmCaseLink(root);
  if(!termRe)buildRe();
  var seen=new WeakMap();
  function seenOf(el){var bl=el.closest('.txb')||el.closest(GT_BLK)||el,sn=seen.get(bl);if(!sn){sn={};seen.set(bl,sn)}return sn}
  root.querySelectorAll('.txb b').forEach(function(b){if(b.children.length||b.closest('.gt,button,a'))return;var id=lookTerm(b.textContent);if(!id)return;
    var sn=seenOf(b.parentNode);if(sn[id])return;sn[id]=1;
    b.innerHTML='<span class="gt" role="button" tabindex="0" data-t="'+id+'">'+esc(b.textContent)+'</span>'});
  var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
    if(!n.nodeValue||n.nodeValue.length<3||!/[A-Za-z]{3}/.test(n.nodeValue))return NodeFilter.FILTER_REJECT;
    var p=n.parentNode;if(!p||!p.closest||p.closest(GT_SKIP))return NodeFilter.FILTER_REJECT;
    return NodeFilter.FILTER_ACCEPT}});
  var nodes=[],n;while(n=walker.nextNode())nodes.push(n);
  nodes.forEach(function(node){
    var txt=node.nodeValue,out=[],m,guard=0;
    var sn=seenOf(node.parentNode);
    termRe.lastIndex=0;
    while(guard++<200&&(m=termRe.exec(txt))){
      var word=m[2],start=m.index+m[1].length,end=start+word.length;
      if(m[0].length===0){termRe.lastIndex++;continue}
      var id=lookTerm(word);
      if(id&&!sn[id]&&!(ACRO[word.toUpperCase()]&&word!==word.toUpperCase())){sn[id]=1;out.push([start,end,id])}
      termRe.lastIndex=end;
    }
    if(!out.length)return;
    var frag=document.createDocumentFragment(),last=0;
    out.forEach(function(o){frag.appendChild(document.createTextNode(txt.slice(last,o[0])));var b=document.createElement('span');b.setAttribute('role','button');b.tabIndex=0;b.className='gt';b.dataset.t=o[2];b.textContent=txt.slice(o[0],o[1]);frag.appendChild(b);last=o[1]});
    frag.appendChild(document.createTextNode(txt.slice(last)));
    node.parentNode.replaceChild(frag,node);
  });
}
function prevHeading(el){var n=el;while(n&&!(n.matches&&n.matches('h3.sub'))){n=n.previousElementSibling||n.parentNode;if(n&&n.classList&&n.classList.contains('section'))return n.id}return n?n.id:'x'}

/* ---------------------------------------------------------------- term sheet */
var sheet=document.createElement('div');sheet.id='tsheet';sheet.setAttribute('role','dialog');sheet.setAttribute('aria-modal','true');sheet.setAttribute('aria-label','Glossary term');sheet.hidden=false;
var scrim=document.createElement('div');scrim.id='tscrim';
document.body.appendChild(scrim);document.body.appendChild(sheet);
scrim.onclick=closeSheet;
var lastFocus=null;
function related(g){
  var out=[],seen={};seen[g.id]=1;
  var txt=norm(g.d+' '+g.p);
  GL.forEach(function(o){if(seen[o.id])return;var k=norm(o.t);if(k.length>4&&(' '+txt+' ').indexOf(' '+k+' ')>-1){seen[o.id]=1;out.push(o)}});
  GL.forEach(function(o){if(out.length>=8||seen[o.id]||o.u!==g.u)return;seen[o.id]=1;out.push(o)});
  return out.slice(0,8);
}
function openTerm(id){
  var g=GI[id];if(!g)return;lastFocus=document.activeElement;
  var u=unitOf(g.u),t=TI[g.u];
  sheet.style.setProperty('--uc',ucol(u));
  var src=[];if(g.src.indexOf('C')>-1)src.push('Cambridge (Stimpson and Smith)');if(g.src.indexOf('H')>-1)src.push('Hodder (Surridge, Gillespie and Mills)'+(g.hg?' glossary':''));
  sheet.innerHTML='<div class="ts-head"><span class="v2-eyebrow">'+(t?esc(t.n+' · '+t.short):g.u==='exam'?'Exam skills':'')+(g.h?' · HL':'')+'</span><button type="button" class="ts-x" aria-label="Close">'+I.x+'</button></div>'+
   '<div class="ts-body"><h2 id="ts-title">'+esc(g.t)+'</h2>'+
   '<div class="ts-sec"><div class="ts-lab"><span>Exam definition</span><span>learn the key words</span></div><div class="ts-def">'+esc(g.d)+'</div></div>'+
   '<div class="ts-sec"><div class="ts-lab"><span>In plain words</span></div><div class="ts-plain">'+esc(g.p)+'</div></div>'+
   '<div class="ts-sec"><div class="ts-lab"><span>Example</span></div><div class="ts-ex">'+esc(g.e)+'</div></div>'+
   (g.x?'<div class="ts-sec"><div class="ts-lab"><span>Watch out</span></div><div class="ts-x2">'+esc(g.x)+'</div></div>':'')+
   '<div class="ts-sec ts-acts">'+(t?'<button type="button" class="v2-btn" data-a="notes">'+I.book+'Show in '+esc(t.n)+' notes</button>':'')+(t&&C.byTopic[g.u]?'<button type="button" class="v2-btn" data-a="write">'+I.pen+'Write definitions</button>':'')+'<button type="button" class="v2-btn" data-a="copy">'+I.link+'<span>Copy definition</span></button></div>'+
   '<div class="ts-sec"><div class="ts-lab"><span>Related terms</span></div><div class="ts-rel">'+related(g).map(function(o){return '<button type="button" data-t="'+o.id+'">'+esc(o.t)+'</button>'}).join('')+'</div></div>'+
   (src.length?'<p class="ts-src">Checked against: '+src.join(' · ')+'. Written in plain English with the key words a mark scheme looks for.</p>':(g.u==='exam'?'<p class="ts-src">From the IB guide and command terms; written with the key words a mark scheme looks for.</p>':'<p class="ts-src">Standard textbook definition, written with the key words a mark scheme looks for.</p>'))+'</div>';
  sheet.classList.add('open');scrim.classList.add('open');
  sheet.querySelector('.ts-x').onclick=closeSheet;
  var nb=sheet.querySelector('[data-a="notes"]');if(nb)nb.onclick=function(){closeSheet();window.bmGoToTerm(g)};
  var wb=sheet.querySelector('[data-a="write"]');if(wb)wb.onclick=function(){closeSheet();fc(g.u,'write')};
  sheet.querySelector('[data-a="copy"]').onclick=function(){var b=this,lab=b.querySelector('span'),txt=g.t+': '+g.d;var done=function(){lab.textContent='Copied';setTimeout(function(){lab.textContent='Copy definition'},1600)};
    var fb=function(){var ta=document.createElement('textarea');ta.value=txt;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done()}catch(e){lab.textContent='Could not copy'}ta.remove()};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(done,fb);else fb()};
  setTimeout(function(){sheet.querySelector('.ts-x').focus()},30);
}
function findTermIn(sec,g){if(!sec)return null;return sec.querySelector('.gt[data-t="'+g.id+'"]')}
window.bmOpenTerm=openTerm;
function closeSheet(){if(!sheet.classList.contains('open'))return;sheet.classList.remove('open');scrim.classList.remove('open');if(lastFocus&&lastFocus.focus)try{lastFocus.focus()}catch(e){}}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-t]');if(b&&GI[b.dataset.t]){e.preventDefault();openTerm(b.dataset.t)}});
document.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('gt')&&e.target.dataset.t){e.preventDefault();openTerm(e.target.dataset.t)}});

/* ---------------------------------------------------------------- glossary page */
var glState={q:'',unit:'all',topic:null};
function renderGlossary(){
  var host=$('v2gloss');if(!host)return;
  if(!host.dataset.built){host.dataset.built='1';
    host.innerHTML='<div class="v2-page"><div class="gl-head"><div><div class="v2-eyebrow">Every term in the course</div><h1 class="v2-h1" style="margin-bottom:8px">Glossary</h1><p class="v2-lede" style="margin:0">Exam-style definitions for every term, written the way markschemes reward. Tap a term for plain words and an example.</p></div></div>'+
     '<div class="gl-tools"><label class="gl-q">'+I.search+'<input id="gl-q" type="search" placeholder="Search '+GL.length+' terms, e.g. gearing, liability, kaizen" autocomplete="off" aria-label="Search the glossary"></label><span class="gl-count" id="gl-count"></span></div>'+
     '<div class="gl-mode" id="gl-mode" role="group" aria-label="What to show"><button type="button" data-m="exam">Exam definitions</button><button type="button" data-m="plain">Plain words</button><button type="button" data-m="test">Test me</button></div>'+
     '<div class="gl-units" id="gl-units" role="group" aria-label="Filter by unit"></div><div class="gl-az" id="gl-az" aria-label="Jump to letter"></div><div id="gl-list"></div></div>';
    $('gl-q').oninput=function(){glState.q=this.value;drawGl()};
    $('gl-mode').querySelectorAll('button').forEach(function(b){b.onclick=function(){glState.mode=b.dataset.m;glState.open=null;drawGl()}});
  }
  $('gl-q').value=glState.q;drawGl();
}
function drawGl(){
  var units=[['all','All'],['1','Unit 1'],['2','Unit 2'],['3','Unit 3'],['4','Unit 4'],['5','Unit 5'],['t','Toolkit'],['x','Exam']];
  var uh=units.map(function(u){return '<button type="button" data-u="'+u[0]+'" class="'+(glState.unit===u[0]&&!glState.topic?'on':'')+'">'+u[1]+'</button>'}).join('');
  if(glState.topic)uh+='<button type="button" class="on" data-clear="1">Topic '+esc(tlabel(glState.topic))+' ✕</button>';
  $('gl-units').innerHTML=uh;
  $('gl-units').querySelectorAll('[data-u]').forEach(function(b){b.onclick=function(){glState.unit=b.dataset.u;glState.topic=null;drawGl()}});
  var cl=$('gl-units').querySelector('[data-clear]');if(cl)cl.onclick=function(){glState.topic=null;drawGl()};
  var q=norm(glState.q),sl=level()==='sl';
  var list=GL.filter(function(g){
    if(sl&&g.h)return false;
    if(glState.topic&&g.u!==glState.topic)return false;
    if(!glState.topic&&glState.unit!=='all'&&String(unitOf(g.u))!==glState.unit)return false;
    if(q){var hay=norm(g.t+' '+(g.al||[]).join(' '));var hay2=norm(g.d+' '+g.p);return hay.indexOf(q)>-1||(q.length>3&&hay2.indexOf(q)>-1)}
    return true});
  list.sort(function(a,b){if(q){var as=norm(a.t).indexOf(q)===0?0:1,bs=norm(b.t).indexOf(q)===0?0:1;if(as!==bs)return as-bs}return a.t.localeCompare(b.t,'en',{sensitivity:'base'})});
  $('gl-count').textContent=list.length+' of '+GL.filter(function(g){return !(sl&&g.h)}).length+' terms';
  var by={},letters=[];
  list.forEach(function(g){var L=g.t.charAt(0).toUpperCase();if(!/[A-Z]/.test(L))L='#';if(!by[L]){by[L]=[];letters.push(L)}by[L].push(g)});
  $('gl-az').innerHTML='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(function(L){return '<button type="button" data-l="'+L+'"'+(by[L]?'':' disabled')+'>'+L+'</button>'}).join('');
  $('gl-az').querySelectorAll('[data-l]').forEach(function(b){b.onclick=function(){var el=$('gl-L-'+b.dataset.l);if(el)el.scrollIntoView({behavior:'smooth',block:'start'})}});
  var hi=function(s){if(!q)return esc(s);var i=norm(s).indexOf(q);if(i<0)return esc(s);var re=new RegExp('('+glState.q.trim().replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','i');return esc(s).replace(re,'<mark class="gq">$1</mark>')};
  var mode=glState.mode||'exam';
  $('gl-list').className='gl-m-'+mode;
  $('gl-list').innerHTML=list.length?letters.map(function(L){return '<h2 class="gl-letter" id="gl-L-'+L+'">'+L+'</h2><div class="gl-rows">'+by[L].map(function(g){var u=unitOf(g.u),open=glState.open===g.id;
    return '<div class="gl-row'+(open?' open':'')+'" style="--uc:'+ucol(u)+'"><button type="button" class="gl-rh" data-g="'+g.id+'" aria-expanded="'+(open?'true':'false')+'"><span class="gl-t"><b>'+hi(g.t)+'</b><span class="tp">'+esc(tlabel(g.u))+(g.h?' · HL':'')+'</span></span>'+
     '<span class="gl-d">'+(mode==='test'&&!open?'<i>Say the definition, then tap to check</i>':esc(mode==='plain'?g.p:g.d))+'</span></button>'+
     (open?'<div class="gl-x">'+(mode==='plain'||mode==='test'?'<p><small>Exam definition</small>'+esc(g.d)+'</p>':'')+(mode!=='plain'?'<p class="pl"><small>In plain words</small>'+esc(g.p)+'</p>':'')+(g.e?'<p><small>Example</small>'+esc(g.e)+'</p>':'')+(g.x?'<p class="wo"><small>Watch out</small>'+esc(g.x)+'</p>':'')+
      '<div class="gl-xa"><button type="button" class="v2-btn" data-open="'+g.u+'">Open '+esc(tlabel(g.u))+' notes</button><button type="button" class="v2-btn" data-t="'+g.id+'">Related terms</button></div></div>':'')+'</div>'}).join('')+'</div>'}).join(''):'<p class="gl-empty">No terms match "'+esc(glState.q)+'". Try a shorter word.</p>';
  $('gl-list').querySelectorAll('[data-g]').forEach(function(b){b.onclick=function(){glState.open=glState.open===b.dataset.g?null:b.dataset.g;var y=b.getBoundingClientRect().top;drawGl();var nb=$('gl-list').querySelector('[data-g="'+b.dataset.g+'"]');if(nb){window.scrollBy(0,nb.getBoundingClientRect().top-y);nb.focus({preventScroll:true})}}});
  $('gl-list').querySelectorAll('[data-open]').forEach(function(b){b.onclick=function(){openTopic(b.dataset.open)}});
  var mh=$('gl-mode');if(mh)mh.querySelectorAll('button').forEach(function(b){var on=b.dataset.m===mode;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false')});
}

/* ---------------------------------------------------------------- search palette */
var pal=document.createElement('div');pal.id='v2pal';pal.innerHTML='<div class="pal" role="dialog" aria-modal="true" aria-label="Search"><div class="pal-in">'+I.search+'<input id="pal-q" type="search" placeholder="Search topics, sections and terms" autocomplete="off" aria-label="Search"><kbd class="pal-esc">Esc</kbd><button type="button" class="pal-x" id="pal-x" aria-label="Close search">'+I.x+'</button></div><div class="pal-res" id="pal-res"></div></div>';
document.body.appendChild(pal);
var palItems=[],palSel=0;
function openPal(){pal.classList.add('open');$('pal-q').value='';drawPal();setTimeout(function(){$('pal-q').focus()},20)}
function closePal(){pal.classList.remove('open')}
$('v2-open-search').onclick=openPal;$('pal-x').onclick=closePal;pal.onclick=function(e){if(e.target===pal)closePal()};
$('pal-q').oninput=drawPal;
$('pal-q').onkeydown=function(e){if(e.key==='ArrowDown'){palSel=Math.min(palSel+1,palItems.length-1);mark();e.preventDefault()}else if(e.key==='ArrowUp'){palSel=Math.max(palSel-1,0);mark();e.preventDefault()}else if(e.key==='Enter'){var it=palItems[palSel];if(it){closePal();it.go()}}else if(e.key==='Escape')closePal()};
function mark(){$('pal-res').querySelectorAll('button').forEach(function(b,i){b.classList.toggle('sel',i===palSel);if(i===palSel)b.scrollIntoView({block:'nearest'})})}
function drawPal(){
  var q=norm($('pal-q').value),sl=level()==='sl';palItems=[];
  var tops=[],secs=[],terms=[];
  if(q){
    TOP.forEach(function(t){if(sl&&t.hl)return;if(norm(t.n+' '+t.t+' '+t.short).indexOf(q)>-1)tops.push({k:t.n,b:t.short,d:t.sum,go:function(){openTopic(t.id)}})});
    TOP.forEach(function(t){if(sl&&t.hl)return;subsOf(t.id).forEach(function(s){if(sl&&s[2])return;if(norm(s[1]).indexOf(q)>-1)secs.push({k:t.n,b:s[1],d:t.short,go:function(){openTopic(t.id,s[0])}})})});
    GL.forEach(function(g){if(sl&&g.h)return;var n=norm(g.t+' '+(g.al||[]).join(' '));if(n.indexOf(q)>-1)terms.push({k:tlabel(g.u)||'Exam',b:g.t,d:g.d,go:function(){openTerm(g.id)},s:n.indexOf(q)===0?0:1})});
    terms.sort(function(a,b){return a.s-b.s});
  }else{
    var lt=TI[LS.get('bmV2Last','u11')];if(lt)tops.push({k:lt.n,b:lt.short,d:'Where you left off',go:function(){openTopic(lt.id)}});
    ['Gearing ratio','Break-even','Maslow','Herzberg','Market share','Cash flow forecast'].forEach(function(w){var g=GL.filter(function(x){return x.t.toLowerCase().indexOf(w.toLowerCase())===0})[0];if(g&&!(sl&&g.h))terms.push({k:tlabel(g.u)||'Exam',b:g.t,d:g.d,go:function(){openTerm(g.id)}})});
  }
  var h='';
  var rq=$('pal-q').value.trim(),mk=function(x){x=esc(x);if(!rq)return x;var i=x.toLowerCase().indexOf(esc(rq).toLowerCase());return i<0?x:x.slice(0,i)+'<mark>'+x.slice(i,i+esc(rq).length)+'</mark>'+x.slice(i+esc(rq).length)};
  function grp(name,arr,max){if(!arr.length)return;h+='<div class="pal-g">'+name+'</div>';arr.slice(0,max).forEach(function(it){palItems.push(it);h+='<button type="button" data-i="'+(palItems.length-1)+'"><span class="k">'+esc(it.k)+'</span><span class="pal-t"><b>'+mk(it.b)+'</b><span class="d">'+esc(it.d)+'</span></span><span class="pal-go" aria-hidden="true">↵</span></button>'})}
  if(q){grp('Terms',terms,8);grp('Topics',tops,6);grp('Sections',secs,8)}else{grp('Continue',tops,1);grp('Popular terms',terms,6)}
  if(!h)h='<p style="padding:14px;color:var(--tx3)">Nothing found. Try another word.</p>';
  $('pal-res').innerHTML=h;palSel=0;mark();
  $('pal-res').querySelectorAll('button').forEach(function(b){b.onclick=function(){var it=palItems[+b.dataset.i];closePal();it.go()}});
}
document.addEventListener('keydown',function(e){
  var tag=(e.target.tagName||'').toLowerCase();
  if((e.key==='/'&&tag!=='input'&&tag!=='textarea')||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){e.preventDefault();openPal()}
  else if(e.key==='Escape'){if(pal.classList.contains('open'))closePal();else closeSheet()}
});

/* ---------------------------------------------------------------- case page outline */
function exTab(k){var pg=$('page-case');if(!pg||!$('ex-'+k))k='ov';pg.querySelectorAll('.ex-panel').forEach(function(p){p.hidden=p.id!=='ex-'+k});pg.querySelectorAll('.ex-tabs button').forEach(function(b){var on=b.dataset.ex===k;b.classList.toggle('on',on);b.setAttribute('aria-selected',on?'true':'false')});setHash(k==='ov'?'case':'case/'+k)}
window.bmExTab=exTab;
(function(){var src=document.querySelector('#page-case .ex-tabs');if(!src)return;
 [['answers','Answer structures'],['aomap','AO map']].forEach(function(x){var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.dataset.goPage=x[0];b.textContent=x[1];src.appendChild(b)});
 ['answers','aomap'].forEach(function(id){var pg=$('page-'+id);if(!pg)return;var c=src.cloneNode(true);c.querySelectorAll('button').forEach(function(b){var on=b.dataset.goPage===id;b.classList.toggle('on',on);b.setAttribute('aria-selected',on?'true':'false')});
  c.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.goPage)goPage(b.dataset.goPage);else{goPage('case');exTab(b.dataset.ex)}});pg.insertBefore(c,pg.firstChild)});
})();
(function(){var pg=$('page-case');if(!pg)return;pg.addEventListener('click',function(e){var b=e.target.closest('[data-ex],[data-go-page],[data-topic]');if(!b||!pg.contains(b))return;
 if(b.dataset.ex){exTab(b.dataset.ex);if(b.classList.contains('ex-jump'))window.scrollTo({top:0,behavior:'instant'})}else if(b.dataset.goPage)goPage(b.dataset.goPage);else if(b.dataset.topic)openTopic(b.dataset.topic)})})();
(function(){var o=$('cs-outline');if(!o)return;o.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){var el=$(b.dataset.go);if(el)el.scrollIntoView({behavior:'smooth',block:'start'})}})})();

/* ---------------------------------------------------------------- level changes */
var _ol=window.onLevelChange;
window.onLevelChange=function(l){if(_ol)try{_ol(l)}catch(e){}
  if(curTopic){renderBand(curTopic);renderAside(curTopic)}
  if($('page-home').classList.contains('active'))renderHome();
  if($('page-glossary').classList.contains('active'))drawGl();
  updTick();
  var rs=$('page-resources');if(rs)rs.querySelectorAll('tr[data-hl="1"]').forEach(function(r){r.hidden=l==='sl'});
  var p3=document.querySelector('.ex-tabs [data-ex="p3"]');if(p3){p3.hidden=l==='sl';if(l==='sl'&&p3.classList.contains('on'))exTab('ov')}
};
(function(){var p3=document.querySelector('.ex-tabs [data-ex="p3"]');if(p3&&level()==='sl')p3.hidden=true})();
(function(){var rs=$('page-resources');if(rs&&level()==='sl')rs.querySelectorAll('tr[data-hl="1"]').forEach(function(r){r.hidden=true})})();

/* ---------------------------------------------------------------- formulas: exam definitions + less clutter */
(function(){var pg=$('page-formulas');if(!pg)return;
 var nn=function(x){return x.toLowerCase().replace(/\(.*?\)/g,'').replace(/utiliz/g,'utilis').replace(/ rate$/,'').replace(/[^a-z0-9]+/g,' ').trim()};
 var idx={};GL.forEach(function(g){idx[nn(g.t)]=g;(g.al||[]).forEach(function(a){if(!idx[nn(a)])idx[nn(a)]=g})});
 var EXTRA={'straight line':'A depreciation method that spreads the cost of a non-current asset, less its residual value, evenly over its useful life.','units of production':'A depreciation method that charges depreciation in proportion to how much the asset is used in each period.','break even revenue':'The sales revenue at which total revenue equals total costs, so the business makes neither a profit nor a loss.','net gain':'The expected value of an option in a decision tree minus the cost of choosing that option.','overheads absorbed by a product':'The share of total overheads charged to a product using a chosen basis, such as floor space or labour hours.'};
 pg.querySelectorAll('[data-f]').forEach(function(el){var k=nn(el.textContent),g=idx[k],d=g?g.d:EXTRA[k];if(!d)return;
  var row=el.closest('.fxl')||el.closest('.srow');if(!row||row.querySelector('.fx-def'))return;
  var p=document.createElement('p');p.className='fx-def';p.textContent=d;
  if(row.classList.contains('fxl'))row.appendChild(p);else{var top=row.querySelector('.srow-top');top.parentNode.insertBefore(p,top.nextSibling)}});
 pg.querySelectorAll('article.fx').forEach(function(a){var kids=[].filter.call(a.children,function(c){return /fx-ex|fx-use|fx-trap/.test(c.className)});if(!kids.length)return;
  var d=document.createElement('details');d.className='fx-more';d.innerHTML='<summary>Worked example and watch-outs</summary>';a.insertBefore(d,kids[0]);kids.forEach(function(k){d.appendChild(k)})});
 pg.querySelectorAll('.srow-more').forEach(function(m){var kids=[].filter.call(m.children,function(c){return /fx-ex|fx-use|fx-trap/.test(c.className)});if(!kids.length)return;
  var d=document.createElement('details');d.className='fx-more';d.innerHTML='<summary>Worked example and watch-outs</summary>';m.insertBefore(d,kids[0]);kids.forEach(function(k){d.appendChild(k)})});
})();

/* ---------------------------------------------------------------- start */
function route(){
  var h=(location.hash||'').replace(/^#\/?/,'');var p=h.split('/');
  if(p[0]==='notes'&&TI[p[1]]){openTopic(p[1]);return true}
  if(p[0]==='home'&&p[1]&&TI[p[1]]){goToc(p[1]);return true}
  if(p[0]==='term'&&GI[p[1]]){goPage('glossary');openTerm(p[1]);return true}
  if(p[0]==='case'){goPage('case');exTab(p[1]||'ov');return true}
  if(p[0]&&$('page-'+p[0])&&p[0]!=='mindmaps'){goPage(p[0]);return true}
  return false;
}
if(!route()){
  var act=document.querySelector('.page.active');var id=act?act.id.replace('page-',''):'home';
  if(id==='notes')openTopic(LS.get('bmV2Last','u11'));else goPage(id);
}
window.addEventListener('popstate',function(){_routing=true;try{route()}finally{_routing=false}});
updTick();
})();



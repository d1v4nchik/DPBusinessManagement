/* v54: an arrow chain such as "define → apply → analyse → judge" becomes numbered steps you can see */
(function(){
var BOUND=/[:;!?·•]|\.(?=\s|$)/;
function okItem(t){t=t.trim();return t.length>=2&&t.length<=80&&/[A-Za-z]/.test(t)&&!/^[A-Z]$/.test(t)&&t.split(/\s+/).length<=10}
function chip(items,block){
  var w=document.createElement('span');w.className='chn'+(block?' chn-b':'');
  items.forEach(function(it,i){
    var g=w;
    if(i){g=document.createElement('span');g.className='chg';var a=document.createElement('span');a.className='cha';a.setAttribute('aria-hidden','true');a.textContent='→';g.appendChild(a);w.appendChild(g)}
    var c=document.createElement('span');c.className='chs';
    var t=it.trim();if(/^[a-z]/.test(t)&&!/^(e\.g|i\.e)/.test(t))t=t.charAt(0).toUpperCase()+t.slice(1);
    var n=document.createElement('i');n.textContent=String(i+1);c.appendChild(n);var tx=document.createElement('span');tx.textContent=t;c.appendChild(tx);g.appendChild(c)});
  return w}
function runs(t){
  var pos=[],i=-1;while((i=t.indexOf('→',i+1))>-1)pos.push(i);
  var out=[],cur=[pos[0]];
  for(var k=1;k<pos.length;k++){var mid=t.slice(pos[k-1]+1,pos[k]);if(BOUND.test(mid)){out.push(cur);cur=[pos[k]]}else cur.push(pos[k])}
  out.push(cur);return out.filter(function(r){return r.length>=2})}
function doNode(node){
  var t=node.nodeValue;if(!t||(t.match(/→/g)||[]).length<2)return;
  var rs=runs(t);if(!rs.length)return;
  var pieces=[],last=0;
  rs.forEach(function(r){
    var a=r[0],b=r[r.length-1],st=0,m,re=/[:;!?·•]\s*|\.\s+/g;
    while((m=re.exec(t.slice(0,a)))){st=m.index+m[0].length}
    if(st<last)return;
    var tail=t.slice(b+1),em=tail.search(/[.;!?](\s|$)|,\s|\s\(|\)/),en=em<0?t.length:b+1+em;
    var items=t.slice(st,en).split('→');
    if(items[0].trim().split(/\s+/).length>6||!items.every(okItem))return;
    pieces.push([st,en,items]);last=en});
  if(!pieces.length)return;
  var frag=document.createDocumentFragment(),p=0,par=node.parentNode;
  pieces.forEach(function(x){
    var before=t.slice(p,x[0]);if(before)frag.appendChild(document.createTextNode(before));
    var whole=!t.slice(0,x[0]).trim()&&/^[\s.]*$/.test(t.slice(x[1]))&&!node.previousSibling&&!node.nextSibling&&/^(TD|P|LI|DD)$/.test(par.tagName);
    var ch=chip(x[2],whole),pm=/^[.,]/.exec(t.slice(x[1]));
    if(pm){var pe=document.createElement('span');pe.className='chp';pe.textContent=pm[0];(ch.lastChild.className==='chg'?ch.lastChild:ch).appendChild(pe);x[1]+=1}
    frag.appendChild(ch);p=x[1]});
  if(p<t.length)frag.appendChild(document.createTextNode(t.slice(p)));
  par.replaceChild(frag,node)}
window.bmChain=function(root){
  if(!root||!root.querySelectorAll)return;
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
    if(!n.nodeValue||n.nodeValue.indexOf('→')<0)return NodeFilter.FILTER_REJECT;
    var p=n.parentNode;if(!p||!p.closest||p.closest('script,style,svg,button,a,code,textarea,input,select,option,.chn,.scwrap,.gt,.dg,.pal'))return NodeFilter.FILTER_REJECT;
    return NodeFilter.FILTER_ACCEPT}});
  var nodes=[],n;while((n=w.nextNode()))nodes.push(n);
  nodes.forEach(doNode)};
})();


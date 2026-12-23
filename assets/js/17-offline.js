
(function(){
  var live=/^https?:$/.test(location.protocol);
  if(live&&'serviceWorker' in navigator){var reg=function(){navigator.serviceWorker.register('sw.js').catch(function(){})};if(document.readyState==='complete')reg();else window.addEventListener('load',reg)}
  if(live)return;
  /* Downloaded copy: if the live site has newer notes, say so (only when online). */
  if(!window.fetch)return;
  fetch('https://d1v4nchik.github.io/DPBusinessManagement/version.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(v){
    if(!v||!v.build||v.build===window.BM_BUILD)return;
    var d=document.createElement('div');d.setAttribute('role','status');
    d.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:560px;margin:0 auto;background:#16140F;color:#FFF8EC;border-radius:14px;padding:12px 14px;font:600 14px/1.4 system-ui,sans-serif;display:flex;gap:10px;align-items:center;box-shadow:0 6px 24px rgba(0,0,0,.25)';
    d.innerHTML='<span style="flex:1">Newer notes are out. <a href="https://github.com/d1v4nchik/DPBusinessManagement/releases/download/offline/ib-bm-notes-offline.html" style="color:#FFD43B">Download the new file</a> or <a href="https://d1v4nchik.github.io/DPBusinessManagement/" style="color:#FFD43B">open the live site</a>.</span><button type="button" aria-label="Close" style="background:none;border:0;color:inherit;font-size:20px;cursor:pointer">×</button>';
    d.querySelector('button').onclick=function(){d.remove()};document.body.appendChild(d);
  }).catch(function(){});
})();


(function(){
  var s=document.currentScript, id=s.dataset.cap, nombre=s.dataset.nombre||'', paso=+s.dataset.paso||0, total=+s.dataset.total||0;
  try{ if(paso){ var k='cap:'+id, v=JSON.parse(localStorage.getItem(k)||'[]'); if(v.indexOf(paso)<0){v.push(paso); localStorage.setItem(k,JSON.stringify(v));} } }catch(e){}
  var st=document.createElement('style');
  st.textContent='.cbar{position:fixed;top:10px;left:10px;z-index:2147483000;display:flex;align-items:center;gap:8px;padding:7px 13px;border-radius:99px;background:rgba(10,12,28,.62);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.18);font:600 12px/1 Quicksand,system-ui,sans-serif;color:#fff;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.35)}.cbar:hover{background:rgba(10,12,28,.85)}.cbar i{font-style:normal;opacity:.7;font-weight:500}';
  document.head.appendChild(st);
  var a=document.createElement('a'); a.className='cbar'; a.href='../index.html'; a.setAttribute('aria-label','Volver al menú de capítulos');
  a.innerHTML='‹ Capítulos'+(nombre?' <i>· '+nombre+(total?' '+paso+'/'+total:'')+'</i>':'');
  document.body.appendChild(a);
})();

(function(){
  function bindRefresh(){
    var b=document.getElementById('sdtc-reconfigure');
    if(!b || b.dataset.bound==='1') return;
    b.dataset.bound='1';
    b.addEventListener('click',function(){
      b.disabled=true;
      b.innerHTML='<span class="ico" aria-hidden="true">↻</span><span>Actualisation…</span>';
      window.location.reload();
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',bindRefresh,{once:true});
  else bindRefresh();
})();
/* SDTC customer/admin switch for Android WebView and browser */
(function(){
  function ensureModeButton(){
    if(document.getElementById('sdtc-mode-switch')) return;
    var b=document.createElement('button');
    b.id='sdtc-mode-switch'; b.type='button';
    b.setAttribute('aria-label','التبديل بين واجهة الزبون والإدارة');
    b.title='التبديل بين واجهة الزبون والإدارة';
    b.innerHTML='<span aria-hidden="true">⇄</span><span class="mode-label">الإدارة</span>';
    b.addEventListener('click',function(){
      if(location.hash==='#admin'){
        // Go back to customer view without leaving the app.
        location.hash='';
      }else{
        // Open the admin route; existing login/role protections remain active.
        location.hash='admin';
      }
    });
    document.body.appendChild(b);
    updateModeButton();
  }
  function updateModeButton(){
    var b=document.getElementById('sdtc-mode-switch');
    if(!b)return;
    var admin=location.hash==='#admin';
    var ar=document.documentElement.lang==='ar'||document.documentElement.dir==='rtl';
    var label=b.querySelector('.mode-label');
    if(label) label.textContent=admin?(ar?'واجهة الزبون':'Client'):(ar?'واجهة الإدارة':'Administration');
    b.setAttribute('aria-label',admin?(ar?'الانتقال إلى واجهة الزبون':'Go to customer interface'):(ar?'الانتقال إلى واجهة الإدارة':'Go to admin interface'));
  }
  var css=document.createElement('style');
  css.textContent='#sdtc-mode-switch{position:fixed;top:calc(58px + env(safe-area-inset-top,0px));inset-inline-end:8px;z-index:2147482999;display:flex;align-items:center;gap:7px;min-height:40px;padding:8px 12px;border:1px solid #ffc21a;border-radius:11px;background:#10284b;color:#fff;font:600 13px/1.2 system-ui,-apple-system,Arial,sans-serif;box-shadow:0 4px 14px #0004;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}#sdtc-mode-switch span:first-child{font-size:18px;color:#ffc21a}@media(max-width:380px){#sdtc-mode-switch{top:calc(55px + env(safe-area-inset-top,0px));right:5px;padding:7px 9px;font-size:11px}}';
  document.head.appendChild(css);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ensureModeButton,{once:true});else ensureModeButton();
  window.addEventListener('hashchange',updateModeButton);
  // Existing language toggle updates the document direction; refresh mode button label too.
  document.addEventListener('click',function(e){if(e.target.closest('#langbtn'))setTimeout(updateModeButton,80);});
})();

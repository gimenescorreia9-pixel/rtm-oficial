(() => {
  'use strict';
  if (!['robotradermagico.com.br','www.robotradermagico.com.br'].includes(location.hostname) || navigator.globalPrivacyControl === true || navigator.doNotTrack === '1') return;
  const path = ['/','/index.html','/download.html','/vendas/','/rtm50x/'].includes(location.pathname) ? location.pathname : '/';
  let session,source;
  function channel(){
    const utm=(new URLSearchParams(location.search).get('utm_source')||'').toLowerCase();
    let ref='';try{ref=new URL(document.referrer).hostname.toLowerCase()}catch{}
    const s=utm||ref;
    if(!s)return 'direto';
    const roots=[['instagram',/^(instagram|ig|(?:.*\.)?instagram\.com)$/],['facebook',/^(facebook|fb|(?:.*\.)?facebook\.com)$/],['google',/^(google|(?:.*\.)?google\.[a-z.]+)$/],['tiktok',/^(tiktok|(?:.*\.)?tiktok\.com)$/],['telegram',/^(telegram|t\.me|(?:.*\.)?telegram\.org)$/],['whatsapp',/^(whatsapp|wa\.me|(?:.*\.)?whatsapp\.com)$/]];
    return roots.find(x=>x[1].test(s))?.[0]||'outros';
  }
  try{session=sessionStorage.getItem('rtm:analytics:session')||crypto.randomUUID();source=sessionStorage.getItem('rtm:analytics:source')||channel();sessionStorage.setItem('rtm:analytics:session',session);sessionStorage.setItem('rtm:analytics:source',source)}catch{return}
  function send(event){try{
    const body=JSON.stringify({id:crypto.randomUUID(),session,source,path,event});
    if(!navigator.sendBeacon?.('/api/rtm-analytics/collect',new Blob([body],{type:'application/json'})))fetch('/api/rtm-analytics/collect',{method:'POST',body,headers:{'Content-Type':'application/json'},keepalive:true}).catch(()=>{});
  }catch{}}
  send('page_view');
  setInterval(()=>{if(!document.hidden)send('heartbeat')},60000);
  document.addEventListener('click',e=>{
    const node=e.target instanceof Element?e.target.closest('a,button'):null;if(!node)return;
    if(node.id==='trial-start'){send('trial_open');return}
    if(node.matches('button')&&node.closest('.plan-card')&&/^Comprar agora/.test(node.textContent.trim())){send('checkout_open');return}
    if(node.matches('a')){try{const href=new URL(node.href);if(href.hostname==='github.com'&&href.pathname.startsWith('/gimenescorreia9-pixel/rtm-updates/releases/download/')&&href.pathname.toLowerCase().endsWith('.exe'))send('download_click')}catch{}}
  },true);
})();

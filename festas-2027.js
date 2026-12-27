/* Datas oficiais em Brasília (UTC-03:00). O relógio local do visitante fornece o instante atual. */
const RTMFestas = (() => {
  const NEW_YEAR_START = Date.parse('2026-12-31T00:00:00-03:00');
  const MIDNIGHT = Date.parse('2027-01-01T00:00:00-03:00');
  const END = Date.parse('2027-01-02T00:00:00-03:00');
  const themeAt = now => now < NEW_YEAR_START ? 'natal' : now < END ? 'reveillon' : 'normal';
  const celebratesAt = now => now >= MIDNIGHT && now < END;
  return { themeAt, celebratesAt, NEW_YEAR_START, MIDNIGHT, END };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = RTMFestas;
if (typeof document !== 'undefined') (()=> {
  if (RTMFestas.themeAt(Date.now())==='normal') return;
  const title = document.querySelector('#inicio h1');
  if (title && title.firstChild?.nodeType === Node.TEXT_NODE && title.firstChild.textContent.startsWith('R')) {
    const rest = title.firstChild.textContent.slice(1);
    const r = document.createElement('span');
    r.className = 'rtm-noel-r';
    r.textContent = 'R';
    const hat = document.createElement('span');
    hat.className = 'rtm-hat';
    hat.setAttribute('aria-hidden','true');
    for (const name of ['cone','brim','pom']) {
      const part = document.createElement('i');
      part.className = 'rtm-hat-'+name;
      hat.append(part);
    }
    r.append(hat);
    title.firstChild.replaceWith(r, document.createTextNode(rest));
  }
  const lights = document.createElement('div');
  lights.className = 'rtm-lights';
  lights.setAttribute('aria-hidden','true');
  const colors = ['#eac56c','#e04a49','#63cf8a','#f7dec5'];
  for(let i=0;i<48;i++){
    const bulb=document.createElement('i');
    bulb.style.setProperty('--bulb', colors[i%colors.length]);
    bulb.style.setProperty('--gold', ['#ffdc83','#f7e7b6','#dba949'][i%3]);
    bulb.style.setProperty('--tilt', (i%2?7:-7)+'deg');
    bulb.style.setProperty('--delay', (-i*.31)+'s');
    lights.append(bulb);
  }
  document.querySelector('header')?.append(lights);
  const snow=document.createElement('div');
  snow.className='rtm-snow';
  snow.setAttribute('aria-hidden','true');
  for(let i=0;i<36;i++){
    const flake=document.createElement('i');
    flake.style.setProperty('--x',((i*37.81)%100)+'%');
    flake.style.setProperty('--size',(1.5+(i%5)*.8)+'px');
    flake.style.setProperty('--opacity',(.14+(i%6)*.09));
    flake.style.setProperty('--speed',(15+(i%9)*3)+'s');
    flake.style.setProperty('--delay',(-i*1.76)+'s');
    flake.style.setProperty('--drift',((i%2?-1:1)*(18+(i%6)*10))+'px');
    snow.append(flake);
  }
  document.getElementById('inicio')?.prepend(snow);
  // Only decorative elements are added. No checkout, licenses or broker actions are changed.
  let celebrated = false;
  let christmasGreeted = false;
  let activeOverlay = null;
  let boundaryTimer = null;

  function celebrate(kind = "reveillon") {
    if (activeOverlay) return;
    const overlay = document.createElement('div');
    overlay.id='rtm-2027-celebration';
    const natal=kind==='natal';
    if(natal)overlay.classList.add('rtm-christmas-celebration');
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden','true');
    const message = document.createElement('div');
    message.className='rtm-2027-message';
    message.setAttribute('role','status');
    message.setAttribute('aria-live','polite');
    message.innerHTML=natal?'<p>O RTM deseja a você</p><strong>Feliz Natal</strong><p class="rtm-2027-wish">Que esta época traga paz, amor, saúde e momentos felizes ao lado de quem você ama.</p>':'<p>O RTM deseja a você</p><strong>Feliz 2027</strong><p class="rtm-2027-wish">Que o novo ano seja de saúde, paz, prosperidade e novas conquistas.</p>';
    const close = document.createElement('button');
    close.className='rtm-2027-close';
    close.type='button';
    close.textContent='Fechar';
    close.setAttribute('aria-label',natal?'Fechar mensagem de Natal':'Fechar celebração de Ano Novo');
    overlay.append(canvas,message,close);
    document.body.append(overlay);
    activeOverlay=overlay;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf=0, stopTimer=0, stopped=false, particles=[], rockets=[];
    const ctx=canvas.getContext('2d');
    const palette=['#ffd16a','#fff3b3','#e6ac3c','#ffffff','#ffb54d','#d5dce1'];
    let width=0,height=0, dpr=1;
    function resize(){
      width=innerWidth;height=innerHeight;dpr=Math.min(devicePixelRatio||1,2);
      canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
      ctx?.setTransform(dpr,0,0,dpr,0,0);
    }
    function finish(){
      if(stopped)return;
      stopped=true;clearTimeout(stopTimer);cancelAnimationFrame(raf);
      removeEventListener('resize',resize);
      removeEventListener('keydown',escape);
      overlay.classList.add('rtm-celebration-out');
      setTimeout(()=>{overlay.remove();if(activeOverlay===overlay)activeOverlay=null},740);
    }
    function escape(event){if(event.key==='Escape')finish()}
    close.addEventListener('click',finish);
    addEventListener('keydown',escape);
    if(natal && !reduced && ctx){
      resize();addEventListener('resize',resize);
      const flakes=Array.from({length:width<650?45:85},()=>({x:Math.random()*width,y:Math.random()*height,r:.8+Math.random()*2.6,v:20+Math.random()*40,phase:Math.random()*6.28}));
      let previous=performance.now();
      function snowfall(now){
        if(stopped)return;
        const dt=Math.min(.04,(now-previous)/1000);previous=now;
        ctx.clearRect(0,0,width,height);
        for(const f of flakes){
          f.y+=f.v*dt;f.x+=Math.sin(now*.001+f.phase)*dt*14;
          if(f.y>height+4){f.y=-4;f.x=Math.random()*width;}
          ctx.globalAlpha=.42+.28*Math.sin(now*.0012+f.phase);
          ctx.fillStyle='#fff3cc';ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fill();
        }
        ctx.globalAlpha=1;raf=requestAnimationFrame(snowfall);
      }
      raf=requestAnimationFrame(snowfall);
    } else if(!reduced && ctx){
      resize();addEventListener('resize',resize);
      const start=performance.now();
      let last=start,next=0;
      const mobile=width<650;
      function burst(x,y,base){
        const n=mobile?32:60;
        for(let i=0;i<n;i++){
          const angle=(Math.PI*2*i/n)+Math.random()*.15;
          const speed=45+Math.random()*180;
          particles.push({x,y,px:x,py:y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,age:0,life:1.2+Math.random()*1.25,color:i%4===0?'#fff5cf':base});
        }
      }
      function launch(t){
        const x=width*(.12+Math.random()*.76);
        rockets.push({x,y:height+10,targetY:height*(.13+Math.random()*.37),color:palette[Math.floor(Math.random()*palette.length)],vy:-(height*(.7+Math.random()*.3)),age:0});
        next=t+270+Math.random()*280;
      }
      function frame(now){
        if(stopped)return;
        const t=now-start,dt=Math.min(.033,(now-last)/1000);last=now;
        ctx.clearRect(0,0,width,height);
        ctx.globalCompositeOperation='lighter';
        if(t>next&&t<7800){
          launch(t);
          if(t<400||Math.random()>.7)launch(t);
        }
        rockets=rockets.filter(r=>{
          const before=r.y;r.y+=r.vy*dt;r.age+=dt;
          if(r.y<=r.targetY){burst(r.x,r.y,r.color);return false}
          ctx.globalAlpha=.95;ctx.strokeStyle=r.color;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(r.x,before+13);ctx.lineTo(r.x,r.y);ctx.stroke();return true;
        });
        particles=particles.filter(p=>{
          p.age+=dt;
          if(p.age>=p.life)return false;
          p.px=p.x;p.py=p.y;p.vx*=Math.pow(.64,dt);p.vy+=65*dt;
          p.x+=p.vx*dt;p.y+=p.vy*dt;
          ctx.globalAlpha=Math.max(0,1-p.age/p.life);ctx.strokeStyle=p.color;ctx.lineWidth=1.6;
          ctx.beginPath();ctx.moveTo(p.px,p.py);ctx.lineTo(p.x,p.y);ctx.stroke();
          return true;
        });
        if(particles.length>1500)particles.splice(0,particles.length-1500);
        ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
        raf=requestAnimationFrame(frame);
      }
      burst(width*.2,height*.27,'#ffd16a');burst(width*.8,height*.32,'#fff3b3');
      raf=requestAnimationFrame(frame);
    }
    stopTimer=setTimeout(finish,natal?7000:reduced?6500:10500);
  }
  function applySeason(now=Date.now()){
    const theme=RTMFestas.themeAt(now);
    document.body.classList.toggle('rtm-natal',theme==='natal');
    document.body.classList.toggle('rtm-reveillon',theme==='reveillon');
    if(theme==='normal'){
      lights.remove();snow.remove();
      const initial=title?.querySelector('.rtm-noel-r');
      if(initial){initial.replaceWith(document.createTextNode('R'));title.normalize()}
      if(activeOverlay)activeOverlay.querySelector('button')?.click();
    }
    if(theme==='natal'&&!christmasGreeted){christmasGreeted=true;celebrate('natal')}
    if(RTMFestas.celebratesAt(now)&&!celebrated){
      celebrated=true;celebrate();
    }
    clearTimeout(boundaryTimer);
    const boundary=[RTMFestas.NEW_YEAR_START,RTMFestas.MIDNIGHT,RTMFestas.END].find(t=>t>now);
    if(boundary)boundaryTimer=setTimeout(()=>applySeason(),Math.min(boundary-now+30,60000));
  }
  applySeason();
  addEventListener('pageshow',()=>applySeason());
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)applySeason()});
})();

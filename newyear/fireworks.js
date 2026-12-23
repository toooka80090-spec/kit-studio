// Deterministic fireworks: draw(ctx, s) paints the sky s seconds after the 2026 -> 2027 flip. Every spark is a
// closed-form path (drag + gravity), drawn as a streak, so any frame can be rendered on its own.
window.Fireworks=(()=>{
  let sd=2027; const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
  const PAL={lime:['#9AD00C','#c8ff3a','#eaffb0'],white:['#ffffff','#f3ffe0','#cfe8ff'],gold:['#ffd98a','#ffb84a','#fff1cf']};
  const K={peony:{n:150,v:900,k:2.1,g:170,life:1.9,tr:.07},willow:{n:120,v:720,k:1.5,g:150,life:2.9,tr:.3},ring:{n:64,v:820,k:2.0,g:140,life:1.6,tr:.08},crackle:{n:130,v:800,k:2.2,g:160,life:2.1,tr:.05}};
  const shells=BURSTS.map(([t,x,y,z,kind,pal])=>({t,x,y,z,kind,c:PAL[pal],k:K[kind],x0:540+(x-540)*.55+(r()-.5)*160,rise:.62+r()*.12,ph:r()*6.28,tilt:.35+r()*.4,
    sp:Array.from({length:K[kind].n},(_,i)=>{const u=2*r()-1,a=r()*6.283,q=Math.sqrt(1-u*u),m=.82+.26*r();return kind==='ring'?{a:i/K.ring.n*6.283,m:.97+.06*r()}:{vx:Math.cos(a)*q*m,vy:u*m,life:.75+.35*r(),c:Math.floor(r()*3),f:r()*50}})}));
  const gerbs=[90,990].map((x,j)=>Array.from({length:420},()=>({t:r()*2.6,x,a:(j?-1:1)*(.05+.32*r()),v:1500+900*r(),l:.9+.6*r(),c:r()<.6?'#eaffb0':'#ffd98a'})));
  const line=(g,x,y,X,Y,w,c,a)=>{g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()};
  const lo=document.createElement('canvas'); lo.width=270; lo.height=480;
  function draw(cv,s){
    const g=cv.getContext('2d'); g.setTransform(1,0,0,1,0,0); g.globalAlpha=1; g.globalCompositeOperation='source-over'; g.filter='none';
    const sky=g.createLinearGradient(0,0,0,1920); sky.addColorStop(0,'#020401'); sky.addColorStop(.6,'#081004'); sky.addColorStop(1,'#1a2606'); g.fillStyle=sky; g.fillRect(0,0,1080,1920);
    g.globalCompositeOperation='lighter'; g.lineCap='round';
    shells.forEach(h=>{ const d=s-h.t;
      if(d<0&&d>-h.rise&&h.t>.2){ // rocket: decelerating climb with a sparkling tail
        const P=q=>{const u=Math.max(0,1+q/h.rise),e=1-Math.pow(1-u,2);return [h.x0+(h.x-h.x0)*e+Math.sin(u*22+h.ph)*4,1960+(h.y-1960)*e]};
        for(let j=0;j<9;j++){const a=P(d-j*.014),b=P(d-(j+1)*.014);line(g,a[0],a[1],b[0],b[1],6-j*.55,'#ffe9b8',.9*(1-j/9))} return; }
      if(d<0||d>3.2) return; const {k,z}=h, sz=k.v*z;
      if(d<.9){ const R=560*z,a=Math.pow(1-d/.9,2.2)*.34,q=g.createRadialGradient(h.x,h.y,0,h.x,h.y,R); q.addColorStop(0,'#fff'); q.addColorStop(.12,h.c[1]); q.addColorStop(1,'#0000'); g.globalAlpha=a; g.fillStyle=q; g.fillRect(h.x-R,h.y-R,2*R,2*R); }
      const pos=(p,t)=>{const e=(1-Math.exp(-k.k*t))/k.k; let vx=p.vx,vy=p.vy; if(h.kind==='ring'){const X=Math.cos(p.a)*p.m,Y=Math.sin(p.a)*p.m*h.tilt;vx=X*Math.cos(h.ph)-Y*Math.sin(h.ph);vy=X*Math.sin(h.ph)+Y*Math.cos(h.ph)} return [h.x+vx*sz*e,h.y+vy*sz*e+k.g*(t/k.k-e/k.k)*1.6]};
      h.sp.forEach(p=>{ const L=k.life*(p.life||1); if(d>L) return; let a=Math.pow(1-d/L,.8); const c=h.c[p.c||0];
        if(h.kind==='crackle'&&d>L*.45){ a*=Math.sin(d*70+p.f)>.35?1.5:.08; } else if(h.kind==='peony'&&d>L*.6) a*=.55+.45*Math.sin(d*55+(p.f||0));
        const n=h.kind==='willow'?6:2; let A=pos(p,d); for(let j=1;j<=n;j++){ const t0=Math.max(0,d-k.tr*j/n*(1+d)),Q=pos(p,t0); line(g,A[0],A[1],Q[0],Q[1],(h.kind==='willow'?3.4:4.6)*(1-.5*d/L)*(1-(j-1)/n*.6),j===1&&d<.35?'#fff':c,Math.min(1,a*(1-(j-1)/n))); A=Q; } });
    });
    gerbs.forEach(G=>G.forEach(p=>{ const d=s-p.t; if(d<0||d>p.l) return; const P=t=>{const e=(1-Math.exp(-1.3*t))/1.3;return [p.x+Math.sin(p.a)*p.v*e,1930-Math.cos(p.a)*p.v*e+520*t*t]}; const a=P(d),b=P(Math.max(0,d-.045)); line(g,a[0],a[1],b[0],b[1],3.6,p.c,Math.pow(1-d/p.l,.7)); }));
    // bloom
    const q=lo.getContext('2d'); q.globalCompositeOperation='copy'; q.filter='blur(5px)'; q.drawImage(cv,0,0,270,480); g.globalAlpha=.75; g.drawImage(lo,0,0,1080,1920); g.globalAlpha=1;
  }
  return {draw};
})();

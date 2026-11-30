(async () => {
  'use strict';
  const $=id=>document.getElementById(id);
  let stops;
  try {const r=await fetch('./stops.json'); if(!r.ok) throw Error(r.status);stops=await r.json();}
  catch { $('readout').textContent='Chapter data unavailable'; return; }
  const select=$('cycle');
  stops.forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=`${s.period} · ${s.phase}`;select.appendChild(o);});
  let current=stops.at(-1),rotation=-145,drag=null;
  const ratio=()=>{
    const d=window.devicePixelRatio||1;
    for(const id of ['surface','walker','globe-canvas']){
      const c=$(id),w=c.clientWidth,h=w*560/1000;
      c.width=Math.round(w*d);c.height=Math.round(h*d);
      c.getContext('2d').setTransform(d,0,0,d,0,0);
    }
  };
  const ctx=id=>$(id).getContext('2d'), W=()=> $('surface').clientWidth, H=()=> W()*560/1000;
  const line=(c,pts,color,width=2)=>{c.beginPath();c.moveTo(...pts[0]);pts.slice(1).forEach(p=>c.lineTo(...p));c.strokeStyle=color;c.lineWidth=width;c.stroke();};
  const fill=(c,pts,color)=>{c.beginPath();c.moveTo(...pts[0]);pts.slice(1).forEach(p=>c.lineTo(...p));c.closePath();c.fillStyle=color;c.fill();};
  const label=(c,t,x,y,size=14,color='#e8f4ee')=>{c.fillStyle=color;c.font=`${size}px Segoe UI, Arial, sans-serif`;c.fillText(t,x,y);};
  function drawSurface(){
    const c=ctx('surface'),w=W(),h=H(),v=current.roni,hot=v>=0;
    c.fillStyle='#092b3a';c.fillRect(0,0,w,h);
    const p=(u,t,z=0)=>[w*(.20+.62*u-.13*t),h*(.73-.32*t-.24*z)];
    const corners=[p(0,0),p(1,0),p(1,1),p(0,1)];
    fill(c,corners,'#124b60');line(c,[...corners,corners[0]],'#98c8c4',2);
    for(let i=1;i<10;i++)line(c,[p(i/10,0),p(i/10,1)],'#4b8490',1);
    for(let j=1;j<5;j++)line(c,[p(0,j/5),p(1,j/5)],'#4b8490',1);
    const z=Math.min(Math.abs(v)/2.5,.95),top=[p(0,0,z),p(1,0,z),p(1,1,z),p(0,1,z)];
    const color=hot?'#d67944':'#4694ae';
    for(let i=0;i<4;i++)fill(c,[corners[i],corners[(i+1)%4],top[(i+1)%4],top[i]],hot?'#844b38':'#255c79');
    fill(c,top,color);line(c,[...top,top[0]],'#f9e1b8',2);
    for(let i=0;i<4;i++)line(c,[corners[i],top[i]],'#b4d4d1',1);
    label(c,'170°W',...p(0,0).map((n,i)=>n+(i?25:-28)));
    label(c,'120°W',...p(1,0).map((n,i)=>n+(i?25:-22)));
    label(c,'5°S',w*.06,h*.72);label(c,'5°N',w*.12,h*.39);
    label(c,`${current.season}  ·  RONI ${v>0?'+':''}${v.toFixed(1)}°C`,w*.08,h*.12,Math.max(15,w*.023));
    label(c,'Uniform index value shown as a conceptual raised surface',w*.08,h*.18,Math.max(11,w*.014),'#a5c4c7');
  }
  function drawWalker(){
    const c=ctx('walker'),w=W(),h=H(),hot=current.roni>=0;
    c.fillStyle='#092b3a';c.fillRect(0,0,w,h);
    const p=(u,z,d=0)=>[w*(.12+.73*u+.11*d),h*(.75-.52*z-.08*d)];
    fill(c,[p(0,0),p(1,0),p(1,0,1),p(0,0,1)],'#15536b');
    for(let i=0;i<=10;i++)line(c,[p(i/10,0),p(i/10,1)],'#376f7c',1);
    const arrow=(a,b,color)=>{line(c,[a,b],color,Math.max(2,w*.005));let ang=Math.atan2(b[1]-a[1],b[0]-a[0]);fill(c,[b,[b[0]-12*Math.cos(ang-.55),b[1]-12*Math.sin(ang-.55)],[b[0]-12*Math.cos(ang+.55),b[1]-12*Math.sin(ang+.55)]],color);};
    const west=hot?.25:.2,east=hot?.68:.8;
    arrow(p(east,0.1,.3),p(west,0.1,.3),'#8bd0d4');
    arrow(p(west,.15,.3),p(west,.82,.3),'#e6b178');
    arrow(p(west,.82,.3),p(east,.82,.3),'#e6b178');
    arrow(p(east,.82,.3),p(east,.17,.3),'#9ec7d1');
    label(c,'WESTERN PACIFIC',w*.11,h*.88,Math.max(12,w*.017));
    label(c,'EASTERN PACIFIC',w*.67,h*.88,Math.max(12,w*.017));
    label(c,hot?'El Niño: weakened east–west contrast (schematic)':'La Niña: stronger east–west contrast (schematic)',w*.09,h*.12,Math.max(15,w*.022));
    label(c,'Surface trades',w*.39,h*.67,Math.max(12,w*.017),'#a9dce1');
    label(c,'Upper return flow',w*.43,h*.27,Math.max(12,w*.017),'#f6c594');
    label(c,'Rising air',w*.10,h*.46,Math.max(12,w*.017),'#f6c594');
  }
  function drawGlobe(){
    const c=ctx('globe-canvas'),w=W(),h=H(),R=Math.min(w*.25,h*.43),cx=w*.5,cy=h*.5;
    c.fillStyle='#092b3a';c.fillRect(0,0,w,h);
    const shade=c.createRadialGradient(cx-R*.35,cy-R*.4,R*.1,cx,cy,R);
    shade.addColorStop(0,'#2b8da1');shade.addColorStop(.72,'#0a566b');shade.addColorStop(1,'#062b43');
    c.beginPath();c.arc(cx,cy,R,0,2*Math.PI);c.fillStyle=shade;c.fill();
    const project=(lat,lon)=>{const la=lat*Math.PI/180,lo=(lon-rotation)*Math.PI/180;const z=Math.cos(la)*Math.cos(lo);return z>0?[cx+R*Math.cos(la)*Math.sin(lo),cy-R*Math.sin(la)]:null;};
    function arc(points,color,width=1){let prev=null;for(const coord of points){const q=project(...coord);if(q&&prev)line(c,[prev,q],color,width);prev=q;}}
    for(let lat=-60;lat<=60;lat+=30)arc(Array.from({length:361},(_,i)=>[lat,-180+i]),'#84b6bc80');
    for(let lon=-180;lon<=180;lon+=30)arc(Array.from({length:181},(_,i)=>[-90+i,lon]),'#84b6bc80');
    for(let lat of [-5,5])arc(Array.from({length:101},(_,i)=>[lat,-170+i*.5]),'#f1a56f',Math.max(2,w*.004));
    for(let lon of [-170,-120])arc(Array.from({length:41},(_,i)=>[-5+i*.25,lon]),'#f1a56f',Math.max(2,w*.004));
    const center=project(0,-145);
    if(center)label(c,'Niño 3.4',center[0]+10,center[1]-10,Math.max(13,w*.017),'#fff1d9');
    label(c,'Drag to rotate · ocean graticule',w*.06,h*.13,Math.max(14,w*.02));
    label(c,`Center longitude: ${Math.round(rotation)}°`,w*.06,h*.88,Math.max(12,w*.015),'#adcccf');
  }
  function redraw(){ratio();drawSurface();drawWalker();drawGlobe();}
  select.value=stops.length-1;
  select.addEventListener('change',()=>{current=stops[Number(select.value)];$('readout').textContent=`${current.season}: ${current.roni>0?'+':''}${current.roni.toFixed(1)}°C RONI`;redraw();});
  const globe=$('globe-canvas');
  globe.addEventListener('pointerdown',e=>{drag=e.clientX;globe.setPointerCapture(e.pointerId);});
  globe.addEventListener('pointermove',e=>{if(drag===null)return;rotation+=((e.clientX-drag)/globe.clientWidth)*180;drag=e.clientX;drawGlobe();});
  globe.addEventListener('pointerup',()=>{drag=null;});
  globe.addEventListener('pointercancel',()=>{drag=null;});
  function activeTab(){const hash=['#map2d','#map3d','#scene','#globe'].includes(location.hash)?location.hash:'#map2d';document.querySelectorAll('.tabs a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')===hash));}
  addEventListener('hashchange',activeTab);addEventListener('resize',redraw);
  select.dispatchEvent(new Event('change'));activeTab();
})();

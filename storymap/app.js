(async () => {
  'use strict';
  const $ = id => document.getElementById(id);
  const source = 'https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/';
  let stops, csv;
  try {
    const responses = await Promise.all([fetch('./stops.json'), fetch('./data/roni.csv')]);
    if (responses.some(r => !r.ok)) throw new Error('Story data request failed');
    [stops, csv] = await Promise.all([responses[0].json(), responses[1].text()]);
    if (!Array.isArray(stops) || !stops.length) throw new Error('No story stops');
  } catch (error) {
    $('summary').textContent = 'Story data could not load. Please use the source links in the repository.';
    $('map-error').hidden = false;
    console.error(error);
    return;
  }
  const seasons = ['DJF','JFM','FMA','MAM','AMJ','MJJ','JJA','JAS','ASO','SON','OND','NDJ'];
  const series = csv.trim().split(/\r?\n/).slice(1).flatMap(line => {
    const [year, ...values] = line.split(',');
    return values.map((value, i) => value === '' ? null : { year: Number(year), season: seasons[i], x: Number(year) + i/12, value: Number(value) }).filter(Boolean);
  });
  const minYear = 1950, maxYear = 2027, width = 1200, height = 98;
  const x = v => 32 + (v - minYear) * (width - 48) / (maxYear - minYear);
  const y = v => 51 - v * 17;
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.setAttribute('preserveAspectRatio', 'none');
  const make = (tag, attrs) => {
    const node = document.createElementNS(ns, tag);
    Object.entries(attrs).forEach(([k,v]) => node.setAttribute(k, String(v)));
    svg.appendChild(node); return node;
  };
  make('line', {x1:32,y1:y(0),x2:width-16,y2:y(0),stroke:'#739196','stroke-width':1});
  [1950,1970,1990,2010,2026].forEach(year => {
    make('line',{x1:x(year),y1:5,x2:x(year),y2:84,stroke:'#314e58','stroke-width':1});
    const label=make('text',{x:x(year)+3,y:96,fill:'#a9c2c4','font-size':11});label.textContent=year;
  });
  for (const row of series) make('rect', {x:x(row.x)-.55,y:Math.min(y(0),y(row.value)),width:Math.max(1,(width-48)/(maxYear-minYear)/12-1),height:Math.max(1,Math.abs(y(row.value)-y(0))),fill:row.value>=.5?'#d77c4d':row.value<=-.5?'#5ba9b6':'#8d9ea1'});
  const cursor=make('line',{x1:0,y1:4,x2:0,y2:84,stroke:'#fff','stroke-width':2});
  $('chart').appendChild(svg);
  let map, region;
  if (window.L) {
    map = L.map('map',{scrollWheelZoom:false,worldCopyJump:true,minZoom:2,maxZoom:8}).setView([0,-155],3);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> · ODbL'}).addTo(map);
    region = L.rectangle([[-5,-170],[5,-120]],{color:'#c56e3a',weight:2,fillOpacity:.22}).addTo(map);
    region.bindPopup('<strong>Niño 3.4 index region</strong><br>5°S–5°N, 170°W–120°W. This box does not map a particular event.');
    L.circleMarker([-12,-77],{radius:5,color:'#173f4a',fillOpacity:1}).addTo(map).bindTooltip('Peru coast · geographic context');
    L.circleMarker([-17,-149.5],{radius:5,color:'#173f4a',fillOpacity:1}).addTo(map).bindTooltip('Tahiti · SOI pressure station');
    $('reset-map').addEventListener('click',()=>map.setView([0,-155],3));
  } else $('map-error').hidden = false;
  if (document.documentElement.requestFullscreen) {
    $('fullscreen').addEventListener('click', async () => {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
      if(map) setTimeout(()=>map.invalidateSize(),100);
    });
  } else $('fullscreen').hidden=true;
  let selected = 0;
  const buttons=[];
  stops.forEach((stop,i) => {
    const b=document.createElement('button'); b.type='button'; b.textContent=stop.period; b.title=stop.title;
    b.addEventListener('click',()=>select(i)); $('timeline-events').appendChild(b); buttons.push(b);
    const li=document.createElement('li'), link=document.createElement('button');
    link.type='button';link.textContent=`${stop.period} — ${stop.title}`;link.addEventListener('click',()=>select(i));li.appendChild(link);$('stop-list').appendChild(li);
  });
  function select(i, fromHash=false) {
    if (i<0||i>=stops.length) return;
    selected=i; const stop=stops[i];
    $('story-title').textContent=stop.title;
    $('chapter').textContent=stop.chapter;
    $('period').textContent=stop.period;
    $('timeline-period').textContent=stop.period;
    $('phase').textContent=stop.phase;
    $('phase').className=`phase ${stop.roni>=0?'warm':''}`;
    $('region').textContent=stop.region;
    $('value').textContent=`${stop.roni>0?'+':''}${stop.roni.toFixed(1)}°C`;
    $('season').textContent=stop.season;
    $('summary').textContent=stop.summary;
    $('question').textContent=stop.question;
    $('reading-link').textContent=`${stop.reading} ↗`;
    $('reading-link').href=stop.readingUrl;
    $('data-link').href=source;
    $('stop-number').textContent=`${String(i+1).padStart(2,'0')} / ${String(stops.length).padStart(2,'0')}`;
    $('progress').textContent=`${i+1} of ${stops.length}`;
    $('prev').disabled=i===0;$('next').disabled=i===stops.length-1;
    buttons.forEach((b,j)=>{b.classList.toggle('active',i===j);if(i===j)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
    buttons[i].scrollIntoView({block:'nearest',inline:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    const season=stop.season.split(' ')[0], yr=Number(stop.season.split(' ')[1]);
    const pos=x(yr+Math.max(0,seasons.indexOf(season))/12);
    cursor.setAttribute('x1',pos);cursor.setAttribute('x2',pos);
    if(region) region.setStyle({color:stop.roni>=0?'#c56e3a':'#3d8ba1',fillColor:stop.roni>=0?'#de8558':'#5aaabd'});
    if(!fromHash) history.replaceState(null,'',`#${stop.id}`);
  }
  $('prev').addEventListener('click',()=>select(selected-1));
  $('next').addEventListener('click',()=>select(selected+1));
  addEventListener('hashchange',()=>{const i=stops.findIndex(s=>s.id===location.hash.slice(1));if(i>=0)select(i,true);});
  const initial=stops.findIndex(s=>s.id===location.hash.slice(1));select(initial>=0?initial:0,true);
})();

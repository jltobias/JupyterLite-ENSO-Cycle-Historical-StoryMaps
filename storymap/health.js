(async () => {
  'use strict';
  const $ = id => document.getElementById(id);
  const ns = 'http://www.w3.org/2000/svg';
  const seasons = 'DJF JFM FMA MAM AMJ MJJ JJA JAS ASO SON OND NDJ'.split(' ');
  const labels = {climate_studied:'Climate association studied',date_overlap:'Date overlap only',context_only:'Context and delayed timing'};
  const colors = {climate_studied:'#5fc2bd',date_overlap:'#efad6c',context_only:'#bdb2db'};
  let events, series;
  try {
    const [eventResponse, csvResponse] = await Promise.all([fetch('./data/health_events.json'),fetch('./data/roni.csv')]);
    if (!eventResponse.ok || !csvResponse.ok) throw new Error('Source request failed');
    events = await eventResponse.json();
    const csv = await csvResponse.text();
    series = csv.trim().split(/\r?\n/).slice(1).flatMap(line => {
      const [year, ...values] = line.split(',');
      return values.flatMap((value,index) => value === '' ? [] : [{year:Number(year),index,season:seasons[index],value:Number(value),time:Number(year)+(index+.5)/12}]);
    });
    if (!Array.isArray(events) || events.length === 0 || series.length === 0) throw new Error('Empty source');
  } catch (error) {
    $('load-status').textContent = 'The comparison data could not load. The source records remain in the repository.';
    console.error(error);
    return;
  }
  const svg = (w,h,label) => {
    const root = document.createElementNS(ns,'svg');
    root.setAttribute('viewBox',`0 0 ${w} ${h}`);
    root.setAttribute('role','img');
    root.setAttribute('aria-label',label);
    return root;
  };
  const add = (root,tag,attrs,content) => {
    const node=document.createElementNS(ns,tag);
    Object.entries(attrs).forEach(([key,value])=>node.setAttribute(key,String(value)));
    if(content !== undefined) node.textContent=content;
    root.appendChild(node);
    return node;
  };
  const decimal = iso => {
    const date = new Date(`${iso}T00:00:00Z`);
    const year=date.getUTCFullYear();
    const first=Date.UTC(year,0,1), next=Date.UTC(year+1,0,1);
    return year+(date.getTime()-first)/(next-first);
  };
  const colorFor = value => value>=.5?'#dc8050':value<=-.5?'#64adbf':'#9eafb4';
  function overview() {
    const root=svg(1120,425,'NOAA RONI, 1950–2026, above six sourced health record windows');
    const x=time=>220+(time-1950)*870/77;
    const y=value=>100-value*29;
    add(root,'rect',{x:0,y:0,width:1120,height:425,fill:'#0b2c3b'});
    for(const year of [1950,1970,1990,2010,2026]) {
      add(root,'line',{x1:x(year),y1:12,x2:x(year),y2:400,stroke:'#42636a','stroke-width':1});
      add(root,'text',{x:x(year)+3,y:181,fill:'#c2d5d4','font-size':14},String(year));
    }
    add(root,'line',{x1:220,y1:y(0),x2:1090,y2:y(0),stroke:'#a7bec1','stroke-width':1});
    add(root,'text',{x:12,y:36,fill:'#e6f3ee','font-size':16,'font-weight':'700'},'NOAA RONI');
    add(root,'text',{x:12,y:56,fill:'#abc8c8','font-size':12},'Individual seasons');
    for(const point of series) {
      const top=Math.min(y(0),y(point.value));
      add(root,'rect',{x:x(point.time),y:top,width:1.2,height:Math.max(1,Math.abs(y(point.value)-y(0))),fill:colorFor(point.value)});
    }
    events.forEach((event,index)=>{
      const yy=214+index*32, start=x(decimal(event.start)), end=x(decimal(event.end));
      add(root,'line',{x1:220,y1:yy+8,x2:1090,y2:yy+8,stroke:'#264d58','stroke-width':1});
      add(root,'text',{x:12,y:yy+12,fill:'#e7f0eb','font-size':13},`${event.disease} · ${event.start.slice(0,4)}`);
      add(root,'rect',{x:start,y:yy,width:Math.max(5,end-start),height:15,rx:3,fill:colors[event.evidence]||'#bbc5c7'});
    });
    $('health-overview').replaceChildren(root);
  }
  function detailChart(event) {
    const from=Math.floor(decimal(event.start))-1, to=Math.ceil(decimal(event.end))+1;
    const root=svg(1040,245,`NOAA RONI around ${event.disease} record, ${event.start} to ${event.end}`);
    const x=time=>55+(time-from)*940/(to-from), y=value=>108-value*31;
    add(root,'rect',{x:0,y:0,width:1040,height:245,fill:'#0b2c3b'});
    add(root,'rect',{x:x(decimal(event.start)),y:12,width:Math.max(5,x(decimal(event.end))-x(decimal(event.start))),height:185,fill:colors[event.evidence],opacity:.22});
    for(let year=from;year<=to;year++){
      add(root,'line',{x1:x(year),y1:12,x2:x(year),y2:199,stroke:'#486b72','stroke-width':1});
      add(root,'text',{x:x(year)+4,y:224,fill:'#c7d9d8','font-size':15},String(year));
    }
    add(root,'line',{x1:55,y1:y(0),x2:995,y2:y(0),stroke:'#a7bec1','stroke-width':1});
    series.filter(point=>point.time>=from&&point.time<=to).forEach(point=>{
      const top=Math.min(y(0),y(point.value));
      add(root,'rect',{x:x(point.time),y:top,width:Math.max(3,940/(to-from)/12-1),height:Math.max(1,Math.abs(y(point.value)-y(0))),fill:colorFor(point.value)});
    });
    add(root,'text',{x:65,y:26,fill:'#eaf6ef','font-size':13},'Shaded band: health record window');
    $('health-detail-chart').replaceChildren(root);
  }
  const buttons=[];
  function select(index) {
    const event=events[index];
    $('evidence').textContent=labels[event.evidence]||event.evidence;
    $('evidence').className=`evidence ${event.evidence}`;
    $('event-title').textContent=event.disease;
    $('event-period').textContent=`${event.start} to ${event.end}`;
    $('event-place').textContent=event.place;
    $('event-note').textContent=event.note;
    $('date-note').textContent=`Date precision: ${event.dateNote}`;
    const selected=series.filter(point=>point.time>=decimal(event.start)&&point.time<=decimal(event.end));
    $('roni-range').textContent=selected.length ? `RONI during this plotted window: ${Math.min(...selected.map(p=>p.value)).toFixed(1)}°C to ${Math.max(...selected.map(p=>p.value)).toFixed(1)}°C across ${selected.length} individual overlapping seasons. This range is descriptive, not an outbreak risk estimate.` : 'No published RONI season falls inside this short plotted window.';
    $('event-source').href=event.sourceUrl;
    $('event-source').textContent=`${event.sourceLabel} ↗`;
    $('event-study').hidden=!event.studyUrl;
    if(event.studyUrl){$('event-study').href=event.studyUrl;$('event-study').textContent=`${event.studyLabel} ↗`;}
    buttons.forEach((button,i)=>{button.classList.toggle('active',i===index);button.setAttribute('aria-pressed',String(i===index));});
    detailChart(event);
    if(history.replaceState) history.replaceState(null,'',`#${event.id}`);
  }
  overview();
  events.forEach((event,index)=>{
    const button=document.createElement('button');
    button.type='button';
    button.textContent=`${event.start.slice(0,4)} · ${event.disease}`;
    button.addEventListener('click',()=>select(index));
    $('event-buttons').appendChild(button);
    buttons.push(button);
  });
  $('load-status').hidden=true;
  $('detail-content').hidden=false;
  const initial=events.findIndex(event=>event.id===location.hash.slice(1));
  select(initial>=0?initial:0);
})();

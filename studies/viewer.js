'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const el = (tag,text) => Object.assign(document.createElement(tag),{textContent:text});
  const base = 'https://github.com/AIMORA-dev/AIMORAResources/';
  const rev = archive.revision+'/AIMORACases/examples/';
  const href = path => base+'blob/'+rev+path;
  const raw = path => 'https://raw.githubusercontent.com/AIMORA-dev/AIMORAResources/'+rev+path;
  const records = archive.cases.filter(c=>c.file).sort((a,b)=>a.title.localeCompare(b.title));
  for (const c of records) $('study').add(new Option(c.title,c.id));
  $('study').value=records.find(c=>c.id.includes('case0007')).id;
  const chart = (c) => {
    const matrix = c.columns[0]==='row';
    $('controls').hidden=matrix;
    $('sample').textContent='';
    if(matrix){
      const table=el('table','');
      [c.labels,...c.values].forEach((row,i)=>{
        const tr=table.insertRow();
        row.forEach((v,j)=>{
          const cell=el(i && j?'td':'th',v);
          if(!i || !j)cell.scope=i?'row':'col';
          tr.append(cell);
        });
      });
      table.createCaption().textContent='Winding impedance (Ω)';
      $('plot').replaceChildren(table);
      return;
    }
    const idx=Number($('channel').value);
    const frequency=c.columns[0]==='frequency_hz';
    const scale=frequency?1:c.id.includes('lightning')?1e6:1000;
    const unit=frequency?'Hz':scale===1e6?'µs':'ms';
    const points=c.values.map(row=>[Number(row[0])*scale,Number(row[idx])]);
    const ys=points.map(p=>p[1]), low=Math.min(...ys), high=Math.max(...ys);
    const start=points[0][0], end=points.at(-1)[0];
    const x=t=>82+720*(t-start)/(end-start);
    const y=v=>238-194*(v-low)/(high-low||1);
    const fmt=v=>String(Number(v.toPrecision(6)));
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 892 300');
    svg.setAttribute('role','img');
    svg.setAttribute('aria-label',c.labels[idx]+' ('+c.units+') by '+c.labels[0]+' ('+unit+')');
    const add=(tag,attrs,text='')=>{
      const n=document.createElementNS(svg.namespaceURI,tag);
      for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);
      n.textContent=text;svg.append(n);return n;
    };
    add('text',{x:82,y:22},c.labels[idx]+' ('+c.units+')');
    for(let i=0;i<=4;i++){
      const v=low+(high-low)*i/4,t=start+(end-start)*i/4;
      add('line',{x1:82,x2:802,y1:y(v),y2:y(v),stroke:'var(--line)'});
      add('text',{x:74,y:y(v)+5,'text-anchor':'end'},fmt(v));
      add('text',{x:x(t),y:263,'text-anchor':'middle'},fmt(t));
    }
    add('text',{x:442,y:292,'text-anchor':'middle'},c.labels[0]+' ('+unit+')');
    if(points.length<=4)for(const [t,v] of points)add('circle',{cx:x(t),cy:y(v),r:5,fill:'var(--link)'});
    else add('polyline',{points:points.map(([t,v])=>x(t)+','+y(v)).join(' '),fill:'none',stroke:'var(--link)','stroke-width':2});
    const marker=add('circle',{r:6,fill:'var(--text)',stroke:'var(--paper)','stroke-width':2});
    $('plot').replaceChildren(svg);
    const cursor=$('cursor');
    const move=()=>{
      const i=Number(cursor.value),[t,v]=points[i];
      marker.setAttribute('cx',x(t));marker.setAttribute('cy',y(v));
      $('sample').textContent=(i+1)+' / '+points.length+' · '+fmt(t)+' '+unit+' · '+c.labels[idx]+' = '+c.values[i][idx]+' '+c.units;
      cursor.setAttribute('aria-valuetext',$('sample').textContent);
    };
    cursor.oninput=move;
    svg.onclick=e=>{
      const pos=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
      cursor.value=points.reduce((best,p,i)=>Math.abs(x(p[0])-pos.x)<Math.abs(x(points[best][0])-pos.x)?i:best,0);
      move();
    };
    move();
  };
  function show(){
    const c=records.find(c=>c.id===$('study').value);
    for(const key of ['title','task','setup','reading','limit'])$(key).textContent=c[key];
    $('status').textContent='AIMORA archive · '+(c.status==='Licensed'?'License required to rerun':'Archived data · script also passed publicly');
    $('diagram').replaceChildren(...c.diagram.map(label=>el('span',label)));
    $('raw').href=raw(c.file);$('code').href=href(c.path);
    $('source').textContent='Archived file · '+href(c.file)+'\nSHA-256 · '+c.sha256+'\nThe revision identifies the data archive. Original engine and runtime builds are unconfirmed. This view reads saved output.';
    $('channel').replaceChildren(...c.labels.slice(1).map((label,i)=>new Option(label,i+1)));
    $('channel').value=String(c.columns.indexOf('CAP_v_pu')>0?2:c.id.includes('case0007')?3:1);
    $('cursor').max=c.values.length-1;
    $('cursor').value=c.id.includes('case0007')?889:c.id.includes('rlc_')?50:0;
    $('channel').onchange=()=>chart(c);
    chart(c);
  }
  $('study').onchange=show;
  $('print').onclick=()=>window.print();
  let open;
  window.addEventListener('beforeprint',()=>{open=$('details').open;$('details').open=true;});
  window.addEventListener('afterprint',()=>{$('details').open=open;});
  function list(){
    const q=$('query').value.toLowerCase().trim().replaceAll('_',' ');
    const rows=archive.cases.filter(c=>(!$('filter').value||c.status===$('filter').value)&&
      [c.title,c.id.replaceAll('_',' '),c.kind,...c.modules].join(' ').toLowerCase().includes(q));
    $('count').textContent=rows.length+' of '+archive.cases.length+' cases';
    $('list').replaceChildren();
    for(const c of rows.sort((a,b)=>a.title.localeCompare(b.title))){
      const row=el('div','');
      const name=el('a',c.title.replace(/^./,s=>s.toUpperCase()));
      name.href=base+'tree/'+rev+c.path.slice(0,c.path.lastIndexOf('/'));
      const proof=el('a',c.id==='emt_realtime_loopback'?'Timing test':c.id.startsWith('core_')?'Project setup':c.kind.replaceAll('_',' '));
      proof.href=href(c.proof);proof.title='AIMORA source · '+c.modules.join(', ');
      row.append(name,proof,el('small',c.status));
      if(c.file){
        const view=el('button','Inspect');
        view.setAttribute('aria-label','Inspect '+c.title);
        view.onclick=()=>{$('study').value=c.id;show();$('study').focus();$('study').scrollIntoView({block:'center'});};
        row.append(view);
      }
      $('list').append(row);
    }
  }
  $('query').oninput=list;$('filter').onchange=list;
  show();list();
})();

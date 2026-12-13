'use strict';
const lesson = window.UNIT_LESSON;
const unitSlugs = ['water-tests','water-treatment','fertilisers','air-quality','climate'];
const slug = new URL('.',location.href).pathname.split('/').filter(Boolean).at(-1);
const lessonNumber = unitSlugs.indexOf(slug)+1;
const spokenTime = lesson.shots.reduce((sum,shot)=>sum+TIMINGS[shot.id].dur,0);
const CHAPTER = {
  number:lessonNumber,title:lesson.title,minutes:Math.max(1,Math.round((spokenTime+lesson.shots.filter(s=>s.ask).length*12)/60)),
  language:'en',lead:false,
  ...(lessonNumber>0 && lessonNumber<unitSlugs.length ? {next:'../'+unitSlugs[lessonNumber]+'/index.html'} : {})
};
const palette = { ink:'#e8f5f3', muted:'#abc8c9', aqua:'#89dfce', edge:'#54777c', panel:'#203b43', dark:'#142c34', gold:'#efc980', rose:'#eaabb0', water:'#6ebccc' };
const word = (p,s,x,y,size,fill=palette.ink,weight=500,anchor='start')=>T(p,s,{x,y,size,fill,weight,anchor});
const tile = (p,x,y,w,h,fill,rx=0,stroke='none')=>mk('rect',{x,y,width:w,height:h,rx,fill,stroke,'stroke-width':3},p);
const dotAt = (p,x,y,r,fill)=>mk('circle',{cx:x,cy:y,r,fill},p);
const trace = (p,d,stroke,width=4,fill='none')=>path(p,d,{stroke,'stroke-width':width,fill});
const midpoint = (p,s,x,y,size,fill=palette.ink)=>word(p,s,x,y,size,fill,700,'middle');
function arrowPath(p,x,y,xx,yy,color,start){
  const line=path(p,`M${x} ${y} L${xx} ${yy}`,{stroke:color,'stroke-width':5},{d:0});
  const head=G(p,{x:xx,y:yy,r:Math.atan2(yy-y,xx-x)*180/Math.PI,o:0});
  trace(head,'M-11 -8 L0 0 L-11 8',color);
  draw(line,start,.6);
  show(head,start+.48,.25);
}
function beaker(g,fill){
  trace(g,'M-59 -60 L-48 61 Q-46 75 -32 75 H32 Q46 75 48 61 L59 -60',palette.muted,4,palette.dark);
  trace(g,'M-53 -7 Q-24 -16 0 -6 T53 -7 L46 57 Q43 70 28 70 H-28 Q-43 70 -46 57 Z','none',0,fill);
  trace(g,'M-45 -27 L-40 18',palette.ink,3);
}
function symbol(p,type,x,y,at,model,i){
  const g=G(p,{x,y});
  const a=palette.aqua,b=palette.gold,d=palette.dark;
  if(['flask','copper','cobalt'].includes(type)){
    beaker(g,type==='flask'?palette.water:d);
    if(type!=='flask'){
      const initial = type==='copper'?'#f3f3ec':'#689be1';
      const changed = type==='copper'?'#438bdf':'#e998b5';
      const crystal=G(g);
      for(let n=0;n<10;n++){
        const xx=-33+(n*23)%66,yy=33+(n*11)%27;
        const grain=dotAt(crystal,xx,yy,5+n%4,initial);
        if(type==='copper'||i===1){
          const newGrain=dotAt(crystal,xx,yy,5+n%4,changed);
          const cover=G(crystal,{o:0});
          cover.append(newGrain);
          show(cover,at+1.15+n*.043,.3);
        }
      }
      if(type==='copper'||i===1){
        const drop=G(g,{y:-75,o:0});
        trace(drop,'M0 -17 Q-12 0 -12 6 A12 12 0 0 0 12 6 Q12 0 0 -17Z','none',0,palette.water);
        show(drop,at+.38,.15);
        tw(drop,{y:38},at+.42,.65,lin);
        hide(drop,at+1.03,.16);
      }
    }
  } else if(type==='thermo'){
    tile(g,-14,-74,28,124,d,12,palette.muted);
    dotAt(g,0,54,25,palette.rose);
    const level=G(g);
    tile(level,-6,0,12,54,palette.rose,6);
    const column=tile(g,-6,43,12,13,palette.rose,6);
    put(column,{a_y:43,a_height:13});
    tw(column,{a_y:i===0?-49:-59,a_height:i===0?103:113},at+.35,2,out);
    for(let n=0;n<6;n++)trace(g,`M17 ${-56+18*n} h16`,palette.muted,2);
  } else if(type==='plant'||type==='farm'){
    trace(g,'M-82 61 Q0 38 82 61',b,6);
    const plant=G(g,{s:.65});
    trace(plant,'M0 61 Q4 -3 -6 -59',a,6);
    trace(plant,'M0 -1 Q20 -52 58 -41 Q38 -5 0 -1Z','none',0,'#61b88b');
    trace(plant,'M-1 17 Q-24 -29 -59 -24 Q-44 12 -1 17Z','none',0,a);
    tw(plant,{s:1},at+.35,.85,out);
  } else if(type==='bag'){
    trace(g,'M-43 -63 H43 L37 -42 Q64 -5 63 54 Q60 69 45 70 H-45 Q-60 69 -63 54 Q-64 -5 -37 -42Z',b,4,'#755d44');
    midpoint(g,'NPK',0,21,32,b);
  } else if(type==='element'){
    dotAt(g,0,0,57,d);
    trace(g,'M-38 30 Q-61 -4 -32 -42 Q4 -62 37 -33',a,5);
    midpoint(g,['N','P','K'][i],0,17,51,a);
  } else if(type==='rain'){
    trace(g,'M-66 -25 Q-79 -50 -49 -60 Q-19 -92 11 -61 Q62 -75 76 -35 Q73 -18 52 -18 H-55Z','none',0,'#84a6b1');
    for(let n=0;n<7;n++){
      const drop=G(g,{x:-54+18*n,y:-10,o:0});
      trace(drop,'M0 0 l-9 22',palette.water,4);
      show(drop,at+.18*n,.15);
      tw(drop,{y:48},at+.18*n,.8,lin);
      hide(drop,at+.7+.18*n,.18);
    }
  } else if(type==='earth'||type==='sun'){
    dotAt(g,0,0,57,type==='sun'?b:'#398496');
    if(type==='earth'){
      trace(g,'M-40 -29 L-15 -46 L13 -41 L8 -22 L-14 -7 L-10 12 L-31 17 L-43 -6Z','none',0,'#83c39a');
      trace(g,'M19 -12 L49 1 L43 25 L23 37 L11 23Z','none',0,'#83c39a');
      if(model==='energy'&&i===1){
        arrowPath(g,17,-23,66,-76,palette.rose,at+.55);
        arrowPath(g,67,-64,49,-25,b,at+1.3);
      }
    } else {
      for(let j=0;j<8;j++){
        const angle=j*Math.PI/4;
        trace(g,`M${Math.cos(angle)*68} ${Math.sin(angle)*68} L${Math.cos(angle)*81} ${Math.sin(angle)*81}`,b,3);
      }
    }
  } else if(type==='flame'){
    trace(g,'M-28 53 Q-66 17 -22 -31 Q-24 -2 -6 -11 Q13 -34 8 -70 Q57 -43 59 12 Q61 54 27 61 Z','none',0,'#ed9262');
    trace(g,'M-12 56 Q-36 36 -8 4 Q2 22 13 10 Q28 40 21 58Z','none',0,b);
    if(i===1){
      for(let n=0;n<5;n++){
        const soot=G(g,{x:33+n*11,y:-24-n*5,o:0});
        dotAt(soot,0,0,5+n*2,'#87989b');
        show(soot,at+.65+n*.18);
        tw(soot,{y:-64-n*8},at+.65+n*.18,1.3,out);
      }
    }
  } else if(type==='engine'){
    tile(g,-63,-42,115,84,'#46606a',10,palette.muted);
    tile(g,-36,-59,58,18,palette.muted,4);
    trace(g,'M51 -17 H82 V16 H52',palette.muted,8);
    midpoint(g,'NOₓ',-7,10,27,b);
  } else if(type==='stack'){
    trace(g,'M-58 57 V14 L-13 -10 V17 H13 V-55 H44 V57Z',palette.muted,4,'#465b61');
    for(let n=0;n<3;n++){
      const plume=G(g,{x:31+n*22,y:-66-n*6,o:0});
      dotAt(plume,0,0,12+n*2,'#a4a79e');
      show(plume,at+.45+n*.22);
      tw(plume,{y:-81-n*5},at+.45+n*.22,.9,out);
    }
  } else if(type==='filter'){
    trace(g,'M-60 -58 H60 L21 -4 V54 H-21 V-4 Z',palette.muted,4,'#385662');
    midpoint(g,'CaO',0,-19,27,b);
  } else if(type==='ion'){
    [-44,0,44].forEach((xx,k)=>{
      const atom=G(g,{x:xx,y:k===1?-13:17,s:.6});
      dotAt(atom,0,0,k===1?24:20,k===1?a:b);
      tw(atom,{s:1},at+.19*k,.45,out);
    });
    trace(g,'M-29 8 L-20 1 M20 1 L29 8',palette.ink,4);
  } else {
    for(let n=0;n<7;n++){
      const r=12+n%3*4;
      const atom=G(g,{x:-67+n*23,y:((n*29)%76)-36,o:0});
      dotAt(atom,0,0,r,type==='oxygen'?palette.water:palette.muted);
      show(atom,at+n*.07,.45);
      tw(atom,{y:((n*29)%76)-51},at+n*.07,.9,out);
    }
  }
}
function displayShot(shot,m){
  const p=panel(0);
  word(p,shot.eyebrow,105,87,22,palette.aqua,750);
  word(p,shot.title,105,157,56,palette.ink,680);
  const n=shot.cards.length;
  const width=n===1?600:n===2?602:425;
  const gap=32;
  const base=(1600-width*n-gap*(n-1))/2;
  const last=shot.parts.length-1;
  const y=shot.model==='air'?208:225;
  shot.cards.forEach(([icon,title,...lines],i)=>{
    const x=base+i*(width+gap);
    let at=m(String(Math.min(i,last)));
    if(shot.model==='copper'||shot.model==='cobalt') at=m('0');
    const group=G(p,{o:0,y:18});
    tile(group,x,y,width,323,palette.panel,22,palette.edge);
    symbol(group,icon,x+width/2,y+101,shot.model==='copper'||shot.model==='cobalt'?m('1'):at,shot.model,i);
    midpoint(group,title,x+width/2,y+218,32,palette.aqua);
    lines.forEach((line,j)=>word(group,line,x+width/2,y+261+j*31,23,palette.ink,520,'middle'));
    tw(group,{o:1,y:0},at,.55,out);
    if(['runoff','leaf','nutrients'].includes(shot.model)&&i>0){
      arrowPath(p,x-gap+4,y+105,x-5,y+105,palette.gold,at+.1);
    }
  });
  if(shot.model==='air'){
    const widths=[.78,.21,.01];
    const barX=150,total=1300;
    tile(p,barX,572,total,36,palette.dark,5,palette.edge);
    let offset=0;
    widths.forEach((share,i)=>{
      const w=total*share;
      const block=tile(p,barX+offset,572,0,36,[palette.aqua,palette.water,palette.gold][i],3);
      put(block,{a_width:0});
      tw(block,{a_width:w},m(i===0?'0':'1')+i*.2,.75,out);
      offset+=w;
    });
    midpoint(p,'100 equal parts by volume',800,655,26,palette.muted);
  }
}
const questionPosition={...BAND,x:260,w:1080};
let selectedPrediction='';
function afterVoice(action){
  return done=>{
    const generation=P.gen;
    let frame=requestAnimationFrame(function wait(){
      if(P.gen!==generation)return;
      if(P.waiting)action(done);
      else frame=requestAnimationFrame(wait);
    });
    P.cleanup.push(()=>cancelAnimationFrame(frame));
  };
}
function showQuestion(shot){
  return afterVoice(done=>{
    const data=shot.ask;
    if(data.predict){
      const panel=card(questionPosition,'water-prediction');
      const answers=data.options.map(option=>{
        const control=h('button','btn',option);
        control.onclick=()=>{selectedPrediction=option;done();};
        return control;
      });
      panel.append(h('p','prompt',data.prompt),h('div','acts',answers));
      return;
    }
    const feedback=shot===lesson.shots[1]&&selectedPrediction
      ? data.feedback+' Your prediction: “'+selectedPrediction+'”.'
      : data.feedback;
    quiz(questionPosition,[{
      id:shot.id,prompt:[data.prompt],
      build:choice(data.options.map(option=>[option]),data.correct,feedback,data.hints)
    }],done,'Your turn');
  });
}
const BEATS=lesson.shots.map(shot=>({
  id:shot.id,title:shot.title,run:m=>displayShot(shot,m),
  ...(shot.ask?{ask:showQuestion(shot)}:{})
}));
BEATS.push({id:'finish',title:'Finished',dur:.2,run:()=>panel(0),ask:finishCard});
boot();

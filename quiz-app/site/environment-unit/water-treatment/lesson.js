'use strict';
const CHAPTER = { number:2, title:'From river to tap', minutes:4, language:'en', lead:false, next:'../fertilisers/index.html' };
const C = { ink:'#e8f5f3', muted:'#b6cdce', aqua:'#8ae3d5', water:'#66afbf', dark:'#132e36', edge:'#527783', mud:'#a47549', sand:'#d2b081', microbe:'#f7ad9c' };
const tx = (p, s, x, y, size, fill=C.ink, weight=500, anchor='start') => T(p,s,{x,y,size,fill,weight,anchor});
const rect = (p,x,y,width,height,fill,rx=0,stroke='none') => mk('rect',{x,y,width,height,fill,rx,stroke,'stroke-width':3},p);
const circ = (p,cx,cy,r,fill) => mk('circle',{cx,cy,r,fill},p);
const up = (g,t) => tw(g,{y:0,o:1},t,.55,out);
const detail = p => G(p,{y:14,o:0});
const stageLabel = (p,text,x,y) => tx(p,text,x,y,29,C.muted,650,'middle');
function sceneTitle(section,title){
  const p=panel(0);
  tx(p,section,103,92,23,C.aqua,750);
  tx(p,title,103,164,62,C.ink,680);
  return p;
}
function pipe(p,d){
  path(p,d,{stroke:C.edge,'stroke-width':49});
  path(p,d,{stroke:C.dark,'stroke-width':34});
}
function flow(p,d,start,end,fill=C.water){
  const water=path(p,d,{stroke:fill,'stroke-width':25},{d:0});
  draw(water,start,Math.max(.25,end-start),lin);
}
function sample(p,x,y,name,fill,muddy){
  const g=G(p,{x,y});
  path(g,'M-96 -75 L-78 111 Q-76 128 -54 128 H54 Q76 128 78 111 L96 -75 Z',{fill:'#28424a',stroke:'#bfdddf','stroke-width':4});
  path(g,'M-89 -16 Q-47 -22 0 -16 T89 -16 L76 109 Q74 120 56 120 H-56 Q-74 120 -76 109 Z',{fill});
  if(muddy){
    for(let i=0;i<15;i++)circ(g,(i*37)%123-61,(i*19)%121-11,2+i%4,C.sand);
  }
  path(g,'M-71 -53 L-62 46',{stroke:'#e3f4ef','stroke-width':6});
  tx(g,name,0,181,28,C.ink,650,'middle');
  return g;
}
function river(m){
  const p=sceneTitle('THE INTAKE','Would you send it to the taps?');
  rect(p,104,214,776,419,'#203e46',25);
  path(p,'M104 418 Q287 289 455 430 T880 375 V609 Q880 633 855 633 H129 Q104 633 104 608 Z',{fill:'#476c5b'});
  path(p,'M104 438 Q303 441 484 518 Q654 578 880 488 V609 Q880 633 855 633 H129 Q104 633 104 608 Z',{fill:'#857958'});
  for(let i=0;i<11;i++){
    const x=141+i*64,y=237+(i*31)%119;
    const streak=G(p,{o:0,y:-19});
    path(streak,`M${x+20} ${y} l-14 39`,{stroke:'#97bfca','stroke-width':3});
    show(streak,m('rain')+i*.10,.22);
    tw(streak,{y:22},m('rain')+i*.10,.8,lin);
    hide(streak,m('rain')+.75+i*.10,.28);
  }
  pipe(p,'M732 384 V532 H864');
  flow(p,'M732 384 V532 H864',m('rain')+1,m('samples'),C.mud);
  tx(p,'River intake',149,591,27,C.ink,700);
  const jars=detail(p);
  sample(jars,1039,383,'Muddy',C.mud,true);
  sample(jars,1341,383,'Clear',C.water,false);
  up(jars,m('samples'));
  const question=detail(p);
  tx(question,'Which evidence would you need?',1179,628,24,C.aqua,650,'middle');
  up(question,m('question'));
}
function screening(m){
  const p=sceneTitle('SCREENING','Catch leaves and twigs at the intake');
  rect(p,242,296,1116,272,'#203d48',28,C.edge);
  rect(p,257,319,1086,228,'#638d90',14);
  for(let i=0;i<8;i++){
    rect(p,772+i*11,298,6,265,'#c1d2cc',3);
  }
  for(let i=0;i<6;i++){
    const y=347+i*32;
    const debris=G(p,{x:304-i*8,y,r:i*27});
    if(i%2===0) path(debris,'M-22 5 Q-14 -23 23 -9 Q12 16 -22 5 Z',{fill:'#d5af77'});
    else path(debris,'M-16 11 L17 -10 M1 0 L3 -13',{stroke:'#79543d','stroke-width':6});
    tw(debris,{x:743+(i%3)*6},m('screen')+.3+i*.12,2.5+i*.14,out);
    const water=G(p,{x:275,y:y+12,o:.6});
    path(water,'M0 0 h57',{stroke:'#a9d5d5','stroke-width':3});
    tw(water,{x:1260},m('screen')+.4+i*.14,3.4,lin);
  }
  stageLabel(p,'Coarse screen',815,628);
}
function settling(m){
  const p=sceneTitle('SETTLING TANK','What happens when water stands?');
  const inlet='M139 333 H406 V407';
  const outlet='M1117 407 V324 H1450';
  pipe(p,inlet);
  pipe(p,outlet);
  rect(p,358,367,825,258,'#213e49',24,C.edge);
  rect(p,373,413,795,194,C.mud,12);
  const clearer=G(p,{o:0});
  rect(clearer,373,413,795,194,'#82a9a4',12);
  const accumulation=G(p,{o:0});
  path(accumulation,'M376 589 Q468 574 608 592 T926 588 Q1046 574 1164 591 V606 H376 Z',{fill:'#75543d'});
  flow(p,inlet,m('flow'),m('flow')+1.2,C.mud);
  const settleAt=m('settle');
  for(let i=0;i<25;i++){
    const x=394+(i*131)%742,y=433+(i*29)%121;
    const grain=G(p,{x,y});
    circ(grain,0,0,3+i%6,i%2?'#f0caa0':'#654932');
    if(i%5)tw(grain,{y:593+(i%5)},settleAt+(i%5)*.17,1.4+(i%7)*.3,io);
  }
  show(clearer,settleAt+.3,3);
  // Keep particles above the clearer water through the settling sequence.
  show(accumulation,settleAt+1.9,1.1);
  const label=detail(p);
  tx(label,'Sediment',763,660,30,C.sand,700,'middle');
  up(label,settleAt+1.7);
  flow(p,outlet,m('pass'),m('pass')+1.6,'#82a9a4');
}
function filter(m){
  const p=sceneTitle('FILTER','Follow the solids through the filter');
  pipe(p,'M135 314 H480');
  pipe(p,'M601 592 H823');
  rect(p,455,250,366,371,'#1f3d46',19,C.edge);
  rect(p,470,274,335,299,'#779fa2',10);
  rect(p,470,406,335,88,'#b99a72');
  rect(p,470,494,335,57,'#836f62');
  for(let i=0;i<50;i++){
    const x=475+(i*73)%320,y=415+(i*37)%126;
    circ(p,x,y,3+i%6,i%2?'#dac09e':'#6e6159');
  }
  flow(p,'M135 314 H480',m('flow'),m('flow')+.9,'#779fa2');
  for(let i=0;i<16;i++){
    const x=490+(i*67)%290,y=291+(i*19)%64;
    const particle=G(p,{x,y,o:0});
    const at=m('trap')+(i%7)*.15;
    circ(particle,0,0,4+i%4,'#704a32');
    show(particle,at,.24);
    tw(particle,{y:403+(i%3)*6},at,1.0+(i%5)*.18,out);
  }
  const outflow=m('clear');
  flow(p,'M601 592 H823',outflow,outflow+.75,C.water);
  const result=detail(p);
  sample(result,1130,394,'After filtration',C.water,false);
  up(result,outflow);
  stageLabel(p,'Suspended solids are trapped',625,665);
}
function microbe(p,x,y,i){
  const g=G(p,{x,y,r:i*21});
  rect(g,-22,-10,44,20,i%2?C.microbe:'#dfc080',10);
  for(const n of [-12,0,12]){
    path(g,`M${n} -8 v-8 M${n} 8 v8`,{stroke:i%2?C.microbe:'#dfc080','stroke-width':3});
  }
  return g;
}
function zoom(m){
  const p=sceneTitle('LOOK CLOSER','Clear water can still contain microbes');
  sample(p,423,413,'After activated carbon',C.water,false);
  const lens=G(p,{x:1018,y:427,s:.55,o:0});
  circ(lens,0,0,213,C.edge);
  circ(lens,0,0,201,'#285869');
  for(let i=0;i<10;i++){
    const angle=i*2.39,r=65+(i*23)%105,x=r*Math.cos(angle),y=r*Math.sin(angle);
    const bug=microbe(lens,x,y,i);
    tw(bug,{x:x+15*Math.sin(i),y:y-19,r:i*21+17},m('zoom')+.3,2.2,io);
  }
  path(p,'M521 366 L804 264 M521 460 L801 580',{stroke:C.edge,'stroke-width':3,'stroke-dasharray':'8 8'});
  tw(lens,{s:1,o:1},m('zoom'),.7,out);
  stageLabel(p,'Magnified model',1018,676);
}
function carbon(m){
  const p=sceneTitle('ACTIVATED CARBON','Carbon has a different job');
  rect(p,514,249,582,358,'#284450',25,C.edge);
  for(let i=0;i<23;i++){
    const x=535+(i*139)%527,y=375+(i*29)%181;
    circ(p,x,y,15+i%11,'#111d23');
    circ(p,x-5,y-5,2+i%3,'#55717a');
  }
  const at=m('surface');
  for(let i=0;i<17;i++){
    const x=535+(i*139)%527,y=375+(i*29)%181;
    const particle=G(p,{x:x-9,y:277+(i*17)%55,o:0});
    circ(particle,0,0,6,'#f3d085');
    show(particle,at+i*.1,.2);
    tw(particle,{y:y-13},at+i*.1,1.1+i%3*.17,out);
  }
  stageLabel(p,'Magnified model · particles sticking to carbon',800,661);
}
function chlorination(m){
  const p=sceneTitle('CHLORINATION','Disinfect the filtered water');
  rect(p,370,303,860,299,'#264651',22,C.edge);
  rect(p,382,365,836,223,'#38788e',12);
  pipe(p,'M799 242 V365');
  flow(p,'M799 242 V365',m('dose')+.5,m('dose')+1.4,'#a5ebc7');
  tx(p,'Chlorine added',878,268,29,C.aqua,700);
  for(let i=0;i<10;i++){
    const bug=microbe(p,444+(i*83)%720,410+(i*43)%142,i);
    hide(bug,m('dose')+2.2+i*.16,.65);
  }
  stageLabel(p,'Magnified model · disinfection reduces harmful microbes',800,653);
}
function wrap(m){
  const p=sceneTitle('BACK AT THE INTAKE','Different steps solve different problems');
  const details=[
    ['Sedimentation + filtration','Suspended solids','settle'],
    ['Activated carbon','Tastes and odours','carbon'],
    ['Chlorination','Harmful microbes','chlorine']
  ];
  details.forEach(([title,job,mark],i)=>{
    const g=detail(p);
    const x=104+i*467;
    rect(g,x,273,425,232,'#223e47',20,C.edge);
    const titleLines=title.includes('+')?['Sedimentation','+ filtration']:[title];
    titleLines.forEach((s,j)=>tx(g,s,x+29,338+43*j,32,C.aqua,750));
    tx(g,job,x+29,450,29,C.ink,550);
    up(g,m(mark));
  });
  const note=detail(p);
  tx(note,'New sample: clear water, harmful microbes detected.',800,610,31,C.ink,650,'middle');
  up(note,m('return'));
}
function afterVoice(action){
  return done=>{
    const gen=P.gen;
    let frame=requestAnimationFrame(function wait(){
      if(P.gen!==gen)return;
      if(P.waiting)action(done);
      else frame=requestAnimationFrame(wait);
    });
    P.cleanup.push(()=>cancelAnimationFrame(frame));
  };
}
function recordCard(p, x, y, title, lines, accent=C.aqua) {
  const g=detail(p);
  rect(g,x,y,436,226,'#223e47',20,C.edge);
  tx(g,title,x+23,y+55,30,accent,750);
  lines.forEach((line,i)=>tx(g,line,x+23,y+112+i*39,24,C.ink,520));
  return g;
}
function field(m) {
  const p=sceneTitle('FIELD SAMPLES','What could be hiding in the water?');
  const samples=detail(p);
  sample(samples,435,374,'Sample A · muddy',C.mud,true);
  sample(samples,1165,374,'Sample B · clear',C.water,false);
  up(samples,m('first')+.3);
  const ask=detail(p);
  tx(ask,'Which could contain dissolved substances or microbes?',800,630,31,C.aqua,650,'middle');
  up(ask,m('pause'));
}
function evidence(m) {
  const p=sceneTitle('OBSERVATION AND TESTS','What does each clue tell us?');
  const visible=recordCard(p,105,285,'What we can see',['Plastic debris','The sample can look clear'],C.sand);
  path(visible,'M407 429 l44 -14 29 29 -21 41 -40 -13 Z',{fill:'#c5e6ed',stroke:'#7597a1','stroke-width':3});
  const meter=recordCard(p,582,285,'What tests can detect',['Dissolved oxygen','Metal compounds','Nitrates and phosphates']);
  const microbes=recordCard(p,1059,285,'What may enter the river',['Sewage','Harmful microbes'],C.microbe);
  microbe(microbes,1390,462,2);
  up(visible,m('visible'));
  up(meter,m('meter'));
  up(microbes,m('microbes'));
  stageLabel(p,'Possible findings · water from different sources can contain different substances',800,618);
}
function benefits(m) {
  const p=sceneTitle('BENEFICIAL OR HARMFUL?','The substance matters');
  const bubbles=G(p,{o:0,y:16});
  circ(bubbles,209,281,36,'#487f8e');
  tx(bubbles,'O₂',209,290,26,C.ink,730,'middle');
  const fish=G(bubbles,{x:322,y:323});
  path(fish,'M-60 0 Q0 -45 61 0 Q0 45 -60 0 L-101 -28 V28 Z',{fill:'#8ae3d5'});
  circ(fish,32,-4,4,C.dark);
  tw(fish,{x:440},m('oxygen')+.7,2.4,io);
  tx(bubbles,'Dissolved oxygen',144,427,34,C.aqua,750);
  tx(bubbles,'Supports respiration in aquatic life',144,473,26,C.ink);
  up(bubbles,m('oxygen'));
  const good=recordCard(p,620,254,'Some metal compounds',['Supply essential minerals','Example: calcium compounds']);
  const bad=recordCard(p,1080,254,'Other compounds',['Some metal compounds','are toxic'],C.microbe);
  put(bad,{y:145});
  up(good,m('minerals'));
  tw(bad,{o:1,y:130},m('contrast'),.55,out);
}
function impacts(m) {
  const p=sceneTitle('POLLUTANTS AND THEIR EFFECTS','What changed in the river?');
  const visible=detail(p);
  tx(visible,'Plastic debris can harm aquatic life.',112,230,26,C.sand,650);
  tx(visible,'Sewage can carry microbes that cause disease.',112,272,26,C.microbe,650);
  up(visible,m('visible'));
  const inputs=detail(p);
  rect(inputs,112,322,500,246,'#223e47',22,C.edge);
  tx(inputs,'Nitrates',143,371,30,C.aqua,750);
  tx(inputs,'Fertilisers',143,408,25);
  tx(inputs,'Phosphates',143,462,30,C.aqua,750);
  tx(inputs,'Fertilisers and detergents',143,499,25);
  up(inputs,m('nutrients'));
  const readings=detail(p);
  rect(readings,671,322,815,246,'#223e47',22,C.edge);
  tx(readings,'Dissolved oxygen',711,369,32,C.ink,750);
  tx(readings,'Before nutrient pollution',711,424,24);
  tx(readings,'After nutrient pollution',711,485,24);
  rect(readings,1050,405,345,22,C.aqua,11);
  const lower=G(readings,{x:1050,y:466});
  rect(lower,0,0,132,22,C.sand,11);
  tx(readings,'Illustrative comparison',711,539,22,C.muted);
  up(readings,m('oxygen'));
}
function intake(m) {
  const p=sceneTitle('FROM RIVER TO TAP','Follow the water through the works');
  const stages=['Screen','Settle','Sand filter','Activated carbon','Chlorinate'];
  stages.forEach((label,i)=>{
    const g=detail(p),x=108+i*283;
    rect(g,x,334,252,112,'#25434d',22,C.edge);
    tx(g,label,x+126,402,27,C.aqua,700,'middle');
    if(i<4) tx(g,'→',x+255,402,28,C.muted);
    up(g,m('connect')+i*.18);
  });
  const q=detail(p);
  tx(q,'Which problem is each step designed to solve?',800,554,35,C.ink,650,'middle');
  up(q,m('turn'));
}
function applyLesson(m) {
  const p=sceneTitle('NEW SAMPLE','Match the treatment to the evidence');
  const row=[
    ['Visible solids','Suspended particles',C.sand],
    ['Microbes detected','Test result',C.microbe],
    ['Unpleasant smell','Reported at intake',C.aqua]
  ];
  row.forEach(([title,info,accent],i)=>{
    const g=recordCard(p,105+i*477,282,title,[info],accent);
    up(g,m('case')+i*.6);
  });
  const note=detail(p);
  tx(note,'Choose a set of steps that addresses all three.',800,596,30,C.ink,650,'middle');
  up(note,m('question'));
}

const WATER_QUESTIONS = { ...BAND, x:295, w:1010 };
let prediction='';
let fieldPrediction='';
const predict=afterVoice(done=>{
  const c=card(WATER_QUESTIONS,'water-prediction');
  const choose=answer=>h('button','btn',answer);
  const buttons=['Yes','No','I need more evidence'].map(answer=>{
    const b=choose(answer);
    b.onclick=()=>{prediction=answer;done();};
    return b;
  });
  c.append(h('p','prompt','Would you send the clear sample to the taps?'),h('div','acts',buttons));
});
function question(id,prompt,options,right,feedback,hints){
  return afterVoice(done=>quiz(WATER_QUESTIONS,[{
    id,prompt:[prompt],build:choice(options.map(x=>[x]),right,
      typeof feedback==='function'?feedback():feedback,hints)
  }],done,'Your turn'));
}
const fieldQuestion=afterVoice(done=>{
  const c=card(WATER_QUESTIONS,'water-prediction');
  const options=['Only the muddy sample','Only the clear sample','Either sample'];
  const buttons=options.map(answer=>{
    const b=h('button','btn',answer);
    b.onclick=()=>{fieldPrediction=answer;done();};
    return b;
  });
  c.append(h('p','prompt','Which sample could contain dissolved substances or microbes?'),h('div','acts',buttons));
});
const BEATS=[
  {id:'field',title:'Predict from two river samples',run:field,ask:fieldQuestion},
  {id:'evidence',title:'Investigate the samples',run:evidence,ask:question('field-evidence','What can you conclude from appearance alone?',['Clear water contains only water molecules','Either sample could contain dissolved substances or microbes','Both samples must have identical contents'],1,()=>`Either sample could contain them. ${fieldPrediction?'You predicted “'+fieldPrediction+'”. ':''}Use evidence from a test to go further.`,['Dissolved substances and microbes can be present in clear water.',null,'Similar or different appearances do not tell us the exact contents.'])},
  {id:'benefits',title:'Identify beneficial substances',run:benefits,ask:question('beneficial','Which statement is supported by the evidence?',['Dissolved oxygen supports aquatic life and some metal compounds provide minerals','All dissolved metal compounds are beneficial','Fish get no benefit from dissolved oxygen'],0,'Fish use dissolved oxygen for respiration. Some metal compounds supply essential minerals, while others are toxic.',[null,'Think about the specific compound.', 'Look back at what fish use for respiration.'])},
  {id:'impacts',title:'Trace pollutants and their effects',run:impacts,ask:question('pollution','What could explain lower oxygen in the river after runoff?',['Nitrates from fertilisers and phosphates from fertilisers or detergents','Larger pieces of plastic supply oxygen','Sewage always raises dissolved oxygen'],0,'Excess nitrates and phosphates can lead to lower dissolved oxygen and damage aquatic life.',[null,'Plastic can harm aquatic life, but the change shown here is linked to nutrient pollution.','Sewage can carry harmful microbes. The nutrient evidence explains the oxygen change shown here.'])},
  {id:'intake',title:'Connect evidence to water treatment',run:intake},
  {id:'river',title:'Predict from two samples',run:river,ask:predict},
  {id:'screening',title:'Screen the river water',run:screening},
  {id:'settling',title:'Watch the sediment settle',run:settling},
  {id:'filter',title:'Look inside a filter',run:filter,ask:question('solids','What did settling and filtration remove?',['Suspended solids','All dissolved substances','All harmful microbes'],0,'Larger solids settled and smaller suspended particles were trapped in the filter.',[null,'Look for what sank or became trapped.','The filter scene showed solids. We still need evidence about microbes.'])},
  {id:'carbon',title:'What is carbon for?',run:carbon,ask:question('taste','What is the main job of activated carbon in this model?',['Remove tastes and odours','Settle heavier solids','Kill harmful microbes'],0,'Some substances that affect taste and smell stick to the activated carbon.',[null,'Heavier solids settle in the first tank.','Chlorination is used for disinfection.'])},
  {id:'zoom',title:'Look at what may remain',run:zoom,ask:question('microbes','Which step is used to kill harmful microbes?',['Sedimentation','Activated carbon','Chlorination'],2,'Chlorination is used for disinfection.', ['Settling removes solids that sink.','Carbon targets tastes and odours in this lesson.',null])},
  {id:'chlorine',title:'Disinfect with chlorine',run:chlorination},
  {id:'wrap',title:'Apply it to a new sample',run:wrap,ask:question('transfer','Harmful microbes were detected in the clear sample. What step addresses them?',['Activated carbon','Chlorination','Sedimentation'],1,()=>`Chlorination addresses the microbes. ${prediction?'Your opening choice was “'+prediction+'”. ':''}Appearance alone cannot tell us whether a sample is safe.`,['Carbon helps remove tastes and odours.',null,'Sedimentation removes suspended solids that settle.'])},
  {id:'apply',title:'Choose a complete treatment response',run:applyLesson,ask:question('whole-process','Which plan addresses the solids, smell and harmful microbes?',['Sedimentation, filtration, activated carbon and chlorination','Sedimentation and filtration only','Activated carbon and chlorination only'],0,'Sedimentation and filtration remove solids. Activated carbon helps remove tastes and odours. Chlorination kills harmful microbes.',[null,'Think about which steps address the smell and microbes.','Think about how to remove the suspended solids first.'])},
  {id:'finish',title:'Finished',dur:.2,run:()=>panel(0),ask:finishCard}
];
boot();

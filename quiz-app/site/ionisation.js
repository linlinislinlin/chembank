(() => {
'use strict';
const $ = id => document.getElementById(id);
let levels = [], saved = {name:'',records:{},runs:{}}, ranking = [], ownRank = null;
let current = -1, pending = false, answered = false, lastFeedback = null;
let elapsed = 0, began = 0, interval;
function time(ms) { const s=Math.floor(ms/1000); return Math.floor(s/60)+':'+String(s%60).padStart(2,'0'); }
function stopClock() { if(began) elapsed += performance.now()-began; began=0; clearInterval(interval); }
function runClock(ms=0) { stopClock(); elapsed=ms; began=performance.now(); interval=setInterval(()=>{ $('timer').textContent=time(elapsed+performance.now()-began); },500); $('timer').textContent=time(ms); }
function useState(result) { if(result.levels)levels=result.levels; saved=result.profile; ranking=result.entries || []; ownRank=result.rank; }
async function request(payload) {
  if(pending)return null;
  pending=true; $('game-error').textContent=''; $('load-status').textContent='';
  document.querySelectorAll('#quiz button, #ranking-profile button, #begin-questions, #replay, #continue, #map-back').forEach(b=>{b.dataset.wasDisabled=String(b.disabled);b.disabled=true;});
  try {
    const response=await fetch(window.SUPABASE_CONFIG.url+'/functions/v1/ionisation-game',{
      method:'POST',headers:{'content-type':'text/plain'},body:JSON.stringify(window.ChemBankSession.withStudent({...payload,levelVersion:1}))
    });
    const data=await response.json().catch(()=>({}));
    if(!response.ok || !data.profile)throw Error(data.error || 'Could not save your answer. Please try again.');
    useState(data); return data;
  }catch(error){
    ($('session').hidden ? $('load-status') : $('game-error')).textContent=error.message;
    return null;
  }finally{
    pending=false;
    document.querySelectorAll('[data-was-disabled]').forEach(b=>{b.disabled=b.dataset.wasDisabled==='true';delete b.dataset.wasDisabled;});
  }
}
function canPlay(i){return Boolean(saved.name) && (i===0 || Boolean(saved.records[levels[i-1].id]));}
function map(){
  stopClock(); $('overview').hidden=false; $('session').hidden=true;
  $('ranking-profile').hidden=false; $('ranking-name').value=saved.name;
  $('board-status').textContent=saved.name?'':'Choose a nickname to start.';
  $('rankings').replaceChildren();
  for(const r of ranking){const li=document.createElement('li');li.textContent=r.name+' · '+r.total+' answered · '+(r.gradedTotal?Math.round(r.score/r.gradedTotal*100)+'%':'—')+' · '+time(r.elapsedMs); if(r.own)li.setAttribute('aria-current','true');$('rankings').append(li);}
  $('own-rank').textContent=ownRank?'Your rank · #'+ownRank:'';
  window.ChemingoLevelMap.render({map:$('map'),route:$('route'),line:$('route-line'),levels,records:saved.records,savedRuns:saved.runs,canPlay,onSelect:start,progress:$('map-progress'),statusFor:({record,saved:run,unlocked,count})=>run&&unlocked?'Resume':record?'Complete · '+count+' questions':count+' questions'+(unlocked?'':' · Locked')});
}
function question(){
 const l=levels[current],run=saved.runs[l.id];
 if(!run)return null;
 const index=run.index<l.questions.length?run.index:run.missed[run.index-l.questions.length];
 return l.questions[index];
}
function showLesson(){
 $('lesson').hidden=false; $('question-area').hidden=true; $('level-result').hidden=true;
 $('study-list').replaceChildren();
 for(const note of levels[current].studyNotes){const article=document.createElement('article'),h=document.createElement('h3'),p=document.createElement('p'),example=document.createElement('p');h.textContent=note.title;p.textContent=note.body;example.textContent=note.example;example.className='example';article.append(h,p,example);$('study-list').append(article);}
 $('begin-questions').textContent='Continue to questions →';
 $('level-title').focus({preventScroll:true});
}
async function start(i,restart=false){
 if(pending||!canPlay(i))return;
 const result=await request({action:'start',levelId:levels[i].id,restart});
 if(!result)return;
 current=i;answered=false;lastFeedback=null;
 $('overview').hidden=true; $('session').hidden=false; $('game-error').textContent='';
 $('level-title').textContent=levels[i].title;
 runClock(saved.runs[levels[i].id].elapsed);
 showLesson();
}
function showQuestion(){
 const q=question();if(!q){finish();return;}
 answered=false; lastFeedback=null;
 $('lesson').hidden=true;$('question-area').hidden=false;$('level-result').hidden=true;
 $('model-panel').hidden=true;$('feedback').textContent='';delete $('feedback').dataset.result;
 const run=saved.runs[levels[current].id],total=levels[current].questions.length,review=run.index>=total;
 $('progress').textContent=review?'Review missed questions · '+(run.index-total+1)+' of '+run.missed.length:(q.phase==='guided'?'Guided practice':'Your turn')+' · '+(run.index+1)+' of '+total;
 $('meter').max=review?run.missed.length:total;$('meter').value=review?run.index-total:run.index;
 $('prompt').textContent=q.prompt;
 $('answer-hint').textContent=q.hint || (q.type==='short_answer'?'Write one or two sentences. Then compare with the model answer; this response is not automatically marked.':q.type==='equation'?'Use state symbols. You may type -> and ordinary charges such as Na2+.':q.type==='text'?'Type a short answer.':'Choose one answer.');
 $('options').replaceChildren();$('options').hidden=q.type!=='mcq';$('entry').hidden=q.type==='mcq';
 $('answer-label').htmlFor=q.type==='short_answer'?'short-answer':'answer';
 $('answer').hidden=q.type==='short_answer';$('short-answer').hidden=q.type!=='short_answer';
 $('answer').value='';$('short-answer').value='';$('answer').disabled=false;$('short-answer').disabled=false;
 $('next').disabled=true;$('next').textContent='Continue →';$('check').hidden=q.type==='mcq';$('check').disabled=false;
 $('check').textContent=q.type==='short_answer'?'Save & compare':'Check answer';
 for(const option of q.options || []){const b=document.createElement('button');b.type='button';b.textContent=option.text;b.dataset.value=option.value;b.onclick=()=>submit(option.value);$('options').append(b);}
 $('prompt').focus({preventScroll:true});
}
async function submit(answer){
 if(pending||answered)return;
 const q=question(),l=levels[current],run=saved.runs[l.id];
 if(!q||!run)return;
 if(!answer.trim()){ $('game-error').textContent='Enter your answer first.'; return; }
 const result=await request({action:'answer',levelId:l.id,runId:run.id,index:run.index,answer});
 if(!result?.feedback)return;
 answered=true;lastFeedback=result.feedback;
 if(result.feedback.complete)stopClock();else runClock(result.feedback.elapsed);
 const f=result.feedback;
 $('feedback').dataset.result=f.correct===null?'ungraded':f.correct?'correct':'incorrect';
 $('feedback').textContent=f.correct===null?'Saved for your teacher. Compare your explanation below; it is not included in automatic accuracy.':(f.correct?'✓ Correct! ':'Not quite. Answer: '+f.answer+'. ')+f.note;
 $('answer').disabled=true;$('short-answer').disabled=true;$('check').hidden=true;
 for(const b of $('options').children)b.disabled=true;
 if(f.correct===null){
  $('model-panel').hidden=false;$('model-answer').textContent=f.answer;$('rubric').replaceChildren();
  const intro=document.createElement('p');intro.textContent='Check the points you included (for your own review):';$('rubric').append(intro);
  for(const point of f.markingPoints){const label=document.createElement('label'),box=document.createElement('input');box.type='checkbox';label.append(box,document.createTextNode(point));$('rubric').append(label);}
 }
 $('next').disabled=false;$('next').textContent=f.complete?'See results →':'Continue →';$('next').focus({preventScroll:true});
}
function finish(){
 stopClock();$('lesson').hidden=true;$('question-area').hidden=true;$('level-result').hidden=false;
 const l=levels[current],f=lastFeedback,record=saved.records[l.id];
 const score=f?.score ?? record?.score ?? 0,graded=f?.gradedTotal ?? record?.gradedTotal ?? 0;
 $('result-detail').textContent=l.questions.length+' questions completed · Automatic score '+score+'/'+graded+' · '+time(f?.elapsed ?? record?.elapsedMs ?? 0)+'. Your short explanation is saved separately for your teacher.';
 $('continue').hidden=current+1>=levels.length;$('continue').disabled=false;$('replay').disabled=false;
}
$('quiz').onsubmit=e=>{e.preventDefault();const q=question();if(q&&q.type!=='mcq')submit(q.type==='short_answer'?$('short-answer').value:$('answer').value);};
$('begin-questions').onclick=()=>{if(answered){$('lesson').hidden=true;$('question-area').hidden=false;}else showQuestion();};
$('review-lesson').onclick=showLesson;
$('next').onclick=()=>{if(!answered||pending)return;if(lastFeedback?.complete)finish();else showQuestion();};
$('map-back').onclick=()=>{if(!pending)map();};$('result-map').onclick=map;
$('replay').onclick=()=>start(current,true);$('continue').onclick=()=>start(current+1);
$('ranking-profile').onsubmit=async e=>{e.preventDefault();if(await request({action:'nickname',nickname:$('ranking-name').value}))map();};
async function load(){
 $('reload').hidden=true;
 if(window.ChemBankSession?.student()?.track!=='as'){location.replace('as.html?chemigo=1');return;}
 const result=await request({action:'state'});if(result)map();else $('reload').hidden=false;
}
$('reload').onclick=load;load();
})();

(() => {
'use strict';
const $=id=>document.getElementById(id);
let levels=[],saved={name:'',records:{},runs:{}},ranking=[],ownRank=null,previewMode=false;
let current=-1,pending=false,answered=false,lastFeedback=null,displayedQuestion=null,reviewingLesson=false;
let elapsed=0,began=0,interval,selectedChoice='',selections=new Map(),activeBlank='',lessonIndex=0;
let soundOn=true,audio;
try{soundOn=localStorage.getItem('chemingo-radius-sound')!=='off';}catch{}
function soundLabel(){$('sound').textContent=soundOn?'Sound on':'Sound off';$('sound').setAttribute('aria-pressed',String(soundOn));}
async function prepareSound(){if(!soundOn)return;try{const Engine=window.AudioContext||window.webkitAudioContext;if(!Engine)return;audio??=new Engine();if(audio.state==='suspended')await audio.resume();}catch{}}
async function playSound(cue){if(!soundOn)return;try{await prepareSound();if(audio?.state!=='running')return;const notes={correct:[523.25,659.25,783.99],wrong:[329.63,246.94],finish:[523.25,659.25,783.99,1046.5]};const start=audio.currentTime+.01;for(const [i,f]of notes[cue].entries()){const oscillator=audio.createOscillator(),gain=audio.createGain(),at=start+i*.085;oscillator.frequency.value=f;gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(.045,at+.02);gain.gain.exponentialRampToValueAtTime(.0001,at+.14);oscillator.connect(gain).connect(audio.destination);oscillator.start(at);oscillator.stop(at+.15);}}catch{}}
$('sound').onclick=()=>{soundOn=!soundOn;soundLabel();try{localStorage.setItem('chemingo-radius-sound',soundOn?'on':'off');}catch{}if(soundOn)void playSound('correct');};soundLabel();
function time(ms){const s=Math.floor(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
function stopClock(){if(began)elapsed+=performance.now()-began;began=0;clearInterval(interval);}
function runClock(ms=0){stopClock();elapsed=ms;began=performance.now();$('timer').textContent=time(ms);interval=setInterval(()=>{$('timer').textContent=time(elapsed+performance.now()-began);},500);}
function useState(data){if(data.levels)levels=data.levels;saved=data.profile;ranking=data.entries||[];ownRank=data.rank;previewMode=data.preview?.localOnly===true;}
async function request(payload){
 if(pending)return null;pending=true;$('game-error').textContent='';$('load-status').textContent='';
 const controls=document.querySelectorAll('#quiz button, #quiz input, #ranking-profile button, #begin-questions, #lesson-prev, #replay, #continue, #map-back, #preview-open, #preview-reset');
 controls.forEach(el=>{el.dataset.wasDisabled=String(el.disabled);el.disabled=true;});
 try{const response=await fetch(window.SUPABASE_CONFIG.url+'/functions/v1/ionisation-game',{method:'POST',headers:{'content-type':'text/plain'},body:JSON.stringify(window.ChemBankSession.withStudent({...payload,levelVersion:3}))});const data=await response.json().catch(()=>({}));if(!response.ok||!data.profile)throw Error(data.error||'Could not save your answer. Please try again.');useState(data);return data;}
 catch(error){($( 'session').hidden?$('load-status'):$('game-error')).textContent=error.message;return null;}
 finally{pending=false;document.querySelectorAll('[data-was-disabled]').forEach(el=>{el.disabled=el.dataset.wasDisabled==='true';delete el.dataset.wasDisabled;});}
}
function canPlay(i){return Boolean(saved.name)&&(previewMode||i===0||Boolean(saved.records[levels[i-1].id]));}
function practiceTotal(items){return items.reduce((sum,l)=>sum+(saved.records[l.id]?.gradedTotal??saved.runs[l.id]?.gradedTotal??0),0);}
function map(){
 stopClock();$('overview').hidden=false;$('session').hidden=true;$('preview-tools').hidden=!previewMode;$('local-badge').hidden=!previewMode;
 if(previewMode)setupPreviewControls();$('ranking-panel').hidden=previewMode;$('ranking-profile').hidden=previewMode;$('ranking-name').value=saved.name;
 $('board-status').textContent=previewMode?'Local preview · All six missions are open. Your answers stay on this computer.':saved.name?'':'Choose a nickname to start.';
 $('practice-count').textContent=practiceTotal(levels);$('radius-count').textContent=practiceTotal(levels.slice(0,3))+' / 70';$('ie-count').textContent=practiceTotal(levels.slice(3))+' / 72';
 $('rankings').replaceChildren();for(const entry of ranking){const li=document.createElement('li');li.textContent=entry.name+' · '+entry.total+' answered · '+(entry.gradedTotal?Math.round(entry.score/entry.gradedTotal*100)+'%':'—');if(entry.own)li.setAttribute('aria-current','true');$('rankings').append(li);}$('own-rank').textContent=ownRank?'Your rank · #'+ownRank:'';
 window.ChemingoLevelMap.render({map:$('map'),route:$('route'),line:$('route-line'),levels,records:saved.records,savedRuns:saved.runs,canPlay,onSelect:start,progress:$('map-progress'),statusFor:({record,saved:run,unlocked,count})=>run&&unlocked?'Resume mission':record?'✓ Complete · '+count+' questions':count+' questions'+(unlocked?'':' · Locked')});
 window.scrollTo(0,0);
}
function question(){const l=levels[current],run=saved.runs[l.id];if(!run)return null;return l.questions[run.index<l.questions.length?run.index:run.missed[run.index-l.questions.length]];}
function sectionFor(q){const l=levels[current];return l.sections?.find(section=>section.id===q?.sectionId)||l;}
function sessionHeading(q){$('level-title').textContent=sectionFor(q).title;$('mission-number').textContent='MISSION '+String(current+1).padStart(2,'0')+' / 06';}
function atom(cx,cy,shells,label){let out='';for(let i=1;i<=shells;i++)out+=`<circle cx="${cx}" cy="${cy}" r="${i*16+8}" fill="none" stroke="#c6addc" stroke-width="1" opacity="${i===shells?1:.6}"/>`;out+=`<circle cx="${cx}" cy="${cy}" r="12" fill="#b997d2"/><text x="${cx}" y="${cy+4}" text-anchor="middle" fill="white" font-size="16">+</text><text x="${cx}" y="${cy+shells*16+30}" text-anchor="middle" fill="#9270ac" font-size="13" font-weight="700">${label}</text>`;return out;}
function lessonGraphic(section){
 let content;const id=section.id||'';
 if(id.includes('pairing'))content=`<text x="30" y="45" fill="#9373ab" font-size="13">P · 3p³</text><text x="30" y="125" fill="#9373ab" font-size="13">S · 3p⁴</text>${[0,1,2].map(i=>`<rect x="${30+i*55}" y="57" width="44" height="37" rx="8" fill="#fff9" stroke="#d7bfe7"/><text x="${52+i*55}" y="82" text-anchor="middle" fill="#a17bbb" font-size="23">↑</text><rect x="${30+i*55}" y="137" width="44" height="37" rx="8" fill="#fff9" stroke="#d7bfe7"/><text x="${52+i*55}" y="162" text-anchor="middle" fill="#a17bbb" font-size="23">${i===0?'↑↓':'↑'}</text>`).join('')}<text x="112" y="209" text-anchor="middle" fill="#ac90c1" font-size="10">A pair changes the repulsion.</text>`;
 else if(id.includes('subshell'))content=`<text x="28" y="46" fill="#9b7ab3" font-size="12">Energy</text><path d="M33 173V61m-4 8 4-8 4 8" fill="none" stroke="#c9b1dd"/><path d="M67 148h124M67 93h124" stroke="#b794cf" stroke-width="2"/><text x="195" y="152" fill="#9974b2" font-size="13">3s</text><text x="195" y="97" fill="#9974b2" font-size="13">3p</text><circle cx="113" cy="148" r="5" fill="#c9a5dc"/><circle cx="113" cy="93" r="5" fill="#a57abd"/><text x="128" y="199" text-anchor="middle" fill="#ac90c1" font-size="10">Same shell. Different subshells.</text>`;
 else if(id.includes('successive')||id.includes('data'))content=`${[27,43,130].map((h,i)=>`<rect x="${39+i*55}" y="${178-h}" width="31" height="${h}" rx="7" fill="${i===2?'#b28acd':'#d8c1e7'}"/><text x="${54+i*55}" y="201" text-anchor="middle" fill="#a180b7" font-size="11">IE${i+1}</text>`).join('')}<text x="112" y="29" text-anchor="middle" fill="#a180b7" font-size="12">The big jump · Mg</text><text x="112" y="224" text-anchor="middle" fill="#b49ac7" font-size="9">Schematic · not to scale</text>`;
 else if(id.includes('isoelectronic'))content=atom(66,100,2,'Na⁺')+atom(177,100,2,'Mg²⁺')+'<text x="122" y="212" text-anchor="middle" fill="#a68abc" font-size="10">Same electrons. Different nuclei.</text>';
 else if(id.includes('down')||id.includes('group'))content=(id.startsWith('ionic')?atom(65,98,1,'Li⁺')+atom(181,98,2,'Na⁺'):atom(65,98,2,'Li')+atom(181,98,3,'Na'))+'<text x="125" y="218" text-anchor="middle" fill="#a68abc" font-size="10">Count the occupied shells.</text>';
 else if(id.includes('across')||id.includes('period'))content=atom(65,98,3,'Na')+atom(181,98,3,'Mg')+'<text x="125" y="218" text-anchor="middle" fill="#a68abc" font-size="10">Compare the nuclear attraction.</text>';
 else if(id==='atom-and-own-ion')content=atom(65,98,3,'Na')+atom(181,98,2,'Na⁺')+'<text x="125" y="218" text-anchor="middle" fill="#a68abc" font-size="10">Track the electron that is lost.</text>';
 else if(id==='radius-mixed')content='<text x="125" y="39" text-anchor="middle" fill="#8d6aa7" font-size="13">Choose your rule</text>'+['Shells','Nuclear charge','Shielding','Electron count'].map((label,i)=>'<rect x="35" y="'+(58+i*38)+'" width="180" height="28" rx="9" fill="#fff9" stroke="#d8c4e8"/><text x="125" y="'+(77+i*38)+'" text-anchor="middle" fill="#a081b4" font-size="11">'+label+'</text>').join('');
 else content=atom(118,106,3,'')+'<circle cx="174" cy="106" r="5" fill="#9f72bb"/><path d="M184 106h35m-7-5 7 5-7 5" fill="none" stroke="#a880bf" stroke-width="2"/><text x="120" y="213" text-anchor="middle" fill="#a68abc" font-size="11">Energy in. Electron out.</text>';
 $('lesson-visual').innerHTML='<svg viewBox="0 0 250 245" role="img" aria-label="'+(id.includes('pairing')?'Orbital diagram':id.includes('subshell')?'Subshell energy diagram':id.includes('successive')||id.includes('data')?'Schematic successive ionisation energy pattern':'Schematic electron-shell diagram')+'" xmlns="http://www.w3.org/2000/svg">'+content+'</svg>';
}
function showLesson(review=false){reviewingLesson=review;lessonIndex=0;$('lesson').hidden=false;$('question-area').hidden=true;$('level-result').hidden=true;renderLesson();$('session').scrollIntoView({block:'start'});}
function renderLesson(){
 const section=sectionFor(reviewingLesson?displayedQuestion:question()),note=section.studyNotes[lessonIndex];sessionHeading(reviewingLesson?displayedQuestion:question());
 $('study-list').replaceChildren();const article=document.createElement('article'),h=document.createElement('h3'),body=document.createElement('p'),example=document.createElement('p');h.textContent=note.title;body.textContent=note.body;example.className='example';example.textContent=note.example;article.append(h,body,example);$('study-list').append(article);
 $('lesson-count').textContent='Idea '+(lessonIndex+1)+' of '+section.studyNotes.length;$('lesson-dots').replaceChildren();section.studyNotes.forEach((_,i)=>{const dot=document.createElement('i');dot.className=i===lessonIndex?'active':'';$('lesson-dots').append(dot);});
 $('lesson-prev').disabled=lessonIndex===0;$('begin-questions').textContent=lessonIndex<section.studyNotes.length-1?'Next idea →':reviewingLesson?'Back to question →':"Let’s practise →";lessonGraphic(section);
}
$('lesson-prev').onclick=()=>{if(lessonIndex>0){lessonIndex--;renderLesson();}};
$('begin-questions').onclick=()=>{const section=sectionFor(reviewingLesson?displayedQuestion:question());if(lessonIndex<section.studyNotes.length-1){lessonIndex++;renderLesson();return;}if(reviewingLesson){$('lesson').hidden=true;$('question-area').hidden=false;}else showQuestion();};
async function start(i,restart=false){if(pending||!canPlay(i))return;const result=await request({action:'start',levelId:levels[i].id,restart});if(!result)return;current=i;answered=false;lastFeedback=null;$('overview').hidden=true;$('session').hidden=false;runClock(saved.runs[levels[i].id].elapsed);showLesson();}
function updateCheck(){const q=displayedQuestion;const ready=q?.type==='mcq'?Boolean(selectedChoice):q?.type==='word_bank'?q.blanks.every(blank=>selections.has(blank.id)):Boolean($('answer').value.trim());$('check').disabled=pending||answered||!ready;}
function showComparison(q){
 $('comparison-cards').replaceChildren();const match=q.type==='text'&&q.prompt.match(/(?:radius|IE₁):\s*(.+?)\s+or\s+(.+?)\?/);$('comparison-cards').hidden=!match;if(!match)return;
 for(const [i,value]of [match[1],match[2]].entries()){if(i){const vs=document.createElement('span');vs.textContent='VS';$('comparison-cards').append(vs);}const card=document.createElement('div'),label=document.createElement('strong');card.className='species-card';label.textContent=value;card.append(label);$('comparison-cards').append(card);}
}
function notationKeys(q){const enabled=q.type==='equation'||/⁺|⁻|state symbol|charge|electron configuration|shell arrangement/.test(q.prompt);$('symbol-keys').hidden=!enabled;$('symbol-keys').replaceChildren();if(!enabled)return;const keys=q.type==='equation'?['⁺','²⁺','³⁺','⁻','(g)',' → ',' + ','e⁻']:['⁺','²⁺','³⁺','⁻','²⁻','³⁻',','];for(const key of keys){const b=document.createElement('button');b.type='button';b.textContent=key;b.onclick=()=>{const field=$('answer'),from=field.selectionStart??field.value.length,to=field.selectionEnd??from;field.setRangeText(key,from,to,'end');field.focus();updateCheck();};$('symbol-keys').append(b);}}
function chooseOption(value){if(answered||pending)return;selectedChoice=value;for(const b of $('options').children)b.setAttribute('aria-checked',String(b.dataset.value===value));updateCheck();}
function showQuestion(){
 const q=question();if(!q){finish();return;}displayedQuestion=q;answered=false;lastFeedback=null;selectedChoice='';selections=new Map();activeBlank=q.blanks?.[0]?.id||'';sessionHeading(q);
 $('lesson').hidden=true;$('question-area').hidden=false;$('level-result').hidden=true;$('model-panel').hidden=true;$('feedback').replaceChildren();delete $('feedback').dataset.result;
 const run=saved.runs[levels[current].id],total=levels[current].questions.length,review=run.index>=total;
 $('progress').textContent=review?'Review · '+(run.index-total+1)+' of '+run.missed.length:(q.phase==='guided'?'Guided practice':'Your turn')+' · '+(run.index+1)+' / '+total;
 $('round-score').textContent=run.gradedTotal?run.score+' correct so far':'';$('meter').max=review?run.missed.length:total;$('meter').value=review?run.index-total:run.index;
 $('question-kind').textContent={pair_choice:'COMPARE & CHOOSE',mcq:'CHOOSE WITH CONFIDENCE',text:'SPELL IT OUT',equation:'BUILD THE EQUATION',word_bank:'BUILD YOUR EXPLANATION'}[q.type];
 $('prompt').textContent=q.prompt.replace(/\s*_{3,}\s*$/,'');$('answer-hint').textContent=q.type==='pair_choice'?'Tap one particle to check your answer.':q.type==='word_bank'?'Tap a gap, then choose a word below. Some words are distractors.':q.hint||(q.type==='mcq'?'Choose one answer, then check when you’re ready.':q.type==='equation'?'Include state symbols. Use the keys below, or type ordinary charges such as Na2+.':'Type your answer, then check it.');
 showComparison(q);$('options').replaceChildren();$('options').hidden=!['mcq','pair_choice'].includes(q.type);$('options').classList.toggle('pair-options',q.type==='pair_choice');$('entry').hidden=q.type!=='text'&&q.type!=='equation';$('word-bank-area').hidden=q.type!=='word_bank';$('answer').value='';$('answer').disabled=false;
 $('check').hidden=q.type==='pair_choice';$('check').disabled=true;$('next').hidden=true;$('next').disabled=false;$('action-note').textContent=q.type==='pair_choice'?'One tap. Trust your reasoning.':q.type==='word_bank'?'Each word can be used once.':q.type==='mcq'?'Take your time. Make your choice.':'A small step. You’ve got this.';
 if(q.type==='word_bank')renderWordBank(q);if(q.type==='text'||q.type==='equation')notationKeys(q);
 for(const [i,option]of (q.options||[]).entries()){const b=document.createElement('button');b.type='button';b.className='option';b.dataset.value=option.value;b.setAttribute('role',q.type==='pair_choice'?'button':'radio');b.setAttribute('aria-checked','false');const letter=document.createElement('span');letter.className='option-letter';letter.textContent=String.fromCharCode(65+i);letter.setAttribute('aria-hidden','true');const copy=document.createElement('span');copy.textContent=option.text;b.append(letter,copy);b.onclick=()=>{if(q.type==='pair_choice'){if(pending||answered)return;selectedChoice=option.value;b.setAttribute('aria-checked','true');void submit(option.value);}else chooseOption(option.value);};b.onkeydown=e=>{if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();const buttons=Array.from($('options').children),j=(i+(e.key==='ArrowDown'||e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;chooseOption(buttons[j].dataset.value);buttons[j].focus();};$('options').append(b);}
 $('prompt').focus({preventScroll:true});$('session').scrollIntoView({block:'start'});
}
function refreshWords(){
 const q=displayedQuestion;if(q?.type!=='word_bank')return;const words=new Map(q.wordBank.map(w=>[w.id,w.text]));
 for(const button of $('blank-steps').querySelectorAll('.blank')){const id=button.dataset.blankId,word=selections.get(id);button.classList.toggle('active',id===activeBlank&&!answered);button.classList.toggle('filled',Boolean(word));button.setAttribute('aria-pressed',String(id===activeBlank));button.replaceChildren();const number=document.createElement('span');number.className='blank-number';number.textContent=id;button.append(number,document.createTextNode(word?words.get(word):'Choose'));}
 for(const button of $('word-bank-words').children){const used=q.blanks.find(b=>selections.get(b.id)===button.dataset.wordId);button.classList.toggle('used',Boolean(used));button.setAttribute('aria-pressed',String(Boolean(used)));button.replaceChildren(document.createTextNode(words.get(button.dataset.wordId)));if(used){const label=document.createElement('small');label.textContent='↗ '+used.id;button.append(label);}}
 const filled=q.blanks.filter(b=>selections.has(b.id)).length;$('bank-status').textContent=filled===q.blanks.length?'All gaps filled. Ready to check?':filled+' / '+q.blanks.length+' gaps filled · Choose a word for gap '+activeBlank+'.';updateCheck();
}
function placeWord(id){if(pending||answered||!activeBlank)return;for(const [blank,word]of selections)if(word===id)selections.delete(blank);selections.set(activeBlank,id);activeBlank=displayedQuestion.blanks.find(b=>!selections.has(b.id))?.id||activeBlank;refreshWords();}
function renderWordBank(q){
 $('blank-steps').replaceChildren();$('word-bank-words').replaceChildren();$('clear-blanks').disabled=false;
 for(const step of q.steps){const p=document.createElement('p');let from=0;for(const match of step.matchAll(/\{\{(\d+)\}\}/g)){p.append(document.createTextNode(step.slice(from,match.index)));const b=document.createElement('button');b.type='button';b.className='blank';b.dataset.blankId=match[1];b.setAttribute('aria-label','Blank '+match[1]);b.onclick=()=>{if(!pending&&!answered){activeBlank=match[1];refreshWords();}};b.onkeydown=e=>{if(!pending&&!answered&&['Backspace','Delete'].includes(e.key)){e.preventDefault();selections.delete(match[1]);activeBlank=match[1];refreshWords();}};p.append(b);from=match.index+match[0].length;}p.append(document.createTextNode(step.slice(from)));$('blank-steps').append(p);}
 for(const word of q.wordBank){const b=document.createElement('button');b.type='button';b.className='word-chip';b.dataset.wordId=word.id;b.setAttribute('aria-label','Use '+word.text);b.onclick=()=>placeWord(word.id);$('word-bank-words').append(b);}refreshWords();
}
$('clear-blanks').onclick=()=>{if(!pending&&!answered){selections.clear();activeBlank=displayedQuestion.blanks[0].id;refreshWords();}};
$('answer').oninput=updateCheck;
async function submit(answer){
 if(pending||answered)return;const q=question(),l=levels[current],run=saved.runs[l.id];if(!q||!run||!answer.trim())return;void prepareSound();const result=await request({action:'answer',levelId:l.id,runId:run.id,index:run.index,answer});if(!result?.feedback){updateCheck();return;}
 answered=true;lastFeedback=result.feedback;const f=lastFeedback;if(f.complete)stopClock();else runClock(f.elapsed);
 $('feedback').dataset.result=f.correct?'correct':'incorrect';const title=document.createElement('strong'),explanation=document.createElement('span');title.textContent=f.correct?(f.blankResults?'Every gap in the right place!':'Nicely done!'):(f.blankResults?'Almost there. Let’s look at the gaps.':'Not quite. Here’s the idea.');explanation.textContent=(f.correct||f.blankResults?'':'Answer: '+f.answer+'. ')+f.note;$('feedback').replaceChildren(title,explanation);
 $('answer').disabled=true;$('check').hidden=true;for(const b of $('options').children){b.disabled=true;const option=q.options.find(o=>o.value===b.dataset.value);if(option.text===f.answer)b.dataset.result='correct';else if(b.dataset.value===selectedChoice)b.dataset.result='incorrect';}
 for(const b of $('symbol-keys').children)b.disabled=true;
 if(f.blankResults){$('model-panel').hidden=false;$('model-answer').textContent=f.blankCorrect+' / '+f.blankTotal+' gaps correct';$('rubric').replaceChildren();for(const r of f.blankResults){const blank=$('blank-steps').querySelector('[data-blank-id="'+r.id+'"]');blank.dataset.result=r.correct?'correct':'incorrect';blank.classList.remove('active');blank.disabled=true;const p=document.createElement('p');p.textContent=r.correct?'✓ Gap '+r.id+' · '+r.selected:'Gap '+r.id+' · '+r.selected+' → '+r.expected;$('rubric').append(p);}for(const b of $('word-bank-words').children)b.disabled=true;$('clear-blanks').disabled=true;$('bank-status').textContent='Your explanation has been checked, one gap at a time.';}
 $('action-note').textContent=f.correct?'Keep that idea. Take the next step.':'Missed questions return for a quick review.';$('next').hidden=false;$('next').textContent=f.complete?'See your results →':'Continue →';$('next').focus({preventScroll:true});void playSound(f.correct?'correct':'wrong');
}
function finish(){
 stopClock();$('lesson').hidden=true;$('question-area').hidden=true;$('level-result').hidden=false;const l=levels[current],f=lastFeedback,record=saved.records[l.id],score=f?.score??record?.score??0,graded=f?.gradedTotal??record?.gradedTotal??0,ms=f?.elapsed??record?.elapsedMs??0;
 $('result-detail').textContent=previewMode?'This preview run is complete. Your checks stay on this computer.':'You worked through '+l.questions.length+' questions and reviewed your missed steps.';$('result-stats').replaceChildren();for(const [value,label]of [[score+' / '+graded,'FIRST-PASS SCORE'],[graded?Math.round(score/graded*100)+'%':'—','ACCURACY'],[time(ms),'TIME']]){const card=document.createElement('div'),strong=document.createElement('strong'),small=document.createElement('span');strong.textContent=value;small.textContent=label;card.append(strong,small);$('result-stats').append(card);}
 $('continue').hidden=current+1>=levels.length;$('continue').disabled=false;$('replay').disabled=false;void playSound('finish');
}
$('quiz').onsubmit=e=>{e.preventDefault();if($('check').disabled||pending||answered)return;const q=displayedQuestion;submit(q.type==='mcq'?selectedChoice:q.type==='word_bank'?JSON.stringify(q.blanks.map(b=>selections.get(b.id))):$('answer').value);};
$('review-lesson').onclick=()=>{if(!pending)showLesson(true);};
$('next').onclick=()=>{if(!answered||pending)return;if(lastFeedback?.complete)finish();else if(question()?.sectionId!==displayedQuestion?.sectionId){answered=false;showLesson();}else showQuestion();};
$('map-back').onclick=()=>{if(!pending)map();};$('result-map').onclick=map;$('replay').onclick=()=>start(current,true);$('continue').onclick=()=>start(current+1);
$('ranking-profile').onsubmit=async e=>{e.preventDefault();if(await request({action:'nickname',nickname:$('ranking-name').value}))map();};
function setupPreviewControls(){const selected=$('preview-level').value,questionIndex=$('preview-question').value;$('preview-level').replaceChildren();for(const [i,l]of levels.entries()){const option=document.createElement('option');option.value=l.id;option.textContent=(i+1)+'. '+l.title;$('preview-level').append(option);}if(levels.some(l=>l.id===selected))$('preview-level').value=selected;updatePreviewQuestions();if($('preview-question').querySelector('option[value="'+questionIndex+'"]'))$('preview-question').value=questionIndex;}
function updatePreviewQuestions(){const l=levels.find(l=>l.id===$('preview-level').value);if(!l)return;$('preview-question').replaceChildren();for(const [i,q]of l.questions.entries()){const option=document.createElement('option');option.value=String(i);option.textContent=(i+1)+' · '+({pair_choice:'二选一',mcq:'选择',text:'填空',equation:'方程式',word_bank:'选词填空'}[q.type]||q.type)+' · '+q.prompt;$('preview-question').append(option);}}
$('preview-level').onchange=updatePreviewQuestions;
$('preview-open').onclick=async()=>{if(pending||!previewMode)return;const levelId=$('preview-level').value,index=Number($('preview-question').value);if(await request({action:'preview_jump',levelId,questionIndex:index})){current=levels.findIndex(l=>l.id===levelId);answered=false;lastFeedback=null;$('overview').hidden=true;$('session').hidden=false;runClock(saved.runs[levelId].elapsed);$('preview-tools').open=false;showLesson();}};
$('preview-reset').onclick=async()=>{if(!pending&&previewMode&&await request({action:'preview_reset'}))map();};
async function load(){$('reload').hidden=true;if(window.ChemBankSession?.student()?.track!=='as'){location.replace('as.html?chemigo=1');return;}const result=await request({action:'state'});if(result)map();else $('reload').hidden=false;}
function initializePeriodicTable(){
 const dialog=$('periodic-dialog'),openers=[$('periodic-toggle'),$('periodic-question-toggle')];
 const names='Hydrogen Helium Lithium Beryllium Boron Carbon Nitrogen Oxygen Fluorine Neon Sodium Magnesium Aluminium Silicon Phosphorus Sulfur Chlorine Argon Potassium Calcium Scandium Titanium Vanadium Chromium Manganese Iron Cobalt Nickel Copper Zinc Gallium Germanium Arsenic Selenium Bromine Krypton Rubidium Strontium Yttrium Zirconium Niobium Molybdenum Technetium Ruthenium Rhodium Palladium Silver Cadmium Indium Tin Antimony Tellurium Iodine Xenon Caesium Barium Lanthanum Cerium Praseodymium Neodymium Promethium Samarium Europium Gadolinium Terbium Dysprosium Holmium Erbium Thulium Ytterbium Lutetium Hafnium Tantalum Tungsten Rhenium Osmium Iridium Platinum Gold Mercury Thallium Lead Bismuth Polonium Astatine Radon Francium Radium Actinium Thorium Protactinium Uranium Neptunium Plutonium Americium Curium Berkelium Californium Einsteinium Fermium Mendelevium Nobelium Lawrencium Rutherfordium Dubnium Seaborgium Bohrium Hassium Meitnerium Darmstadtium Roentgenium Copernicium Nihonium Flerovium Moscovium Livermorium Tennessine Oganesson'.split(' ');
 const rows=[
  [1,'H . . . . . . . . . . . . . . . . He'],
  [3,'Li Be . . . . . . . . . . B C N O F Ne'],
  [11,'Na Mg . . . . . . . . . . Al Si P S Cl Ar'],
  [19,'K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr'],
  [37,'Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe'],
  [55,'Cs Ba 57–71 Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn'],
  [87,'Fr Ra 89–103 Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'],
  [57,'. . . La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu'],
  [89,'. . . Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr']
 ];
 const grid=$('periodic-grid'),elements=[];
 for(let group=1;group<=18;group++){const label=document.createElement('span');label.className='pt-group';label.dataset.group=String(group);label.style.gridColumn=group+1;label.style.gridRow=1;label.textContent=group;grid.append(label);}
 function selectElement(element){
  for(const button of grid.querySelectorAll('.pt-element'))button.setAttribute('aria-pressed',String(Number(button.dataset.atomicNumber)===element.number));
  for(const label of grid.querySelectorAll('.pt-group'))label.classList.toggle('is-highlighted',Number(label.dataset.group)===element.group);
  for(const label of grid.querySelectorAll('.pt-period'))label.classList.toggle('is-highlighted',Number(label.dataset.period)===element.period);
  $('periodic-detail').replaceChildren();const symbol=document.createElement('strong'),name=document.createElement('span'),facts=document.createElement('div');symbol.className='periodic-symbol';symbol.textContent=element.symbol;name.className='periodic-name';name.textContent=names[element.number-1];facts.className='periodic-facts';
  for(const [label,value]of [['Atomic number',element.number],['Group',element.group??'f-block'],['Period',element.period]]){const item=document.createElement('div'),k=document.createElement('span'),v=document.createElement('strong');k.textContent=label;v.textContent=value;item.append(k,v);facts.append(item);}$('periodic-detail').append(symbol,name,facts);
 }
 for(const [row,[start,sequence]]of rows.entries()){
  const series=row>=7,period=series?row-1:row+1,gridRow=series?row+3:row+2;
  if(!series){const label=document.createElement('span');label.className='pt-period';label.dataset.period=String(period);label.style.gridColumn=1;label.style.gridRow=gridRow;label.textContent=period;grid.append(label);}
  else{const label=document.createElement('span');label.className='pt-series-label';label.style.gridColumn='1 / span 4';label.style.gridRow=gridRow;label.textContent=row===7?'Lanthanoids':'Actinoids';grid.append(label);}
  let number=start;
  for(const [column,symbol]of sequence.split(' ').entries()){
   if(symbol==='.')continue;
   if(symbol.includes('–')){const marker=document.createElement('span');marker.className='pt-series';marker.textContent=symbol;marker.style.gridColumn=column+2;marker.style.gridRow=gridRow;grid.append(marker);number+=15;continue;}
   const group=series?null:column+1,element={number,symbol,group,period};elements.push(element);
   const button=document.createElement('button'),z=document.createElement('small'),s=document.createElement('strong');button.type='button';button.className='pt-element';button.dataset.atomicNumber=String(number);button.dataset.block=series?'f':number===2||group<=2?'s':group<=12?'d':'p';button.style.gridColumn=column+2;button.style.gridRow=gridRow;
   button.setAttribute('aria-label',symbol+' · '+names[number-1]+' · atomic number '+number);button.setAttribute('aria-pressed','false');button.title=names[number-1]+' · Z = '+number+' · '+(group?'Group '+group:'f-block')+' · Period '+period;z.textContent=number;s.textContent=symbol;button.append(z,s);button.onclick=()=>selectElement(element);grid.append(button);number++;
  }
 }
 for(const opener of openers)opener.onclick=()=>{if(!dialog.open)dialog.showModal();openers.forEach(b=>b.setAttribute('aria-expanded','true'));};
 $('periodic-close').onclick=()=>dialog.close();dialog.addEventListener('close',()=>openers.forEach(b=>b.setAttribute('aria-expanded','false')));
 dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();});
 selectElement(elements.find(element=>element.symbol==='Na'));
}

initializePeriodicTable();$('reload').onclick=load;load();
})();

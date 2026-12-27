import { evaluateExpression, evaluateFraction, parseNumeric } from './states-matter-math.mjs';
(() => {
'use strict';
const $=id=>document.getElementById(id);
let levels=[],saved={name:'',records:{},runs:{}},ranking=[],ownRank=null,previewMode=false;
let current=-1,pending=false,answered=false,lastFeedback=null,displayedQuestion=null,reviewingLesson=false;
let elapsed=0,began=0,interval,selectedChoice='',selections=new Map(),activeBlank='',lessonIndex=0,iceValues={},activeNumericCell='';
function time(ms){const s=Math.floor(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
function stopClock(){if(began)elapsed+=performance.now()-began;began=0;clearInterval(interval);}
function runClock(ms=0){stopClock();elapsed=ms;began=performance.now();$('timer').textContent=time(ms);interval=setInterval(()=>{$('timer').textContent=time(elapsed+performance.now()-began);},500);}
function useState(data){if(data.levels)levels=data.levels;saved=data.profile;ranking=data.entries||[];ownRank=data.rank;previewMode=data.preview?.localOnly===true;}
async function request(payload){
 if(pending)return null;pending=true;$('game-error').textContent='';$('load-status').textContent='';
 const controls=document.querySelectorAll('#quiz button, #quiz input, #ranking-profile button, #begin-questions, #lesson-prev, #replay, #continue, #map-back, #preview-open, #preview-reset');
 controls.forEach(el=>{el.dataset.wasDisabled=String(el.disabled);el.disabled=true;});
 try{const response=await fetch(window.SUPABASE_CONFIG.url+'/functions/v1/equilibria-game',{method:'POST',headers:{'content-type':'text/plain'},body:JSON.stringify(window.ChemBankSession.withStudent({...payload,levelVersion:1}))});const data=await response.json().catch(()=>({}));if(!response.ok||!data.profile)throw Error(data.error||'Could not save your answer. Please try again.');useState(data);return data;}
 catch(error){($( 'session').hidden?$('load-status'):$('game-error')).textContent=error.message;return null;}
 finally{pending=false;document.querySelectorAll('[data-was-disabled]').forEach(el=>{el.disabled=el.dataset.wasDisabled==='true';delete el.dataset.wasDisabled;});}
}
function canPlay(i){return Boolean(saved.name)&&(previewMode||i===0||Boolean(saved.records[levels[i-1].id]));}
function practiceTotal(items){return items.reduce((sum,l)=>sum+(saved.records[l.id]?.gradedTotal??saved.runs[l.id]?.gradedTotal??0),0);}
function map(){
 stopClock();$('overview').hidden=false;$('session').hidden=true;$('preview-tools').hidden=!previewMode;$('local-badge').hidden=!previewMode;
 if(previewMode)setupPreviewControls();$('ranking-panel').hidden=previewMode;$('ranking-profile').hidden=previewMode;$('ranking-name').value=saved.name;
 $('board-status').textContent=previewMode?'Local preview · All five missions are open. Your answers stay on this computer.':saved.name?'':'Choose a nickname to start.';
 $('practice-count').textContent=practiceTotal(levels);$('topic-progress').replaceChildren();for(const [i,l] of levels.entries()){const row=document.createElement('div'),label=document.createElement('span'),count=document.createElement('b');label.textContent=String(i+1).padStart(2,'0')+' · '+l.title;count.textContent=practiceTotal([l])+' / '+l.questions.length;row.append(label,count);$('topic-progress').append(row);}$('local-stats').hidden=!previewMode;
 $('rankings').replaceChildren();for(const entry of ranking){const li=document.createElement('li');li.textContent=entry.name+' · '+entry.total+' answered · '+(entry.gradedTotal?Math.round(entry.score/entry.gradedTotal*100)+'%':'—');if(entry.own)li.setAttribute('aria-current','true');$('rankings').append(li);}$('own-rank').textContent=ownRank?'Your rank · #'+ownRank:'';
 window.ChemingoLevelMap.render({map:$('map'),route:$('route'),line:$('route-line'),levels,records:saved.records,savedRuns:saved.runs,canPlay,onSelect:start,progress:$('map-progress'),statusFor:({record,saved:run,unlocked,count})=>run&&unlocked?'Resume mission':record?'✓ Complete · '+count+' questions':count+' questions'+(unlocked?'':' · Locked')});
 window.scrollTo(0,0);
}
function question(){const l=levels[current],run=saved.runs[l.id];if(!run)return null;return l.questions[run.index<l.questions.length?run.index:run.missed[run.index-l.questions.length]];}
function sectionFor(q){const l=levels[current];return l.sections?.find(section=>section.id===q?.sectionId)||l;}
function sessionHeading(q){$('level-title').textContent=sectionFor(q).title;$('mission-number').textContent='MISSION '+String(current+1).padStart(2,'0')+' / '+String(levels.length).padStart(2,'0');}
function escapeDiagram(text){return String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function lessonGraphic(section){
 const cards={dynamic:['Forward reaction →','← Reverse reaction','Equal rates','Constant concentrations'],shift:['Add reactant → consume it','Remove product → replace it','Oppose the change'],pressure:['Count GAS coefficients','Higher pressure','→ Fewer gas moles'],temperature:['Temperature ↑','Endothermic direction favoured','Catalyst: same equilibrium'],haber:['N₂ + 3H₂ ⇌ 2NH₃','450 °C · iron · high pressure','Cool, separate, recycle'],contact:['2SO₂ + O₂ ⇌ 2SO₃','450 °C · V₂O₅','SO₃ → oleum → H₂SO₄'],kc:['Equilibrium concentrations','Products / reactants','Coefficients → powers'],kp:['Equilibrium gas moles','Mole fraction × total pressure','Use partial pressures'],ice:['I · Initial moles','C · Change in moles','E · Equilibrium moles','Then concentration or pressure'],acid:['Acid → donates H⁺','Base → accepts H⁺','Conjugate pair: one H⁺ apart'],strength:['Strength ≠ concentration','Strong: essentially complete','Weak: partial ionisation'],salt:['NaCl → neutral','NH₄⁺ → acidic','CH₃COO⁻ → alkaline'],indicator:['HIn ⇌ H⁺ + In⁻','Two forms · two colours','Match the steep pH region'],'changing-k':['Large K → products favoured','K does not give the rate','Temperature changes K']};
 if(section.graphic==='titration'){$('lesson-visual').innerHTML=titrationDiagram('strong-up',true);return;}
 const lines=cards[section.graphic]||cards.dynamic;
 $('lesson-visual').innerHTML='<svg viewBox="0 0 330 260" role="img" aria-label="'+escapeDiagram(section.title)+'">'+lines.map((line,i)=>'<rect x="5" y="'+(22+i*55)+'" width="320" height="43" rx="13" fill="#ffffffbb"/><text x="165" y="'+(49+i*55)+'" text-anchor="middle" fill="#806099" font-size="'+(line.length>28?12:15)+'">'+escapeDiagram(line)+'</text>').join('')+'</svg>';
}
function titrationDiagram(kind,lesson=false){
 const down=kind==='weak-base-down',weak=kind==='weak-up';
 // Schematic points: equivalence volume 25 cm³; marker placed on the actual curve.
 const paths=down?'M65 76 C120 82 170 100 227 128 C242 137 247 157 250 175 C254 211 269 238 310 244 S415 250 485 252':weak?'M65 209 C84 185 110 175 160 165 S226 154 241 143 C248 136 249 112 250 100 C252 71 259 52 286 45 S410 33 485 30':'M65 240 C150 237 210 227 236 207 C246 196 249 164 250 140 C251 109 254 71 267 51 C300 34 405 31 485 29';
 const eqY=down?175:weak?100:140;
 return '<svg viewBox="0 0 540 310" role="img" aria-label="Schematic titration curve showing pH against volume added, with the equivalence point marked."><path d="M55 25V265H505" stroke="#baa4cd" fill="none" stroke-width="2"/><g fill="#806391" font-size="12"><text x="13" y="14">pH</text><text x="31" y="269">0</text><text x="31" y="144">7</text><text x="25" y="33">14</text><text x="250" y="285" text-anchor="middle">25</text><text x="485" y="285" text-anchor="middle">50</text><text x="280" y="305" text-anchor="middle">Volume of '+(down?'HCl':'NaOH')+' added / cm³</text></g><path d="M55 140H500M250 265V30" stroke="#d9cbe4" stroke-dasharray="5 5"/><path d="'+paths+'" stroke="#9871b5" fill="none" stroke-width="3.5"/><circle cx="250" cy="'+eqY+'" r="5" fill="#745195"/><text x="269" y="'+(eqY+5)+'" fill="#745195" font-size="12">Equivalence point</text></svg><p class="figure-caption">Schematic curve · not experimental data</p>';
}
function renderIceTable(q){
 const area=$('ice-area');area.replaceChildren();area.hidden=q.type!=='ice_table';if(area.hidden)return;
 const help=document.createElement('p');help.className='ice-help';help.textContent='I = Initial · C = Change · E = Equilibrium. Fill the gaps, then check the whole table.';
 const scroll=document.createElement('div');scroll.className='ice-scroll';const table=document.createElement('table');table.className='ice-table';
 const caption=document.createElement('caption');caption.className='ice-help';caption.textContent='Equilibrium working table';table.append(caption);
 const head=document.createElement('thead'),header=document.createElement('tr');for(const text of ['Amount / property',...q.ice.headers]){const th=document.createElement('th');th.scope='col';th.textContent=text;header.append(th);}head.append(header);table.append(head);
 const body=document.createElement('tbody');for(const row of q.ice.rows){const tr=document.createElement('tr'),th=document.createElement('th');th.scope='row';th.textContent=row.label;tr.append(th);for(const [i,cell]of row.cells.entries()){const td=document.createElement('td');if(typeof cell==='object'){const input=document.createElement('input');input.type='text';input.inputMode='decimal';input.autocomplete='off';input.maxLength=100;input.dataset.cellId=cell.id;input.setAttribute('aria-label',row.label+' · '+q.ice.headers[i]);input.placeholder='…';input.onfocus=()=>{activeNumericCell=cell.id;};input.oninput=()=>{iceValues[cell.id]=input.value;updateCheck();};td.append(input);}else td.textContent=cell;tr.append(td);}body.append(tr);}table.append(body);scroll.append(table);area.append(help,scroll);
 const note=document.createElement('p');note.className='ice-help';note.textContent='On a narrow screen, swipe the table sideways. Calculator: tap a cell first, then use “Use result”. Repeated values are allowed.';area.append(note);activeNumericCell=q.ice.cells[0].id;
}
function renderPrompt(text){
 const prompt=$('prompt');prompt.replaceChildren();prompt.classList.toggle('multiline',text.includes('\n'));
 if(!text.includes('\n')){prompt.textContent=text;return;}
 for(const line of text.split('\n')){
  const row=document.createElement('span');row.className='prompt-line';row.textContent=line;
  if(!line.trim()){row.classList.add('prompt-gap');row.setAttribute('aria-hidden','true');}
  else if(/^(Calculate|Which|What|Estimate|How|Give|Add)\b/.test(line))row.classList.add('prompt-task');
  else if(line.includes('→')||line.includes('⇌'))row.classList.add('prompt-equation');
  else if(line.endsWith(':'))row.classList.add('prompt-label');
  prompt.append(row);
 }
}
function renderQuestionReference(q){
 const area=$('question-reference');area.replaceChildren();area.hidden=!q.figure&&!q.table;if(area.hidden)return;
 if(q.figure){const box=document.createElement('div');box.innerHTML=titrationDiagram(q.figure.curve);area.append(box);}
 if(q.table){const table=document.createElement('table'),head=document.createElement('thead'),row=document.createElement('tr');for(const label of q.table.headers){const th=document.createElement('th');th.textContent=label;row.append(th);}head.append(row);table.append(head);const body=document.createElement('tbody');for(const values of q.table.rows){const tr=document.createElement('tr');for(const value of values){const td=document.createElement('td');td.textContent=value;tr.append(td);}body.append(tr);}table.append(body);area.append(table);}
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
function updateCheck(){const q=displayedQuestion;const ready=q?.type==='mcq'?Boolean(selectedChoice):q?.type==='ice_table'?q.ice.cells.every(cell=>parseNumeric(iceValues[cell.id]||'')!==null):q?.type==='word_bank'?q.blanks.every(blank=>selections.has(blank.id)):Boolean($('answer').value.trim());$('check').disabled=pending||answered||!ready;}
function showComparison(q){
 $('comparison-cards').replaceChildren();const match=q.type==='text'&&q.prompt.match(/(?:radius|IE₁):\s*(.+?)\s+or\s+(.+?)\?/);$('comparison-cards').hidden=!match;if(!match)return;
 for(const [i,value]of [match[1],match[2]].entries()){if(i){const vs=document.createElement('span');vs.textContent='VS';$('comparison-cards').append(vs);}const card=document.createElement('div'),label=document.createElement('strong');card.className='species-card';label.textContent=value;card.append(label);$('comparison-cards').append(card);}
}
function notationKeys(q){const enabled=q.type!=='numeric'&&(q.type==='equation'||/⁺|⁻|state symbol|charge|electron configuration|shell arrangement/.test(q.prompt));$('symbol-keys').hidden=!enabled;$('symbol-keys').replaceChildren();if(!enabled)return;const keys=q.type==='equation'?['⁺','²⁺','³⁺','⁻','(g)',' → ',' + ','e⁻']:['⁺','²⁺','³⁺','⁻','²⁻','³⁻',','];for(const key of keys){const b=document.createElement('button');b.type='button';b.textContent=key;b.onclick=()=>{const field=$('answer'),from=field.selectionStart??field.value.length,to=field.selectionEnd??from;field.setRangeText(key,from,to,'end');field.focus();updateCheck();};$('symbol-keys').append(b);}}
function chooseOption(value){if(answered||pending)return;selectedChoice=value;for(const b of $('options').children)b.setAttribute('aria-checked',String(b.dataset.value===value));updateCheck();}
function showQuestion(){
 const q=question();if(!q){finish();return;}displayedQuestion=q;answered=false;lastFeedback=null;selectedChoice='';selections=new Map();iceValues={};activeNumericCell='';activeBlank=q.blanks?.[0]?.id||'';sessionHeading(q);
 $('lesson').hidden=true;$('question-area').hidden=false;$('level-result').hidden=true;$('model-panel').hidden=true;$('feedback').replaceChildren();delete $('feedback').dataset.result;
 const run=saved.runs[levels[current].id],total=levels[current].questions.length,review=run.index>=total;
 $('progress').textContent=review?'Review · '+(run.index-total+1)+' of '+run.missed.length:(q.phase==='guided'?'Guided practice':'Your turn')+' · '+(run.index+1)+' / '+total;
 $('round-score').textContent=run.gradedTotal?run.score+' correct so far':'';$('meter').max=review?run.missed.length:total;$('meter').value=review?run.index-total:run.index;
 $('question-kind').textContent={pair_choice:'COMPARE & CHOOSE',mcq:'CHOOSE WITH CONFIDENCE',text:'SPELL IT OUT',equation:'BUILD THE EQUATION',word_bank:'BUILD YOUR EXPLANATION',numeric:'CALCULATE WITH CONFIDENCE',ice_table:'BUILD YOUR ICE TABLE'}[q.type];
 renderPrompt(q.prompt.replace(/\s*_{3,}\s*$/,''));$('answer-hint').textContent=q.type==='ice_table'?'Complete every empty cell. In the C row, +, − or no sign are all accepted; the magnitude must be correct.':q.type==='pair_choice'?'Tap one option to check your answer.':q.type==='word_bank'?'Tap a gap, then choose a word below. Some words are distractors.':q.hint||(q.type==='numeric'?(q.precision==='exact conversion'?'Enter a numerical value in the unit shown. Include a minus sign when needed.':'Give your answer to 3 significant figures. Unrounded calculator values are also accepted.'):q.type==='mcq'?'Choose one answer, then check when you’re ready.':q.type==='equation'?'Include state symbols. Use the keys below, or type ordinary charges such as Na2+.':'Type your answer, then check it.');
 renderQuestionReference(q);renderIceTable(q);$('review-lesson').hidden=Boolean(q.independent);$('calculation-reference').textContent=q.type==='ice_table'?'I → C → E':'';showComparison(q);$('options').replaceChildren();$('options').hidden=!['mcq','pair_choice'].includes(q.type);$('options').classList.toggle('pair-options',q.type==='pair_choice');$('entry').hidden=!['text','equation','numeric'].includes(q.type);$('answer-unit').textContent=q.unit||'';$('answer').inputMode=q.type==='numeric'?'decimal':'text';$('calculation-tools').hidden=!['numeric','ice_table'].includes(q.type);closeCalculator();resetCalculator();$('word-bank-area').hidden=q.type!=='word_bank';$('answer').value='';$('answer').disabled=false;$('calculator-toggle').disabled=false;
 $('check').hidden=q.type==='pair_choice';$('check').disabled=true;$('next').hidden=true;$('next').disabled=false;$('action-note').textContent=q.type==='pair_choice'?'One tap. Trust your reasoning.':q.type==='word_bank'?'Each word can be used once.':q.type==='mcq'?'Take your time. Make your choice.':'A small step. You’ve got this.';
 if(q.type==='word_bank')renderWordBank(q);if(['text','equation','numeric'].includes(q.type))notationKeys(q);
 for(const [i,option]of (q.options||[]).entries()){const b=document.createElement('button');b.type='button';b.className='option';b.dataset.value=option.value;b.setAttribute('role',q.type==='pair_choice'?'button':'radio');b.setAttribute('aria-checked','false');const letter=document.createElement('span');letter.className='option-letter';letter.textContent=String.fromCharCode(65+i);letter.setAttribute('aria-hidden','true');const copy=document.createElement('span');copy.textContent=option.text;b.append(letter,copy);b.onclick=()=>{if(q.type==='pair_choice'){if(pending||answered)return;selectedChoice=option.value;b.setAttribute('aria-checked','true');void submit(option.value);}else chooseOption(option.value);};b.onkeydown=e=>{if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();const buttons=Array.from($('options').children),j=(i+(e.key==='ArrowDown'||e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;chooseOption(buttons[j].dataset.value);buttons[j].focus();};$('options').append(b);}
 restoreDraft();$('prompt').focus({preventScroll:true});$('session').scrollIntoView({block:'start'});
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
 if(pending||answered)return;const q=question(),l=levels[current],run=saved.runs[l.id];if(!q||!run||!answer.trim())return;const submittedDraftKey=draftKey();const result=await request({action:'answer',levelId:l.id,runId:run.id,index:run.index,answer});if(!result?.feedback){updateCheck();return;}
 try{sessionStorage.removeItem(submittedDraftKey);}catch{}answered=true;lastFeedback=result.feedback;const f=lastFeedback;if(f.complete)stopClock();else runClock(f.elapsed);
 $('feedback').dataset.result=f.correct?'correct':'incorrect';const title=document.createElement('strong'),explanation=document.createElement('span');title.textContent=f.correct?(f.blankResults?'Every gap in the right place!':'Nicely done!'):(f.blankResults?'Almost there. Let’s look at the gaps.':'Not quite. Here’s the idea.');explanation.textContent=(f.correct||f.blankResults?'':'Answer: '+f.answer+'. ')+f.note;$('feedback').replaceChildren(title,explanation);
 $('answer').disabled=true;closeCalculator();$('calculator-toggle').disabled=true;$('check').hidden=true;for(const b of $('options').children){b.disabled=true;const option=q.options.find(o=>o.value===b.dataset.value);if(option.text===f.answer)b.dataset.result='correct';else if(b.dataset.value===selectedChoice)b.dataset.result='incorrect';}
 for(const b of $('symbol-keys').children)b.disabled=true;
 if(f.blankResults){$('model-panel').hidden=false;$('model-answer').textContent=f.blankCorrect+' / '+f.blankTotal+' gaps correct';$('rubric').replaceChildren();for(const r of f.blankResults){const blank=q.type==='ice_table'?$('ice-area').querySelector('[data-cell-id="'+r.id+'"]'):$('blank-steps').querySelector('[data-blank-id="'+r.id+'"]');if(blank){blank.dataset.result=r.correct?'correct':'incorrect';blank.classList.remove('active');blank.disabled=true;}const p=document.createElement('p');p.textContent=r.correct?'✓ '+(r.label||'Gap '+r.id)+' · '+r.selected:(r.label||'Gap '+r.id)+' · '+r.selected+' → '+r.expected;$('rubric').append(p);}for(const b of $('word-bank-words').children)b.disabled=true;$('clear-blanks').disabled=true;$('bank-status').textContent='Your explanation has been checked, one gap at a time.';}
 $('action-note').textContent=f.correct?'Keep that idea. Take the next step.':'Missed questions return for a quick review.';$('next').hidden=false;$('next').textContent=f.complete?'See your results →':'Continue →';$('next').focus({preventScroll:true});
}
function finish(){
 stopClock();$('lesson').hidden=true;$('question-area').hidden=true;$('level-result').hidden=false;const l=levels[current],f=lastFeedback,record=saved.records[l.id],score=f?.score??record?.score??0,graded=f?.gradedTotal??record?.gradedTotal??0,ms=f?.elapsed??record?.elapsedMs??0;
 $('result-detail').textContent=previewMode?'This preview run is complete. Your checks stay on this computer.':'You worked through '+l.questions.length+' questions and reviewed your missed steps.';$('result-stats').replaceChildren();for(const [value,label]of [[score+' / '+graded,'FIRST-PASS SCORE'],[graded?Math.round(score/graded*100)+'%':'—','ACCURACY'],[time(ms),'TIME']]){const card=document.createElement('div'),strong=document.createElement('strong'),small=document.createElement('span');strong.textContent=value;small.textContent=label;card.append(strong,small);$('result-stats').append(card);}
 $('continue').hidden=current+1>=levels.length;$('continue').disabled=false;$('replay').disabled=false;
}
$('quiz').onsubmit=e=>{e.preventDefault();if($('check').disabled||pending||answered)return;const q=displayedQuestion;submit(q.type==='ice_table'?JSON.stringify(iceValues):q.type==='mcq'?selectedChoice:q.type==='word_bank'?JSON.stringify(q.blanks.map(b=>selections.get(b.id))):$('answer').value);};
$('review-lesson').onclick=()=>{if(!pending)showLesson(true);};
$('next').onclick=()=>{if(!answered||pending)return;if(lastFeedback?.complete)finish();else if(question()?.sectionId!==displayedQuestion?.sectionId){answered=false;showLesson();}else showQuestion();};
$('map-back').onclick=()=>{if(!pending)map();};$('result-map').onclick=map;$('replay').onclick=()=>start(current,true);$('continue').onclick=()=>start(current+1);
$('ranking-profile').onsubmit=async e=>{e.preventDefault();if(await request({action:'nickname',nickname:$('ranking-name').value}))map();};
function setupPreviewControls(){const selected=$('preview-level').value,questionIndex=$('preview-question').value;$('preview-level').replaceChildren();for(const [i,l]of levels.entries()){const option=document.createElement('option');option.value=l.id;option.textContent=(i+1)+'. '+l.title;$('preview-level').append(option);}if(levels.some(l=>l.id===selected))$('preview-level').value=selected;updatePreviewQuestions();if($('preview-question').querySelector('option[value="'+questionIndex+'"]'))$('preview-question').value=questionIndex;}
function updatePreviewQuestions(){const l=levels.find(l=>l.id===$('preview-level').value);if(!l)return;$('preview-question').replaceChildren();for(const [i,q]of l.questions.entries()){const option=document.createElement('option');option.value=String(i);option.textContent=(i+1)+' · '+({pair_choice:'二选一',mcq:'选择',text:'填空',equation:'方程式',word_bank:'选词填空',numeric:'计算',ice_table:'ICE 表'}[q.type]||q.type)+' · '+q.prompt;$('preview-question').append(option);}}
$('preview-level').onchange=updatePreviewQuestions;
$('preview-open').onclick=async()=>{if(pending||!previewMode)return;const levelId=$('preview-level').value,index=Number($('preview-question').value);if(await request({action:'preview_jump',levelId,questionIndex:index})){current=levels.findIndex(l=>l.id===levelId);answered=false;lastFeedback=null;$('overview').hidden=true;$('session').hidden=false;runClock(saved.runs[levelId].elapsed);$('preview-tools').open=false;showLesson();}};
$('preview-reset').onclick=async()=>{if(!pending&&previewMode&&await request({action:'preview_reset'}))map();};
async function load(){$('reload').hidden=true;if(window.ChemBankSession?.student()?.track!=='as'){location.replace('as.html?chemigo=1');return;}const result=await request({action:'state'});if(result)map();else $('reload').hidden=false;}
let calcExpression='',calcFresh=false,calcMode='line',fractionTarget='numerator',fractionResult=null;
function closeCalculator(){$('calculator').hidden=true;$('calculator-toggle').setAttribute('aria-expanded','false');}
function setFractionTarget(target){fractionTarget=target;for(const id of ['numerator','denominator'])$(id+'-row').classList.toggle('active',id===target);}
function fractionHint(){$('calc-message').textContent='正在输入'+(fractionTarget==='numerator'?'分子（上面）':'分母（下面）')+' · 点击另一栏切换。EXP 输入科学计数法；Clear 清空整个分数。';}
function fractionAvailable(){return levels[current]?.id==='kc-kp'&&['kc-ice','kp-ice'].includes(displayedQuestion?.sectionId);}
function setCalculatorMode(mode){
 mode=fractionAvailable()&&mode==='fraction'?'fraction':'line';$('calc-modes').hidden=!fractionAvailable();calcMode=mode;$('calc-fraction').hidden=mode!=='fraction';$('calc-fraction-mode').setAttribute('aria-pressed',String(mode==='fraction'));$('calc-line-mode').setAttribute('aria-pressed',String(mode==='line'));displayCalculation();if(mode==='fraction')fractionHint();else $('calc-message').textContent='Enter an expression. EXP enters ×10 to a power.';
}
function resetCalculator(){calcExpression='';calcFresh=false;fractionResult=null;$('calc-numerator').value='';$('calc-denominator').value='';setFractionTarget('numerator');setCalculatorMode(fractionAvailable()?'fraction':'line');}
function displayCalculation(){$('calc-display').textContent=calcMode==='fraction'?(fractionResult===null?'= ?':'= '+fractionResult):(calcExpression||'0');}
function calculateResult(use){
 if(answered||pending)return;
 const result=calcMode==='fraction'?evaluateFraction($('calc-numerator').value,$('calc-denominator').value):evaluateExpression(calcExpression);
 if(result===null){$('calc-message').textContent=calcMode==='fraction'?'请完整填写分子和分母；分母不能为 0。两栏均可输入乘法等算式。':'Check the expression. Complete brackets and avoid division by zero.';return;}
 const text=String(Number(result.toPrecision(14)));
 if(calcMode==='fraction')fractionResult=text;else{calcExpression=text;calcFresh=true;}
 displayCalculation();$('calc-message').textContent='Result ready. Use result fills the answer without submitting.';saveDraft();
 if(use){let field=$('answer');if(displayedQuestion.type==='ice_table'){field=$('ice-area').querySelector('[data-cell-id="'+activeNumericCell+'"]');if(!field)return;iceValues[activeNumericCell]=text;}field.value=text;closeCalculator();updateCheck();saveDraft();field.focus({preventScroll:true});}
}
function calculatorKey(key){
 if(answered||pending)return;
 if(key==='='){calculateResult(false);return;}
 if(calcMode==='fraction'){
  const field=$('calc-'+fractionTarget),start=field.selectionStart??field.value.length,end=field.selectionEnd??start;
  if(key==='Clear'){$('calc-numerator').value='';$('calc-denominator').value='';setFractionTarget('numerator');}
  else if(key==='⌫'){if(start!==end)field.setRangeText('',start,end,'end');else if(start>0)field.setRangeText('',start-1,end,'end');}
  else{const text=key==='EXP'?'e':key==='x²'?'^2':key;if(field.value.length-(end-start)+text.length<=160)field.setRangeText(text,start,end,'end');}
  fractionResult=null;displayCalculation();fractionHint();saveDraft();return;
 }
 if(key==='Clear')calcExpression='';
 else if(key==='⌫')calcExpression=calcExpression.slice(0,-1);
 else{const text=key==='EXP'?'e':key==='x²'?'^2':key;if(calcFresh&&/^[0-9.(]$/.test(text))calcExpression='';if(calcExpression.length<160)calcExpression+=text;}
 calcFresh=false;displayCalculation();$('calc-message').textContent='EXP enters ×10 to a power. For 2.44 × 10⁻³, press 2 . 4 4 EXP − 3.';saveDraft();
}
for(const id of ['numerator','denominator']){
 const input=$('calc-'+id);input.onfocus=()=>{setFractionTarget(id);fractionHint();};input.onclick=()=>{setFractionTarget(id);fractionHint();};
 input.oninput=()=>{fractionResult=null;displayCalculation();fractionHint();saveDraft();};
 input.onkeydown=event=>{if(event.key==='Enter'){event.preventDefault();calculateResult(false);}else if(event.key==='ArrowDown'&&id==='numerator'){event.preventDefault();$('calc-denominator').focus();}else if(event.key==='ArrowUp'&&id==='denominator'){event.preventDefault();$('calc-numerator').focus();}};
}
$('calc-fraction-mode').onclick=()=>{if(!pending&&!answered){setCalculatorMode('fraction');saveDraft();}};
$('calc-line-mode').onclick=()=>{if(!pending&&!answered){setCalculatorMode('line');saveDraft();}};
$('calculator-toggle').onclick=()=>{const opening=$('calculator').hidden;$('calculator').hidden=!opening;$('calculator-toggle').setAttribute('aria-expanded',String(opening));if(opening)setCalculatorMode(calcMode);};
$('calculator-close').onclick=closeCalculator;
for(const key of ['(',')','Clear','⌫','7','8','9','÷','4','5','6','×','1','2','3','−','0','.','EXP','+','x²','=' ]){
 const button=document.createElement('button');button.type='button';button.textContent=key;button.dataset.key=key;
 if(['+','−','×','÷','(',')'].includes(key))button.dataset.kind='operator';if(['Clear','⌫','='].includes(key))button.dataset.kind='action';
 if(key==='=')button.style.gridColumn='1 / -1';
 if(key==='⌫')button.setAttribute('aria-label','Delete last character');if(key==='EXP')button.setAttribute('aria-label','Scientific notation: times ten to the power');
 button.onclick=()=>calculatorKey(key);$('calculator-keys').append(button);
}
$('use-result').onclick=()=>calculateResult(true);
document.addEventListener('keydown',event=>{
 if($('calculator').hidden||$('session').hidden||pending||answered||event.ctrlKey||event.metaKey||event.altKey||event.target.matches('input,textarea,select'))return;
 const key=event.key;if(key==='Escape'){closeCalculator();return;}
 if(/^[0-9.()+*/eE\-]$/.test(key)||key==='Enter'||key==='Backspace'||key==='Delete'){
  event.preventDefault();calculatorKey(({Enter:'=',Backspace:'⌫',Delete:'Clear','*':'×','/':'÷','-':'−',e:'EXP',E:'EXP'})[key]||key);
 }
});
function draftKey(){const run=saved.runs[levels[current]?.id];return run&&displayedQuestion?'chemingo-equilibria-draft:'+run.id+':'+displayedQuestion.id:null;}
function saveDraft(){const key=draftKey();if(!key||answered)return;try{sessionStorage.setItem(key,JSON.stringify({answer:$('answer').value,choice:selectedChoice,words:[...selections],ice:{...iceValues},activeNumericCell,calculator:{mode:calcMode,expression:calcExpression,numerator:$('calc-numerator').value,denominator:$('calc-denominator').value,target:fractionTarget}}));}catch{}}
function restoreDraft(){
 const key=draftKey();if(!key)return;
 try{const draft=JSON.parse(sessionStorage.getItem(key)||'null');if(!draft)return;
  $('answer').value=draft.answer||'';
  if(displayedQuestion.type==='ice_table'){for(const cell of displayedQuestion.ice.cells){const value=typeof draft.ice?.[cell.id]==='string'?draft.ice[cell.id]:'';iceValues[cell.id]=value;$('ice-area').querySelector('[data-cell-id="'+cell.id+'"]').value=value;}if(displayedQuestion.ice.cells.some(c=>c.id===draft.activeNumericCell))activeNumericCell=draft.activeNumericCell;}
  if(draft.calculator){const c=draft.calculator;calcExpression=String(c.expression||'').slice(0,160);$('calc-numerator').value=String(c.numerator||'').slice(0,160);$('calc-denominator').value=String(c.denominator||'').slice(0,160);fractionResult=null;setFractionTarget(c.target==='denominator'?'denominator':'numerator');setCalculatorMode(c.mode==='fraction'?'fraction':'line');}
  if(displayedQuestion.type==='mcq'&&displayedQuestion.options.some(o=>o.value===draft.choice))chooseOption(draft.choice);
  if(displayedQuestion.type==='word_bank'){const ids=new Set(displayedQuestion.wordBank.map(w=>w.id));selections=new Map((draft.words||[]).filter(([blank,word])=>displayedQuestion.blanks.some(b=>b.id===blank)&&ids.has(word)));refreshWords();}
  updateCheck();
 }catch{}
}
$('quiz').addEventListener('input',saveDraft);$('quiz').addEventListener('click',()=>queueMicrotask(saveDraft));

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

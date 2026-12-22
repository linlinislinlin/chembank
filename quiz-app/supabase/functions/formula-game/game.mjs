import { levels } from "./questions.mjs";
export { levels };

export const publicLevels=levels.map(level=>({
 id:level.id,
 title:level.title,
 questions:level.questions.map(({type,prompt,display})=>({type,prompt,hydrate:display.includes('·')})),
}));

const down='₀₁₂₃₄₅₆₇₈₉';
const up='⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻';
function normalize(value,type) {
  const trimmed=value.trim();
  if(type==='name') return trimmed.toLowerCase().replace(/\s+/g,' ');
  if(type==='oxidation') return trimmed.replace(/^\+/,'').replace(/−/g,'-');
  if(type==='coefficients') return trimmed.replace(/\s*,\s*/g,' ').replace(/\s+/g,' ');
  return trimmed.replace(/\s/g,'').replace(/−/g,'-').replace(/[.⋅∙]/g,'·')
    .replace(/[₀-₉]/g,char=>String(down.indexOf(char)))
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/g,part=>'^'+Array.from(part,c=>'0123456789+-'[up.indexOf(c)]).join(''))
    .replace(/\^1([+-])$/,'^$1');
}
export function isAnswerCorrect(question,value){
 return question.answers.some(answer=>normalize(answer,question.type)===normalize(value,question.type));
}
function unitResult(key,profile,unitLevels){
 if(!profile)return null;
 const result={key,name:profile.name,total:0,score:0,elapsedMs:0,achievedAt:0,completed:0};
 for(const level of unitLevels){
  const best=profile.records?.[level.id];
  const run=profile.runs?.[level.id];
  if(Number.isInteger(best?.total)&&(best.total===level.questions.length||best.total===level.previousTotal)&&
    Number.isFinite(best.score)&&Number.isFinite(best.elapsedMs)){
   result.total+=best.total;
   result.score+=best.score;
   result.elapsedMs+=best.elapsedMs;
   result.achievedAt=Math.max(result.achievedAt,best.achievedAt??0);
   result.completed++;
  }else if(Number.isInteger(run?.index)&&run.index>0&&(run.index<level.questions.length||run.reviewMissed)&&
    Number.isFinite(run.score)&&Number.isFinite(run.elapsed)){
   result.total+=Math.min(run.index,level.questions.length);
   result.score+=run.score;
   result.elapsedMs+=run.elapsed;
   result.achievedAt=Math.max(result.achievedAt,run.achievedAt??0);
  }
 }
 return result.total?result:null;
}
export function rankUnit(profiles, unitLevels = levels){
 return Array.from(profiles,([key,profile])=>unitResult(key,profile,unitLevels))
  .filter(Boolean)
  .sort((a,b)=>b.total-a.total||b.score-a.score||a.elapsedMs-b.elapsedMs||a.achievedAt-b.achievedAt||a.key.localeCompare(b.key));
}

export function updateGame(profile, input, now, newRunId, unitLevels = levels, grade = null){
 const {action, levelId}=input;
 if(action==='nickname'){
  const name=typeof input.nickname==='string'?input.nickname.trim().replace(/\s+/g,' '):'';
  if(!/^[\p{L}\p{N} _-]{2,24}$/u.test(name))return {status:400,error:'Use 2–24 letters, numbers, spaces, hyphens or underscores.'};
  profile.name=name;
  return {status:200};
 }
 if(!profile.name)return {status:400,error:'Choose a nickname first.'};
 const position=unitLevels.findIndex(level=>level.id===levelId),level=unitLevels[position];
 const previouslyStarted=level?.resumeWithoutPrerequisite&&(profile.runs[levelId]||profile.records[levelId]);
 if(!level||(position>0&&!profile.records[unitLevels[position-1].id]&&!previouslyStarted)){
  return {status:403,error:'This level is locked.'};
 }
 let run=profile.runs[levelId];
 if(action==='start'){
  if(!run||input.restart===true){
   run={id:newRunId,index:0,score:0,elapsed:0};
   profile.runs[levelId]=run;
  }
  if(input.reviewMissed===true)run.reviewMissed=true;
  run.startedAt=now;
  return {status:200};
 }
 if(action!=='answer')return {status:400,error:'Unknown action.'};
 const previous=profile.last;
 if(previous&&previous.levelId===levelId&&previous.runId===input.runId&&previous.index===input.index){
  return {status:200,feedback:previous.feedback,unchanged:true};
 }
 if(!run||input.runId!==run.id||input.index!==run.index)return {status:409,error:'This attempt changed. Go back to the map and resume it.'};
 if(typeof input.answer!=='string'||!input.answer.trim()||input.answer.length>160)return {status:400,error:'Enter an answer.'};
 const total=level.questions.length;
 const reviewing=run.index>=total;
 const qIndex=reviewing?run.missed?.[run.index-total]:run.index;
 const q=level.questions[qIndex];
 if(!q)return {status:409,error:'This attempt changed. Go back to the map and resume it.'};
 const correct=grade ? grade(q,input.answer) : isAnswerCorrect(q,input.answer);
 if (!reviewing && !correct) (run.missed ??= []).push(qIndex);
 // 逐题作答记录（教师统计用）：关卡、题号、学生填的答案、对错、时间；最多保留最近 400 条
 if(!reviewing){
  if(!Array.isArray(profile.history))profile.history=[];
  profile.history.push({levelId,index:qIndex,answer:input.answer.trim(),correct,at:now});
  if(profile.history.length>400)profile.history.splice(0,profile.history.length-400);
 }
 run.index++;
 if(!reviewing)run.score+=Number(correct);
 run.elapsed+=Math.max(1000,now-run.startedAt);
 run.achievedAt=run.startedAt=now;
 const feedback={correct,answer:q.display,note:q.note,index:run.index,score:run.score,elapsed:run.elapsed};
 profile.last={levelId,runId:run.id,index:input.index,feedback};
 if(run.index===total+(run.reviewMissed?(run.missed?.length??0):0)){
  const best=profile.records[levelId];
  if(!best||best.total!==total||run.score>best.score||(run.score===best.score&&run.elapsed<best.elapsedMs)){
   profile.records[levelId]={total,score:run.score,elapsedMs:run.elapsed,seconds:Math.floor(run.elapsed/1000),achievedAt:now};
  }
  delete profile.runs[levelId];
 }
 return {status:200,feedback};
}

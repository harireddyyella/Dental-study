const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const path=require('node:path');
const assets=path.join(__dirname,'../app/src/main/assets');
const elements={};
const ctx={
  document:{getElementById(id){return elements[id]??=( {innerHTML:'',textContent:''} )}},
  localStorage:{getItem(){return null},setItem(){}},
  window:{scrollTo(){}},structuredClone,Date,console,clearInterval,setInterval,
  FormData:class {constructor(obj){this.obj=obj}get(k){return this.obj[k]}},
  alert(msg){throw Error(msg)}
};
vm.createContext(ctx);
for(const f of ['data.js','studio.js','agent.js','app.js'])vm.runInContext(fs.readFileSync(path.join(assets,f),'utf8'),ctx,{filename:f});
const run=s=>vm.runInContext(s,ctx);
assert.equal(run('SUBJECTS.every(s=>s.year>=1&&s.year<=4)'),true);
assert.equal(run('QUESTIONS.every(q=>SUBJECTS[q[0]]&&q.length===8&&q[7]>=0&&q[7]<4)'),true);
for(let y=1;y<=4;y++){
 run('setYear('+y+'); startQuiz(); go("quiz")');
 assert.equal(run('quizSet.length>0'),true);
 assert.equal(run('quizSet.every(i=>yearQuestion(QUESTIONS[i]))'),true);
 for(const t of ['anatomy','cards','notes','cases']){
  run('openLearn('+JSON.stringify(t)+')');
  assert.ok(elements.main.innerHTML.length>100);
  assert.ok(!elements.main.innerHTML.includes('undefined'));
 }
}
run('setYear(1); day=dateKey(); generate({preventDefault(){},target:{start:"09:00",length:"45"}})');
assert.equal(run('duration(today())'),120);
assert.equal(run('today().filter(s=>s.type==="Break").length'),2);
run('toggleSlot(0)');
assert.equal(run('completed(today())'),45);
run('go("quiz"); answerQuiz(1); nextQuiz()');
assert.equal(run('state.attempts.length'),1);
run('go("stats")');
assert.ok(elements.main.innerHTML.includes('Subject performance'));
for(let y=1;y<=5;y++){
 const topics=run('SYLLABUS['+(y-1)+'].subjects');
 assert.equal(run('subjectIds['+y+'].length'),topics.length);
 for(let j=0;j<topics.length;j++){
   run('subjectDetail('+y+','+j+')');
   assert.ok(elements.overlay.innerHTML.includes(topics[j].replaceAll('&','&amp;')));
   assert.ok(!elements.overlay.innerHTML.includes('undefined'));
 }
}
run('openLearn("syllabus");toggleSyllabus(4);subjectDetail(4,2)');
assert.match(elements.overlay.innerHTML,/radiolucent/);
run('addFourReminders();addFourReminders()');
assert.equal(run('state.reminders.length'),4);
run('removeReminder(2)');
assert.equal(run('state.reminders.length'),3);
run('go("agent");quickAsk(0)');
assert.match(elements.main.innerHTML,/tubules/);
assert.match(run('localAnswer("Which tissue covers the anatomical root?")'),/Cementum/);
run('quickAsk(1);draft="Reveal answer";sendQuestion()');
assert.match(elements.main.innerHTML,/Model answer/);
run('draft="difficulty breathing";sendQuestion()');
assert.match(elements.main.innerHTML,/112/);
run('go("exam")');
assert.match(elements.main.innerHTML,/Start timer/);
run('go("agent");draft="<script>test";sendQuestion()');
assert.ok(!elements.main.innerHTML.includes("<script>"));
console.log("Study logic, year mappings, Agent, reminders, emergency and exam checks passed.");
assert.equal(run('parseStudyPlan("08:00 | 40 | Anatomy\\n08:40 | 10 | Break")[1].type'),"Break");
for(const line of ["25:00 | 15 | Anatomy","10:00 | 60 | Notes\n10:30 | 20 | Viva","23:55 | 30 | Quiz","14:00 | 20 | <b>"]){
 assert.equal(run("parseStudyPlan("+JSON.stringify(line)+")"),null);
}
run('go("agent"); loginInfo()');
assert.match(elements.overlay.innerHTML,/Continue with ChatGPT/);
run('closeModal();go("plan")');
assert.match(elements.main.innerHTML,/Plan with ChatGPT/);
run('go("agent"); account="test";online=true;render()');
assert.match(elements.main.innerHTML,/Using ChatGPT plan/);
console.log('Sign-in states and timetable format checks passed.');

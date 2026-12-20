const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const path=require('node:path');
const assets=path.join(__dirname,'../app/src/main/assets');
const elements={};
const ctx={
  document:{getElementById(id){return elements[id]??=( {innerHTML:'',textContent:''} )}},
  localStorage:{getItem(){return null},setItem(){}},
  window:{scrollTo(){}},structuredClone,Date,console,
  FormData:class {constructor(obj){this.obj=obj}get(k){return this.obj[k]}},
  alert(msg){throw Error(msg)}
};
vm.createContext(ctx);
for(const f of ['data.js','app.js'])vm.runInContext(fs.readFileSync(path.join(assets,f),'utf8'),ctx,{filename:f});
const run=s=>vm.runInContext(s,ctx);
assert.equal(run('SUBJECTS.every(s=>s.year>=1&&s.year<=4)'),true);
assert.equal(run('QUESTIONS.every(q=>SUBJECTS[q[0]]&&q.length===8&&q[7]>=0&&q[7]<4)'),true);
for(let y=1;y<=4;y++){
 run('setYear('+y+'); startQuiz(); go("quiz")');
 assert.equal(run('quizSet.length>0'),true);
 assert.equal(run('quizSet.every(i=>SUBJECTS[QUESTIONS[i][0]].year===state.year)'),true);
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
console.log('Study logic checks passed.');

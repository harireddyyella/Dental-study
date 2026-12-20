const tooth = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="white" d="M24 9C17 5 9 10 9 18c0 7 5 12 6 19 1 6 5 5 7-4 1-6 3-6 5 0 2 9 6 10 7 4 1-7 6-12 6-19C40 10 31 5 24 9Z"/></svg>';
const paths={
 home:'<path d="M3 10 12 3l9 7v10h-6v-7H9v7H3z"/>',
 plan:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-14 4h4m-4 3h8"/>',
 learn:'<path d="M3 5c4-1 7 0 9 2 2-2 5-3 9-2v14c-4-1-7 0-9 2-2-2-5-3-9-2zM12 7v14"/>',
 quiz:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9zM8 11l2 2 5-5m-7 9h8"/>',
 stats:'<path d="M3 20h18M6 17v-5m6 5V7m6 10V3"/>',
 cards:'<rect x="6" y="5" width="15" height="15" rx="2"/><path d="M3 16V4a2 2 0 0 1 2-2h12"/>',
 tooth:'<path d="M12 4C7 1 3 5 4 10c1 4 3 5 4 10 1 3 3 1 4-4 1-4 2 0 3 4 2 4 3-1 4-5 1-3 2-5 2-8 0-4-5-6-9-3z"/>'
};
function icon(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[k]+'</svg>'}
const art='<svg viewBox="0 0 240 230" aria-hidden="true"><defs><linearGradient id="enamel" x2="1" y2="1"><stop stop-color="#fffdf0"/><stop offset="1" stop-color="#b7dfd2"/></linearGradient></defs><g fill="none" stroke="#89c6b4" opacity=".45"><circle cx="120" cy="113" r="91"/><circle cx="120" cy="113" r="76"/><path d="M12 113h216M120 10v208" stroke-dasharray="4 5"/></g><path d="M119 47C91 31 58 47 57 78c-2 25 17 44 21 67 4 22 8 43 20 43 13 0 13-47 23-48 12-1 10 47 24 48 13 1 16-24 22-49 5-22 20-39 18-64-2-31-38-45-66-28Z" fill="url(#enamel)" stroke="#a5d7c7" stroke-width="2"/><path d="M75 78c4-18 22-23 38-17m21-2c16-6 30-1 37 9" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/><path d="M86 104c22 10 48 12 73-2" fill="none" stroke="#87bdac" stroke-width="2"/><g fill="#cce8d3"><circle cx="27" cy="59" r="3"/><circle cx="207" cy="156" r="3"/></g></svg>';
const diagram='<svg viewBox="0 0 340 330" role="img" aria-label="Schematic cross section of a single-rooted tooth"><path d="M52 150Q90 139 134 155L146 306H48Z M202 155Q258 139 290 150L292 306H189Z" fill="#d2bd91" opacity=".65"/><path d="M122 140Q113 196 133 270Q145 313 165 310Q185 307 199 270Q219 196 209 140" fill="#7cae9e"/><path d="M165 28C132 12 100 27 96 59C91 86 107 111 119 139L133 226Q143 293 165 300Q188 292 200 225L212 138C225 108 243 82 236 55C230 26 196 13 165 28Z" fill="#e5cb89" stroke="#9c884c" stroke-width="2"/><path d="M165 28C132 12 100 27 96 59C92 85 106 109 119 139Q164 153 212 138C225 108 243 82 236 55C230 26 196 13 165 28Z" fill="#fffbee" stroke="#b8b3a0" stroke-width="2"/><path d="M165 47C139 33 114 47 113 70c-2 25 15 47 20 69l12 83q8 55 20 65 15-17 23-66l12-84c8-25 23-44 20-68-3-22-30-34-55-22Z" fill="#e7c277"/><path d="M165 72c-13-12-29-9-31 8-1 15 13 37 16 57l9 107 6 40 7-40 9-107c3-20 17-42 15-57-3-17-17-20-31-8Z" fill="#c87570"/><g fill="none" stroke="#285f56" stroke-width="1.3"><path d="M105 54H49V40"/><path d="M192 92h92V74"/><path d="M168 160h111"/><path d="M192 248h90"/><path d="M127 244H56"/></g><g fill="#174b43" font-size="12" font-weight="700"><text x="14" y="35">Enamel</text><text x="258" y="68">Dentin</text><text x="282" y="164">Pulp</text><text x="247" y="264">Cementum</text><text x="8" y="258">Ligament</text></g></svg>';
const defaultState={year:1,target:120,plans:{},attempts:[],cards:[],cases:[]};
let state; try{state={...defaultState,...JSON.parse(localStorage.getItem("dentalStudy")||"{}")}}catch(e){state=JSON.parse(JSON.stringify(defaultState))}
function save(){try{localStorage.setItem("dentalStudy",JSON.stringify(state))}catch(e){}}
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function dateKey(d=new Date()){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
let day=dateKey(),page="home",learnTab="anatomy",subject=0,cardIndex=0,flipped=false,quizIndex=0,quizSet=[],answer=null,caseIndex=0,caseAnswer=null,part=0;
const subjects=()=>SUBJECTS.map((s,i)=>({...s,i})).filter(s=>s.year===state.year);
const today=()=>state.plans[day]||[];
const duration=slots=>slots.filter(s=>s.type==="Study").reduce((a,s)=>a+Number(s.minutes),0);
const completed=slots=>duration(slots.filter(s=>s.done));
const head=(k,t,d)=>'<div class="pagehead"><div class="eyebrow">'+k+'</div><h1>'+t+'</h1><p class="muted">'+d+'</p></div>';
function go(p){page=p;closeModal();if(p==="quiz"&&!quizSet.length)startQuiz();render();window.scrollTo(0,0)}
function render(){
 document.getElementById("brandmark").innerHTML=tooth;
 document.getElementById("yearButton").textContent="BDS Year "+state.year+" ▾";
 const names=[["home","Home"],["plan","Timetable"],["learn","Learn"],["quiz","Practice"],["stats","Progress"]];
 document.getElementById("nav").innerHTML=names.map(([k,n])=>'<button class="'+(page===k?'active':'')+'" onclick="go(\''+k+'\')">'+icon(k)+n+'</button>').join("");
 document.getElementById("main").innerHTML=({home:homePage,plan:planPage,learn:learnPage,quiz:quizPage,stats:statsPage}[page]||homePage)();
}
function homePage(){
 let slots=state.plans[dateKey()]||[],done=completed(slots),pct=Math.min(100,Math.round(done/state.target*100));
 return '<section class="hero"><div class="copy"><div class="eyebrow">BDS STUDY COMPANION</div><h1>Study with<br>precision.</h1><p>Your daily dental learning hub.</p><button class="primary" onclick="day=dateKey();go(\'plan\')">Open timetable →</button></div><div class="heroArt">'+art+'</div></section>'+
 '<div class="sectionHead"><div><div class="eyebrow">TODAY</div><h2>Study target</h2></div><button class="iconbtn" onclick="day=dateKey();go(\'plan\')">View plan</button></div>'+
 '<div class="card"><div class="row"><strong>'+done+' / '+state.target+' min</strong><span class="tag">'+pct+'%</span></div><div class="track" style="margin:12px 0"><div class="fill" style="width:'+pct+'%"></div></div><div class="muted">'+(slots.length?'Study time completed today.':'Set your daily target and create study blocks.')+'</div></div>'+
 '<div class="sectionHead"><div><div class="eyebrow">LEARNING TOOLS</div><h2>Explore</h2></div></div><div class="grid">'+
 [['tooth','Anatomy','Explore tooth structures','anatomy'],['cards','Flashcards','Recall key concepts','cards'],['learn','BDS notes','Year-wise subjects','notes'],['quiz','Case practice','Concept questions','cases']].map(([i,t,d,k])=>'<button class="card tile" onclick="openLearn(\''+k+'\')"><span class="tileIcon">'+icon(i)+'</span><h3>'+t+'</h3><p class="muted">'+d+'</p></button>').join("")+'</div>';
}
function modal(content){document.getElementById("overlay").innerHTML='<div class="modalbg" onclick="if(event.target===this)closeModal()"><section class="card modal" role="dialog" aria-modal="true">'+content+'</section></div>'}
function closeModal(){document.getElementById("overlay").innerHTML=""}
function yearDialog(){modal('<h2>Choose BDS year</h2><div class="stack">'+[1,2,3,4].map(y=>'<button class="option" onclick="setYear('+y+')">BDS Year '+y+(state.year===y?' · Selected':'')+'</button>').join('')+'<button class="secondary" onclick="closeModal()">Cancel</button></div>')}
function setYear(y){state.year=y;subject=subjects()[0].i;cardIndex=0;save();render();closeModal()}
function planPage(){
 let slots=today(),total=duration(slots),done=completed(slots),pct=Math.min(100,Math.round(done/state.target*100));
 return head("DAILY PLANNER","Study timetable","Plan focused study blocks and breaks for your BDS day.")+
 '<div class="card"><div class="formgrid"><label class="field">Date<input type="date" value="'+day+'" onchange="day=this.value||dateKey();render()"></label><label class="field">Daily study target (min)<input type="number" min="15" max="720" step="5" value="'+state.target+'" onchange="setTarget(this.value)"></label></div><div class="divider"></div><div class="row"><strong>'+done+' / '+state.target+' min done</strong><span class="tag">'+pct+'%</span></div><div class="track" style="margin:10px 0"><div class="fill" style="width:'+pct+'%"></div></div><div class="muted">'+total+' study minutes scheduled · '+Math.max(0,state.target-total)+' min still to plan</div></div>'+
 '<div class="sectionHead"><h2>Study blocks</h2><button class="primary" onclick="slotDialog()">+ Add block</button></div>'+
 '<div class="stack">'+(slots.length?slots.map((s,i)=>'<div class="card slot '+(s.done?'done':'')+'"><input type="checkbox" aria-label="Complete block" '+(s.done?'checked':'')+' onchange="toggleSlot('+i+')"><div class="details"><span class="tag">'+esc(s.type)+'</span><h3 style="margin-top:5px">'+esc(s.name)+'</h3><div class="muted">'+esc(s.time)+' · '+s.minutes+' min</div></div><button class="iconbtn" onclick="slotDialog('+i+')">Edit</button></div>').join(''):'<div class="card empty">No blocks yet. Add one or generate a starter timetable.</div>')+'</div>'+
 '<div class="sectionHead"><button class="secondary" onclick="generateDialog()">Generate starter plan</button></div>';
}
function setTarget(v){state.target=Math.max(15,Math.min(720,Math.round(Number(v)||120)));save();render()}
function toggleSlot(i){today()[i].done=!today()[i].done;save();render()}
function minuteTime(n){return String(Math.floor(n/60)%24).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
function slotDialog(i=-1){
 let s=today()[i]||{name:subjects()[0].name,time:"09:00",minutes:45,type:"Study"};
 modal('<h2>'+(i<0?'Add block':'Edit block')+'</h2><form onsubmit="commitSlot(event,'+i+')"><div class="formgrid"><label class="field wide">Subject or activity<input name="name" required maxlength="60" list="subjectList" value="'+esc(s.name)+'"></label><datalist id="subjectList">'+subjects().map(x=>'<option value="'+esc(x.name)+'">').join('')+'</datalist><label class="field">Start time<input name="time" type="time" required value="'+esc(s.time)+'"></label><label class="field">Minutes<input name="minutes" type="number" min="5" max="720" required value="'+s.minutes+'"></label><label class="field wide">Block type<select name="type">'+["Study","Break"].map(t=>'<option '+(s.type===t?'selected':'')+'>'+t+'</option>').join('')+'</select></label></div><div class="stack" style="margin-top:16px"><button class="primary" type="submit">Save block</button> <button type="button" class="secondary" onclick="closeModal()">Cancel</button> '+(i>=0?'<button type="button" class="iconbtn" onclick="removeSlot('+i+')">Remove</button>':'')+'</div></form>');
}
function commitSlot(e,i){e.preventDefault();let f=new FormData(e.target),s={name:String(f.get("name")).trim(),time:f.get("time"),minutes:Number(f.get("minutes")),type:f.get("type"),done:i>=0?today()[i].done:false};if(!s.name)return;let a=state.plans[day]||[];if(i<0)a.push(s);else a[i]=s;state.plans[day]=a.sort((x,y)=>x.time.localeCompare(y.time));save();closeModal();render()}
function removeSlot(i){today().splice(i,1);save();closeModal();render()}
function generateDialog(){modal('<h2>Starter timetable</h2><p class="muted">Create '+state.target+' minutes of study with 10-minute breaks, starting at your chosen time. Existing blocks for this date will be replaced.</p><form onsubmit="generate(event)"><label class="field">Start time<input name="start" type="time" value="09:00" required></label><label class="field" style="margin-top:10px">Study block length<select name="length"><option>25</option><option selected>45</option><option>60</option></select></label><div style="margin-top:15px"><button class="primary">Create plan</button> <button type="button" class="secondary" onclick="closeModal()">Cancel</button></div></form>')}
function generate(e){e.preventDefault();let f=new FormData(e.target),[h,m]=String(f.get("start")).split(":").map(Number),t=h*60+m,left=state.target,len=Number(f.get("length")),a=[],list=subjects();if(t+left+Math.max(0,Math.ceil(left/len)-1)*10>1440){alert("Choose an earlier start time to fit the plan today.");return}let i=0;while(left>0){let n=Math.min(len,left);a.push({name:list[i%list.length].name,time:minuteTime(t),minutes:n,type:"Study",done:false});t+=n;left-=n;i++;if(left){a.push({name:"Break",time:minuteTime(t),minutes:10,type:"Break",done:false});t+=10}}state.plans[day]=a;save();closeModal();render()}
function openLearn(t){learnTab=t;go("learn")}
function learnPage(){
 let tabs=[["anatomy","Anatomy"],["cards","Flashcards"],["notes","Notes"],["cases","Cases"],["syllabus","Syllabus"],["coach","AI Coach"]];
 let out=head("STUDY LIBRARY","Dental learning","Explore core BDS concepts at your own pace.")+'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:16px">'+tabs.map(([k,n])=>'<button class="'+(learnTab===k?'primary':'secondary')+'" onclick="openLearn(\''+k+'\')">'+n+'</button>').join('')+'</div>';
 if(learnTab==="anatomy")return out+'<div class="card"><span class="tag">TOOTH MORPHOLOGY</span><h2 style="margin:10px 0">Tooth cross-section</h2><div class="diagram">'+diagram+'</div><p class="muted small" style="margin-top:10px">Schematic of a single-rooted tooth. Structures are simplified.</p></div><div class="stack" style="margin-top:12px">'+ANATOMY.map(([n,d])=>'<div class="card"><h3>'+n+'</h3><div class="muted">'+d+'</div></div>').join('')+'</div>';
 if(learnTab==="cards"){
  let list=QUESTIONS.map((q,i)=>({q,i})).filter(x=>SUBJECTS[x.q[0]].year===state.year);
  cardIndex%=list.length;let item=list[cardIndex],q=item.q;
  return out+'<div class="card flash" onclick="flipped=!flipped;render()" role="button" tabindex="0" onkeydown="if(event.key===\'Enter\'){flipped=!flipped;render()}"><span class="tag">'+esc(SUBJECTS[q[0]].name)+'</span><h2>'+esc(flipped?q[6]:q[1])+'</h2><span class="muted">Tap to '+(flipped?'see question':'reveal answer')+'</span></div><div class="sectionHead"><button class="secondary" onclick="nextCard(-1)">← Previous</button><span class="muted">'+(cardIndex+1)+' / '+list.length+'</span><button class="primary" onclick="markCard('+item.i+')">Reviewed</button></div><button class="secondary" onclick="nextCard(1)">Next card →</button>';
 }
 if(learnTab==="notes")return out+'<div class="stack">'+subjects().map(s=>'<div class="card"><span class="tag">BDS YEAR '+s.year+'</span><h2 style="margin:8px 0">'+esc(s.name)+'</h2><p class="muted">'+esc(s.summary)+'</p><strong class="small">Revision focus</strong><p class="muted" style="margin:4px 0">'+esc(s.focus)+'</p></div>').join('')+'</div>';
 if(learnTab==="syllabus")return out+'<div class="stack">'+SYLLABUS.map(y=>'<div class="card"><span class="tag">'+(y.year===5?'INTERNSHIP':'BDS YEAR '+y.year)+'</span><h2 style="margin:9px 0 13px">'+(y.year===5?'Compulsory Rotatory Internship':'Professional Year '+y.year)+'</h2><div class="stack">'+y.subjects.map(x=>'<div class="row"><span>'+esc(x)+'</span><span class="muted">›</span></div>').join('')+'</div></div>').join('')+'<p class="muted small">This is a study-planning map based on published Indian BDS regulations. Confirm paper names and sequencing with your university.</p></div>';
 if(learnTab==="coach")return coachPage(out);
 let c=CASES[caseIndex%CASES.length];return out+'<div class="card stack"><span class="tag">CASE '+(caseIndex+1)+' / '+CASES.length+'</span><h2>'+esc(c.title)+'</h2><p>'+esc(c.story)+'</p><strong>'+esc(c.q)+'</strong>'+c.options.map((o,i)=>'<button class="option '+(caseAnswer!==null?(i===c.answer?'good':i===caseAnswer?'bad':''):'')+'" '+(caseAnswer!==null?'disabled':'')+' onclick="answerCase('+i+')">'+esc(o)+'</button>').join('')+(caseAnswer!==null?'<p class="muted">'+esc(c.why)+'</p><button class="primary" onclick="nextCase()">Next case →</button>':'')+'</div>';
}
function coachPage(out){let q=window.dentalCoachPrompt||"";return out+'<div class="card stack"><span class="tag">AI STUDY COACH</span><h2>Ask your study coach</h2><p class="muted">Get a revision plan, viva prompts or a simple explanation. The offline demo gives starter guidance. Connect a secure AI backend later for live answers.</p><form onsubmit="coachAsk(event)"><label class="field">Your question<textarea name="q" rows="4" placeholder="Example: Make a 2-hour viva plan for dental anatomy">'+esc(q)+'</textarea></label><button class="primary" type="submit">Generate guidance →</button></form>'+(q?'<div class="card" style="background:var(--mint)"><strong>Study coach</strong><p class="muted" style="margin:8px 0 0">Start with a 25-minute recall block, draw the relevant diagram from memory, answer five MCQs, then finish with a 10-minute spaced-recall review. Add the block to your timetable so it becomes actionable.</p></div>':'')+'</div><div class="card" style="margin-top:12px"><strong>Secure connection plan</strong><p class="muted" style="margin:7px 0 0">For live AI, add a small authenticated backend that stores the provider key server-side. Never place an AI key inside the Android app.</p></div>'}
function coachAsk(e){e.preventDefault();window.dentalCoachPrompt=new FormData(e.target).get('q');render()}
function nextCard(d){let n=QUESTIONS.filter(q=>SUBJECTS[q[0]].year===state.year).length;cardIndex=(cardIndex+d+n)%n;flipped=false;render()}
function markCard(i){if(!state.cards.includes(i))state.cards.push(i);save();nextCard(1)}
function answerCase(i){if(caseAnswer!==null)return;caseAnswer=i;state.cases.push({index:caseIndex,correct:i===CASES[caseIndex].answer,date:dateKey()});save();render()}
function nextCase(){caseIndex=(caseIndex+1)%CASES.length;caseAnswer=null;render()}
function startQuiz(){
 quizSet=QUESTIONS.map((q,i)=>i).filter(i=>SUBJECTS[QUESTIONS[i][0]].year===state.year);
 quizIndex=0;answer=null;
}
function quizPage(){
 if(!quizSet.length)startQuiz();
 let out=head("EXAM PRACTICE","BDS question bank","Practice year-wise MCQs with instant explanations.");
 if(quizIndex>=quizSet.length)return out+'<div class="card"><h2>Practice complete</h2><p class="muted">Your answers have been saved to progress.</p><button class="primary" onclick="startQuiz();render()">Practice again</button></div>';
 let q=QUESTIONS[quizSet[quizIndex]],correct=q[7],opts=q.slice(2,6);
 return out+'<div class="card stack"><div class="row"><span class="tag">'+esc(SUBJECTS[q[0]].name)+'</span><span class="muted">Q '+(quizIndex+1)+' / '+quizSet.length+'</span></div><div class="track"><div class="fill" style="width:'+Math.round(quizIndex/quizSet.length*100)+'%"></div></div><h2>'+esc(q[1])+'</h2>'+opts.map((o,i)=>'<button class="option '+(answer!==null?(i===correct?'good':i===answer?'bad':''):'')+'" '+(answer!==null?'disabled':'')+' onclick="answerQuiz('+i+')">'+String.fromCharCode(65+i)+'. '+esc(o)+'</button>').join('')+(answer!==null?'<div class="card"><strong>'+(answer===correct?'Correct':'Review this answer')+'</strong><p class="muted" style="margin:6px 0 0">'+esc(q[6])+'</p></div><button class="primary" onclick="nextQuiz()">Next question →</button>':'')+'</div>';
}
function answerQuiz(i){if(answer!==null)return;answer=i;let id=quizSet[quizIndex],q=QUESTIONS[id];state.attempts.push({id,correct:i===q[7],date:dateKey()});save();render()}
function nextQuiz(){quizIndex++;answer=null;render()}
function statsPage(){
 let attempts=state.attempts,correct=attempts.filter(x=>x.correct).length,accuracy=attempts.length?Math.round(correct/attempts.length*100):0;
 let groups=SUBJECTS.map((s,i)=>({...s,i,a:attempts.filter(x=>QUESTIONS[x.id]?.[0]===i)})).filter(s=>s.a.length);
 return head("LEARNING RECORD","Your progress","Progress is saved on this device.")+
 '<div class="grid">'+[['Questions tried',attempts.length],['Accuracy',accuracy+'%'],['Cards reviewed',state.cards.length],['Cases tried',state.cases.length]].map(([n,v])=>'<div class="card"><div class="muted">'+n+'</div><h2>'+v+'</h2></div>').join('')+'</div>'+
 '<div class="sectionHead"><h2>Subject performance</h2></div><div class="stack">'+(groups.length?groups.map(s=>{let p=Math.round(s.a.filter(x=>x.correct).length/s.a.length*100);return '<div class="card"><div class="row"><strong>'+esc(s.name)+'</strong><span class="tag">'+p+'%</span></div><div class="track" style="margin:10px 0"><div class="fill" style="width:'+p+'%"></div></div><div class="muted">'+s.a.length+' answers</div></div>'}).join(''):'<div class="card empty">Answer practice questions to see subject results.</div>')+'</div>'+
 '<div class="sectionHead"><h2>Study days</h2></div><div class="stack">'+(Object.entries(state.plans).filter(([d,a])=>a.length).sort(([a],[b])=>b.localeCompare(a)).map(([d,a])=>'<button class="card listButton" onclick="day=\''+esc(d)+'\';go(\'plan\')"><strong>'+esc(d)+'</strong><span class="muted">'+completed(a)+' min done →</span></button>').join('')||'<div class="card empty">Your planned study days will appear here.</div>')+'</div>';
}
const oldSetYear=setYear;
setYear=function(y){quizSet=[];quizIndex=0;answer=null;flipped=false;oldSetYear(y)};
function backToHome(){if(document.getElementById("overlay").innerHTML){closeModal();return true}if(page!=="home"){go("home");return true}return false}
render();

let chat=[], draft="", attachment="", scanning=false, waiting=false, serial=0, viva=null, cursor=0;
let account=window.Study?.account()||"", authBusy=false;
let online=!!(account||window.Study?.host());
function startLogin(saved){
 if(authBusy||waiting)return;
 authBusy=true;closeModal();window.Study?.signIn(!!saved);render()
}
function leaveAccount(){
 if(authBusy||waiting)return;
 authBusy=true;closeModal();resetAgent();window.Study?.signOut();render()
}
function loginInfo(){
 const known=window.Study?.returning();
 modal(`<h2>Use your ChatGPT plan</h2>
 <p>Sign in through your browser. Eligible ChatGPT plans can cover study questions, photos and timetable requests. You choose whether to allow plan use.</p>
 <p class="muted">Dental Study receives sign-in information including your email. It cannot read your other ChatGPT chats. Use only study material without patient details.</p>
 <div class="actions"><button class="primary" onclick="startLogin(${!!known})">Continue with ChatGPT</button>
 ${known?'<button class="secondary" onclick="startLogin(false)">Another account</button>':''}
 <button class="secondary" onclick="closeModal()">Cancel</button></div>`)
}
function accountBar(){
 if(authBusy)return '<div class="row"><span class="small">Waiting for ChatGPT…</span><button class="iconbtn" onclick="window.Study?.cancelLogin()">Cancel</button></div>';
 if(account)return '<div class="row"><span class="tag">Using ChatGPT plan</span><button class="mode" onclick="window.Study?.usage()">Manage usage</button></div>';
 return online?'':'<button class="login" onclick="loginInfo()">Continue with ChatGPT</button>'
}
const shortcuts=["Compare enamel and dentine","Test me viva style","Plan my study"];
function resetAgent(){
 chat=[];draft="";waiting=false;serial++;viva=null;cursor=0;removePhoto(false);
 window.Study?.stopReading();
}
function removePhoto(update=true){
 attachment="";scanning=false;window.Study?.clearPhoto();if(update)render()
}
function scrollChat(){let log=document.getElementById("log");if(log)log.scrollTop=log.scrollHeight}
function quickAsk(i){
 if(i===2){planWithAgent(dateKey());return}
 draft=shortcuts[i];sendQuestion()
}
function studyEvent(kind,text){
 if(kind==="account"){
   authBusy=false;
   const next=window.Study?.account()||"";
   if(account!==next){chat=[];serial++;waiting=false;viva=null}
   account=next;online=!!(next||window.Study?.host());render();
   if(text==="welcome")modal('<h2>ChatGPT connected</h2><p>Eligible requests use your ChatGPT plan or credits. Review usage and manage access in ChatGPT settings.</p><button class="primary" onclick="closeModal()">Got it</button>');
   else if(text!=="connected"&&text!=="signedOut")alert(text);
   return
 }
 if(kind==="voice"||kind==="scan"){
  scanning=false;
  if(!text.trim()){alert("No clear text found. Try a closer, well-lit photo.");render();return}
  draft=(draft+" "+text).trim().slice(0,1800)
 }else if(kind==="photo"){attachment=text;scanning=false}
 else if(kind==="reply"+serial||kind==="error"+serial){
   waiting=false;
   let error=kind.startsWith("error");
   if(error)draft=chat[chat.length-1].text;
   else removePhoto(false);
   chat.push({role:"assistant",text,source:error?"Connection":account?"ChatGPT":"OpenAI",error})
 }else return;
 if(page==="agent")render()
}
function agentPage(){
 const host=window.Study?.host()||"";
 return `<section class="agentPage">
 <div class="row"><h2>Study Agent</h2><button class="iconbtn" onclick="resetAgent();render()">Clear</button></div>
 <div class="row"><button class="mode" onclick="settingsDialog()">${account?'My ChatGPT':online?'OpenAI · '+esc(host):'Offline study notes'} · Settings</button><button class="sos" onclick="go('urgent')">Emergency</button></div>
 ${accountBar()}
 <div id="log" role="log" aria-live="polite">
 ${chat.length?chat.map((m,i)=>`<div class="bubble ${m.role}">${m.role==="assistant"?`<div class="row"><b>${esc(m.source)}</b><button aria-label="Read answer" onclick="window.Study?.read(chat[${i}].text)">${icon("audio")}</button></div>`:''}<div>${esc(m.text)}</div>${m.photo?'<small>Photo included</small>':''}${m.role==='assistant'&&parseStudyPlan(m.text)?`<button class="secondary" onclick="pastePlan(${i})">Review timetable</button>`:''}</div>`).join(""):`
 <div class="welcome"><div class="orb">${icon("agent")}</div>
 <h2>What are you revising?</h2><p>${online?'Ask a follow-up or attach a study diagram. Check AI answers against your textbook.':'Search BDS notes, scan a printed question or practise a viva. ChatGPT opens separately.'}</p></div>
 <div class="suggestions">${shortcuts.map((s,i)=>`<button onclick="quickAsk(${i})">${esc(s)}</button>`).join('')}</div>`}
 ${waiting?'<div class="bubble assistant">Waiting for the tutor…</div>':''}
 </div>
 ${viva!==null&&!online?'<div class="actions"><button class="secondary" onclick="draft=\'Reveal answer\';sendQuestion()">Reveal answer</button><button class="secondary" onclick="quickAsk(1)">Next viva</button></div>':''}
 <form class="composer" onsubmit="event.preventDefault();sendQuestion()">
 ${attachment?`<div class="row attachment"><img alt="Study question preview" src="data:image/jpeg;base64,${attachment}"><button type="button" class="secondary" onclick="scanning=true;render();window.Study?.scan()" ${scanning||waiting?'disabled':''}>${scanning?'Reading…':'Read text'}</button><button type="button" class="iconbtn" onclick="removePhoto()" ${waiting?'disabled':''}>Remove</button></div>`:''}
 <textarea id="ask" rows="2" aria-label="Study question" maxlength="1800" placeholder="Ask a question…" oninput="draft=this.value" ${waiting?'disabled':''}>${esc(draft)}</textarea>
 <div class="row"><div class="inputs">${[['camera','Camera'],['gallery','Photos'],['mic','Voice']].map(([i,n])=>`<button type="button" aria-label="${n}" onclick="window.Study?.input('${i==='mic'?'voice':i}')" ${waiting?'disabled':''}>${icon(i)}${n}</button>`).join('')}</div>
 <button class="primary" ${waiting||scanning?'disabled':''}>${online?'Send':'Ask'} ↑</button></div></form>
 <div class="row"><button class="mode" onclick="handoff()">Open in ChatGPT ↗</button><button class="mode" onclick="window.Study?.stopReading()">Stop audio</button></div>
 <small class="disclosure">Study only. No patient data or clinical images. ${online?'Send shares your year, recent chat and attached study photo with OpenAI through your selected connection.':'Photo text is read on this device. Voice uses your phone’s speech service.'}</small></section>`;
}
function handoff(){
 const question=draft.trim()||[...chat].reverse().find(m=>m.role==="user")?.text||"Give me a five-question viva, one question at a time.";
 const prompt=question.startsWith("Make a BDS timetable")?question:"Tutor an Indian BDS Year "+state.year+" student. Explain the following study question in steps, flag uncertainty, and end with one recall question. No patient-specific advice.\n"+question;
 modal(`<h2>Continue in ChatGPT</h2><p class="muted">Share this question${attachment?' and the study photo':''} with the ChatGPT app. If unavailable, the text will be copied and ChatGPT will open in your browser. Attach the image manually there.</p>
 <blockquote>${esc(question)}</blockquote><p class="small">Remove patient details before sharing.</p><div class="actions"><button id="continueChat" class="primary">Continue</button><button class="secondary" onclick="closeModal()">Cancel</button></div>`);
 document.getElementById("continueChat").onclick=()=>{closeModal();window.Study?.chatGPT(prompt,!!attachment)}
}
function settingsDialog(){
 if(account){
   modal(`<h2>My ChatGPT</h2><p class="muted">${esc(account)}</p><p>Using ChatGPT plan. Manage app permissions and limits in ChatGPT settings. Sign out before switching students on this phone.</p>
   <div class="actions"><button class="primary" onclick="window.Study?.usage()">Manage usage</button>
   <button class="secondary" onclick="leaveAccount()" ${waiting?'disabled':''}>Sign out</button>
   <button class="secondary" onclick="closeModal()">Close</button></div>`);return
 }
 modal(`<h2>Agent settings</h2>${accountBar()}<p class="muted">Offline notes work without setup. For live replies, use a trusted Dental Study server and a student access code. Never enter an OpenAI API key.</p>
 <form class="stack" onsubmit="connectTutor(event)"><label class="field">Tutor server<input name="host" type="url" placeholder="https://study.example.org" value="${esc(window.Study?.host()||'')}" required></label>
 <label class="field">Student access code<input type="password" name="code" autocomplete="off" required></label>
 <div class="actions"><button class="primary">Connect</button><button type="button" class="secondary" onclick="closeModal()">Cancel</button>
 ${online?'<button type="button" class="secondary" onclick="connectTutor()">Disconnect</button>':''}</div></form>`)
}
function connectTutor(e){
 e?.preventDefault();
 const data=e&&new FormData(e.target);
 if(!window.Study?.connect(data?data.get('host').trim():"",data?data.get('code').trim():"")){
   alert("Check the HTTPS address and the access code supplied by your tutor.");return
 }
 online=!!data;resetAgent();closeModal();render()
}
function sendQuestion(){
 if(waiting||scanning||authBusy)return;
 const text=draft.trim()||(attachment&&online?"Explain this study question step by step.":"");
 if(!online&&text.startsWith("Make a BDS timetable")){handoff();return}
 if(!text){alert(attachment?"Tap Read text to scan the question or open it in ChatGPT.":"Enter a question or tap Voice.");return}
 chat.push({role:"user",text,photo:online&&!!attachment});
 draft="";
 if(/(can't breathe|cannot breathe|difficulty (breathing|swallowing)|trouble (breathing|swallowing)|heavy bleeding|unconscious|unresponsive|knocked.out tooth|emergency|severe swelling)/i.test(text)){
  chat.push({role:"assistant",text:"For a real emergency call 112 in India immediately and alert your supervisor. Do not wait for chat.",source:"Safety"});
  go("urgent");return
 }
 if(online){
   waiting=true;
   const messages=chat.filter(m=>!m.error).slice(-7).map(m=>({role:m.role,content:m.text.slice(0,3000)}));
   window.Study.ask(++serial,JSON.stringify(messages),state.year,!!attachment,!!account);
 }else chat.push({role:"assistant",text:localAnswer(text),source:"Offline revision"});
 chat=chat.slice(-24);render()
}
function localAnswer(raw){
 const q=raw.toLowerCase().replace(/dentin\b/g,"dentine").replace(/[^a-z0-9 ]/g," ").trim();
 if(/\b(viva|quiz|test me|next question)\b/.test(q)){
   const set=QUESTIONS.filter(yearQuestion);
   viva=set[cursor++%set.length];return viva[1]+"\n\nSay your answer or type it here, then compare with the model answer.";
 }
 if(viva){let item=viva;viva=null;return "Model answer · "+item[item[7]+2]+"\n"+item[6]+"\n\nTry another by typing “viva”."}
 if(/\b(plan|timetable|study time|schedule)\b/.test(q)){
   const a=state.plans[dateKey()]||[], left=Math.max(0,state.target-completed(a));
   return left?"You have "+left+" study minutes left today. Spend "+Math.ceil(left*.5)+" minutes on recall, "+Math.floor(left*.3)+" on questions and "+(left-Math.ceil(left*.5)-Math.floor(left*.3))+" reviewing errors. Take breaks between blocks. Start with "+(a.find(s=>s.type==="Study"&&!s.done)?.name||subjects()[0].name)+".":"Daily goal reached. Revisit your missed questions in Exam sprint.";
 }
 if(/\b(dose|prescribe|patient|pain|swelling|bleeding|diagnos\w*)\b/.test(q))return "I can help with revision only. Ask a supervising clinician about a real case. For urgent warning signs, open Emergency.";
 let terms=[
 [/\benamel\b/,"Enamel covers the anatomical crown. It is highly mineralised and protects the underlying dentine."],
 [/\bdentine\b/,"Dentine forms most of a tooth. Its tubules extend outwards from the pulp. It lies beneath enamel in the crown and cementum in the root."],
 [/\bpulp\b/,"Pulp is living connective tissue with vessels and nerves. It occupies the chamber and root canals."],
 [/\bcementum\b/,"Cementum covers the anatomical root. Periodontal ligament fibres attach it to the socket."],
 [/\b(periodontium|ligament|pdl)\b/,revision[12]],
 [/\b(decay|caries|plaque|biofilm)\b/,revision[6]],
 [/\b(primary|permanent|deciduous|dentition)\b/,"A complete primary dentition has 20 teeth. A full permanent dentition has 32 including third molars. "+revision[18]],
 [/\b(denture|retention|stability|support)\b/,revision[11]],
 [/\b(overjet|overbite)\b/,revision[13]],
 [/\b(trigeminal|v1|v2|v3)\b/,revision[1]],
 [/\b(incidence|prevalence)\b/,revision[9]],
 [/\b(pharmacokinetics|pharmacodynamics)\b/,revision[7]],
 [/\b(wound|healing|haemostasis)\b/,revision[15]]
 ];
 const exact=QUESTIONS.find(item=>q.includes(item[1].toLowerCase().replace(/dentin\b/g,"dentine").replace(/[^a-z0-9 ]/g," ").trim()));
 if(exact)return exact[exact[7]+2]+". "+exact[6];
 const hits=terms.filter(([pattern])=>pattern.test(q)).map(t=>t[1]);
 if(hits.length)return hits.slice(0,4).join("\n\n");
 let i=SUBJECTS.findIndex(s=>q.includes(s.name.toLowerCase()));
 if(i>=0)return SUBJECTS[i].summary+"\n\n"+revision[i];
 return "I couldn’t match this to an offline note. Try a subject name, “compare enamel and dentine” or “viva”. For a broader explanation, open this question in ChatGPT.";
}
function planWithAgent(date){
 if(waiting||authBusy){alert('Finish the current request first.');return}
 day=date;
 const blocks=state.plans[date]||[];
 const left=Math.max(0,state.target-completed(blocks));
 const busy=blocks.map(b=>b.time+' for '+b.minutes+' minutes').join(', ');
 const prompt="Make a BDS timetable for Year "+state.year+" on "+date+". Plan "+
   (left||state.target)+" study minutes plus 10-minute breaks, using a 24-hour clock. Subjects: "+
   subjects().map(s=>s.name).join(', ')+". "+(busy?"Avoid these occupied times: "+busy+". ":"")+
   "Use recall, viva and MCQ practice. Only output lines in this format, no heading or markdown: HH:MM | minutes as digits | subject and task. For breaks use the name Break. No overlaps, end before midnight.";
 modal(`<h2>Plan with ChatGPT</h2><p class="muted">Edit the request and add your start time or exam topics. Existing block names and your profile stay private. You can review the timetable before saving it.</p>
 <textarea class="planPaste" id="planPrompt" rows="8" maxlength="1700">${esc(prompt)}</textarea>
 <div class="actions"><button class="primary" id="preparePlan">Review in Agent</button><button class="secondary" onclick="closeModal()">Cancel</button></div>`);
 document.getElementById('preparePlan').onclick=()=>{
   const text=document.getElementById('planPrompt').value.trim();
   if(!text)return;
   resetAgent();draft=text;go('agent');
 }
}
function parseStudyPlan(text){
 let rows=[],end=0;
 for(let line of text.trim().split(/\r?\n/)){
   if(!line.trim())continue;
   const match=line.trim().match(/^([01]\d|2[0-3]):([0-5]\d)\s*\|\s*(\d{1,3})\s*\|\s*([^|<>]{1,60})$/);
   if(!match)return null;
   const [,h,m,minutes,label]=match, start=60*Number(h)+Number(m),name=label.trim();
   if(!name||start<end||+minutes<5||+minutes>720||start+(+minutes)>1440||rows.length>=24)return null;
   end=start+Number(minutes);
   rows.push({name,time:h+':'+m,minutes:+minutes,type:/^break$/i.test(name)?'Break':'Study',done:false})
 }
 return rows.some(r=>r.type==='Study')?rows:null
}
function pastePlan(i){
 modal(`<h2>Review timetable</h2><label class="field">Date<input type="date" id="importDay" value="${esc(day)}"></label>
 <p class="muted">One block per line, in time order. Use the word Break for a rest. Existing blocks will be kept.</p>
 <textarea class="planPaste" id="importText" rows="6" maxlength="3000" placeholder="09:00 | 45 | Dental anatomy&#10;09:45 | 10 | Break">${esc(i===undefined?'':chat[i].text)}</textarea>
 <div class="actions"><button class="primary" onclick="importPlan()">Add to timetable</button><button class="secondary" onclick="closeModal()">Cancel</button></div>`)
}
function importPlan(){
 const date=document.getElementById('importDay').value;
 const rows=parseStudyPlan(document.getElementById('importText').value);
 if(!date||!rows){alert('Check the date and format. Use HH:MM | minutes | topic. Blocks must be in order and cannot overlap.');return}
 const all=[...(state.plans[date]||[]),...rows].sort((a,b)=>a.time.localeCompare(b.time));
 let end=0;
 for(const row of all){
   const [h,m]=row.time.split(':').map(Number),start=h*60+m;
   if(start<end){alert('An existing block overlaps. Edit the times and try again.');return}
   end=start+row.minutes
 }
 state.plans[date]=all;day=date;save();go('plan')
}

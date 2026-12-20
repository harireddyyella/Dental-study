// Each ID corresponds to one syllabus row, in order. Never infer a subject from its first word.
const subjectIds = {
  1:[1,2,3,0,4,11,17], 2:[5,6,7,4,17,11,8],
  3:[14,15,8,17,16,13,18,12,11], 4:[11,17,10,16,13,18,12,9],
  5:[null,10,16,12,11,17,18,9]
};
const revision = [
  "Sketch the crown, neck and root. Label enamel, dentine, pulp and cementum. Compare the cusp pattern of a canine with a molar.",
  "Draw the three divisions of cranial nerve V. V1 is ophthalmic, V2 maxillary and V3 mandibular. Mark the sensory territories on a face diagram.",
  "Trace a nerve action potential through depolarisation, repolarisation and recovery. Explain how a negative feedback loop limits a change.",
  "Compare an enzyme with its substrate. Explain how lowering activation energy changes reaction rate, then draw an enzyme activity curve against pH.",
  "Compare elastic recovery, working time and setting time. Describe why an impression records a negative shape while a cast is a positive reproduction.",
  "Contrast acute and chronic inflammation by onset and typical cell types. Relate redness and warmth to increased blood flow.",
  "A dental biofilm is an organised community in a matrix. Plaque bacteria can metabolise sugars and produce acids that remove mineral from enamel.",
  "Trace absorption, distribution, metabolism and excretion. Contrast pharmacokinetics with pharmacodynamics, which describes a drug’s effects on the body.",
  "Describe a lesion without guessing its cause. Include location, size, colour, border, surface, duration and change over time.",
  "Use a defined population and time. Point prevalence counts existing cases at a point in time. Incidence concerns new cases arising over time.",
  "Organise a history by onset, location, duration, character and associated symptoms. Contrast radiolucent (darker) and radiopaque (lighter) areas on a conventional image.",
  "Support resists movement towards the tissues. Retention resists removal along the path of insertion. Stability resists lateral or rotational movement.",
  "Identify gingiva, periodontal ligament, root cementum and alveolar bone. Trace how ligament fibres connect root cementum to the socket wall.",
  "Distinguish horizontal incisor overlap (overjet) from vertical overlap (overbite). Sketch the upper and lower first permanent molar relationship.",
  "Structure your viva answer around the presenting complaint, history, medicines, allergies and relevant systemic conditions. Explain why each is recorded.",
  "Order the overlapping stages of wound healing. Haemostasis controls bleeding, inflammation clears debris, proliferation builds new tissue and remodelling reorganises it.",
  "Identify the body, angle, ramus and condyle on a mandible sketch. Locate the mandibular canal and relate it to the inferior alveolar nerve.",
  "Trace the pulp chamber in the crown into the root canal and towards the apical foramen. Contrast the vascular pulp with mineralised dentine.",
  "A typical primary quadrant contains two incisors, one canine and two molars. Permanent premolars replace primary molars. Permanent molars erupt behind them."
];
QUESTIONS.push(
 [0,"Which tissue forms the bulk of a tooth?","Bone","Cementum","Dentine","Enamel","Dentine lies beneath the enamel and cementum and surrounds the pulp.",2],
 [0,"Which cells form dentine?","Osteocytes","Ameloblasts","Fibroblasts","Odontoblasts","Odontoblasts line the outer surface of the pulp and deposit dentine.",3],
 [1,"Which division of the trigeminal nerve is mandibular?","V1","V2","V3","VII","V3 is mandibular. V1 is ophthalmic and V2 is maxillary.",2],
 [2,"Which mechanism tends to oppose a change from a regulated level?","Amplification","Positive feedback","Diffusion","Negative feedback","Negative feedback reduces deviation from the regulated level.",3],
 [3,"How does an enzyme speed a reaction?","Raises temperature","Lowers activation energy","Changes the final equilibrium","Creates new energy","An enzyme lowers the activation energy of the reaction pathway.",1],
 [4,"What does a dental impression record?","A negative reproduction","A positive cast","A radiograph","A bite force value","The impression is a negative form from which a positive cast can be made.",0],
 [5,"Which change contributes to warmth and redness in acute inflammation?","Fibrosis","Reduced blood flow","Vasodilatation","Calcification","Local vasodilatation increases blood flow.",2],
 [6,"How can plaque bacteria contribute to caries?","By forming enamel","By forming bone","By removing dentinal tubules","By producing acids from sugars","Repeated acid exposure favours mineral loss from enamel.",3],
 [7,"What describes a drug’s effects on the body?","Pharmacodynamics","Excretion","Absorption","Pharmacokinetics","Pharmacodynamics studies drug effects and mechanisms of action.",0],
 [8,"Which is an observation rather than a diagnosis?","Candidiasis","Carcinoma","A 5 mm red patch","Fibroma","A measured size and colour describe what was observed.",2],
 [9,"In a survey, 15 out of 60 students have a finding. What is its prevalence?","4%","15%","40%","25%","Divide 15 by 60 and multiply by 100 to get 25%.",3],
 [10,"On a conventional dental radiograph, a radiolucent area looks…","Darker","Lighter","Always white","Always metallic","More X-rays reach the detector, producing a relatively darker area.",0],
 [11,"What resists denture movement towards the supporting tissues?","Retention","Stability","Support","Polish","Support resists movement towards the tissues.",2],
 [12,"Which tissue lines the tooth socket and receives ligament fibres?","Pulp","Alveolar bone","Enamel","Dentine","Periodontal ligament fibres link the socket wall to cementum.",1],
 [13,"What is horizontal overlap of the incisors called?","Overbite","Crossbite","Open bite","Overjet","Overjet refers to horizontal overlap. Overbite refers to vertical overlap.",3],
 [14,"Which history item directly records a past reaction to a medicine?","Diet","Occupation","Drug allergy history","Family structure","Allergy history documents the suspected medicine and the reaction.",2],
 [15,"Which healing phase reorganises the collagen matrix later in repair?","Haemostasis","Remodelling","Inflammation","Clotting","Remodelling changes the organisation of healing tissue over time.",1],
 [16,"Which part of the mandible articulates with the temporal bone?","Coronoid process","Chin","Angle","Condyle","The mandibular condyle participates in the temporomandibular joint.",3],
 [17,"Which opening connects the root canal to tissues near the root tip?","Apical foramen","Incisal edge","Central fissure","Contact area","The apical foramen allows nerves and blood vessels to communicate with the pulp.",0],
 [18,"Which teeth replace the primary molars?","Permanent molars","Canines","Premolars","Central incisors","Permanent premolars succeed primary molars.",2]
);
CASES.push(
 {title:"An urgent injury",subject:18,story:"A child has lost a tooth after a fall. The parent is sure it was a baby tooth.",q:"What is the priority?",options:["Replant the baby tooth","Get urgent dental care and do not replant it","Wait until the next check-up"],answer:1,why:"Do not put a primary tooth back. Arrange urgent assessment for associated injury."},
 {title:"Recognise a red flag",subject:16,story:"A person with facial swelling now has difficulty breathing.",q:"Which action takes priority?",options:["Take a photo","Continue a routine history","Activate emergency help immediately"],answer:2,why:"Breathing difficulty is an emergency. Call 112 in India and alert the clinical team immediately."},
 {title:"A changing survey",subject:9,story:"A study follows a group over a year and counts only new cases.",q:"Which measure does this describe?",options:["Incidence","Point prevalence","Median age"],answer:0,why:"Incidence concerns new cases over time. Prevalence includes existing cases."}
);
function quickTools(){
 return '<div class="tools"><button onclick="go(\'exam\')">'+icon("timer")+'Exam sprint</button><button class="urgent" onclick="go(\'urgent\')">'+icon("emergency")+'Emergency</button></div>';
}
function agentLink(){
 return '<button class="agentLink" onclick="go(\'agent\')"><span class="tileIcon">'+icon("agent")+'</span><span><strong>Study Agent</strong><small>Ask, dictate or scan a question</small></span>'+icon('camera')+'</button>';
}
function syllabusPage(){
 return SYLLABUS.map(y=>`<section class="card course"><button class="listButton" aria-expanded="${!!syllabusOpen[y.year]}" onclick="toggleSyllabus(${y.year})"><strong>${y.year===5?'Internship':'BDS Year '+y.year}</strong><span>${syllabusOpen[y.year]?'−':'+'}</span></button>${syllabusOpen[y.year]?y.subjects.map((name,j)=>`<button class="subjectRow" onclick="subjectDetail(${y.year},${j})">${esc(name)}<span>›</span></button>`).join(''):''}</section>`).join('')+'<p class="muted">Revision outline. Confirm the exact sequence and exam papers with your university.</p>';
}
function subjectDetail(y,j){
 const id=subjectIds[y][j], name=SYLLABUS[y-1].subjects[j];
 const s=SUBJECTS[id];
 modal(`<span class="tag">${y===5?'INTERNSHIP':'YEAR '+y}</span><h2>${esc(name)}</h2>
 <p>${esc(s?s.summary:'Review posting goals with your supervisor. Record competencies and feedback without patient identifiers.')}</p>
 <p class="muted">${esc(revision[id]||'Prepare a logbook and discuss any incomplete competencies with your department.')}</p>
 <div class="actions"><button class="primary" onclick="planSubject(${y},${j})">Plan a block</button>
 ${s?`<button class="secondary" onclick="practiceSubject(${id})">Practice</button>`:''}
 <button class="secondary" onclick="closeModal()">Close</button></div>`);
}
function planSubject(y,j){day=dateKey();go("plan");slotDialog(-1,SYLLABUS[y-1].subjects[j])}
function practiceSubject(i){quizSet=QUESTIONS.map((q,j)=>j).filter(j=>QUESTIONS[j][0]===i);quizIndex=0;answer=null;go('quiz')}
let sprintMinutes=30, sprintEnd=0, timer=null;
function chooseSprint(minutes){sprintMinutes=minutes;sprintEnd=0;render()}
function startSprint(){sprintEnd=Date.now()+sprintMinutes*60000;render()}
function examPage(){
 let last=new Map(state.attempts.map(a=>[a.id,a.correct]));
 let weak=Array.from(last).filter(([i,ok])=>!ok&&QUESTIONS[i]&&yearQuestion(QUESTIONS[i])).map(([i])=>i);
 let n=sprintMinutes,focus=Math.floor(n*.4),quiz=Math.floor(n*.4);
 clearInterval(timer);
 if(sprintEnd)timer=setInterval(()=>{
   const el=document.getElementById('countdown');
   if(!el){clearInterval(timer);return}
   let seconds=Math.max(0,Math.ceil((sprintEnd-Date.now())/1000));
   el.textContent=seconds?Math.floor(seconds/60)+'m '+String(seconds%60).padStart(2,'0')+'s remaining':'Sprint complete';
   if(!seconds)clearInterval(timer)
 },500);
 return head("LAST-MINUTE REVISION","Exam sprint","Choose your available time and practise the topics you find difficult.")+
 `<div class="card stack"><div class="actions">${[15,30,60].map(t=>`<button class="${t===n?'primary':'secondary'}" onclick="chooseSprint(${t})">${t} min</button>`).join('')}</div>
 <div class="step"><b>${focus} min</b>Recall key facts without notes</div>
 <div class="step"><b>${quiz} min</b>Attempt practice questions</div>
 <div class="step"><b>${n-quiz-focus} min</b>Explain your mistakes aloud</div>
 ${sprintEnd?'<div class="row"><strong id="countdown">Checking time…</strong><button class="secondary" onclick="chooseSprint(sprintMinutes)">Reset</button></div>':'<button class="primary" onclick="startSprint()">Start timer</button>'}</div>
 <div class="sectionHead"><h2>Year ${state.year} practice</h2></div>
 <div class="stack">${weak.length?`<button class="primary" onclick="quizSet=[${weak}];quizIndex=0;answer=null;go('quiz')">Retry ${weak.length} missed questions</button>`:''}
 <button class="card listButton" onclick="openLearn('cards')">Revise flashcards <span>›</span></button>
 ${subjects().map(s=>`<button class="card listButton" onclick="practiceSubject(${s.i})">${esc(s.name)}<span>›</span></button>`).join('')}</div>`;
}
function urgentPage(){
 return `<div class="pagehead"><div class="eyebrow">INDIA · OFFLINE GUIDE</div><h1>Emergency help</h1></div>
 <section class="critical card"><h3>Get emergency help now</h3><p>For trouble breathing or swallowing, severe or spreading mouth or neck swelling, uncontrolled heavy bleeding, major facial injury or collapse, call 112 now. Alert your supervising clinician immediately. Do not wait for a chat reply.</p>
 <button class="primary" onclick="window.Study?.dial()">Open dialler · 112</button>
 <p class="small">Outside India, call the local emergency number.</p></section>
 <section class="card course"><h3>Unresponsive person</h3><p>Check for danger and responsiveness. Call 112. If they are not breathing normally or only gasping, start CPR and use an AED as soon as available. Follow the dispatcher’s directions.</p>
 <h3>Tooth knocked out</h3><p>Get emergency dental care immediately. Hold the crown, avoid touching the root and do not scrub. Never replant a baby tooth. If a permanent tooth cannot be put back safely, keep it in milk and bring it to the dentist. If unsure which type, keep it in milk and seek help now.</p>
 <h3>Severe toothache or suspected abscess</h3><p>Arrange urgent dental assessment. Breathing, speaking or swallowing difficulty, major swelling or eye involvement needs emergency care now.</p>
 <p class="muted small">Follow your institution’s emergency protocol. This guide cannot diagnose a patient. Sources include India’s Ministry of Home Affairs (ERSS), NHS dental emergencies and American Red Cross First Aid Steps.</p></section>
 <button class="secondary" onclick="openLearn('cases')">Practise fictional cases</button>`;
}

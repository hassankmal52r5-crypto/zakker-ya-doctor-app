/* ذاكر يا دكتور (offline). Interface: English. Slides & exam: English. Explanations & tour: Arabic. */
(function(){
"use strict";
var DATA = window.STUDY_DATA || {subjects:[]};
var SUBJECTS = DATA.subjects || [];
var $$ = function(s, r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };
function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function hasAr(s){ return /[\u0600-\u06FF]/.test(s||""); }
function mx(text){
  if(!text) return "";
  return String(text).split("\n").filter(function(l){return l.trim()!=="";}).map(function(l){
    return hasAr(l) ? '<p class="mx-ar">'+esc(l.trim())+'</p>' : '<p class="mx-en">'+esc(l.trim())+'</p>';
  }).join("");
}
function todayStr(){ var d=new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
function $(id){ return document.getElementById(id); }

/* ---------- icons ---------- */
var ICONS = {
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
  book:'<path d="M12 6c-1.5-1.6-3.8-2.4-7-2.2v13.4c3.2-.2 5.5.6 7 2.2 1.5-1.6 3.8-2.4 7-2.2V3.8c-3.2-.2-5.5.6-7 2.2Z"/><path d="M12 6v13.4"/>',
  chart:'<path d="M5 20v-6"/><path d="M10 20V9"/><path d="M15 20v-9"/><path d="M20 20V5"/><path d="M3 20h18"/>',
  user:'<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1.4-3.4 4.2-5 7.5-5s6.1 1.6 7.5 5"/>',
  bell:'<path d="M18 9a6 6 0 1 0-12 0c0 6-2.5 7-2.5 7h17S18 15 18 9Z"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/>',
  moon:'<path d="M20 13.5A8 8 0 1 1 10.5 4a6.5 6.5 0 0 0 9.5 9.5Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  chevD:'<path d="m6 9 6 6 6-6"/>',
  chevL:'<path d="m14 6-6 6 6 6"/>',
  chevR:'<path d="m10 6 6 6-6 6"/>',
  check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  bookmark:'<path d="M7 3h10v18l-5-4-5 4Z"/>',
  clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
  play:'<path d="M8 5.5v13l11-6.5Z"/>',
  pause:'<path d="M9 5v14M15 5v14"/>',
  reset:'<path d="M4.5 9a8 8 0 1 1-.6 5"/><path d="M4 4v5h5"/>',
  target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  leaf:'<path d="M5 19C5 10 11 4.5 20 4c.5 9-5 15-14 15"/><path d="M5 19c3-6 7-9.5 11-11"/>',
  layers:'<path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 13 9 5 9-5"/>',
  refresh:'<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 3v5h-5"/>',
  bulb:'<path d="M9.5 18h5M10.5 21h3"/><path d="M12 3a6 6 0 0 1 3.5 10.9c-.7.5-1 1-1 2.1h-5c0-1.1-.3-1.6-1-2.1A6 6 0 0 1 12 3Z"/>',
  skip:'<path d="m6 6 8 6-8 6Z"/><path d="M17 5v14"/>',
  scan:'<rect x="3.5" y="5" width="17" height="14" rx="3"/><path d="M12 8.5v7M8.5 12h7"/><path d="M7 5V3.5M17 5V3.5M7 20.5V19M17 20.5V19"/>',
  magnet:'<path d="M6 3v8a6 6 0 0 0 12 0V3"/><path d="M6 3h4v5H6ZM14 3h4v5h-4Z"/>',
  pulse:'<path d="M3 12h4l2.5-6 4 12L16 12h5"/>',
  flask:'<path d="M10 3h4"/><path d="M11 3v5.5L5.8 18a2 2 0 0 0 1.8 3h8.8a2 2 0 0 0 1.8-3L13 8.5V3"/><path d="M8 14h8"/>',
  image:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17 5-4 4 3 3-2.5 4 3.5"/>',
  wave:'<path d="M2 12c2.5-5 5.5-5 8 0s5.5 5 8 0 3.5-4 4-2.5"/>',
  atom:'<circle cx="12" cy="12" r="1.4" fill="currentColor"/><ellipse cx="12" cy="12" rx="9" ry="3.8"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)"/>',
  camera:'<path d="M4 8h3l1.8-2.5h6.4L17 8h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13.5" r="3.5"/>',
  route:'<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h.5"/>'
};
function icon(name, cls){
  return '<svg class="'+(cls||"")+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICONS[name]||ICONS.book)+'</svg>';
}

/* ---------- data index ---------- */
var SUBJ = {}, LEC = {}, ALL_LECTURES = [], ALL_Q = [];
SUBJECTS.forEach(function(s){
  SUBJ[s.id]=s;
  (s.lectures||[]).forEach(function(l){
    l.sid=s.id; LEC[l.id]=l; ALL_LECTURES.push(l);
    (l.mcqs||[]).forEach(function(q, i){
      ALL_Q.push({id:s.id+"-"+l.id+"-"+i, sid:s.id, lid:l.id, subjTitle:s.title, lecTitle:l.title,
        q:q.q, options:q.options, answer:q.answer, why:q.why||"", gen:!!q.gen});
    });
  });
});
function subjOf(l){ return SUBJ[l.sid]; }
function qCountForLecture(lid){ var l=LEC[lid]; return l ? (l.mcqs||[]).length : 0; }
function qCountForSubject(sid){ return ALL_Q.filter(function(q){return q.sid===sid;}).length; }

/* ---------- state ---------- */
var KEY = "studyApp.phase1.v1";
var memState = null;
function defaultState(){
  return { v:1, tourSeen:false, night:false, focusMode:true,
    done:{}, lastPos:null, planDate:todayStr(), planDone:{},
    quizStats:{answered:0, correct:0}, mistakes:[], flashKnown:{},
    timerSessions:[], timerPref:{minutes:25, sid:(SUBJECTS[0]||{}).id||"", lid:"", mode:"focus"} };
}
function loadState(){
  try{ var raw=localStorage.getItem(KEY); if(raw){ var s=JSON.parse(raw); var d=defaultState(); for(var k in d){ if(!(k in s)) s[k]=d[k]; } return s; } }
  catch(e){}
  return memState || defaultState();
}
var state = loadState();
function saveState(){
  memState = state;
  try{ localStorage.setItem(KEY, JSON.stringify(state)); }catch(e){}
}
if(state.planDate !== todayStr()){ state.planDate = todayStr(); state.planDone = {}; saveState(); }

/* ---------- derived ---------- */
function lecturesDone(sid){
  var s=SUBJ[sid]; if(!s) return 0;
  return s.lectures.filter(function(l){ return state.done[l.id]; }).length;
}
function subjPct(sid){
  var s=SUBJ[sid]; if(!s || !s.lectures.length) return 0;
  return Math.round(lecturesDone(sid)/s.lectures.length*100);
}
function subjStatus(s){
  var d=lecturesDone(s.id), t=s.lectures.length;
  if(d===0) return "Not started yet";
  if(d===t) return "Subject completed";
  return "Finished "+d+" of "+t+" lectures";
}
function firstIncomplete(){
  for(var i=0;i<ALL_LECTURES.length;i++){ if(!state.done[ALL_LECTURES[i].id]) return ALL_LECTURES[i]; }
  return ALL_LECTURES[0];
}
function planItems(){
  var nx = firstIncomplete();
  var items = [
    {key:"lec-"+(nx?nx.id:""), title:"Continue: "+(nx?nx.title:"—"), sub: nx?subjOf(nx).title:"", action:"lecture", lid:nx?nx.id:""},
    {key:"timer25", title:"Focus session · 25 minutes", sub:"Progress tab timer", action:"progress"},
    {key:"quiz5", title:"Answer 5 recall questions", sub:"Inside the lecture exam", action:"exam"},
    {key:"mistakes", title: state.mistakes.length?("Review "+state.mistakes.length+" saved mistake"+(state.mistakes.length>1?"s":"")):"Review saved mistakes", sub:"From the lecture exam", action:"exam"}
  ];
  return items;
}
function planPct(){
  var items=planItems(); if(!items.length) return 0;
  var done=items.filter(function(it){ return state.planDone[it.key]; }).length;
  return Math.round(done/items.length*100);
}
function planDoneCount(){ return planItems().filter(function(it){ return state.planDone[it.key]; }).length; }
function timerToday(){
  var t=todayStr(); return state.timerSessions.filter(function(s){ return s.date===t; });
}
function flashDeck(sid,lid){
  var deck=[];
  state.mistakes.forEach(function(m){
    if(lid && m.lid!==lid) return;
    if(!lid && sid && m.sid!==sid) return;
    deck.push({id:"mistake-"+m.qid, tag:"From your mistakes", front:m.q, backLines:[m.why||"", "Correct answer:", m.correctText||""].filter(Boolean).join("\n")});
  });
  ALL_LECTURES.forEach(function(l){
    if(lid && l.id!==lid) return;
    if(!lid && sid && l.sid!==sid) return;
    (l.flashcards||[]).forEach(function(c, i){
      deck.push({id:l.id+"-fc"+i, tag:subjOf(l).title, front:c.front, backLines:c.back});
    });
  });
  return deck;
}
function flashDue(sid,lid){
  return flashDeck(sid,lid).filter(function(c){ return !state.flashKnown[c.id]; }).length;
}
function mistakesList(sid,lid){
  if(lid) return state.mistakes.filter(function(m){ return m.lid===lid; });
  if(sid) return state.mistakes.filter(function(m){ return m.sid===sid; });
  return state.mistakes;
}
function subjMistakeCount(sid){ return mistakesList(sid,"").length; }

/* ---------- small UI helpers ---------- */
function toast(msg){
  var t=$("toast"); if(!t) return;
  t.innerHTML = esc(msg); t.classList.remove("hidden");
  clearTimeout(t._h); t._h=setTimeout(function(){ t.classList.add("hidden"); }, 2600);
}
function ringSVG(pct, size, stroke, fg, track){
  var r=(size-stroke)/2, c=2*Math.PI*r, off=c*(1-Math.max(0,Math.min(100,pct))/100);
  return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'">'
    +'<circle cx="'+(size/2)+'" cy="'+(size/2)+'" r="'+r+'" fill="none" stroke="'+track+'" stroke-width="'+stroke+'"/>'
    +'<circle cx="'+(size/2)+'" cy="'+(size/2)+'" r="'+r+'" fill="none" stroke="'+fg+'" stroke-width="'+stroke+'" stroke-linecap="round" stroke-dasharray="'+c.toFixed(1)+'" stroke-dashoffset="'+off.toFixed(1)+'"/></svg>';
}
function subjectCard(s){
  var pct=subjPct(s.id);
  return '<button type="button" class="subject-card" data-action="open-subject" data-sid="'+esc(s.id)+'">'
    +'<span class="subj-icon '+esc(s.color||"green")+'">'+icon(s.icon||"book")+'</span>'
    +'<span class="meta"><h3>'+esc(s.title)+'</h3>'
    +'<span class="small muted">'+esc(subjStatus(s))+'</span>'
    +'<span class="bar'+(s.color==="gold"?" gold":"")+'"><i style="width:'+pct+'%"></i></span></span>'
    +'<span class="small" style="font-weight:800">'+pct+'%</span>'
    +'<span class="chev">'+icon("chevR")+'</span></button>';
}
function topbarHome(){
  return '<div class="topbar"><div class="avatar">G</div>'
    +'<div class="titles"><h1 lang="ar">ذاكر يا دكتور</h1><p>Welcome back — ready to continue today\'s plan?</p></div>'
    +'<button type="button" class="icon-btn" data-action="night" aria-label="Toggle night mode">'+icon(state.night?"sun":"moon")+'</button>'
    +'<button type="button" class="icon-btn" data-action="bell" aria-label="Focus mode">'+icon("bell")+'</button></div>';
}
function headerBack(title, sub, backAction){
  return '<div class="topbar"><button type="button" class="back-btn" data-action="'+backAction+'" aria-label="Back">'+icon("chevL")+'</button>'
    +'<div class="titles"><h1 style="font-size:21px">'+esc(title)+'</h1>'+(sub?'<p>'+esc(sub)+'</p>':'')+'</div></div>';
}

/* ---------- navigation ---------- */
var view = {name:"home", sid:"", lid:"", slide:0};
var currentObserver = null;
var TABMAP = {home:"home", subjects:"subjects", subject:"subjects", lecture:"subjects", progress:"progress", account:"account", quiz:"subjects", mistakes:"subjects", flashcards:"subjects"};
function setActiveTab(){
  var active = TABMAP[view.name] || "home";
  $$("#tabbar .tab").forEach(function(b){ b.classList.toggle("active", b.getAttribute("data-tab")===active); });
  document.body.classList.toggle("timer-mode", view.name==="progress");
}
function setView(html, preserveScroll){
  if(currentObserver){ currentObserver.disconnect(); currentObserver=null; }
  var app=$("app"); app.innerHTML=html;
  setActiveTab();
  if(!preserveScroll) window.scrollTo(0,0);
}
function originFor(sid,lid){
  if(lid && LEC[lid]) return {name:"lecture", sid:(LEC[lid].sid||sid||""), lid:lid, lecTab:"exam"};
  if(sid && SUBJ[sid]) return {name:"subject", sid:sid, lid:"", lecTab:"explanation"};
  return {name:"subjects", sid:"", lid:"", lecTab:"explanation"};
}
function currentQuizContext(){
  if(view.name==="quiz" && typeof quizStage!=="undefined" && quizStage==="start" && typeof quizCfg!=="undefined" && quizCfg && (quizCfg.lid||quizCfg.sid)) return {sid:quizCfg.sid||"", lid:quizCfg.lid||""};
  if(view.lid) return {sid:view.sid||"", lid:view.lid};
  if(view.name==="subject" && view.sid) return {sid:view.sid, lid:""};
  if(view.name==="quiz" && typeof QS!=="undefined" && QS && (QS.lid||QS.sid)) return {sid:QS.sid||"", lid:QS.lid||""};
  if(view.name==="quiz" || view.name==="mistakes" || view.name==="flashcards"){
    if(view.sid) return {sid:view.sid, lid:""};
    if(view.origin && view.origin.lid) return {sid:view.origin.sid||"", lid:view.origin.lid};
    if(view.origin && view.origin.sid) return {sid:view.origin.sid, lid:""};
    if(typeof quizCfg!=="undefined" && quizCfg && (quizCfg.lid||quizCfg.sid)) return {sid:quizCfg.sid||"", lid:quizCfg.lid||""};
  }
  if(view.sid) return {sid:view.sid, lid:""};
  return {sid:"", lid:""};
}
function routeHash(){
  var n=view.name;
  if(n==="subject") return "#/subject/"+view.sid;
  if(n==="lecture") return "#/lecture/"+view.sid+"/"+view.lid+(view.slide?("/"+view.slide):"");
  if(n==="quiz" || n==="mistakes" || n==="flashcards"){
    var hr="#/"+n;
    if(view.sid || view.lid) hr += "/"+(view.sid||"")+"/"+(view.lid||"");
    return hr;
  }
  return "#/"+n;
}
function go(name, params){
  var gsid=(params&&params.sid)||"", glid=(params&&params.lid)||"";
  var gorigin=(params&&params.origin)||originFor(gsid,glid);
  view = {name:name, sid:gsid, lid:glid, slide:(params&&params.slide)||0, lecTab:(params&&params.lecTab)||"explanation", origin:gorigin};
  try{ history.replaceState(null,"",routeHash()); }catch(e){}
  render();
}
function goOrigin(){
  var o=view.origin||originFor(view.sid,view.lid);
  go(o.name,{sid:o.sid||"", lid:o.lid||"", lecTab:o.lecTab||"explanation", origin:o});
}
function goTab(tab){ go(tab==="subjects"?"subjects":tab, {}); }

/* ---------- Home ---------- */
function renderHome(){
  var pct=planPct(), items=planItems(), doneN=planDoneCount();
  var html = topbarHome();
  var lp = state.lastPos;
  if(lp && LEC[lp.lid] && !state.done[lp.lid]){
    var ll=LEC[lp.lid];
    html += '<div class="card spread"><div style="min-width:0"><div class="small muted" style="font-weight:700">Continue where you stopped</div>'
      +'<b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:250px">'+esc(ll.title)+'</b>'
      +'<span class="small muted">'+esc(subjOf(ll).title)+' · slide '+((lp.slide||0)+1)+'</span></div>'
      +'<button type="button" class="btn gold" data-action="resume">Resume</button></div>';
  }
  html += '<section class="card progress-hero"><div class="row">'
    +'<div class="ring-wrap">'+ringSVG(pct,104,9,"#e8cf8f","rgba(255,255,255,.18)")+'<div class="ring-center"><b style="color:#fff">'+pct+'%</b><span>of today\'s goal</span></div></div>'
    +'<div style="flex:1;min-width:0"><div class="small" style="color:#e8cf8f;font-weight:800;letter-spacing:.6px">TODAY\'S PROGRESS</div>'
    +'<h2 style="color:#fff;margin:6px 0 4px">'+doneN+' of '+items.length+' tasks done</h2>'
    +'<p class="small" style="color:#bcd2ba">Tick your plan tasks below and the ring updates.</p>'
    +'<button type="button" class="btn gold mt" data-action="goto-plan">Go to today\'s plan</button></div></div></section>';
  html += '<div class="section-head"><h2>Study subjects</h2><button type="button" class="link-btn" data-action="tab-go" data-tab="subjects">View all</button></div>';
  html += SUBJECTS.map(subjectCard).join("");
  html += '<section class="card" id="todayPlan"><div class="spread mb"><h2>Today\'s plan</h2><span class="pill green">'+icon("leaf")+' '+esc(state.planDate)+'</span></div>';
  items.forEach(function(it){
    var done=!!state.planDone[it.key];
    html += '<div class="plan-task'+(done?" done":"")+'"><button type="button" class="check'+(done?" done":"")+'" data-action="plan-toggle" data-key="'+esc(it.key)+'" aria-label="Toggle task">'+icon("check")+'</button>'
      +'<div class="txt"><b>'+esc(it.title)+'</b><span>'+esc(it.sub||"")+'</span></div>'
      +(it.action==="lecture"?'<button type="button" class="btn soft" data-action="open-lecture" data-sid="'+esc(LEC[it.lid]?LEC[it.lid].sid:"")+'" data-lid="'+esc(it.lid)+'">Open</button>':'')
      +'</div>';
  });
  html += '</section>';
  html += '<p class="small muted center" style="line-height:1.8">Everything is saved on this device.<br>Your place, mistakes, flashcards and focus sessions stay offline.</p>';
  setView(html);
}

/* ---------- My Subjects ---------- */
function subjResultsHTML(q){
  q=(q||"").trim().toLowerCase();
  if(!q) return SUBJECTS.map(subjectCard).join("");
  var out="";
  var ss=SUBJECTS.filter(function(s){ return s.title.toLowerCase().indexOf(q)>=0 || (s.arabic||"").indexOf(q)>=0; });
  ss.forEach(function(s){ out+=subjectCard(s); });
  var hits=ALL_LECTURES.filter(function(l){ return l.title.toLowerCase().indexOf(q)>=0; }).slice(0,14);
  if(hits.length){
    out+='<div class="section-head"><h2 style="font-size:16px">Matching lectures</h2></div>';
    hits.forEach(function(l){
      out+='<button type="button" class="lecture-row" data-action="open-lecture" data-sid="'+esc(l.sid)+'" data-lid="'+esc(l.id)+'">'
        +'<span class="lec-num">'+icon("book")+'</span><span class="meta"><b>'+esc(l.title)+'</b><span>'+esc(subjOf(l).title)+' · '+(l.slides||[]).length+' slides · '+qCountForLecture(l.id)+' questions</span></span>'
        +'<span class="status-chip'+(state.done[l.id]?" done":"")+'">'+(state.done[l.id]?"Done":"Open")+'</span></button>';
    });
  }
  if(!out) out='<div class="empty">No subject or lecture matches that search.</div>';
  return out;
}
function renderSubjects(){
  var totalSlides=ALL_LECTURES.reduce(function(a,l){return a+(l.slides||[]).length;},0);
  var html='<div class="topbar"><div class="titles"><h1>My Subjects</h1><p>'+SUBJECTS.length+' subjects · '+ALL_LECTURES.length+' lectures · '+totalSlides+' slides · fully offline</p></div></div>';
  html+='<div id="subjResults">'+subjResultsHTML("")+'</div>';
  setView(html);
}
function renderSubject(){
  var s=SUBJ[view.sid]; if(!s){ go("subjects",{}); return; }
  var pct=subjPct(s.id), doneN=lecturesDone(s.id), qc=qCountForSubject(s.id);
  var html=headerBack(s.title, s.lectures.length+" lectures · "+qc+" quiz questions", "back-subjects");
  html+='<section class="card"><div class="spread"><div><b>'+doneN+' of '+s.lectures.length+' lectures done</b><div class="small muted mt" style="margin-top:3px">'+esc(subjStatus(s))+'</div></div><span class="pill">'+pct+'%</span></div>'
    +'<div class="bar'+(s.color==="gold"?" gold":"")+'"><i style="width:'+pct+'%"></i></div></section>';
  if(qc>0) html+='<button type="button" class="btn primary block mb" data-action="quiz-subject" data-sid="'+esc(s.id)+'">'+icon("bulb")+' Start subject quiz ('+qc+' questions)</button>';
  html+='<div class="hub-grid mb">'
    +'<button type="button" class="hub-btn" data-action="go-flashcards" data-sid="'+esc(s.id)+'"><span class="ic">'+icon("layers")+'</span><b>Flashcards</b><span>'+flashDue(s.id,"")+' due in this subject</span></button>'
    +'<button type="button" class="hub-btn" data-action="go-mistakes" data-sid="'+esc(s.id)+'"><span class="ic">'+icon("refresh")+'</span><b>Review Mistakes</b><span>'+subjMistakeCount(s.id)+' saved in this subject</span></button>'
    +'</div>';
  s.lectures.forEach(function(l, i){
    var done=!!state.done[l.id];
    var isLast = state.lastPos && state.lastPos.lid===l.id && !done;
    html+='<button type="button" class="lecture-row" data-action="open-lecture" data-sid="'+esc(s.id)+'" data-lid="'+esc(l.id)+'">'
      +'<span class="lec-num">'+(i+1)+'</span><span class="meta"><b>'+esc(l.title)+'</b>'
      +'<span>'+(l.slides||[]).length+' slides · '+qCountForLecture(l.id)+' questions · Notes ready</span></span>'
      +'<span class="status-chip'+(done?" done":"")+'">'+(done?"Done":(isLast?"Continue":"Pending"))+'</span></button>';
  });
  setView(html);
}

/* ---------- Lecture ---------- */
function noteGroupsHTML(l){
  var notes=l.notes||[];
  if(!notes.length) return '<div class="empty">Lecture notes will appear here.</div>';
  return notes.map(function(g){
    var head='<h3 style="margin:10px 0 6px">'+esc(g.h)+'</h3><ul style="padding-left:18px;line-height:1.75;font-size:14px;color:var(--ink-soft)">';
    head+=(g.lines||[]).map(function(x){ return '<li>'+esc(x)+'</li>'; }).join("");
    return head+'</ul>';
  }).join("");
}
function renderLecture(){
  var l=LEC[view.lid]; if(!l){ go("subjects",{}); return; }
  var s=subjOf(l), qc=qCountForLecture(l.id), done=!!state.done[l.id];
  var tab=view.lecTab||"explanation";
  var html=headerBack(l.title, s.title, "back-subject");
  html+='<div class="row mb" style="flex-wrap:wrap"><span class="pill">'+(l.slides||[]).length+' slides</span><span class="pill green">'+qc+' exam questions</span><span class="pill">Notes ready</span></div>';
  html+='<div class="lec-tabs" role="tablist">'
    +[["explanation","Explanation"],["notes","Notes"],["exam","Exam"]].map(function(t){
        return '<button type="button" role="tab" class="lec-tab'+(tab===t[0]?" active":"")+'" data-action="lec-tab" data-tabname="'+t[0]+'">'+t[1]+'</button>';
      }).join("")
    +'</div>';
  if(tab==="explanation"){
    (l.slides||[]).forEach(function(sl, i){
      var title=sl.t||("Slide "+(i+1));
      html+='<article class="slide-card" id="slide-'+i+'" data-slide="'+i+'">'
        +'<div class="slide-head"><span class="n">Slide '+(i+1)+'</span><span class="small muted">'+esc(s.title)+'</span></div>'
        +'<h3 class="slide-title">'+esc(title)+'</h3>'
        +'<div class="slide-text en-line">'+esc(sl.x||"")+'</div>'
        +(sl.img?'<img class="slide-img" src="'+esc(sl.img)+'" alt="'+esc(title)+'" loading="lazy">':'')
        +'<button type="button" class="ar-toggle" data-action="toggle-ar" data-idx="'+i+'"><span>Arabic explanation</span>'+icon("chevD")+'</button>'
        +'<div class="ar-box hidden" id="ar-'+i+'">'+mx(sl.ar||"")+'</div>'
        +'</article>';
    });
    if(done){
      html+='<section class="card center"><span class="pill green">'+icon("check")+' Lecture completed</span>'
        +'<div class="mt"><button type="button" class="btn soft" data-action="toggle-complete" data-lid="'+esc(l.id)+'">Undo completion</button></div></section>';
    }else{
      html+='<button type="button" class="btn primary block mb" data-action="toggle-complete" data-lid="'+esc(l.id)+'">'+icon("check")+' Mark lecture as completed</button>';
    }
    html+='<p class="small muted center">Your place in this lecture is saved automatically.</p>';
  } else if(tab==="notes"){
    html+='<section class="card" id="lecNotes"><h2>Lecture notes</h2><p class="small muted mb">Organized notes prepared for this lecture — tap the Exam tab when you are ready to test yourself.</p>'+noteGroupsHTML(l)+'</section>';
    html+='<button type="button" class="btn soft block" data-action="lec-tab" data-tabname="exam">'+icon("bulb")+' Open the lecture exam</button>';
  } else {
    var lecMistakes=state.mistakes.filter(function(m){ return m.lid===l.id; }).length;
    if(qc>0){
      html+='<section class="card center"><span class="pill green">'+icon("bulb")+' Exam</span>'
        +'<h2 class="mt" style="font-size:19px">Lecture exam</h2>'
        +'<p class="muted mt" style="line-height:1.8">'+qc+' hard MCQ'+(qc===1?"":"s")+' from this lecture only.<br>Options shuffle every time a question opens.<br>A “Why” explanation appears after every answer.</p>'
        +(lecMistakes?'<p class="small mt" style="color:var(--green);font-weight:700">'+lecMistakes+' saved mistake'+(lecMistakes===1?"":"s")+' from this lecture</p>':'')
        +'<div class="mt"><button type="button" class="btn primary block" data-action="quiz-lecture" data-sid="'+esc(s.id)+'" data-lid="'+esc(l.id)+'">'+icon("play")+' Start exam</button></div>'
        +'<div class="hub-grid mt">'
        +'<button type="button" class="hub-btn" data-action="go-flashcards" data-sid="'+esc(s.id)+'" data-lid="'+esc(l.id)+'"><span class="ic">'+icon("layers")+'</span><b>Flashcards</b><span>'+flashDue(s.id,l.id)+' due in this lecture</span></button>'
        +'<button type="button" class="hub-btn" data-action="go-mistakes" data-sid="'+esc(s.id)+'" data-lid="'+esc(l.id)+'"><span class="ic">'+icon("refresh")+'</span><b>Review Mistakes</b><span>'+lecMistakes+' saved from this lecture</span></button>'
        +'</div></section>';
    }else{
      html+='<section class="card empty">Exam questions for this lecture are being prepared.</section>';
    }
  }
  setView(html);
  var slideEls=$$(".slide-card");
  if(slideEls.length && "IntersectionObserver" in window){
    currentObserver=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){
          var idx=parseInt(en.target.getAttribute("data-slide"),10)||0;
          state.lastPos={sid:s.id, lid:l.id, slide:idx}; view.slide=idx; saveState();
        }
      });
    },{rootMargin:"-40% 0px -50% 0px"});
    slideEls.forEach(function(el){ currentObserver.observe(el); });
  }
  if(tab==="explanation" && view.slide>0){
    setTimeout(function(){ var el=$("slide-"+view.slide); if(el) el.scrollIntoView({block:"start"}); },60);
  }
}
/* ---------- Focus timer (Progress tab) ---------- */
var T = {minutes:25, total:1500, remain:1500, running:false, endAt:0, int:null, mode:"focus",
         sid:(state.timerPref&&state.timerPref.sid)||((SUBJECTS[0]||{}).id||""), lid:(state.timerPref&&state.timerPref.lid)||""};
if(state.timerPref && state.timerPref.minutes){ T.minutes=state.timerPref.minutes; T.total=T.minutes*60; T.remain=T.total; }
if(state.timerPref && state.timerPref.mode==="break"){ T.mode="break"; T.minutes=5; T.total=300; T.remain=300; }
function fmtClock(sec){
  sec=Math.max(0,sec); var m=Math.floor(sec/60), s=sec%60;
  return String(m).padStart(2,"0")+":"+String(s).padStart(2,"0");
}
function timerSavePref(){
  state.timerPref={minutes:(T.mode==="break"? (state.timerPref&&state.timerPref.minutes)||25 : T.minutes), sid:T.sid, lid:T.lid, mode:T.mode};
  saveState();
}
function timerRemainNow(){
  if(T.running && T.endAt){ return Math.max(0, Math.round((T.endAt-Date.now())/1000)); }
  return T.remain;
}
function timerTick(){
  T.remain=timerRemainNow();
  var timeEl=$("timerTime"), fg=$("timerFg"), btn=$("timerMainBtn"), sub=$("timerSub");
  if(timeEl) timeEl.textContent=fmtClock(T.remain);
  if(fg){ var C=2*Math.PI*120; fg.setAttribute("stroke-dashoffset", (C*(T.remain/T.total)).toFixed(1)); }
  if(btn) btn.innerHTML=icon("pause")+" Pause";
  if(sub) sub.textContent = T.mode==="break" ? "Break time" : "Focusing…";
  if(T.remain<=0) timerStop(true);
}
function timerStart(){
  if(T.remain<=0) T.remain=T.total;
  T.running=true; T.endAt=Date.now()+T.remain*1000;
  if(T.int) clearInterval(T.int);
  T.int=setInterval(timerTick,250); timerTick();
}
function timerPause(){
  if(T.running){ T.remain=timerRemainNow(); }
  T.running=false; if(T.int){ clearInterval(T.int); T.int=null; }
  var btn=$("timerMainBtn"); if(btn) btn.innerHTML=icon("play")+" Resume";
  var sub=$("timerSub"); if(sub) sub.textContent = T.mode==="break" ? "Break paused" : "Paused";
}
function timerStop(completed){
  var elapsed=T.total-T.remain; if(T.running) elapsed=T.total-timerRemainNow();
  T.running=false; if(T.int){ clearInterval(T.int); T.int=null; }
  var minutes = completed ? T.minutes : Math.round(elapsed/60);
  if(minutes>=1){
    state.timerSessions.push({date:todayStr(), minutes:minutes, sid:T.sid||"", lid:T.lid||"", mode:T.mode, ts:Date.now()});
    if(T.mode==="focus" && minutes>=25) state.planDone["timer25"]=true;
    saveState();
    toast("Session saved · "+minutes+" minutes");
  }else{
    toast("Timer reset");
  }
  T.remain=T.total;
  renderProgress();
}
function timerResetOnly(){
  T.running=false; if(T.int){ clearInterval(T.int); T.int=null; }
  T.remain=T.total; renderProgress();
}
function renderProgress(){
  T.remain=timerRemainNow();
  var pctDone = T.total? Math.round((1-T.remain/T.total)*100) : 0;
  var C=2*Math.PI*120;
  var html='<div class="timer-head"><div class="row" style="justify-content:space-between">'
    +'<button type="button" class="back-btn" data-action="tab-go" data-tab="home" aria-label="Home">'+icon("chevL")+'</button>'
    +'<h1 style="font-size:21px">Focus timer</h1>'
    +'<button type="button" class="back-btn" data-action="night" aria-label="Toggle night mode">'+icon(state.night?"sun":"moon")+'</button></div>'
    +'<div class="mt"><span class="pill" style="background:rgba(255,255,255,.12);color:#f4efe2;border:1px solid rgba(255,255,255,.25)">● '+(T.mode==="break"?"Break session":"Focus session")+'</span></div></div>';
  html+='<div class="timer-ring-wrap">'
    +'<svg width="250" height="250" viewBox="0 0 250 250">'
    +'<circle cx="125" cy="125" r="120" fill="none" stroke="rgba(232,207,143,.22)" stroke-width="10"/>'
    +'<circle id="timerFg" cx="125" cy="125" r="120" fill="none" stroke="#e8cf8f" stroke-width="10" stroke-linecap="round" stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+(C*(T.remain/T.total)).toFixed(1)+'"/></svg>'
    +'<div class="timer-center"><div class="time" id="timerTime">'+fmtClock(T.remain)+'</div>'
    +'<div class="sub" id="timerSub">'+(T.running?(T.mode==="break"?"Break time":"Focusing…"):(T.mode==="break"?"Break time":"minutes to focus"))+'</div>'
    +'<div class="latin">'+(T.mode==="break"?"BREAK":"FOCUS TIME")+'</div></div></div>';
  html+='<div class="chips">'+[25,50,90].map(function(m){
    var act=(T.mode==="focus"&&T.minutes===m)?" active":"";
    return '<button type="button" class="chip'+act+'" data-action="timer-chip" data-min="'+m+'">'+m+' min</button>';
  }).join("")+'</div>';
  html+='<div class="mode-row">'
    +'<button type="button" class="mode-btn'+(T.mode==="focus"?" active":"")+'" data-action="timer-mode" data-mode="focus">'+icon("book")+' Study</button>'
    +'<button type="button" class="mode-btn'+(T.mode==="break"?" active":"")+'" data-action="timer-mode" data-mode="break">'+icon("leaf")+' Break</button>'
    +'<button type="button" class="mode-btn" data-action="timer-goal">'+icon("target")+' Today\'s goal</button></div>';
  var subjOpts=SUBJECTS.map(function(s){ return '<option value="'+esc(s.id)+'"'+(s.id===T.sid?" selected":"")+'>'+esc(s.title)+'</option>'; }).join("");
  var sObj=SUBJ[T.sid];
  var lecOpts='<option value="">No specific lecture</option>'+(sObj?sObj.lectures.map(function(l){ return '<option value="'+esc(l.id)+'"'+(l.id===T.lid?" selected":"")+'>'+esc(l.title)+'</option>'; }).join(""):"");
  var curLec=LEC[T.lid];
  html+='<section class="dark-card"><div class="spread"><h3 style="color:#f4efe2">Current subject</h3><span style="color:var(--gold-soft)">'+icon("layers")+'</span></div>'
    +'<label for="timerSubject">Subject</label><select id="timerSubject">'+subjOpts+'</select>'
    +'<label for="timerLecture">Lecture</label><select id="timerLecture">'+lecOpts+'</select>'
    +(curLec?'<p class="small mt" style="color:#cfe0cb">'+esc((sObj?sObj.title:""))+' · '+esc(curLec.title)+' · '+(curLec.slides||[]).length+' slides</p>':'')
    +'<div class="timer-controls mt">'
    +'<button type="button" class="round-btn" data-action="timer-reset" aria-label="Reset timer">'+icon("reset")+'</button>'
    +'<button type="button" class="btn gold timer-main-btn" id="timerMainBtn" data-action="timer-toggle">'+(T.running?icon("pause")+" Pause":icon("play")+" "+(T.remain<T.total?"Resume":"Start"))+'</button>'
    +'<button type="button" class="round-btn" data-action="timer-finish" aria-label="Finish and save session">'+icon("skip")+'</button>'
    +'</div></section>';
  var todaySess=timerToday();
  var dots=""; for(var i=0;i<6;i++){ dots+='<i class="'+(i<todaySess.length?"on":"")+'"></i>'; }
  html+='<div class="focus-status"><div class="row" style="color:var(--gold-soft)">'+icon("bell")+'</div>'
    +'<div style="flex:1"><b style="color:#f4efe2">'+(state.focusMode?"Focus mode on":"Focus mode off")+'</b><div class="small" style="color:#a9c3ab">'+(state.focusMode?"Notifications paused during sessions":"Notifications allowed")+'</div></div>'
    +'<div style="text-align:right"><b style="color:#f4efe2">Today</b><div class="small" style="color:#a9c3ab">'+todaySess.length+' session'+(todaySess.length===1?"":"s")+'</div><div class="dots">'+dots+'</div></div></div>';
  var focusMins=timerToday().reduce(function(a,s){return a+(s.mode==="focus"?s.minutes:0);},0);
  var doneT=ALL_LECTURES.filter(function(l){return state.done[l.id];}).length;
  var acc=state.quizStats.answered? Math.round(state.quizStats.correct/state.quizStats.answered*100):0;
  html+='<div class="section-head" id="timerStats"><h2 style="color:#f4efe2">Today & overall</h2></div>'
    +'<div class="stat-grid mb">'
    +'<div class="stat-box"><b>'+todaySess.length+'</b><span>Sessions today</span></div>'
    +'<div class="stat-box"><b>'+focusMins+'</b><span>Focus minutes today</span></div>'
    +'<div class="stat-box"><b>'+doneT+'/'+ALL_LECTURES.length+'</b><span>Lectures done</span></div>'
    +'<div class="stat-box"><b>'+acc+'%</b><span>Quiz accuracy</span></div></div>';
  html+='<section class="dark-card"><h3 style="color:#f4efe2" class="mb">Subjects progress</h3>'
    +SUBJECTS.map(function(s){ var p=subjPct(s.id); return '<div class="mb"><div class="spread"><span style="font-size:13.5px">'+esc(s.title)+'</span><span class="small" style="color:#cfe0cb">'+p+'%</span></div><div class="bar"><i style="width:'+p+'%"></i></div></div>'; }).join("")
    +'</section>';
  setView(html, true);
  var ss=$("timerSubject"), ll=$("timerLecture");
  if(ss) ss.addEventListener("change", function(){ T.sid=ss.value; T.lid=""; timerSavePref(); renderProgress(); });
  if(ll) ll.addEventListener("change", function(){ T.lid=ll.value; timerSavePref(); renderProgress(); });
}

/* ---------- Quiz & recall ---------- */
var quizCfg={sid:"", lid:"", count:5, source:"bank"};
var quizStage="start";
var QS=null;
function poolFor(cfg){
  if(cfg.source==="mistakes"){
    return mistakesList(cfg.sid,cfg.lid).map(function(m){ return {id:m.qid, sid:m.sid, lid:m.lid, subjTitle:(SUBJ[m.sid]||{}).title||"", lecTitle:(LEC[m.lid]||{}).title||"", q:m.q, options:m.options, answer:m.answer, why:m.why||"", gen:!!m.gen}; });
  }
  return ALL_Q.filter(function(q){
    if(cfg.lid) return q.lid===cfg.lid;
    if(cfg.sid) return q.sid===cfg.sid;
    return true;
  });
}
function addMistake(q, userIdx){
  var ex=null;
  for(var i=0;i<state.mistakes.length;i++){ if(state.mistakes[i].qid===q.id){ ex=state.mistakes[i]; break; } }
  var rec={qid:q.id, sid:q.sid, lid:q.lid, q:q.q, options:q.options, answer:q.answer, userAnswer:userIdx,
           correctText:q.options[q.answer], why:q.why||"", gen:!!q.gen, ts:Date.now()};
  if(ex){ ex.userAnswer=userIdx; ex.ts=Date.now(); }
  else state.mistakes.unshift(rec);
}
function removeMistake(qid){
  state.mistakes=state.mistakes.filter(function(m){ return m.qid!==qid; });
}
function startQuizSession(cfg){
  var pool=poolFor(cfg);
  if(!pool.length){ toast("No questions available for this choice yet."); return false; }
  pool=shuffle(pool);
  if(cfg.count && cfg.count>0) pool=pool.slice(0,cfg.count);
  QS={items:pool.map(function(q){
      return {q:q, opts:shuffle(q.options.map(function(t,i){ return {text:t, correct:i===q.answer}; })), picked:-1, skipped:false};
    }), idx:0, correct:0, answered:0, source:cfg.source||"bank", sid:cfg.sid||"", lid:cfg.lid||"",
      cfg:{sid:cfg.sid||"", lid:cfg.lid||"", count:cfg.count||0, source:cfg.source||"bank"}};
  quizCfg={sid:cfg.sid||"", lid:cfg.lid||"", count:cfg.count||0, source:cfg.source||"bank"};
  quizStage="play";
  var org;
  if(cfg.lid) org=originFor(cfg.sid||((LEC[cfg.lid]||{}).sid), cfg.lid);
  else if(cfg.sid) org=originFor(cfg.sid,"");
  else if(view.origin) org=view.origin;
  else org=originFor("","");
  go("quiz",{sid:cfg.sid||((LEC[cfg.lid]||{}).sid||""), lid:cfg.lid||"", origin:org});
  return true;
}
function quizLectureOptionsHTML(sid, selLid){
  var list = sid? (SUBJ[sid]?SUBJ[sid].lectures:[]) : ALL_LECTURES;
  var opts='<option value="">All lectures in subject</option>';
  list.forEach(function(l){
    var c=qCountForLecture(l.id); if(c>0)
      opts+='<option value="'+esc(l.id)+'"'+(l.id===selLid?" selected":"")+'>'+esc(l.title)+' ('+c+')</option>';
  });
  return opts;
}
function quizPoolCount(cfg){ return poolFor(cfg).length; }
function updateQuizPreview(){
  var prev=$("qPreview"), btn=$("qStartBtn");
  var n=quizPoolCount(quizCfg);
  if(prev) prev.textContent = n? (n+" question"+(n===1?"":"s")+" available — options shuffle every time a question opens.") : "No questions for this choice yet.";
  if(btn) btn.disabled = n===0;
}
function renderQuizStart(){
  quizStage="start";
  var acc=state.quizStats.answered? Math.round(state.quizStats.correct/state.quizStats.answered*100):0;
  var html=headerBack("Quiz & Recall","Hard MCQs · options shuffle every opening","back-origin");
  html+='<section class="card"><div class="row">'
    +'<div class="ring-wrap ring-sm">'+ringSVG(acc,74,7,"#0f5132","#eadfc6")+'<div class="ring-center"><b>'+acc+'%</b></div></div>'
    +'<div style="flex:1"><span class="pill green">'+icon("bulb")+' Test yourself</span>'
    +'<h2 class="mt" style="font-size:17px;margin-top:8px">Quick recall before you forget</h2>'
    +'<p class="small muted mt">'+ALL_Q.length+' questions available · '+state.mistakes.length+' mistakes saved · '+state.quizStats.correct+' correct of '+state.quizStats.answered+' answered</p></div></div></section>';
  html+='<section class="card"><h2>Start a quiz</h2>'
    +'<label class="field-label" for="qSid">Subject</label><select id="qSid" class="field"><option value="">All subjects</option>'
    +SUBJECTS.filter(function(s){return qCountForSubject(s.id)>0;}).map(function(s){ return '<option value="'+esc(s.id)+'"'+(s.id===quizCfg.sid?" selected":"")+'>'+esc(s.title)+' ('+qCountForSubject(s.id)+')</option>'; }).join("")
    +'</select>'
    +'<label class="field-label" for="qLid">Lecture</label><select id="qLid" class="field">'+quizLectureOptionsHTML(quizCfg.sid, quizCfg.lid)+'</select>'
    +'<label class="field-label">Questions</label><div class="row" style="flex-wrap:wrap;margin-top:8px">'
    +[[5,"5"],[10,"10"],[20,"20"],[0,"All"]].map(function(p){
        var on=(quizCfg.count===p[0]);
        return '<button type="button" class="pill" data-action="quiz-count" data-n="'+p[0]+'" style="'+(on?"background:var(--green);color:#fff;border:1px solid var(--green)":"border:1px solid var(--line)")+'">'+p[1]+'</button>';
      }).join("")
    +'</div>'
    +'<p class="small muted mt" id="qPreview"></p>'
    +'<button type="button" class="btn primary block mt" id="qStartBtn" data-action="quiz-start-now">'+icon("play")+' Start quiz</button>'
    +'<p class="small muted mt" style="line-height:1.7">Every subject has its authored hard-question bank (scaled to lecture size: 3 to 12 questions per lecture, '+ALL_Q.length+' in total) written from its own slides. Choices shuffle every opening, the correct answer is not always the longest, and every question shows a “Why” explanation in Arabic after you answer.</p>'
    +'</section>';
  if(mistakesList(quizCfg.sid,quizCfg.lid).length) html+='<button type="button" class="btn gold block mb" data-action="mistakes-train" data-sid="'+esc(quizCfg.sid||"")+'" data-lid="'+esc(quizCfg.lid||"")+'">'+icon("refresh")+' Train my mistakes ('+mistakesList(quizCfg.sid,quizCfg.lid).length+')</button>';
  html+='<div class="hub-grid">'
    +'<button type="button" class="hub-btn" data-action="go-flashcards" data-sid="'+esc(quizCfg.sid||"")+'" data-lid="'+esc(quizCfg.lid||"")+'"><span class="ic">'+icon("layers")+'</span><b>Flashcards</b><span>'+flashDue(quizCfg.sid,quizCfg.lid)+' due to review</span></button>'
    +'<button type="button" class="hub-btn" data-action="go-mistakes" data-sid="'+esc(quizCfg.sid||"")+'" data-lid="'+esc(quizCfg.lid||"")+'"><span class="ic">'+icon("refresh")+'</span><b>Review Mistakes</b><span>'+mistakesList(quizCfg.sid,quizCfg.lid).length+' saved mistakes</span></button>'
    +'</div>';
  setView(html);
  updateQuizPreview();
}
function renderQuizPlay(){
  var item=QS.items[QS.idx], q=item.q, total=QS.items.length;
  var resolved = item.picked>=0 || item.skipped;
  var letters=["أ","ب","ج","د"];
  var html='<div class="topbar"><div style="width:40px"></div><div class="titles center"><h1 style="font-size:21px">Quiz & Recall</h1></div><span class="pill green">'+icon("bulb")+' Test yourself</span></div>';
  html+='<section class="card"><div class="row">'
    +'<div class="ring-wrap ring-sm">'+ringSVG(Math.round(QS.idx/total*100),74,7,"#0f5132","#eadfc6")+'<div class="ring-center"><b>'+(QS.idx+1)+' / '+total+'</b></div></div>'
    +'<div style="flex:1"><div class="small muted" style="font-weight:700">'+esc(q.subjTitle||"")+'</div>'
    +'<h2 style="font-size:17px;margin-top:2px">Quick recall</h2>'
    +'<p class="small muted">'+QS.correct+' correct so far · choose the one best answer</p></div></div></section>';
  html+='<section class="card"><div class="spread mb"><div><div class="small muted" style="font-weight:700">'+esc(q.subjTitle||"")+'</div><div class="small muted">'+esc(q.lecTitle||"")+'</div></div>'
    +'<span class="pill green" style="background:var(--ok-bg);color:var(--green)">Question '+(QS.idx+1)+' of '+total+'</span></div>';
  html+='<h2 class="en-line" style="font-size:18px;line-height:1.65;margin-bottom:14px">'+esc(q.q)+'</h2>';
  item.opts.forEach(function(o, i){
    var cls="opt";
    if(resolved && o.correct) cls+=" correct";
    else if(resolved && item.picked===i) cls+=" wrong";
    var mark = resolved && o.correct ? icon("check") : (resolved && item.picked===i ? icon("x") : "");
    html+='<button type="button" class="'+cls+'" data-action="opt-pick" data-i="'+i+'"'+(resolved?" disabled":"")+'>'
      +'<span class="letter">'+letters[i]+'</span><span class="en-line" style="flex:1">'+esc(o.text)+'</span>'+(mark?'<span style="width:20px;height:20px">'+mark+'</span>':'')+'</button>';
  });
  if(resolved){
    var head = item.skipped? "Skipped — correct answer highlighted." : (item.opts[item.picked].correct? "Correct — well done!" : "Not quite — the correct answer is highlighted.");
    html+='<div class="why-box"><div class="why-head">'+icon("bulb")+' '+esc(head)+'</div><div class="small" style="font-weight:800;margin-bottom:4px">Why?</div>'+mx(q.why)+'</div>';
  }
  html+='<div class="row mt">'
    +'<button type="button" class="btn soft" data-action="quiz-skip"'+(resolved?" disabled":"")+'>'+icon("skip")+' Skip</button>'
    +'<button type="button" class="btn primary" style="flex:1" data-action="quiz-next"'+(resolved?"":" disabled")+'>'+(QS.idx>=total-1?"See results":"Next question")+' '+icon("chevR")+'</button></div>';
  html+='</section>';
  setView(html, true);
}
function quizResolve(pickedIdx, skipped){
  var item=QS.items[QS.idx]; if(item.picked>=0||item.skipped) return;
  var q=item.q;
  QS.answered++;
  state.quizStats.answered++;
  if(skipped){
    item.skipped=true; addMistake(q,-1);
  }else{
    item.picked=pickedIdx;
    if(item.opts[pickedIdx].correct){
      QS.correct++; state.quizStats.correct++;
      if(QS.source==="mistakes") removeMistake(q.id);
    }else{
      addMistake(q, q.options.indexOf(item.opts[pickedIdx].text));
    }
  }
  if(QS.answered>=5 && !state.planDone["quiz5"]) state.planDone["quiz5"]=true;
  saveState();
  renderQuizPlay();
}
function renderQuizResult(){
  var total=QS.items.length, pct=total?Math.round(QS.correct/total*100):0;
  var html=headerBack("Quiz results","Session finished","back-origin");
  html+='<section class="card center"><div class="result-score">'+QS.correct+' / '+total+'</div>'
    +'<div class="ring-wrap ring-sm" style="margin:12px auto">'+ringSVG(pct,74,7,"#c9a24b","#eadfc6")+'<div class="ring-center"><b>'+pct+'%</b></div></div>'
    +'<p class="muted">Answered '+QS.answered+' · Correct '+QS.correct+'<br>Saved mistakes: '+state.mistakes.length+' · Overall accuracy '+(state.quizStats.answered?Math.round(state.quizStats.correct/state.quizStats.answered*100):0)+'%</p></section>';
  html+='<div class="mb"><button type="button" class="btn primary block" data-action="go-mistakes" data-sid="'+esc(QS.sid||"")+'" data-lid="'+esc(QS.lid||"")+'">'+icon("refresh")+' Review mistakes ('+mistakesList(QS.sid,QS.lid).length+')</button></div>'
    +'<div class="mb"><button type="button" class="btn soft block" data-action="go-flashcards" data-sid="'+esc(QS.sid||"")+'" data-lid="'+esc(QS.lid||"")+'">'+icon("layers")+' Open flashcards</button></div>'
    +'<div class="row"><button type="button" class="btn soft" style="flex:1" data-action="quiz-again">New quiz</button>'
    +'<button type="button" class="btn gold" style="flex:1" data-action="tab-go" data-tab="home">Home</button></div>';
  setView(html);
}
function renderQuiz(){
  if(quizStage==="play" && QS) renderQuizPlay();
  else if(quizStage==="result" && QS) renderQuizResult();
  else renderQuizStart();
}

/* ---------- Mistakes ---------- */
var clearArmed=false;
function renderMistakes(){
  var mlist=mistakesList(view.sid,view.lid);
  var scope=view.lid?"from this lecture":(view.sid?"from this subject":"");
  var html=headerBack("Review mistakes", mlist.length+" saved mistake"+(mlist.length===1?"":"s")+(scope?" "+scope:""), "back-origin");
  if(!mlist.length){
    html+='<section class="card empty">No saved mistakes '+(scope?scope+" ":"")+'yet.<br>When you answer a question wrong or skip it, it will be saved here for review.</section>'
      +'<button type="button" class="btn primary block" data-action="back-origin">'+icon("chevL")+' Back to '+(view.origin&&view.origin.name==="lecture"?"lecture exam":(view.origin&&view.origin.name==="subject"?"subject":"subjects"))+'</button>';
    setView(html); return;
  }
  html+='<button type="button" class="btn primary block mb" data-action="mistakes-train" data-sid="'+esc(view.sid||"")+'" data-lid="'+esc(view.lid||"")+'">'+icon("refresh")+' Train my mistakes ('+mlist.length+')</button>';
  mlist.forEach(function(m){
    var your = m.userAnswer<0 ? "Skipped" : (m.options[m.userAnswer]||"");
    html+='<article class="mistake-item"><div class="small muted" style="font-weight:700">'+esc((SUBJ[m.sid]||{}).title||"")+' · '+esc((LEC[m.lid]||{}).title||"")+'</div>'
      +'<p class="en-line" style="font-weight:700;margin-top:6px;line-height:1.6">'+esc(m.q)+'</p>'
      +'<p class="small mt">Your answer: <span class="en-line">'+esc(your)+'</span></p>'
      +'<p class="small">Correct answer: <b class="en-line" style="color:var(--green)">'+esc(m.correctText||m.options[m.answer]||"")+'</b></p>'
      +'<details><summary>Why?</summary><div class="mt">'+mx(m.why||"")+'</div></details>'
      +'<div class="mt"><button type="button" class="btn ghost small" data-action="mistake-del" data-qid="'+esc(m.qid)+'">Remove from mistakes</button></div></article>';
  });
  html+='<button type="button" class="btn soft block" data-action="mistake-clear">'+(clearArmed?"Tap again to clear shown mistakes":((view.lid||view.sid)?"Clear shown mistakes":"Clear all mistakes"))+'</button>';
  setView(html);
}

/* ---------- Flashcards ---------- */
var FC={deck:[], idx:0, flipped:false};
function buildFlashDeck(sid,lid){
  FC.sid=sid||""; FC.lid=lid||"";
  var deck=flashDeck(FC.sid,FC.lid);
  var due=shuffle(deck.filter(function(c){return !state.flashKnown[c.id];}));
  var known=shuffle(deck.filter(function(c){return !!state.flashKnown[c.id];}));
  FC.deck=due.concat(known); FC.idx=0; FC.flipped=false;
}
function renderFlashcards(){
  if(!FC.deck.length || (FC.sid||"")!==(view.sid||"") || (FC.lid||"")!==(view.lid||"")) buildFlashDeck(view.sid,view.lid);
  var html=headerBack("Flashcards", flashDue(FC.sid,FC.lid)+" cards due to review", "back-origin");
  if(!FC.deck.length){
    html+='<section class="card empty">No flashcards yet.</section>'; setView(html); return;
  }
  if(FC.idx>=FC.deck.length){
    html+='<section class="card center"><span class="pill green">'+icon("check")+' Deck finished</span>'
      +'<h2 class="mt">You reviewed '+FC.deck.length+' cards</h2>'
      +'<p class="small muted mt">'+flashDue(FC.sid,FC.lid)+' still due · '+Object.keys(state.flashKnown).length+' known</p>'
      +'<div class="row mt"><button type="button" class="btn soft" style="flex:1" data-action="flash-restart">Restart deck</button>'
      +'<button type="button" class="btn primary" style="flex:1" data-action="back-origin">Back</button></div></section>';
    setView(html); return;
  }
  var c=FC.deck[FC.idx];
  html+='<p class="small muted center mb">Card '+(FC.idx+1)+' of '+FC.deck.length+' · Due '+flashDue(FC.sid,FC.lid)+'</p>';
  html+='<div class="flash'+(FC.flipped?" flipped":"")+'" id="flashCard" data-action="flash-flip" role="button" aria-label="Flip card">'
    +'<div class="flash-inner">'
    +'<div class="flash-face flash-front"><span class="tag">'+esc(c.tag)+'</span><div style="font-size:20px;font-weight:800;line-height:1.6" class="en-line">'+esc(c.front)+'</div><span class="small" style="color:#bcd2ba">Tap to flip</span></div>'
    +'<div class="flash-face flash-back"><span class="tag">Answer</span><div style="font-size:15.5px;line-height:1.8">'+mx(c.backLines)+'</div></div>'
    +'</div></div>';
  html+='<div class="row mt"><button type="button" class="btn soft" style="flex:1" data-action="flash-again">'+icon("refresh")+' Still learning</button>'
    +'<button type="button" class="btn primary" style="flex:1" data-action="flash-know">'+icon("check")+' I know it</button></div>';
  setView(html, true);
}
function flashNext(){
  FC.idx++; FC.flipped=false; renderFlashcards();
}

/* ---------- My Account ---------- */
var resetArmedAt=0;
function renderAccount(){
  var doneT=ALL_LECTURES.filter(function(l){return state.done[l.id];}).length;
  var focusTotal=state.timerSessions.reduce(function(a,s){return a+(s.mode==="focus"?s.minutes:0);},0);
  var html='<div class="topbar"><div class="avatar">G</div><div class="titles"><h1>My Account</h1><p class="ar" style="text-align:left">دكتور جينو</p></div>'
    +'<button type="button" class="icon-btn" data-action="night" aria-label="Toggle night mode">'+icon(state.night?"sun":"moon")+'</button></div>';
  html+='<div class="stat-grid mb">'
    +'<div class="stat-box"><b>'+doneT+'/'+ALL_LECTURES.length+'</b><span>Lectures done</span></div>'
    +'<div class="stat-box"><b>'+SUBJECTS.length+'</b><span>Subjects</span></div>'
    +'<div class="stat-box"><b>'+focusTotal+'</b><span>Focus minutes</span></div></div>';
  html+='<section class="card">'
    +'<button type="button" class="list-row" data-action="tour-replay">'+icon("book")+'<span class="grow"><b style="display:block">Arabic guided tour</b><span class="small muted mx-ar">جولة بالعربي تشرح كل ميزة خطوة بخطوة</span></span>'+icon("chevR")+'</button>'
    +'<div class="list-row">'+icon("moon")+'<span class="grow">Night mode</span><button type="button" class="switch'+(state.night?" on":"")+'" data-action="night" aria-label="Toggle night mode"></button></div>'
    +'<div class="list-row">'+icon("bell")+'<span class="grow">Focus mode</span><span class="small muted">'+(state.focusMode?"On":"Off")+'</span><button type="button" class="switch'+(state.focusMode?" on":"")+'" data-action="focus-toggle" aria-label="Toggle focus mode"></button></div>'
    +'<button type="button" class="list-row" data-action="reset-progress"><span style="color:#b3261e">'+icon("reset")+'</span><span class="grow" style="color:#b3261e">'+(Date.now()-resetArmedAt<4000?"Tap again to reset all progress":"Reset all progress")+'</span></button>'
    +'</section>';
  html+='<p class="small muted center">ذاكر يا دكتور · Fully offline<br>'+SUBJECTS.length+' subjects · '+ALL_LECTURES.length+' lectures · saved on this device</p>';
  setView(html);
}

/* ---------- Arabic guided tour ---------- */
var TOUR=[
 {t:"Welcome", b:"أهلًا يا دكتور، دي جولة عربية سريعة\nالجولة دي هتشرحلك كل ميزة في التطبيق خطوة بخطوة\nوتقدر تعيدها في أي وقت من\nMy Account"},
 {t:"Home", b:"في\nHome\nبتشوف تقدم النهاردة على شكل دايرة\nوبتعلّم على مهام خطة النهاردة لما تخلصها\nوكل مادة باينة قدامك بنسبة إنجازها وحالتها\nوكارت\nContinue\nبيرجعك لمكان ما وقفت بالضبط"},
 {t:"My Subjects", b:"تاب\nMy Subjects\nفيه السبعة مواد\nوالخمسة وستين محاضرة جوه كل مادة بترتيب ملفاتها\nافتح أي مادة عشان تشوف محاضراتها\nوكل محاضرة ليها اختبارها الخاص ونوتسها"},
 {t:"Lecture slides & notes", b:"افتح أي محاضرة هتلاقي سلايداتها بالإنجليزي زي ملفها الأصلي\nوتحت كل سلايد زرار الشرح العربي بيفتح ويقفل\nوتحت السلايدات هتلاقي نوتس المحاضرة منظمة\nومكانك بيتحفظ تلقائيًا وانت بتقلب"},
 {t:"Focus timer", b:"تاب\nProgress\nفيه مؤقت التركيز\nاختار خمسة وعشرين أو خمسين أو تسعين دقيقة\nواختار المادة والمحاضرة اللي هتذاكرها\nوالجلسات بتتحفظ وتظهر في إحصائياتك"},
 {t:"Lecture exam", b:"افتح أي محاضرة\nوادخل تاب\nExam\nالاختبار بيبدأ من شاشة بداية الأول\nالأسئلة\nMCQs\nصعبة من محتوى المحاضرة نفسها\nوالاختيارات بتتبدل كل مرة السؤال يفتح\nوتحت كل سؤال شرح ليه الإجابة دي صح"},
 {t:"Flashcards & mistakes", b:"البطاقات\nFlashcards\nبتقلبها عشان تشوف الإجابة\nوالأخطاء بتتحفظ لوحدها بعد كل اختبار غلط\nوتقدر تدرب نفسك عليها\nمن نتيجة الاختبار\nأو من تاب\nExam\nجوه المحاضرة"},
 {t:"My Account", b:"من\nMy Account\nبتشوف حسابك وإعداداتك بس\nوتقدر تعيد الجولة العربية دي\nوتشغل الوضع الليلي\nوتصفّر تقدمك لو حبيت من هنا"}
];
var tourIdx=0;
function showTour(i){
  tourIdx=i;
  var ov=$("tourOverlay"); if(!ov) return;
  ov.classList.remove("hidden");
  $("tourTitle").textContent=TOUR[i].t;
  $("tourBody").innerHTML=mx(TOUR[i].b);
  var dots=""; TOUR.forEach(function(_,di){ dots+='<i class="'+(di===i?"on":"")+'"></i>'; });
  $("tourDots").innerHTML=dots;
  $("tourBack").disabled = i===0;
  $("tourNext").textContent = i===TOUR.length-1 ? "Finish" : "Next";
}
function hideTour(markSeen){
  var ov=$("tourOverlay"); if(ov) ov.classList.add("hidden");
  if(markSeen){ state.tourSeen=true; saveState(); }
}

/* ---------- render dispatcher ---------- */
function render(){
  var n=view.name;
  if(n==="subjects") renderSubjects();
  else if(n==="subject") renderSubject();
  else if(n==="lecture") renderLecture();
  else if(n==="progress") renderProgress();
  else if(n==="account") renderAccount();
  else if(n==="quiz") renderQuiz();
  else if(n==="mistakes") renderMistakes();
  else if(n==="flashcards") renderFlashcards();
  else { view.name="home"; renderHome(); }
}
function rerenderPreserve(){
  var y=window.scrollY||0; render();
  window.scrollTo(0,y);
}
function applyNight(){ document.body.classList.toggle("night", !!state.night); }
function openFlashcardsDeck(sid,lid){ buildFlashDeck(sid||"",lid||""); go("flashcards",{sid:sid||"",lid:lid||"",origin:originFor(sid||"",lid||"")}); }

/* ---------- actions ---------- */
document.addEventListener("click", function(e){
  var el=e.target && e.target.closest ? e.target.closest("[data-action]") : null;
  if(!el) return;
  var a=el.getAttribute("data-action"), ds=el.getAttribute("data-sid")||"", dl=el.getAttribute("data-lid")||"";
  switch(a){
    case "tab-go": goTab(el.getAttribute("data-tab")); break;
    case "open-subject": go("subject",{sid:ds}); break;
    case "open-lecture": {
      var sl=0;
      if(state.lastPos && state.lastPos.lid===dl) sl=state.lastPos.slide||0;
      go("lecture",{sid:ds, lid:dl, slide:sl}); break;
    }
    case "resume": if(state.lastPos) go("lecture",{sid:state.lastPos.sid, lid:state.lastPos.lid, slide:state.lastPos.slide||0}); break;
    case "back-subjects": go("subjects",{}); break;
    case "back-subject": go("subject",{sid:view.sid}); break;
    case "back-origin": goOrigin(); break;
    case "goto-plan": { var p=$("todayPlan"); if(p) p.scrollIntoView({behavior:"smooth", block:"start"}); break; }
    case "plan-toggle": {
      var k=el.getAttribute("data-key");
      if(state.planDone[k]) delete state.planDone[k]; else state.planDone[k]=true;
      saveState(); rerenderPreserve(); break;
    }
    case "toggle-ar": {
      var i=el.getAttribute("data-idx"), box=$("ar-"+i);
      if(box){ box.classList.toggle("hidden"); el.classList.toggle("open"); }
      break;
    }
    case "lec-tab": view.lecTab=el.getAttribute("data-tabname")||"explanation"; render(); break;
    case "goto-notes": { var nn=$("lecNotes"); if(nn) nn.scrollIntoView({behavior:"smooth", block:"start"}); break; }
    case "toggle-complete": {
      if(state.done[dl]){ delete state.done[dl]; }
      else{
        state.done[dl]=true;
        var pk="lec-"+dl;
        var stillPlan=planItems().some(function(it){return it.key===pk;});
        if(stillPlan) state.planDone[pk]=true;
        state.lastPos={sid:view.sid, lid:dl, slide:view.slide||0};
        toast("Lecture completed — progress saved");
      }
      saveState(); rerenderPreserve(); break;
    }
    case "quiz-lecture": startQuizSession({sid:ds, lid:dl, count:0, source:"bank"}); break;
    case "quiz-subject": startQuizSession({sid:ds, lid:"", count:10, source:"bank"}); break;
    case "go-flashcards": { var _fc=currentQuizContext(); openFlashcardsDeck(_fc.sid||ds,_fc.lid||dl); break; }
    case "go-mistakes": { var _mc=currentQuizContext(); clearArmed=false; go("mistakes",{sid:_mc.sid||ds,lid:_mc.lid||dl,origin:originFor(_mc.sid||ds,_mc.lid||dl)}); break; }
    case "quiz-count": quizCfg.count=parseInt(el.getAttribute("data-n"),10)||0; renderQuizStart(); break;
    case "quiz-start-now": {
      var sEl=$("qSid"), lEl=$("qLid");
      quizCfg.sid=sEl?sEl.value:""; quizCfg.lid=lEl?lEl.value:""; quizCfg.source="bank";
      startQuizSession(quizCfg); break;
    }
    case "opt-pick": quizResolve(parseInt(el.getAttribute("data-i"),10)||0, false); break;
    case "quiz-skip": quizResolve(-1, true); break;
    case "quiz-next":
      if(QS.idx>=QS.items.length-1){ quizStage="result"; saveState(); renderQuizResult(); }
      else { QS.idx++; renderQuizPlay(); }
      break;
    case "quiz-again": startQuizSession(QS&&QS.cfg?QS.cfg:{sid:ds,lid:dl,count:0,source:"bank"}); break;
    case "mistakes-train": { var _mt=currentQuizContext(); startQuizSession({sid:_mt.sid||ds, lid:_mt.lid||dl, count:0, source:"mistakes"}); break; }
    case "mistake-del": removeMistake(el.getAttribute("data-qid")); saveState(); rerenderPreserve(); break;
    case "mistake-clear":
      if(clearArmed){ var _ids=mistakesList(view.sid,view.lid).map(function(m){return m.qid;}); state.mistakes=state.mistakes.filter(function(m){return _ids.indexOf(m.qid)<0;}); clearArmed=false; saveState(); toast("Mistakes cleared"); }
      else clearArmed=true;
      rerenderPreserve(); break;
    case "flash-flip": { var fc=$("flashCard"); if(fc){ FC.flipped=!FC.flipped; fc.classList.toggle("flipped", FC.flipped); } break; }
    case "flash-know": { var c1=FC.deck[FC.idx]; if(c1){ state.flashKnown[c1.id]=true; saveState(); } flashNext(); break; }
    case "flash-again": { var c2=FC.deck[FC.idx]; if(c2 && state.flashKnown[c2.id]){ delete state.flashKnown[c2.id]; saveState(); } flashNext(); break; }
    case "flash-restart": buildFlashDeck(view.sid||FC.sid||"",view.lid||FC.lid||""); renderFlashcards(); break;
    case "night": state.night=!state.night; applyNight(); saveState(); rerenderPreserve(); break;
    case "bell": toast(state.focusMode?"Focus mode is on — notifications paused during focus sessions.":"Focus mode is off."); break;
    case "focus-toggle": state.focusMode=!state.focusMode; saveState(); rerenderPreserve(); break;
    case "tour-replay": showTour(0); break;
    case "reset-progress":
      if(Date.now()-resetArmedAt<4000){
        var keepNight=state.night;
        state=defaultState(); state.night=keepNight; memState=state;
        T.sid=(SUBJECTS[0]||{}).id||""; T.lid=""; T.minutes=25; T.total=1500; T.remain=1500; T.mode="focus"; timerPause();
        FC.deck=[]; QS=null; quizStage="start"; resetArmedAt=0;
        saveState(); applyNight(); go("home",{}); showTour(0);
        toast("All progress reset");
      }else{
        resetArmedAt=Date.now(); rerenderPreserve();
      }
      break;
    case "timer-chip": {
      timerPause(); T.mode="focus"; T.minutes=parseInt(el.getAttribute("data-min"),10)||25;
      T.total=T.minutes*60; T.remain=T.total; timerSavePref(); renderProgress(); break;
    }
    case "timer-mode": {
      timerPause(); var m=el.getAttribute("data-mode");
      if(m==="break"){ T.mode="break"; T.minutes=5; T.total=300; }
      else { T.mode="focus"; T.minutes=(state.timerPref&&state.timerPref.minutes)||25; T.total=T.minutes*60; }
      T.remain=T.total; timerSavePref(); renderProgress(); break;
    }
    case "timer-goal": { var st=$("timerStats"); if(st) st.scrollIntoView({behavior:"smooth"}); break; }
    case "timer-toggle": if(T.running) timerPause(); else timerStart(); break;
    case "timer-reset": timerResetOnly(); break;
    case "timer-finish":
      if(T.running) T.remain=timerRemainNow();
      if(T.total-T.remain>=10) timerStop(false); else timerResetOnly();
      break;
  }
});
document.addEventListener("change", function(e){
  var id=e.target && e.target.id;
  if(id==="qSid"){
    quizCfg.sid=e.target.value; quizCfg.lid="";
    var ql=$("qLid"); if(ql) ql.innerHTML=quizLectureOptionsHTML(quizCfg.sid,"");
    updateQuizPreview();
  }else if(id==="qLid"){
    quizCfg.lid=e.target.value; updateQuizPreview();
  }
});

/* ---------- hash routing & init ---------- */
function parseHash(){
  var h=(location.hash||"").replace(/^#\/?/,"");
  var p=h.split("/").filter(function(x){return x!=="";});
  if(p[0]==="subject" && SUBJ[p[1]]) view={name:"subject", sid:p[1], lid:"", slide:0};
  else if(p[0]==="lecture" && SUBJ[p[1]] && LEC[p[2]]) view={name:"lecture", sid:p[1], lid:p[2], slide:parseInt(p[3],10)||0};
  else if(p[0]==="subjects") view={name:"subjects", sid:"", lid:"", slide:0};
  else if(p[0]==="progress") view={name:"progress", sid:"", lid:"", slide:0};
  else if(p[0]==="account") view={name:"account", sid:"", lid:"", slide:0};
  else if(p[0]==="quiz") view={name:"quiz", sid:SUBJ[p[1]]?p[1]:"", lid:LEC[p[2]]?p[2]:"", slide:0, origin:originFor(SUBJ[p[1]]?p[1]:"",LEC[p[2]]?p[2]:"")};
  else if(p[0]==="mistakes") view={name:"mistakes", sid:SUBJ[p[1]]?p[1]:"", lid:LEC[p[2]]?p[2]:"", slide:0, origin:originFor(SUBJ[p[1]]?p[1]:"",LEC[p[2]]?p[2]:"")};
  else if(p[0]==="flashcards") view={name:"flashcards", sid:SUBJ[p[1]]?p[1]:"", lid:LEC[p[2]]?p[2]:"", slide:0, origin:originFor(SUBJ[p[1]]?p[1]:"",LEC[p[2]]?p[2]:"")};
  else view={name:"home", sid:"", lid:"", slide:0};
}
function init(){
  applyNight();
  $$("#tabbar .tab").forEach(function(b){
    b.addEventListener("click", function(){ goTab(b.getAttribute("data-tab")); });
  });
  var tn=$("tourNext"), tb=$("tourBack"), ts=$("tourSkip");
  if(tn) tn.addEventListener("click", function(){ if(tourIdx>=TOUR.length-1) hideTour(true); else showTour(tourIdx+1); });
  if(tb) tb.addEventListener("click", function(){ if(tourIdx>0) showTour(tourIdx-1); });
  if(ts) ts.addEventListener("click", function(){ hideTour(true); });
  window.addEventListener("hashchange", function(){
    if(location.hash!==routeHash()){ parseHash(); render(); }
  });
  parseHash();
  render();
  if(!state.tourSeen) setTimeout(function(){ showTour(0); }, 450);
}
window.StudyApp={
  go:go, goTab:goTab,
  startQuiz:function(cfg){ quizCfg={sid:"",lid:"",count:5,source:"bank"}; if(cfg){ for(var k in cfg) quizCfg[k]=cfg[k]; } return startQuizSession(quizCfg); },
  startLectureQuiz:function(sid,lid){ return startQuizSession({sid:sid,lid:lid,count:0,source:"bank"}); },
  openFlashcards:function(){ openFlashcardsDeck(); },
  getState:function(){ return state; },
  showTour:function(i){ showTour(i||0); }
};
init();
})();

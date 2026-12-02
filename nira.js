/* Sunshine: illustrated study assistant (intro, help panel, focus timer) */
let AC=null,nTO=0,nStep=0,nFT=0,nOT=0;
const NKEY="nira-intro-v3";
function sfx(k){if(window.state&&state.mute)return;let a;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state=="suspended")AC.resume();a=AC}catch(e){return}
const T=a.currentTime,tn=(f,s,d,v)=>{try{const o=a.createOscillator(),g=a.createGain();o.type="sine";o.frequency.setValueAtTime(f,T+s);g.gain.setValueAtTime(0,T+s);g.gain.linearRampToValueAtTime(v||.16,T+s+.02);g.gain.exponentialRampToValueAtTime(.001,T+s+d);o.connect(g);g.connect(a.destination);o.start(T+s);o.stop(T+s+d+.02)}catch(e){}};
if(k=="bell")[880,1175,1480].forEach((f,i)=>tn(f,i*.25,.6));else if(k=="ok")[660,880].forEach((f,i)=>tn(f,i*.1,.15));else if(k=="pop")tn(620,0,.08,.12)}
function nSVG(vb,slice){return`<svg class="nsvg" viewBox="${vb}"${slice?' preserveAspectRatio="xMidYMin slice"':""} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sunshine, an illustrated study assistant in a saree"><g class="nbody">
<path class="nhr" d="M58 86Q56 26 100 24Q146 26 142 86Q154 128 148 182Q136 198 124 170L76 170Q64 198 52 182Q46 128 58 86Z"/>
<path class="nbl" d="M22 250L28 196Q34 160 80 152L120 152Q166 160 172 196L178 250Z"/>
<path class="nsa" d="M108 152L150 155Q172 170 174 200L178 250L22 250L22 236Z"/>
<path class="nsa2" d="M122 172Q134 210 130 250L112 250Q118 212 108 186Z" opacity=".55"/><path class="nsa2" d="M150 180Q158 214 156 250L142 250Q146 214 140 190Z" opacity=".45"/>
<path d="M108 152L22 236" stroke="#f2c14e" stroke-width="8" stroke-linecap="round"/><path d="M110 160L30 238" stroke="#b5832a" stroke-width="1.6" opacity=".7"/>
<path class="nsk" d="M84 152Q100 176 116 152L116 140L84 140Z"/>
<rect class="nsk" x="88" y="122" width="24" height="36" rx="10"/><ellipse cx="100" cy="142" rx="22" ry="7" fill="#000" opacity=".13"/>
<path d="M86 156Q100 178 114 156" fill="none" stroke="#f2c14e" stroke-width="3" stroke-linecap="round"/><circle cx="100" cy="171" r="4.6" fill="#d42a52" stroke="#f2c14e" stroke-width="1.6"/>
<path class="ngd" d="M148 162l-8 12h6l-3 10 11-14h-6z"/>
<path class="nhr" d="M58 118Q48 158 55 196Q66 204 75 186Q72 156 76 126Z"/><path class="nhr" d="M142 118Q152 158 145 196Q134 204 125 186Q128 156 124 126Z"/>
<ellipse class="nsk" cx="66" cy="101" rx="5.5" ry="9"/><ellipse class="nsk" cx="134" cy="101" rx="5.5" ry="9"/>
<circle class="ngd" cx="66" cy="112" r="2.6"/><path class="ngd" d="M62 114Q66 129 70 114Z"/><circle class="ngd" cx="134" cy="112" r="2.6"/><path class="ngd" d="M130 114Q134 129 138 114Z"/>
<ellipse class="nsk" cx="100" cy="96" rx="34" ry="40"/>
<circle cx="80" cy="111" r="7.5" fill="#e0705f" opacity=".22"/><circle cx="120" cy="111" r="7.5" fill="#e0705f" opacity=".22"/>
<path class="nhr" d="M63 94Q60 44 100 39Q82 53 76 74Q72 87 74 102Q67 105 63 94Z"/><path class="nhr" d="M137 94Q140 44 100 39Q118 53 124 74Q128 87 126 102Q133 105 137 94Z"/>
<path d="M100 39L100 50" stroke="#3d3659" stroke-width="1.6"/><path d="M82 52Q92 44 99 43M118 52Q108 44 101 43" stroke="#3d3659" stroke-width="1.4" fill="none" opacity=".8"/>
<circle cx="100" cy="72" r="3.1" fill="#d61f45"/>
<path d="M75 85Q85 78 96 84M104 84Q115 78 125 85" stroke="#241716" stroke-width="2.7" fill="none" stroke-linecap="round"/>
<path d="M76 96Q86 88 96 96Q86 103 76 96Z" fill="#fff"/><circle cx="86" cy="96" r="4.5" fill="#3b2418"/><circle cx="86" cy="96" r="2.3" fill="#120a08"/><circle cx="87.6" cy="94.4" r="1.2" fill="#fff"/>
<path d="M104 96Q114 88 124 96Q114 103 104 96Z" fill="#fff"/><circle cx="114" cy="96" r="4.5" fill="#3b2418"/><circle cx="114" cy="96" r="2.3" fill="#120a08"/><circle cx="115.6" cy="94.4" r="1.2" fill="#fff"/>
<path d="M75 96Q86 87 97 96M103 96Q114 87 125 96" stroke="#1c120e" stroke-width="2.3" fill="none" stroke-linecap="round"/><path d="M75 96l-3-2.5M125 96l3-2.5" stroke="#1c120e" stroke-width="1.8" stroke-linecap="round"/>
<ellipse class="lid" cx="86" cy="94" rx="12" ry="8"/><ellipse class="lid" cx="114" cy="94" rx="12" ry="8"/>
<path d="M100 101Q96.5 112 98.5 115Q102 117 105 114" stroke="#a8694a" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<path class="mc" d="M91.5 122Q100 129 108.5 122" stroke="#a62a47" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse class="mo" cx="100" cy="124" rx="6" ry="3.8" fill="#8e1f3a"/>
</g></svg>`}
function niraSay(msg,ms){const b=$("#nbub");if(!b||$("#npanel.on"))return;b.textContent=msg;b.classList.add("on");clearTimeout(nTO);nTO=setTimeout(()=>b.classList.remove("on"),ms||3600);const n=$("#nira");if(n){n.classList.add("speaking");setTimeout(()=>n.classList.remove("speaking"),Math.min(1600,(msg.length||10)*45))}}
function niraCheer(msg){niraSay(msg,3200)}
function niraReact(){}
function niraAns(){}
function niraStop(){const e=$("#nira");if(e)e.remove()}
const NSTEPS=[
{t:"Namaste! I'm Sunshine 🙏",h:`<p>I'm your study assistant for the <b>RRB JE CBT 2 Electronics</b> exam.</p><p>I will help you find what to study first, what to practise, and what you can safely skip.</p>`},
{t:"Everything for CBT 2, in one place",h:`<ul><li>📚 <b>Syllabus tracker</b> with 74 topics and tiers</li><li>📝 <b>PYQs</b> from 5 papers, sorted topic by topic</li><li>➗ <b>Formula sheet</b>, numericals and a study order</li><li>🗂️ <b>Subject-wise notes</b> and a mock test tracker</li><li>📄 A printable <b>PDF study guide</b></li></ul>`},
{t:"How to get started",h:`<ol><li>Open <b>Syllabus</b> and begin with the Tier 1 subjects.</li><li>Practise the <b>PYQs</b> of each topic you finish.</li><li>Mark topics <b>Complete</b> and log your mock tests to find weak areas.</li></ol><p>Log in with Google to save your progress on every device.</p>`}];
function nRender(){const el=$("#nintro");if(!el)return;const d=NSTEPS[nStep],last=nStep==NSTEPS.length-1;
el.innerHTML=`<div class="nic" role="dialog" aria-modal="true" aria-label="Meet Sunshine"><div class="nip">${nSVG("0 8 200 242")}</div><div class="nbody"><div class="ndots">${NSTEPS.map((_,i)=>`<i class="${i==nStep?"on":""}"></i>`).join("")}</div><h3>${d.t}</h3>${d.h}<div class="ncta">${nStep?'<button class="btn" data-nx="back">← Back</button>':""}${last?'<button class="btn p" data-nx="go">Start studying →</button><button class="btn" data-nx="skip">Close</button>':'<button class="btn p" data-nx="step">Next →</button><button class="btn" data-nx="skip">Skip intro</button>'}</div></div></div>`;
const c=el.querySelector(".nic");c.classList.add("speaking");setTimeout(()=>c.classList.remove("speaking"),1500)}
function niraIntro(s){nStep=s||0;if(!$("#nintro")){const e=document.createElement("div");e.id="nintro";e.className="ni";document.body.append(e)}$("#npanel")&&$("#npanel").classList.remove("on");nRender()}
function nClose(){const e=$("#nintro");if(e)e.remove();try{localStorage.setItem(NKEY,"1")}catch(_){}}
function focusTick(){const f=window.nFocus;if(!f)return;const left=f.end-Date.now();if(left<=0){niraFocusStop(0);return}const s=Math.ceil(left/1000),tm=Math.floor(s/60)+":"+String(s%60).padStart(2,"0"),b=$("#fbtn");if(b)b.textContent=(f.brk?"☕ ":"⏱ ")+tm;document.title="("+tm+") "+nOT}
function focusStart(m){if(m=="0"){niraFocusStop(1);return}const brk=m[0]=="b",mins=+(brk?m.slice(1):m);window.nFocus={end:Date.now()+mins*6e4,brk,mins};try{localStorage.setItem("nira-focus",JSON.stringify(window.nFocus))}catch(e){}nOT=nOT||document.title;clearInterval(nFT);nFT=setInterval(focusTick,1000);focusTick();sfx("ok");niraSay(brk?"Break time. Stretch and drink some water.":"Focus mode is on for "+mins+" minutes. I will stay quiet. All the best!",3600)}
function niraFocusStop(manual){const f=window.nFocus;window.nFocus=null;clearInterval(nFT);try{localStorage.removeItem("nira-focus")}catch(e){}const b=$("#fbtn");if(b)b.textContent="⏱️";if(nOT){document.title=nOT;nOT=0}if(manual){niraSay("Timer stopped.",2000)}else{sfx("bell");niraSay(f&&f.brk?"Break is over. Let's get back to studying.":"Focus session complete. Take a short break.",5000)}}
function niraSync(){if(window.state&&state.catOff){niraStop();return}if($("#nira"))return;
const e=document.createElement("div");e.id="nira";e.className="nira";e.innerHTML=`<div class="npanel" id="npanel"><div class="nph"><div class="nav">${nSVG("30 20 140 140",1)}</div><div><b>Sunshine</b><small>Your study assistant</small></div></div><button class="npi" data-nx="ask"><span>💬</span>Ask a doubt</button><button class="npi" data-nx="next"><span>📌</span>What should I study next?</button><button class="npi" data-nx="prog"><span>📊</span>My progress</button><button class="npi" data-nx="quiz"><span>🧠</span>Quick quiz</button><button class="npi" data-nx="f25"><span>⏱</span>Focus 25 min</button><button class="npi" data-nx="meet"><span>👋</span>Meet Sunshine</button><button class="npi" data-nx="about"><span>🌐</span>About this website</button><button class="npi" data-nx="how"><span>🎯</span>How to get started</button><button class="nphide" data-nx="hide">Hide Sunshine</button></div><div class="nbub" id="nbub" role="status"></div><button class="nav" id="ncat" data-nx="toggle" aria-label="Open Sunshine, your study assistant">${nSVG("30 20 140 140",1)}<span class="ndot"></span></button><div class="ntag">Sunshine · Study assistant</div>`;document.body.append(e);
try{const f=JSON.parse(localStorage.getItem("nira-focus")||"null");if(f&&f.end>Date.now()){window.nFocus=f;nOT=document.title;nFT=setInterval(focusTick,1000);focusTick()}}catch(_){}
let seen=1;try{seen=localStorage.getItem(NKEY)}catch(_){}
if(!seen)setTimeout(()=>{if(!$("#nintro"))niraIntro(0)},900);
else if(!sessionStorage.getItem("nira-hi")){try{sessionStorage.setItem("nira-hi","1")}catch(_){}setTimeout(()=>niraSay(typeof user!="undefined"&&user?"Welcome back, "+nName()+"! Let's continue where you left off.":"Welcome back! Sign in with Google and I'll call you by name.",4200),1200)}}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-nx]");const p=$("#npanel");
if(!b){if(p&&p.classList.contains("on")&&!e.target.closest("#nira"))p.classList.remove("on");return}
const k=b.dataset.nx;
if(k=="step"){nStep=Math.min(nStep+1,NSTEPS.length-1);nRender();sfx("pop")}else if(k=="toggle"){if(p){p.classList.toggle("on");const bb=$("#nbub");if(bb)bb.classList.remove("on");sfx("pop")}}
else if(k=="meet")niraIntro(0);else if(k=="about")niraIntro(1);else if(k=="how")niraIntro(2);
else if(k=="back"){nStep=Math.max(nStep-1,0);nRender()}
else if(k=="skip")nClose();else if(k=="go"){nClose();location.hash="#syllabus"}
else if(k=="hide"){if(window.state){state.catOff=true;try{save()}catch(_){}}niraStop()}});
document.addEventListener("keydown",e=>{if(e.key=="Escape"){if($("#nintro"))nClose();const p=$("#npanel");if(p)p.classList.remove("on")}});

/* ================= ASSISTANT: doubts, selection, PYQ, quiz ================= */
const nq=(s,r)=>(r||document).querySelector(s);
const nEnc=encodeURIComponent,nEsc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function nName(){const u=typeof user!="undefined"&&user;if(!u)return"friend";const m=u.user_metadata||{};return String(m.full_name||m.name||(u.email||"friend").split("@")[0]).trim().split(/\s+/)[0]}
function nModal(title,html){let m=nq("#nask");if(!m){m=document.createElement("div");m.id="nask";m.className="ni";document.body.append(m)}
  m.innerHTML=`<div class="nask-c" role="dialog" aria-modal="true" aria-label="${nEsc(title)}"><button class="nask-x" data-nx="close" aria-label="Close">✕</button><div class="nask-h"><div class="nask-av">${nSVG("30 20 140 140",1)}</div><b>${title}</b></div><div class="nask-b">${html}</div></div>`;const p=nq("#npanel");p&&p.classList.remove("on")}
const nCloseAsk=()=>{const m=nq("#nask");m&&m.remove()};
const nGoogle=t=>"https://www.google.com/search?q="+nEnc(t+" explained in Hindi and English");
const nCut=(t,n)=>{t=String(t||"").replace(/\s+/g," ").trim();if(t.length<=n)return t;const c=t.slice(0,n),i=Math.max(c.lastIndexOf(". "),c.lastIndexOf("। "));return(i>n*.5?c.slice(0,i+1):c.replace(/\s\S*$/,"")+"…")};
async function nJSON(u){const r=await fetch(u);if(!r.ok)throw 0;return r.json()}
async function nWiki(q){
  const tries=q.split(/\s+/).length<=3?[q+" electronics",q]:[q];
  for(const t of tries){try{const s=await nJSON("https://en.wikipedia.org/w/api.php?action=query&list=search&srlimit=1&format=json&origin=*&srsearch="+nEnc(t));const h=s.query.search[0];if(!h)continue;
    const p=await nJSON("https://en.wikipedia.org/api/rest_v1/page/summary/"+nEnc(h.title.replace(/ /g,"_")));if(p.extract)return{title:p.title,text:nCut(p.extract,520),url:p.content_urls.desktop.page}}catch(e){}}
  return null}
async function nHindi(t){try{const j=await nJSON("https://api.mymemory.translated.net/get?langpair=en|hi&q="+nEnc(nCut(t,480)));const x=j.responseData&&j.responseData.translatedText;return x&&!/MYMEMORY|QUERY LENGTH/i.test(x)?x:null}catch(e){return null}}
/* hint = {en, hi, ans}: PYQ ke liye apna likha hua explanation */
async function nAsk(text,hint,fresh){
  text=nCut(text,400);if(!text)return;sfx("pop");
  if(fresh)try{window.open(nGoogle(text),"_blank","noopener")}catch(e){}
  const tr="https://translate.google.com/?sl=en&tl=hi&op=translate&text="+nEnc(text);
  const links=`<div class="nask-l"><a class="btn" target="_blank" rel="noopener" href="${nGoogle(text)}">🔎 Google</a><a class="btn" target="_blank" rel="noopener" href="${tr}">🇮🇳 हिंदी अनुवाद</a></div>`;
  const own=hint&&(hint.en||hint.hi)?`<div class="nask-s"><b>📘 Explanation</b>${hint.en?`<p>${nEsc(hint.en)}</p>`:""}${hint.hi?`<p lang="hi">${nEsc(hint.hi)}</p>`:""}</div>`:"";
  const ans=hint&&hint.ans?`<p class="nask-a">✅ Correct answer: <b>${nEsc(hint.ans)}</b></p>`:"";
  const q=`<blockquote>${nEsc(text)}</blockquote>`;
  nModal("Ask Sunshine",q+ans+own+'<p class="nask-w" id="nwait">Searching the internet and preparing Hindi + English… 🔍</p>'+links);
  const w=await nWiki(hint&&hint.key||text),box=nq("#nwait");if(!box||!nq("#nask"))return;
  if(!w){box.outerHTML=`<p class="nask-w">I could not find a short summary for this. A Google search is open in a new tab. You can also tap Google or the Hindi translate button below.</p>`;return}
  const hi=await nHindi(w.text);if(!nq("#nask"))return;
  box.outerHTML=`<div class="nask-s"><b>🇬🇧 English</b><p>${nEsc(w.text)}</p></div>${hi?`<div class="nask-s"><b>🇮🇳 हिंदी</b><p lang="hi">${nEsc(hi)}</p></div>`:""}<p class="nask-src">Source: <a target="_blank" rel="noopener" href="${w.url}">Wikipedia · ${nEsc(w.title)}</a>. Quick summary only, please verify with your notes.</p>`}
function nAskBox(pre){nModal("Ask a doubt",`<p>Type a topic, term or question. I will search the internet and answer in Hindi + English.</p><textarea id="naskq" rows="3" placeholder="e.g. What is Schmitt trigger?">${nEsc(pre||"")}</textarea><div class="nask-l"><button class="btn p" data-nx="go-ask">🔎 Explain</button><button class="btn" data-nx="clip">📋 Use copied text</button></div><p class="nask-src">Tip: copy text from a PDF in another tab, come back here and tap "Use copied text".</p>`);const t=nq("#naskq");t&&t.focus()}
/* PYQ */
function nPYQ(id){const x=(window.PQ||PQ||[]).find(y=>y.i==id);if(!x)return;
  const opts=x.o&&x.o.length?" Options: "+x.o.map((o,k)=>"ABCD"[k]+") "+o).join(" ; "):"";
  nAsk(x.q+opts,{en:x.e,hi:x.eh,ans:x.a>=0&&x.o[x.a]?"ABCD"[x.a]+") "+x.o[x.a]:"",key:x.q},true)}
/* next / progress / quiz */
function nNext(){const L=Object.keys(nameOf).filter(c=>state.st[c]!=3).sort((a,b)=>cnt(b).n-cnt(a).n).slice(0,3);
  nModal("What next?",L.length?`<p>Most asked topics you have not completed:</p>${L.map(c=>`<div class="nask-s"><b>${c} ${nEsc(nameOf[c])}</b><p>${cnt(c).n} questions in past papers</p><a class="btn" href="#pyq/${c}" data-nx="close">Practise PYQs</a></div>`).join("")}<div class="nask-l"><a class="btn p" href="#syllabus" data-nx="close">Open syllabus</a></div>`:"<p>All topics are complete. Time for mock tests! 🎉</p>")}
function nProg(){const ks=Object.keys(nameOf),done=ks.filter(c=>state.st[c]==3).length,days=state.exam?Math.ceil((new Date(state.exam)-Date.now())/864e5):0,best=state.mocks.length?Math.max(...state.mocks.map(mnet)).toFixed(1):"–";
  nModal("My progress",`<p class="nask-big">${progress()}%</p><p>${done} of ${ks.length} topics complete<br>Mock tests: ${state.mocks.length} · Best net: ${best}${days>0?`<br>${days} days to the exam`:""}</p>`+(typeof user!="undefined"&&user?"":'<p class="nask-src">Sign in with Google to save this on every device.</p>'))}
const NQZ=[["AND gate: output for inputs 1 and 0?",["0","1","Undefined"],0],["Unit of capacitance?",["Henry","Farad","Ohm"],1],["A diode conducts in which bias?",["Forward","Reverse","Both"],0],["Decimal 5 in binary?",["101","110","011"],0],["Ideal op-amp input impedance?",["Zero","Infinite","50 ohm"],1],["8085 is a ___ bit microprocessor.",["4","8","16"],1],["Which gate is universal?",["XOR","NAND","AND"],1],["Diodes in a bridge rectifier?",["2","4","6"],1],["PN junctions in an SCR?",["2","3","4"],1],["KCL is based on conservation of?",["Energy","Charge","Momentum"],1]];
let nQi=-1;
function nQuiz(){let i;do i=Math.floor(Math.random()*NQZ.length);while(i==nQi);nQi=i;const q=NQZ[i];nModal("Quick quiz",`<p><b>${nEsc(q[0])}</b></p><div class="nask-l" style="flex-direction:column">${q[1].map((o,k)=>`<button class="btn" data-nqa="${k}">${nEsc(o)}</button>`).join("")}</div><p id="nqr"></p>`)}
document.addEventListener("click",e=>{
  const a=e.target.closest&&e.target.closest("[data-ask]");if(a){e.preventDefault();e.stopPropagation();nPYQ(a.dataset.ask);return}
  const qa=e.target.closest&&e.target.closest("[data-nqa]");if(qa){const q=NQZ[nQi],ok=+qa.dataset.nqa==q[2];nq("#nqr").innerHTML=(ok?"✅ Correct!":"❌ Answer: <b>"+nEsc(q[1][q[2]])+"</b>")+' <button class="btn p" data-nx="quiz">Next question</button>';sfx(ok?"ok":"pop");return}
  const b=e.target.closest&&e.target.closest("[data-nx]");if(!b)return;const k=b.dataset.nx;
  if(k=="close"){nCloseAsk();return}
  if(k=="ask")nAskBox();else if(k=="next")nNext();else if(k=="prog")nProg();else if(k=="quiz")nQuiz();
  else if(k=="f25"){focusStart("25");nq("#npanel")&&nq("#npanel").classList.remove("on")}
  else if(k=="go-ask"){const t=nq("#naskq");t&&t.value.trim()&&nAsk(t.value,null,true)}
  else if(k=="clip"){(async()=>{try{const t=await navigator.clipboard.readText();if(t&&t.trim())nAsk(t,null,true);else nAskBox()}catch(e){nAskBox();const t=nq("#naskq");t&&(t.placeholder="Paste your copied text here (Ctrl+V), then tap Explain")}})()}
},true);
document.addEventListener("keydown",e=>{if(e.key=="Escape")nCloseAsk()});
/* text select -> floating "Ask Sunshine" */
let nSelBtn=null,nSelT=0,nSelTxt="";
function nSelHide(){if(nSelBtn){nSelBtn.remove();nSelBtn=null}}
function nSelCheck(){const s=getSelection();if(!s||s.isCollapsed||!s.rangeCount)return nSelHide();const t=s.toString().replace(/\s+/g," ").trim();
  const n=s.anchorNode&&(s.anchorNode.nodeType==1?s.anchorNode:s.anchorNode.parentElement);
  if(t.length<2||t.length>600||(n&&n.closest&&n.closest("#nira,#nask,#nintro,input,textarea,.nsel")))return nSelHide();
  nSelTxt=t;const r=s.getRangeAt(0).getBoundingClientRect();if(!r.width&&!r.height)return nSelHide();
  if(!nSelBtn){nSelBtn=document.createElement("button");nSelBtn.type="button";nSelBtn.className="nsel";nSelBtn.textContent="🌞 Ask Sunshine";
    nSelBtn.addEventListener("pointerdown",e=>e.preventDefault());nSelBtn.addEventListener("click",e=>{e.stopPropagation();const t=nSelTxt;nSelHide();getSelection().removeAllRanges();nAsk(t,null,true)});document.body.append(nSelBtn)}
  const w=nSelBtn.offsetWidth||120;nSelBtn.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+"px";
  nSelBtn.style.top=Math.min(innerHeight-46,r.bottom+10)+"px"}
document.addEventListener("selectionchange",()=>{clearTimeout(nSelT);nSelT=setTimeout(nSelCheck,260)});
addEventListener("scroll",nSelHide,{passive:true});

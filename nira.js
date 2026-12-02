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
<circle cx="78" cy="111" r="9" fill="#ee6f7e" opacity=".3"/><circle cx="122" cy="111" r="9" fill="#ee6f7e" opacity=".3"/>
<path class="nhr" d="M63 94Q60 44 100 39Q82 53 76 74Q72 87 74 102Q67 105 63 94Z"/><path class="nhr" d="M137 94Q140 44 100 39Q118 53 124 74Q128 87 126 102Q133 105 137 94Z"/>
<path d="M100 39L100 50" stroke="#3d3659" stroke-width="1.6"/><path d="M82 52Q92 44 99 43M118 52Q108 44 101 43" stroke="#3d3659" stroke-width="1.4" fill="none" opacity=".8"/>
<circle cx="100" cy="72" r="3.1" fill="#d61f45"/><g fill="#fff" stroke="#e9d9b0" stroke-width=".6"><circle cx="124" cy="46" r="4"/><circle cx="131" cy="53" r="4"/><circle cx="135" cy="62" r="3.8"/><circle cx="127" cy="42" r="3.4"/></g><g fill="#f2c14e"><circle cx="124" cy="46" r="1.2"/><circle cx="131" cy="53" r="1.2"/><circle cx="135" cy="62" r="1.2"/><circle cx="127" cy="42" r="1.1"/></g>
<path d="M77 80Q86 73 96 79M104 79Q114 73 123 80" stroke="#2a1a18" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<path d="M74 97Q86 84 98 97Q86 107 74 97Z" fill="#fff"/><circle cx="86" cy="96.5" r="5.4" fill="#5a2f1c"/><circle cx="86" cy="96.5" r="3.4" fill="#140a07"/><circle cx="88.4" cy="94" r="1.9" fill="#fff"/><circle cx="83.6" cy="99" r=".9" fill="#fff" opacity=".8"/>
<path d="M102 97Q114 84 126 97Q114 107 102 97Z" fill="#fff"/><circle cx="114" cy="96.5" r="5.4" fill="#5a2f1c"/><circle cx="114" cy="96.5" r="3.4" fill="#140a07"/><circle cx="116.4" cy="94" r="1.9" fill="#fff"/><circle cx="111.6" cy="99" r=".9" fill="#fff" opacity=".8"/>
<path d="M74 97Q86 85 98 97M102 97Q114 85 126 97" stroke="#140a07" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M74 97l-3-2M126 97l3-2" stroke="#140a07" stroke-width="1.4" stroke-linecap="round"/>
<ellipse class="lid" cx="86" cy="94" rx="13" ry="9"/><ellipse class="lid" cx="114" cy="94" rx="13" ry="9"/>
<path d="M99 106Q97.5 111 99 113Q101.5 114 103 112" stroke="#a8694a" stroke-width="1.4" fill="none" stroke-linecap="round"/>
<path class="mc" d="M92 121Q96 118 100 120Q104 118 108 121Q100 130 92 121Z" fill="#d6284f"/><path class="mc" d="M94 121.5Q100 123.5 106 121.5" stroke="#8e1030" stroke-width="1" fill="none"/><ellipse class="mo" cx="100" cy="123" rx="6" ry="4" fill="#8e1f3a"/>
</g></svg>`}
function niraSay(msg,ms){const b=$("#nbub");if(!b||$("#npanel.on"))return;b.textContent=msg;b.classList.add("on");clearTimeout(nTO);nTO=setTimeout(()=>b.classList.remove("on"),ms||3600);const n=$("#nira");if(n){n.classList.add("speaking");setTimeout(()=>n.classList.remove("speaking"),Math.min(1600,(msg.length||10)*45))}}
function niraCheer(msg){niraSay(msg,3200)}
function niraReact(){}
function niraAns(){}
function niraStop(){const e=$("#nira");if(e)e.remove()}
const NSTEPS=[
{t:"Hello, I'm Sunshine ☀️",h:`<p>Hi <b>${nName()}</b>! I'm the little light on your study table.</p><p>Every great journey has someone cheering from the side, and today that is me. 💛</p>`},
{t:"Your dream has a seat reserved",h:`<p>One day you'll wear that <b>Railway JE</b> ID card, and this page will be where it quietly began.</p><ul><li>📚 Syllabus tracker, 74 topics</li><li>📝 PYQs with explanations, just tap <b>Ask Google AI</b></li><li>➗ Formulas, numericals and mock tracker</li></ul>`},
{t:"Let's do this together",h:`<ol><li>Study one topic. Mark it <b>Complete</b>.</li><li>Stuck? Select any text and tap <b>Ask Google AI</b>. You'll get a simple Hindi explanation.</li><li>Tired? Come back, I'll be right here. Always.</li></ol><p>Sign in with Google so I can remember you by name. 🌸</p>`}];
function nRender(){const el=$("#nintro");if(!el)return;const d=NSTEPS[nStep],last=nStep==NSTEPS.length-1;
el.innerHTML=`<div class="nic" role="dialog" aria-modal="true" aria-label="Meet Sunshine"><div class="nip">${nSVG("0 8 200 242")}</div><div class="nbody"><div class="ndots">${NSTEPS.map((_,i)=>`<i class="${i==nStep?"on":""}"></i>`).join("")}</div><h3>${d.t}</h3>${d.h}<div class="ncta">${nStep?'<button class="btn" data-nx="back">← Back</button>':""}${last?'<button class="btn p" data-nx="go">Start studying →</button><button class="btn" data-nx="skip">Close</button>':'<button class="btn p" data-nx="step">Next →</button><button class="btn" data-nx="skip">Skip intro</button>'}</div></div></div>`;
const c=el.querySelector(".nic");c.classList.add("speaking");setTimeout(()=>c.classList.remove("speaking"),1500)}
function niraIntro(s){nStep=s||0;if(!$("#nintro")){const e=document.createElement("div");e.id="nintro";e.className="ni";document.body.append(e)}$("#npanel")&&$("#npanel").classList.remove("on");nRender()}
function nClose(){const e=$("#nintro");if(e)e.remove();try{localStorage.setItem(NKEY,"1")}catch(_){}}
function focusTick(){const f=window.nFocus;if(!f)return;const left=f.end-Date.now();if(left<=0){niraFocusStop(0);return}const s=Math.ceil(left/1000),tm=Math.floor(s/60)+":"+String(s%60).padStart(2,"0"),b=$("#fbtn");if(b)b.textContent=(f.brk?"☕ ":"⏱ ")+tm;document.title="("+tm+") "+nOT}
function focusStart(m){if(m=="0"){niraFocusStop(1);return}const brk=m[0]=="b",mins=+(brk?m.slice(1):m);window.nFocus={end:Date.now()+mins*6e4,brk,mins};try{localStorage.setItem("nira-focus",JSON.stringify(window.nFocus))}catch(e){}nOT=nOT||document.title;clearInterval(nFT);nFT=setInterval(focusTick,1000);focusTick();sfx("ok");niraSay(brk?"Break time. Stretch and drink some water.":"Focus mode is on for "+mins+" minutes. I will stay quiet. All the best!",3600)}
function niraFocusStop(manual){const f=window.nFocus;window.nFocus=null;clearInterval(nFT);try{localStorage.removeItem("nira-focus")}catch(e){}const b=$("#fbtn");if(b)b.textContent="⏱️";if(nOT){document.title=nOT;nOT=0}if(manual){niraSay("Timer stopped.",2000)}else{sfx("bell");niraSay(f&&f.brk?"Break is over. Let's get back to studying.":"Focus session complete. Take a short break.",5000)}}
function niraSync(){if(window.state&&state.catOff){state.catOff=false;try{save()}catch(_){}}if($("#nira"))return;
const e=document.createElement("div");e.id="nira";e.className="nira";e.innerHTML=`<div class="npanel" id="npanel"><div class="nph"><div class="nav">${nSVG("30 20 140 140",1)}</div><div><b>Sunshine</b><small>Your study assistant</small></div></div><button class="npi" data-nx="ask"><span>💬</span>Ask a doubt</button><button class="npi" data-nx="plan"><span>📅</span>Today's plan</button><button class="npi" data-nx="pq"><span>🎯</span>PYQ practice</button><button class="npi" data-nx="weak"><span>🔁</span>Revise my mistakes</button><button class="npi" data-nx="flash"><span>⚡</span>Formula flash</button><button class="npi" data-nx="next"><span>📌</span>What should I study next?</button><button class="npi" data-nx="prog"><span>📊</span>My progress</button><button class="npi" data-nx="meet"><span>👋</span>Meet Sunshine</button><button class="npi" data-nx="about"><span>🌐</span>About this website</button><button class="npi" data-nx="how"><span>🎯</span>How to get started</button></div><div class="nbub" id="nbub" role="status"></div><button class="nav" id="ncat" data-nx="toggle" aria-label="Open Sunshine, your study assistant">${nSVG("30 20 140 140",1)}</button><div class="ntag">Sunshine · Study assistant</div>`;document.body.append(e);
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
else if(k=="skip")nClose();else if(k=="go"){nClose();location.hash="#syllabus"}});
document.addEventListener("keydown",e=>{if(e.key=="Escape"){if($("#nintro"))nClose();const p=$("#npanel");if(p)p.classList.remove("on")}});

/* ================= ASSISTANT: doubts, selection, PYQ, quiz ================= */
const nq=(s,r)=>(r||document).querySelector(s);
const nEnc=encodeURIComponent,nEsc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function nName(){const u=typeof user!="undefined"&&user;if(!u)return"friend";const m=u.user_metadata||{};return String(m.full_name||m.name||(u.email||"friend").split("@")[0]).trim().split(/\s+/)[0]}
function nModal(title,html){let m=nq("#nask");if(!m){m=document.createElement("div");m.id="nask";m.className="ni";document.body.append(m)}
  m.innerHTML=`<div class="nask-c" role="dialog" aria-modal="true" aria-label="${nEsc(title)}"><button class="nask-x" data-nx="close" aria-label="Close">✕</button><div class="nask-h"><div class="nask-av">${nSVG("30 20 140 140",1)}</div><b>${title}</b></div><div class="nask-b">${html}</div></div>`;const p=nq("#npanel");p&&p.classList.remove("on")}
const nCloseAsk=()=>{const m=nq("#nask");m&&m.remove()};
/* Google AI ko Devanagari Hindi mein jawab dene ka nirdesh. Technical terms English mein. */
let nLastQ="",nLastAns="";
function nPrompt(t,ans){return t+"\n\n"+(ans?"सही उत्तर: "+ans+"। ":"")+"कृपया इसे आसान देवनागरी हिंदी में छोटे steps में समझाओ। Technical terms (जैसे voltage, diode, gain) English में ही लिखो।"}
/* naam wala tab: har baar usi tab mein khulta hai, naya popup ya naya tab nahi banta */
function nGAI(t,ans){t=nCut(t,500);if(!t)return;nLastQ=t;nLastAns=ans||"";sfx("pop");window.open("https://www.google.com/search?udm=50&q="+nEnc(nPrompt(t,ans)),"sunshine_ai")}
const nCut=(t,n)=>{t=String(t||"").replace(/\s+/g," ").trim();if(t.length<=n)return t;const c=t.slice(0,n),i=Math.max(c.lastIndexOf(". "),c.lastIndexOf("। "));return(i>n*.5?c.slice(0,i+1):c.replace(/\s\S*$/,"")+"…")};
/* PYQ ka apna likha explanation ho to modal mein dikhao, warna sidha Google AI */
function nAsk(text,hint){nGAI(text,hint&&hint.ans)}
function nAskBox(pre){nModal("Ask a doubt",`<p>Koi topic, term ya question likho. Google AI usse Hindi mein samjhayega (technical terms English mein).</p><textarea id="naskq" rows="3" placeholder="e.g. What is Schmitt trigger?">${nEsc(pre||"")}</textarea><div class="nask-l"><button class="btn p" data-nx="go-ask">🤖 Ask Google AI</button><button class="btn" data-nx="clip">📋 Use copied text</button></div><p class="nask-src">Tip: copy text from a PDF in another tab, come back here and tap "Use copied text".</p>`);const t=nq("#naskq");t&&t.focus()}
/* PYQ */
function nPYQ(id){const x=(window.PQ||PQ||[]).find(y=>y.i==id);if(!x)return;
  const opts=x.o&&x.o.length?"\n"+x.o.map((o,k)=>"ABCD"[k]+") "+o).join("\n"):"",ans=x.a>=0&&x.o[x.a]?"ABCD"[x.a]+") "+x.o[x.a]:"";
  if(x.e||x.eh){nLastQ=nCut(x.q+opts,500);nLastAns=ans;nModal("Explanation",`<blockquote>${nEsc(x.q)}</blockquote><p class="nask-a">✅ Sahi jawab: <b>${nEsc(ans)}</b></p><div class="nask-s"><p lang="hi">${nEsc(x.eh||x.e)}</p></div><div class="nask-l"><button class="btn p" data-nx="gai">🤖 Ask Google AI</button></div>`)}
  else nGAI(x.q+opts,ans)}
/* next / progress / quiz */
function nNext(){const L=Object.keys(nameOf).filter(c=>state.st[c]!=3).sort((a,b)=>cnt(b).n-cnt(a).n).slice(0,3);
  nModal("What next?",L.length?`<p>Most asked topics you have not completed:</p>${L.map(c=>`<div class="nask-s"><b>${c} ${nEsc(nameOf[c])}</b><p>${cnt(c).n} questions in past papers</p><a class="btn" href="#pyq/${c}" data-nx="close">Practise PYQs</a></div>`).join("")}<div class="nask-l"><a class="btn p" href="#syllabus" data-nx="close">Open syllabus</a></div>`:"<p>All topics are complete. Time for mock tests! 🎉</p>")}
function nProg(){const ks=Object.keys(nameOf),done=ks.filter(c=>state.st[c]==3).length,days=state.exam?Math.ceil((new Date(state.exam)-Date.now())/864e5):0,best=state.mocks.length?Math.max(...state.mocks.map(mnet)).toFixed(1):"–";
  nModal("My progress",`<p class="nask-big">${progress()}%</p><p>🔥 ${nStreak()} din ka streak<br>${done} of ${ks.length} topics complete<br>Mock tests: ${state.mocks.length} · Best net: ${best}${days>0?`<br>${days} days to the exam`:""}</p>`+(typeof user!="undefined"&&user?"":'<p class="nask-src">Sign in with Google to save this on every device.</p>'))}
const NQZ=[["AND gate: output for inputs 1 and 0?",["0","1","Undefined"],0],["Unit of capacitance?",["Henry","Farad","Ohm"],1],["A diode conducts in which bias?",["Forward","Reverse","Both"],0],["Decimal 5 in binary?",["101","110","011"],0],["Ideal op-amp input impedance?",["Zero","Infinite","50 ohm"],1],["8085 is a ___ bit microprocessor.",["4","8","16"],1],["Which gate is universal?",["XOR","NAND","AND"],1],["Diodes in a bridge rectifier?",["2","4","6"],1],["PN junctions in an SCR?",["2","3","4"],1],["KCL is based on conservation of?",["Energy","Charge","Momentum"],1]];
let nQi=-1;
function nQuiz(){let i;do i=Math.floor(Math.random()*NQZ.length);while(i==nQi);nQi=i;const q=NQZ[i];nModal("Quick quiz",`<p><b>${nEsc(q[0])}</b></p><div class="nask-l" style="flex-direction:column">${q[1].map((o,k)=>`<button class="btn" data-nqa="${k}">${nEsc(o)}</button>`).join("")}</div><p id="nqr"></p>`)}
document.addEventListener("click",e=>{
  const a=e.target.closest&&e.target.closest("[data-ask]");if(a){e.preventDefault();e.stopPropagation();nPYQ(a.dataset.ask);return}
  const qa=e.target.closest&&e.target.closest("[data-nqa]");if(qa){const q=NQZ[nQi],ok=+qa.dataset.nqa==q[2];nq("#nqr").innerHTML=(ok?"✅ Correct!":"❌ Answer: <b>"+nEsc(q[1][q[2]])+"</b>")+' <button class="btn p" data-nx="quiz">Next question</button>';sfx(ok?"ok":"pop");return}
  const b=e.target.closest&&e.target.closest("[data-nx]");if(!b)return;const k=b.dataset.nx;
  if(k=="close"){nCloseAsk();return}
  if(k=="gai"){nGAI(nLastQ,nLastAns);return}
  if(k=="gai-old"){const u="https://www.google.com/search?udm=50&q="+nEnc(nLastQ+" (Hindi mein samjhao, technical terms English mein)");
    if(innerWidth<700)window.open(u,"_blank");else{const w=Math.min(520,screen.availWidth*.4),h=screen.availHeight*.92;window.open(u,"sunshine_ai","popup=yes,width="+w+",height="+h+",left="+(screen.availLeft+screen.availWidth-w-8)+",top="+(screen.availTop+30))}return}
  if(k=="ask")nAskBox();else if(k=="next")nNext();else if(k=="prog")nProg();else if(k=="quiz"||k=="pq")nPQ();else if(k=="plan")nPlan();else if(k=="weak")nWeak();else if(k=="flash")nFlash(1);else if(k=="pqn")nPQ();
  else if(k=="f25"){focusStart("25");nq("#npanel")&&nq("#npanel").classList.remove("on")}
  else if(k=="go-ask"){const t=nq("#naskq");t&&t.value.trim()&&nAsk(t.value,null)}
  else if(k=="clip"){(async()=>{try{const t=await navigator.clipboard.readText();if(t&&t.trim())nAsk(t,null);else nAskBox()}catch(e){nAskBox();const t=nq("#naskq");t&&(t.placeholder="Paste your copied text here (Ctrl+V), then tap Explain")}})()}
},true);
document.addEventListener("keydown",e=>{if(e.key=="Escape")nCloseAsk()});
/* text select -> floating "Ask Sunshine" */
let nSelBtn=null,nSelT=0,nSelTxt="";
function nSelHide(){if(nSelBtn){nSelBtn.remove();nSelBtn=null}}
function nSelCheck(){const s=getSelection();if(!s||s.isCollapsed||!s.rangeCount)return nSelHide();const t=s.toString().replace(/\s+/g," ").trim();
  const n=s.anchorNode&&(s.anchorNode.nodeType==1?s.anchorNode:s.anchorNode.parentElement);
  if(t.length<2||t.length>600||(n&&n.closest&&n.closest("#nira,#nask,#nintro,input,textarea,.nsel")))return nSelHide();
  nSelTxt=t;const r=s.getRangeAt(0).getBoundingClientRect();if(!r.width&&!r.height)return nSelHide();
  if(!nSelBtn){nSelBtn=document.createElement("button");nSelBtn.type="button";nSelBtn.className="nsel";nSelBtn.textContent="🤖 Ask Google AI";
    nSelBtn.addEventListener("pointerdown",e=>e.preventDefault());nSelBtn.addEventListener("click",e=>{e.stopPropagation();const t=nSelTxt;nSelHide();getSelection().removeAllRanges();nGAI(t)});document.body.append(nSelBtn)}
  const w=nSelBtn.offsetWidth||120;nSelBtn.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+"px";
  nSelBtn.style.top=Math.min(innerHeight-46,r.bottom+10)+"px"}
document.addEventListener("selectionchange",()=>{clearTimeout(nSelT);nSelT=setTimeout(nSelCheck,260)});
addEventListener("scroll",nSelHide,{passive:true});

/* ================= Sunshine ke kaam ================= */
const nTopics=()=>Object.keys(nameOf).filter(c=>state.st[c]!=3).sort((a,b)=>cnt(b).n-cnt(a).n);
function nStreak(){try{const f=d=>d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(),k="nira-days",a=JSON.parse(localStorage.getItem(k)||"[]"),c=new Date();if(!a.includes(f(c))){a.push(f(c));localStorage.setItem(k,JSON.stringify(a.slice(-90)))}let n=0;while(a.includes(f(c))){n++;c.setDate(c.getDate()-1)}return n}catch(e){return 1}}
function nPlan(){const L=nTopics().slice(0,3),days=state.exam?Math.ceil((new Date(state.exam)-Date.now())/864e5):0,hrs=state.hrs||6;
  nModal("Today's plan",`<p>${nEsc(nName())}, ${hrs} ghante hain to ye plan:${days>0?` (exam mein ${days} din)`:""}</p>`+(L.length?`<div class="nask-s"><b>📚 Study</b>${L.map(c=>`<p>• ${c} ${nEsc(nameOf[c])} <span class="nask-src">(${cnt(c).n} PYQs)</span></p>`).join("")}</div><div class="nask-s"><b>🎯 Practice</b><p>• In topics ke 10 PYQs</p><p>• 1 formula flash ⚡</p></div>`:"<p>Saare topics complete! Aaj ek mock test do. 🎉</p>")+`<div class="nask-l"><a class="btn p" href="#syllabus" data-nx="close">Open syllabus</a><button class="btn" data-nx="pq">🎯 PYQ practice</button></div>`)}
/* PYQ practice: abhi tak na kiye hue sawaal, jawab save hota hai */
let nPQid=null;
function nPQ(){const pool=(window.PQ||PQ||[]).filter(x=>x.c&&x.o&&x.o.length&&x.a>=0);if(!pool.length){nModal("PYQ practice","<p>PYQs load ho rahe hain. Ek baar PYQ page kholo, phir dobara try karo.</p>");return}
  const fresh=pool.filter(x=>state.pq[x.i]===undefined),x=(fresh.length?fresh:pool)[Math.floor(Math.random()*(fresh.length||pool.length))];nPQid=x.i;
  nModal("PYQ practice",`<p><b>${nEsc(x.q)}</b></p><div class="nask-l" style="flex-direction:column">${x.o.map((o,k)=>`<button class="btn" data-npq="${k}"><b>${"ABCD"[k]}</b> &nbsp;${nEsc(o)}</button>`).join("")}</div><p id="nqr"></p><p class="nask-src">${x.p} · Q${x.n}${x.c?" · "+x.c+" "+nEsc(nameOf[x.c]||""):""}</p>`)}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-npq]");if(!b)return;e.stopPropagation();
  const x=(window.PQ||PQ).find(y=>y.i==nPQid),k=+b.dataset.npq,ok=k==x.a;state.pq[x.i]=k;try{save()}catch(_){}
  document.querySelectorAll("[data-npq]").forEach((u,i)=>{u.disabled=true;if(i==x.a)u.style.outline="2px solid #22c55e";else if(i==k)u.style.outline="2px solid #ef4444"});
  nLastQ=nCut(x.q+"\n"+x.o.map((o,i)=>"ABCD"[i]+") "+o).join("\n"),500);nLastAns="ABCD"[x.a]+") "+x.o[x.a];sfx(ok?"ok":"pop");
  $("#nqr").innerHTML=(ok?"✅ Correct!":"❌ Sahi jawab: <b>"+"ABCD"[x.a]+") "+nEsc(x.o[x.a])+"</b>")+(x.eh||x.e?`<span class="nask-s" style="display:block"><span lang="hi">${nEsc(x.eh||x.e)}</span></span>`:"")+'<span class="nask-l" style="display:flex"><button class="btn p" data-nx="pqn">Next ➜</button><button class="btn" data-nx="gai">🤖 Ask Google AI</button></span>'},true);
function nWeak(){const bad=(window.PQ||PQ||[]).filter(x=>state.pq[x.i]!==undefined&&state.pq[x.i]>=0&&state.pq[x.i]!=x.a),g={};bad.forEach(x=>{if(x.c)(g[x.c]=g[x.c]||[]).push(x)});const ks=Object.keys(g).sort((a,b)=>g[b].length-g[a].length).slice(0,6);
  nModal("Revise my mistakes",bad.length?`<p>${bad.length} sawaal galat hue. Inhe dobara karo:</p>${ks.map(c=>`<div class="nask-s"><b>${c} ${nEsc(nameOf[c]||"")}</b> <span class="nask-src">· ${g[c].length} galat</span><br><a class="btn" href="#pyq/${c}" data-nx="close" style="margin-top:6px;display:inline-block">Practise now</a></div>`).join("")}`:"<p>Abhi koi galti nahi mili. Pehle kuch PYQs solve karo, phir main yahan galtiyan ginungi. 💪</p>")}
let nFi=-1;
function nFlash(rev){const A=[];(typeof F!="undefined"?F:[]).forEach(g=>g[1].forEach(i=>A.push([g[0],i[0],i[1]])));if(!A.length)return;let i;do i=Math.floor(Math.random()*A.length);while(i==nFi&&A.length>1);nFi=i;const f=A[i];
  nModal("Formula flash",`<p class="nask-src">${nEsc(f[0])}</p><p><b>${nEsc(f[1])}</b></p><p class="nask-s" id="nfa" style="display:none"><code>${nEsc(f[2])}</code></p><div class="nask-l"><button class="btn" onclick="this.parentNode.previousSibling.style.display='block';this.remove()">👁 Show formula</button><button class="btn p" data-nx="flash">Next ➜</button></div>`)}
setTimeout(()=>{const n=nStreak();if(n>=2&&!sessionStorage.getItem("nira-st")){try{sessionStorage.setItem("nira-st","1")}catch(_){}setTimeout(()=>niraSay("🔥 "+n+" din se lagatar padh rahe ho! Bahut badhiya.",4000),4200)}},0);

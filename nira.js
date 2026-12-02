/* Nira: illustrated study assistant (intro, help panel, focus timer) */
let AC=null,nTO=0,nStep=0,nFT=0,nOT=0;
const NKEY="nira-intro-v3";
function sfx(k){if(window.state&&state.mute)return;let a;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state=="suspended")AC.resume();a=AC}catch(e){return}
const T=a.currentTime,tn=(f,s,d,v)=>{try{const o=a.createOscillator(),g=a.createGain();o.type="sine";o.frequency.setValueAtTime(f,T+s);g.gain.setValueAtTime(0,T+s);g.gain.linearRampToValueAtTime(v||.16,T+s+.02);g.gain.exponentialRampToValueAtTime(.001,T+s+d);o.connect(g);g.connect(a.destination);o.start(T+s);o.stop(T+s+d+.02)}catch(e){}};
if(k=="bell")[880,1175,1480].forEach((f,i)=>tn(f,i*.25,.6));else if(k=="ok")[660,880].forEach((f,i)=>tn(f,i*.1,.15));else if(k=="pop")tn(620,0,.08,.12)}
function nSVG(vb,slice){return`<svg class="nsvg" viewBox="${vb}"${slice?' preserveAspectRatio="xMidYMin slice"':""} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nira, an illustrated study assistant in a saree"><g class="nbody">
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
{t:"Namaste! I'm Nira 🙏",h:`<p>I'm your study assistant for the <b>RRB JE CBT 2 Electronics</b> exam.</p><p>I will help you find what to study first, what to practise, and what you can safely skip.</p>`},
{t:"Everything for CBT 2, in one place",h:`<ul><li>📚 <b>Syllabus tracker</b> with 74 topics and tiers</li><li>📝 <b>PYQs</b> from 5 papers, sorted topic by topic</li><li>➗ <b>Formula sheet</b>, numericals and a study order</li><li>🗂️ <b>Subject-wise notes</b> and a mock test tracker</li><li>📄 A printable <b>PDF study guide</b></li></ul>`},
{t:"How to get started",h:`<ol><li>Open <b>Syllabus</b> and begin with the Tier 1 subjects.</li><li>Practise the <b>PYQs</b> of each topic you finish.</li><li>Mark topics <b>Complete</b> and log your mock tests to find weak areas.</li></ol><p>Log in with Google to save your progress on every device.</p>`}];
function nRender(){const el=$("#nintro");if(!el)return;const d=NSTEPS[nStep],last=nStep==NSTEPS.length-1;
el.innerHTML=`<div class="nic" role="dialog" aria-modal="true" aria-label="Meet Nira"><div class="nip">${nSVG("0 8 200 242")}</div><div class="nbody"><div class="ndots">${NSTEPS.map((_,i)=>`<i class="${i==nStep?"on":""}"></i>`).join("")}</div><h3>${d.t}</h3>${d.h}<div class="ncta">${nStep?'<button class="btn" data-nx="back">← Back</button>':""}${last?'<button class="btn p" data-nx="go">Start studying →</button><button class="btn" data-nx="skip">Close</button>':'<button class="btn p" data-nx="next">Next →</button><button class="btn" data-nx="skip">Skip intro</button>'}</div></div></div>`;
const c=el.querySelector(".nic");c.classList.add("speaking");setTimeout(()=>c.classList.remove("speaking"),1500)}
function niraIntro(s){nStep=s||0;if(!$("#nintro")){const e=document.createElement("div");e.id="nintro";e.className="ni";document.body.append(e)}$("#npanel")&&$("#npanel").classList.remove("on");nRender()}
function nClose(){const e=$("#nintro");if(e)e.remove();try{localStorage.setItem(NKEY,"1")}catch(_){}}
function focusTick(){const f=window.nFocus;if(!f)return;const left=f.end-Date.now();if(left<=0){niraFocusStop(0);return}const s=Math.ceil(left/1000),tm=Math.floor(s/60)+":"+String(s%60).padStart(2,"0"),b=$("#fbtn");if(b)b.textContent=(f.brk?"☕ ":"⏱ ")+tm;document.title="("+tm+") "+nOT}
function focusStart(m){if(m=="0"){niraFocusStop(1);return}const brk=m[0]=="b",mins=+(brk?m.slice(1):m);window.nFocus={end:Date.now()+mins*6e4,brk,mins};try{localStorage.setItem("nira-focus",JSON.stringify(window.nFocus))}catch(e){}nOT=nOT||document.title;clearInterval(nFT);nFT=setInterval(focusTick,1000);focusTick();sfx("ok");niraSay(brk?"Break time. Stretch and drink some water.":"Focus mode is on for "+mins+" minutes. I will stay quiet. All the best!",3600)}
function niraFocusStop(manual){const f=window.nFocus;window.nFocus=null;clearInterval(nFT);try{localStorage.removeItem("nira-focus")}catch(e){}const b=$("#fbtn");if(b)b.textContent="⏱️";if(nOT){document.title=nOT;nOT=0}if(manual){niraSay("Timer stopped.",2000)}else{sfx("bell");niraSay(f&&f.brk?"Break is over. Let's get back to studying.":"Focus session complete. Take a short break.",5000)}}
function niraSync(){if(window.state&&state.catOff){niraStop();return}if($("#nira"))return;
const e=document.createElement("div");e.id="nira";e.className="nira";e.innerHTML=`<div class="npanel" id="npanel"><div class="nph"><div class="nav">${nSVG("30 20 140 140",1)}</div><div><b>Nira</b><small>Your study assistant</small></div></div><button class="npi" data-nx="meet"><span>👋</span>Meet Nira</button><button class="npi" data-nx="about"><span>🌐</span>About this website</button><button class="npi" data-nx="how"><span>🎯</span>How to get started</button><button class="nphide" data-nx="hide">Hide Nira</button></div><div class="nbub" id="nbub" role="status"></div><button class="nav" id="ncat" data-nx="toggle" aria-label="Open Nira, your study assistant">${nSVG("30 20 140 140",1)}<span class="ndot"></span></button><div class="ntag">Nira · Study assistant</div>`;document.body.append(e);
try{const f=JSON.parse(localStorage.getItem("nira-focus")||"null");if(f&&f.end>Date.now()){window.nFocus=f;nOT=document.title;nFT=setInterval(focusTick,1000);focusTick()}}catch(_){}
let seen=1;try{seen=localStorage.getItem(NKEY)}catch(_){}
if(!seen)setTimeout(()=>{if(!$("#nintro"))niraIntro(0)},900);
else if(!sessionStorage.getItem("nira-hi")){try{sessionStorage.setItem("nira-hi","1")}catch(_){}setTimeout(()=>niraSay("Welcome back! Let's continue where you left off.",3800),1200)}}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-nx]");const p=$("#npanel");
if(!b){if(p&&p.classList.contains("on")&&!e.target.closest("#nira"))p.classList.remove("on");return}
const k=b.dataset.nx;
if(k=="toggle"){if(p){p.classList.toggle("on");const bb=$("#nbub");if(bb)bb.classList.remove("on");sfx("pop")}}
else if(k=="meet")niraIntro(0);else if(k=="about")niraIntro(1);else if(k=="how")niraIntro(2);
else if(k=="next"){nStep=Math.min(nStep+1,NSTEPS.length-1);nRender();sfx("pop")}else if(k=="back"){nStep=Math.max(nStep-1,0);nRender()}
else if(k=="skip")nClose();else if(k=="go"){nClose();location.hash="#syllabus"}
else if(k=="hide"){if(window.state){state.catOff=true;try{save()}catch(_){}}niraStop()}});
document.addEventListener("keydown",e=>{if(e.key=="Escape"){if($("#nintro"))nClose();const p=$("#npanel");if(p)p.classList.remove("on")}});

const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const D=[
{n:"Student System",f:"Student Management System",t:"Web application",pr:"Project",c:"#3d7bff",d:"A web-based student management application that organizes and presents student information through a user-friendly interface.",ch:["Web app","HTML · CSS · JS","Front-end"],s:[["Stack","HTML, CSS, JavaScript"],["Profile","Student details"],["Academics","Courses, marks, results"],["Tracking","Attendance, timetable"],["Tests","Assessments"],["Type","Personal project"]],k:["HTML","CSS","JavaScript"],cr:["FreeCodeCamp HTML/CSS","FreeCodeCamp Front-End (React)","UI/UX Certification"]},
{n:"Food Manager",f:"Food Manager",t:"Android app concept",pr:"Concept",c:"#f59e0b",d:"An Android-based college canteen ordering concept where students browse available food items and place orders through a simple digital interface.",ch:["Android","Canteen","Ordering"],s:[["Platform","Android"],["Concept","College canteen"],["Users","Students"],["Flow","Browse, then order"],["Focus","Easy ordering"],["Type","Concept"]],k:["Android","Menu","Orders"],cr:["Power Apps Applied Skill","UI/UX Certification","1M1B Internship"]},
{n:"Generative AI",f:"Generative AI & Agents",t:"AI track",pr:"AI",c:"#a855f7",d:"Generative AI, prompt engineering, AI agents and agentic AI concepts, with Python tools for building AI applications and automation.",ch:["Gen AI","AI agents","Prompting"],s:[["Focus","Generative AI"],["Agents","AI agents, agentic AI"],["Language","Python"],["Libraries","TensorFlow, NLTK basics"],["Platform","Google Colab"],["Use","AI automation"]],k:["Python","Agents","Prompts"],cr:["Agentic AI: Data-First AI Agents","AI Projects: Python, TensorFlow, NLTK","Prompt Engineering"]},
{n:"Data Analytics",f:"Data Analytics",t:"Data track",pr:"Data",c:"#22c55e",d:"Power BI, data visualization and data analysis fundamentals, including Power BI Data Analyst (PL-300) concepts.",ch:["Power BI","Visualization","Analysis"],s:[["Tool","Power BI"],["Skill","Data visualization"],["Concepts","Analysis fundamentals"],["Cert prep","PL-300"],["Language","Python"],["Cloud","Azure storage"]],k:["Power BI","Charts","PL-300"],cr:["Power BI Data Analyst (PL-300) Prep","Basics of Data Visualization Analysis","GenAI Powered Data Analytics (Tata)"]},
{n:"Cyber Security",f:"Cyber Security",t:"Minor degree",pr:"Minor",c:"#ef4444",d:"A minor degree in Cyber Security, completed at Rathinam Global Deemed to be University, alongside networking basics and secure cloud storage skills.",ch:["Minor degree","Networking","Secure storage"],s:[["Degree","Minor, completed"],["University","Rathinam Global"],["Main degree","BCA (AI)"],["Networking","Cisco basics"],["Cloud","Secure Azure storage"]],k:["Security","Network","Azure"],cr:["Minor Degree: Cyber Security","Cybersecurity Analyst Job Simulation (Tata)","Intro to Cybersecurity Tools & Cyberattacks (Coursera)","Bits and Bytes of Computer Networking (Coursera)"]},
{n:"Web & UI/UX",f:"Web & UI/UX",t:"Front-end track",pr:"Web",c:"#06b6d4",d:"Front-end development with HTML, CSS, JavaScript and React fundamentals, guided by UI/UX principles.",ch:["Front-end","React","UI/UX"],s:[["Front-end","HTML, CSS, JavaScript"],["Library","React fundamentals"],["Design","UI/UX fundamentals"],["Tools","GitHub"],["Learning","FreeCodeCamp"],["Also","Java"]],k:["React","UI/UX","GitHub"],cr:["FreeCodeCamp Front-End (React)","FreeCodeCamp HTML/CSS","UI/UX Certification"]}];
const N=6,pad=n=>String(n).padStart(2,'0'),ACC=[[-.66,-.14,-22],[.64,.2,8],[-.5,.5,24]];
const art=(c,t,k)=>`<svg viewBox="0 0 460 309"><defs><linearGradient id="b${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2d34"/><stop offset="1" stop-color="#15161a"/></linearGradient><radialGradient id="l${k}"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".25" stop-color="${c}"/><stop offset="1" stop-color="#070b1a"/></radialGradient></defs><rect x="4" y="4" width="452" height="301" rx="34" fill="url(#b${k})" stroke="#3a3d45" stroke-width="2"/><rect x="26" y="24" width="70" height="34" rx="8" fill="#0b0c0e" stroke="#3a3d45"/><circle cx="426" cy="42" r="13" fill="${c}"/><text x="262" y="52" text-anchor="middle" font-family="Barlow Condensed" font-weight="600" font-size="28" letter-spacing="5" fill="#cfd3da">${t.toUpperCase()}</text><circle cx="230" cy="180" r="100" fill="#07080a" stroke="#3a3d45" stroke-width="3"/><circle cx="230" cy="180" r="82" fill="#101216" stroke="#262930" stroke-width="6"/><circle cx="230" cy="180" r="56" fill="url(#l${k})"/><circle cx="230" cy="180" r="22" fill="#05070f"/><circle cx="208" cy="158" r="9" fill="#fff" opacity=".55"/></svg>`;
const items=D.map((o,i)=>{const e=document.createElement('div');e.className='it';e.innerHTML=art(o.c,o.n,i)+'<div class="rt"><i></i><i></i><i></i><i></i></div>';e._a=o.k.map(k=>{const a=document.createElement('span');a.className='acc';a.textContent=k;e.appendChild(a);return a});$('#items').appendChild(e);return e});
const dots=D.map((o,i)=>{const b=document.createElement('button');b.setAttribute('aria-label',o.n);b.onclick=()=>goTo(i);$('#dots').appendChild(b);return b});

/* geometry + canvases */
const hero=$('#hero'),st=$('#stage'),cv=$('#rc'),cx=cv.getContext('2d'),dc=$('#dc'),dx=dc.getContext('2d');
let W,H,CX,CY,R,RI,IW,IH,DELTA,SEG,heroTop,dpr,mob,pos=0,posS=0,vel=0,last=-9,act=-1,dragging=false;
function geo(){W=innerWidth;H=st.clientHeight||innerHeight;mob=W<860;dpr=Math.min(devicePixelRatio||1,1.5);
 if(mob){R=1.5*W;CX=.5*W;CY=.5*H+R;IW=.74*W;RI=R-.2*H;DELTA=.92*W/RI}else{R=1.45*W;CX=.6*W;CY=.29*H+R;IW=.31*W;RI=R-.27*H;DELTA=.47*W/RI}
 IH=IW*.672;SEG=.8*H;hero.style.height=(H+(N-1)*SEG)+'px';heroTop=hero.offsetTop;
 [cv,dc].forEach(c=>{c.width=W*dpr;c.height=H*dpr;c.style.width=W+'px';c.style.height=H+'px'});
 items.forEach(e=>{e.style.width=IW+'px';e.style.height=IH+'px'});
 const m=$('#mk');m.style.left=CX+'px';m.style.top=(CY-R-44)+'px';$('#hint').style.left=mob?'50%':CX+'px';
 disc();last=-9}
function disc(){dx.setTransform(dpr,0,0,dpr,0,0);dx.clearRect(0,0,W,H);
 const g=dx.createRadialGradient(CX,CY-R*.3,R*.2,CX,CY,R);g.addColorStop(0,'#15161a');g.addColorStop(1,'#111216');
 dx.save();dx.shadowColor='rgba(61,123,255,.28)';dx.shadowBlur=120;dx.shadowOffsetY=-30;dx.fillStyle=g;dx.beginPath();dx.arc(CX,CY,R,0,7);dx.fill();dx.restore();
 dx.lineWidth=1;for(let r=R-6,i=0;r>R-H&&i<260;r-=4.5,i++){dx.strokeStyle=`rgba(255,255,255,${.018+(i%3)*.006})`;dx.beginPath();dx.arc(CX,CY,r,-2.2,-.9);dx.stroke()}
 const l=dx.createLinearGradient(0,CY-R,0,CY-R+H*.5);l.addColorStop(0,'rgba(255,255,255,.1)');l.addColorStop(1,'rgba(255,255,255,0)');dx.fillStyle=l;dx.save();dx.beginPath();dx.arc(CX,CY,R,0,7);dx.clip();dx.fillRect(0,0,W,H);dx.restore();
 dx.strokeStyle='rgba(255,255,255,.16)';dx.beginPath();dx.arc(CX,CY,R-.5,0,7);dx.stroke();dx.strokeStyle='rgba(255,255,255,.06)';dx.beginPath();dx.arc(CX,CY,R-40,0,7);dx.stroke()}
function arcTxt(s,r,font,col,sp,rho,sA,sB){cx.font=font;cx.fillStyle=col;const ws=[...s].map(c=>cx.measureText(c).width+sp),rep=ws.reduce((a,b)=>a+b,0)/r;
 let a=rho+Math.floor((sA-rho)/rep)*rep;while(a<sB){for(let i=0;i<ws.length;i++){const w=ws[i]/r;if(a+w>sA&&a<sB&&s[i]!==' '){cx.save();cx.rotate(a+w/2);cx.translate(0,-r);cx.fillText(s[i],0,0);cx.restore()}a+=w}}}
function ring(){cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);const rho=-posS*DELTA,s=Math.min(1.4,Math.asin(Math.min(1,(Math.max(CX,W-CX)+80)/R)));
 cx.translate(CX,CY);cx.strokeStyle='#26282d';cx.lineWidth=1;cx.beginPath();const da=4.8/R;
 for(let a=rho+Math.ceil((-s-rho)/da)*da;a<s;a+=da){const sn=Math.sin(a),cs=Math.cos(a);cx.moveTo(sn*(R-1),-cs*(R-1));cx.lineTo(sn*(R-14),-cs*(R-14))}cx.stroke();
 cx.strokeStyle='#4a4e57';cx.beginPath();const dg=Math.PI/180;
 for(let k=Math.ceil((-s-rho)/dg);rho+k*dg<s;k++){const a=rho+k*dg,r2=R-(k%5?27:34),sn=Math.sin(a),cs=Math.cos(a);cx.moveTo(sn*(R-20),-cs*(R-20));cx.lineTo(sn*r2,-cs*r2)}cx.stroke();
 cx.textAlign='center';const fs=Math.max(13,.0125*W);
 arcTxt('PRAVEEN KUMAR P · BCA ARTIFICIAL INTELLIGENCE · MINOR IN CYBER SECURITY · BUILT WITH CARE · ',R-58,`600 ${fs}px "Barlow Condensed"`,'rgba(255,255,255,.24)',.42*fs,rho,-s,s);
 arcTxt('∞ 10 5 3 2 1.5 1 m · 1.4 2 2.8 4 5.6 8 11 16 · ',R-96,`600 ${fs*.9}px "Barlow Condensed"`,'rgba(122,164,255,.34)',.3*fs,rho,-s,s)}
function place(){const bl=Math.min(7,Math.abs(vel)*2.6),bq=Math.round(bl*2)/2;
 items.forEach((e,i)=>{const d=i-posS,ad=Math.abs(d);if(ad>1.9){e.style.display='none';return}e.style.display='';
 const th=d*DELTA;e.style.transform=`translate(${CX+RI*Math.sin(th)-IW/2}px,${CY-RI*Math.cos(th)-IH/2}px) rotate(${th}rad)`;e.style.opacity=1-Math.min(.62,ad*.5);
 const s=Math.max(0,1-ad*1.15),k=1+(1-s)*.9;e._a.forEach((a,j)=>{const[ax,ay,ar]=ACC[j];a.style.opacity=Math.min(1,s*1.4);a.style.transform=`translate(-50%,-50%) translate(${ax*IW*k}px,${ay*IH*k}px) rotate(${ar+(1-s)*80*(j%2?1:-1)}deg)`});
 if(e._b!==bq){e._b=bq;e.firstChild.style.filter='drop-shadow(0 24px 26px rgba(0,0,0,.75))'+(bq?` blur(${bq}px)`:'')}});
 $('#lg').setAttribute('transform',`rotate(${-posS*DELTA*3*57.3})`)}
function loop(t){const dt=Math.min(.05,(t-(loop.t||t))/1000)||.016;loop.t=t;pos=Math.min(N-1,Math.max(0,(scrollY-heroTop)/SEG));
 if(scrollY<heroTop+hero.offsetHeight+200){const np=posS+(pos-posS)*(1-Math.exp(-dt*11));vel=(np-posS)/dt;posS=Math.abs(np-pos)<.0005?pos:np;if(posS===pos)vel=0;
  if(Math.abs(posS-last)>1e-5||last===-9){place();ring();last=posS}const a=Math.round(posS);if(a!==act)setAct(a)}
 requestAnimationFrame(loop)}

/* copy swap */
function scr(t){const el=$('#rd');let n=0;const iv=setInterval(()=>{el.textContent=n++>8?t:[...t].map(c=>c===' '?c:'ABCDEFGHJKLMNP0123456789/'[Math.random()*26|0]).join('');if(n>9)clearInterval(iv)},33)}
function setAct(i){const first=act<0;act=i;items.forEach((e,j)=>e.classList.toggle('act',j===i));dots.forEach((d,j)=>d.classList.toggle('on',j===i));const o=D[i];
 const fill=()=>{$('#ia').textContent=pad(i+1);$('#lf').style.setProperty('--p',(i+1)/N);$('#lf').parentNode.style.setProperty('--p',(i+1)/N);$('#tt').textContent=o.n;$('#sb').textContent=o.t;$('#ds').textContent=o.d;$('#chs').innerHTML=o.ch.map(c=>`<span class="ch">${c}</span>`).join('');$('#pr').textContent=o.pr;scr(o.pr==='Minor'?'MINOR':o.n.slice(0,3).toUpperCase()+'/'+(i+1))};
 if(first)return fill();const cp=$('#cp');cp.classList.add('out');setTimeout(()=>{fill();const h=$('#tt');h.style.transition='none';h.style.transform='translateY(108%)';h.offsetHeight;h.style.transition='';h.style.transform='';cp.classList.remove('out')},300)}

/* input */
let tw,busy=false,lock=0,acc=0,lw=0,snap,ds=null;
function tween(to,ms=760,cb){cancelAnimationFrame(tw);const from=scrollY,t0=performance.now();busy=true;const f=t=>{const p=Math.min(1,(t-t0)/ms),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;scrollTo(0,from+(to-from)*e);if(p<1)tw=requestAnimationFrame(f);else{busy=false;cb&&cb()}};tw=requestAnimationFrame(f)}
const goTo=(i,ms)=>tween(heroTop+Math.max(0,Math.min(N-1,i))*SEG,ms);
$$('[data-go]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const g=a.dataset.go;tween(g==='0'?0:$(g).offsetTop,900)}));
addEventListener('wheel',e=>{if($('body').classList.contains('open'))return;const y=scrollY;if(y>heroTop+(N-1)*SEG+2)return;const cur=Math.round(pos),dir=e.deltaY>0?1:-1;
 if((dir>0&&cur>=N-1)||(dir<0&&cur<=0))return;e.preventDefault();const now=Date.now();if(now-lw>200)acc=0;lw=now;acc+=e.deltaY;if(now<lock)return;if(Math.abs(acc)>24){lock=now+620;goTo(cur+dir);acc=0;$('#hint').style.opacity=0}},{passive:false});
addEventListener('scroll',()=>{$('#hd').classList.toggle('sc',scrollY>40);clearTimeout(snap);snap=setTimeout(()=>{if(busy||ds||scrollY>heroTop+(N-1)*SEG||scrollY<heroTop)return;if(Math.abs(pos-Math.round(pos))>.01)goTo(Math.round(pos),400)},170)},{passive:true});
st.addEventListener('pointerdown',e=>{if(e.target.closest('button,a'))return;ds={x:e.clientX,p:pos};dragging=false});
addEventListener('pointermove',e=>{if(!ds)return;const d=e.clientX-ds.x;if(Math.abs(d)>6){dragging=true;$('#hint').style.opacity=0}if(dragging){cancelAnimationFrame(tw);busy=false;scrollTo(0,heroTop+Math.max(0,Math.min(N-1,ds.p-d/(RI*DELTA)))*SEG)}});
addEventListener('pointerup',()=>{if(ds&&dragging)goTo(Math.round(pos),500);ds=null;setTimeout(()=>dragging=false)});
addEventListener('keydown',e=>{if(e.key==='Escape')closeDr();if($('body').classList.contains('open')||scrollY>heroTop+(N-1)*SEG+2)return;if(e.key==='ArrowRight')goTo(Math.round(pos)+1);if(e.key==='ArrowLeft')goTo(Math.round(pos)-1);if(e.key==='Enter')openDr(act)});
items.forEach((e,i)=>e.onclick=()=>{if(dragging)return;i===act?openDr(i):goTo(i)});$('#vb').onclick=()=>openDr(act);

/* drawer */
function openDr(i){const o=D[i];$('#dl').textContent=`${pad(i+1)} / 06 · ${o.t}`;$('#pl').innerHTML=art(o.c,o.n,'d'+i);$('#dn').textContent=o.f;$('#dd').textContent=o.d;
 $('#dsp').innerHTML=o.s.map(r=>`<div><small>${r[0]}</small><span>${r[1]}</span></div>`).join('');$('#dcr').innerHTML=o.cr.map(c=>`<span>${c}</span>`).join('');document.body.classList.add('open');document.body.style.overflow='hidden'}
function closeDr(){document.body.classList.remove('open');document.body.style.overflow=''}
$('#x').onclick=$('#sc').onclick=closeDr;$('#dcta').onclick=e=>{e.preventDefault();closeDr();tween($('#visit').offsetTop,900)};
$('#pl').addEventListener('mousemove',e=>{const b=e.currentTarget.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;e.currentTarget.firstChild.style.transform=`rotateY(${x*24}deg) rotateX(${-y*20}deg)`});
$('#pl').addEventListener('mouseleave',e=>e.currentTarget.firstChild.style.transform='');

/* iris */
const IR=150,ir=$('#iris');let h=`<defs><linearGradient id="g0" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2e35"/><stop offset="1" stop-color="#121317"/></linearGradient><linearGradient id="g1" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3d46"/><stop offset="1" stop-color="#17181d"/></linearGradient><radialGradient id="lit"><stop offset="0" stop-color="#9fbcff"/><stop offset=".5" stop-color="#3d7bff"/><stop offset="1" stop-color="#0a1430"/></radialGradient><radialGradient id="gl"><stop offset="0" stop-color="#3d7bff" stop-opacity=".35"/><stop offset="1" stop-color="#3d7bff" stop-opacity="0"/></radialGradient><clipPath id="cpp"><circle r="${IR}"/></clipPath></defs><circle id="glow" r="200" fill="url(#gl)"/><circle r="192" fill="#0d0e11" stroke="#26282d" stroke-width="2"/>`;
for(let i=0;i<48;i++)h+=`<line y1="-190" y2="${i%6?-182:-176}" stroke="#3a3d45" transform="rotate(${i*7.5})"/>`;
['1.4','2','2.8','4','5.6','8','11','16'].forEach((t,i)=>h+=`<text transform="rotate(${i*45}) translate(0,-160)" text-anchor="middle" font-family="Barlow Condensed" font-weight="600" font-size="12" fill="#8d929b">${t}</text>`);
h+=`<circle r="${IR}" fill="url(#lit)"/><g clip-path="url(#cpp)">`;for(let k=0;k<9;k++)h+=`<rect x="0" y="-320" width="320" height="640" fill="url(#g${k%2})" stroke="rgba(255,255,255,.22)"/>`;ir.innerHTML=h+`</g>`;
const bl=$$('g rect',ir);let op=.1,hov=false,vis=false;
function iris(o){const tw=(1-o)*34,ro=14+o*(IR-30);bl.forEach((b,k)=>b.setAttribute('transform',`rotate(${k*40+tw}) translate(${ro} 0) rotate(${-tw*1.6})`));$('#glow').setAttribute('transform',`scale(${.7+o*.45})`);$('#irr').textContent=`f/${(16-o*14.6).toFixed(1)} · ${hov?'WIDE OPEN':'HOVER TO OPEN'}`}
ir.onmouseenter=()=>hov=true;ir.onmouseleave=()=>hov=false;
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(ir);
(function il(){if(vis){const r=ir.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight+r.height))),t=hov?1:.1+.9*p;if(Math.abs(t-op)>.002){op+=(t-op)*.12;iris(op)}}requestAnimationFrame(il)})();iris(op);

/* catalog */
const C=[["AI & Data",[["Agentic AI: Data-First AI Agents","LinkedIn Learning","LI"],["AI Projects: Python, TensorFlow, NLTK","LinkedIn Learning","LI"],["Generative AI Approaches to Business","LinkedIn Learning","LI"],["Power BI Data Analyst (PL-300) Prep","LinkedIn Learning","LI"],["GenAI Powered Data Analytics","Tata","TATA"]]],
["Code & Web",[["Python for Non-Programmers","LinkedIn Learning","LI"],["Java: Exception Handling","LinkedIn Learning","LI"],["AI Programming for JavaScript Developers","LinkedIn Learning","LI"],["Front-End Development (React)","FreeCodeCamp","FCC"],["HTML / CSS","FreeCodeCamp","FCC"]]],
["Security, Cloud & More",[["Minor Degree: Cyber Security","Rathinam Global University","RGU"],["Networking Basics","Cisco Networking Academy","CSC"],["Secure Storage: Azure Files & Blob","Microsoft Applied Skills","MS"],["Canvas Apps with Power Apps","Microsoft Applied Skills","MS"],["Cybersecurity Analyst Job Simulation","Tata","TATA"],["Intro to Cybersecurity Tools & Cyberattacks","Coursera","CO"],["The Bits and Bytes of Computer Networking","Coursera","CO"],["Internship Certification","1M1B","1M"]]]];
const L='https://www.linkedin.com/in/praveen-kumar-p-b4228937a/details/certifications/';
$('#cat').innerHTML=C.map(c=>`<div class="rv"><span class="lb">${c[0]}</span>${c[1].map(r=>`<a class="rw" href="${L}" target="_blank" rel="noopener"><span class="th">${r[2]}</span><div><b>${r[0]}</b><small>${r[1]}</small></div><em>View on LinkedIn ↗</em></a>`).join('')}</div>`).join('');
let tt;function toast(m){const t=$('#ts');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)}


/* form */
$('#fm').onsubmit=e=>{e.preventDefault();const b=$('#fb');b.textContent='Sending…';setTimeout(()=>{$('#ok').classList.add('on');b.textContent='Send message';setTimeout(()=>{location.href=`https://wa.me/${P[0].slice(1)+P[1]+P[2]}?text=${encodeURIComponent('*'+$('#fs').value+'*\nFrom: '+$('#fn').value+'\n\n'+$('#fx').value)}`;setTimeout(()=>{$('#ok').classList.remove('on');$('#fm').reset()},4000)},900)},1100)};

/* reveal + count-up */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;x.target.classList.add('in');io.unobserve(x.target);
 $$('[data-n]',x.target).forEach(n=>{const T=+n.dataset.n,t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/1600);n.textContent=Math.round(T*(1-Math.pow(1-p,3)))+(T>=30?'+':'');if(p<1)requestAnimationFrame(f)})(t0)})}),{rootMargin:'-8% 0px'});
$$('.rv').forEach(e=>io.observe(e));

const P=['+91','95854','66422'];$('#ph').onclick=function(){const n=P.join('');this.outerHTML=`<a href="tel:${n}">${P[0]} ${P[1]} ${P[2]}</a>`};
let w0=innerWidth;addEventListener('resize',()=>{if(innerWidth===w0)return;w0=innerWidth;geo();ring()});
geo();document.fonts&&document.fonts.ready.then(()=>{geo()});requestAnimationFrame(loop);

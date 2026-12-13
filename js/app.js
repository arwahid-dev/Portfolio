(async()=>{
const Q=new URLSearchParams(location.search);let d;
try{d=Q.get('preview')&&localStorage.draft?JSON.parse(localStorage.draft):await(await fetch('data/content.json?'+Date.now())).json()}catch(e){document.body.textContent='Could not load content.';return}
const p=d.profile,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],sleep=ms=>new Promise(r=>setTimeout(r,ms));
const hd=d.hide||{};const cl=o=>{if(o&&o._h)for(const k in o._h)if(o._h[k]&&k!='status')o[k]=Array.isArray(o[k])?[]:'';return o};cl(d.profile);['stats','services','projects','experience','achievements','certificates'].forEach(k=>{d[k]=(d[k]||[]).filter(x=>!x.hidden).map(cl)});d.certificates=d.certificates.filter(c=>c.image);
const E=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ch=s=>[...String(s)].map(c=>c==' '?' ':`<span class="ch">${E(c)}</span>`).join('');
const sp=s=>String(s).split(' ').map(w=>`<span class="wd">${ch(w)}</span>`).join(' ');
const hh=c=>c?'':' hid',hs=x=>x._h&&x._h.status,stt=x=>x.status=='Ongoing'?'Ongoing':'Done',stc=x=>stt(x).toLowerCase();
const L=a=>(a||[]).map(x=>`<li>${E(x)}</li>`).join(''),CH=a=>(a||[]).map(x=>`<span>${E(x)}</span>`).join('');
const R=matchMedia('(prefers-reduced-motion:reduce)').matches,touch=matchMedia('(hover:none)').matches;
const roles=(p.roles&&p.roles.length?p.roles:[p.role]),ringTxt=roles.join(' ✦ ').toUpperCase()+' ✦ ';
const ic={facebook:'<path d="M13.5 21v-7.5h2.5l.5-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8.2v3h2.5V21z"/>',instagram:'<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.2"/>',linkedin:'<path d="M5 9h3.4v10H5zM6.7 4.2a2 2 0 110 4 2 2 0 010-4zM10.6 9h3.2v1.4c.5-.9 1.7-1.7 3.4-1.7 3.4 0 4 2.2 4 5.1V19h-3.4v-4.4c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4V19h-3.4z"/>'};
const soc=['facebook','instagram','linkedin'].filter(k=>!(p._h&&p._h[k]));
const types=['All',...new Set(d.projects.map(x=>x.type))],[f1,...fr]=p.name.split(' ');const first=p.name.split(' ').slice(0,2).join(' '),last=p.name.split(' ').slice(2).join(' ')||'';
const stops='<stop offset="0" stop-color="#29E0FF"/><stop offset=".35" stop-color="#7C6CFF"/><stop offset=".7" stop-color="#FF4FD8"/><stop offset="1" stop-color="#29E0FF"/>';
$('#app').innerHTML=`
<div id="pre"><div><p><b>$</b> boot wahid.dev</p><p><b>&gt;</b> loading modules: ops, design, research</p><p><b>&gt;</b> compiling interface...</p><div class="bar"><i></i></div><div id="pct">0%</div></div></div>
<nav><a href="#">&lt;${E(last||f1)}/&gt;</a><div><a class="${hd.projects?'hid':''}" href="#work">Work</a><a class="hm ${hd.about?'hid':''}" href="#about">About</a><a class="hm ${hd.experience?'hid':''}" href="#path">Experience</a><a class="${hd.contact?'hid':''}" href="#contact">Contact</a>${p.resume?`<a class="rb" href="${E(p.resume)}" target="_blank" rel="noopener">Resume</a>`:''}</div></nav>
<header id="hero"><canvas></canvas><i class="orb" style="width:380px;height:380px;--oc:#7c6cff;top:5%;left:-6%"></i><i class="orb" style="width:320px;height:320px;--oc:#29e0ff;bottom:0;right:8%;animation-delay:-5s"></i>
<div class="hc"><p class="mono lbl">&gt; whoami</p><h1><span class="ln">${ch(first)}</span><span class="ln">${ch(last)}</span></h1><p class="typed"><span id="ty"></span><i class="caret"></i></p><p class="lead${hh(p.tagline)}">${E(p.tagline)}</p>
<div class="cta"><a class="btn${hd.projects?' hid':''}" href="#work">View projects</a><a class="btn o" href="#contact">Get in touch</a>${p.resume?`<a class="btn o" href="${E(p.resume)}" target="_blank" rel="noopener">Download resume</a>`:''}</div></div>
<div class="term"><div><i></i><i></i><i></i><span>profile.config.js</span></div><div id="tm"></div></div></header>
<section id="about" class="${hd.about?'hid':''}${p.photo?'':' nophoto'}"><div class="me${hh(p.photo)}"><div class="glow"></div><div class="ring${hh((p.roles||[]).length)}"><svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="0">${stops}</linearGradient><path id="cp" d="M100,100 m-92,0 a92,92 0 1,1 184,0 a92,92 0 1,1 -184,0"/></defs><text fill="none" stroke="#29E0FF" stroke-width="2.6" opacity=".22"><textPath href="#cp" textLength="575" lengthAdjust="spacing">${E(ringTxt)}</textPath></text><text fill="url(#rg)"><textPath href="#cp" textLength="575" lengthAdjust="spacing">${E(ringTxt)}</textPath></text></svg></div>
<div class="ph"><img src="${E(p.photo)}" alt="Portrait of ${E(p.name)}"><div class="tint"></div></div>${d.skills.slice(0,4).map((s,i)=>`<span class="chip c${i}">${E(s)}</span>`).join('')}</div>
<div><p class="lbl">// about</p><p id="ab" class="${p.about?'':'hid'}">${p.about.split(' ').map(w=>`<span class="w">${E(w)} </span>`).join('')}</p><div class="stats${hd.stats?' hid':''}">${(d.stats||[]).map(s=>`<div>${s.n!==''?`<b class="sn" data-n="${+s.n}">0</b>`:''}${s.l?`<span>${E(s.l)}</span>`:''}</div>`).join('')}</div></div></section>
<section id="svc" class="${hd.services?'hid':''}"><p class="lbl">// what I do</p><h2 class="big">${sp('Four modules')}</h2><div class="g">${d.services.map(s=>`<div class="sv sp">${s.tag?`<span class="tag" style="border:0;padding:0">${E(s.tag)}</span>`:''}<h3>${E(s.title)}</h3>${s.text?`<p>${E(s.text)}</p>`:''}</div>`).join('')}</div></section>
<section id="work" class="${hd.projects?'hid':''}"><p class="lbl">// projects</p><h2 class="big">${sp('Work and case studies')}</h2><p class="lead" style="margin-bottom:28px">Open any project to see the problem, my process, what I delivered and the outcome.</p>
<div class="fl">${types.map((t,i)=>`<button class="${i?'':'on'}" data-t="${E(t)}">${E(t)}</button>`).join('')}</div>
<div class="pg">${d.projects.map((x,i)=>`<article class="pc sp${x.status=='Ongoing'?' soon':''}" ${x.status=='Ongoing'?'':'tabindex="0" role="button"'} data-t="${E(x.type)}" data-i="${i}"><div class="chips">${x.type?`<span>${E(x.type)}</span>`:''}${x.year?`<span>${E(x.year)}</span>`:''}</div>${hs(x)?'':`<span class="tag ${stc(x)}">${stt(x)}</span>`}<h3>${E(x.title)}</h3>${x.summary?`<p>${E(x.summary)}</p>`:''}<div class="chips">${CH((x.tools||[]).slice(0,3))}</div>${x.status=='Ongoing'?'<span class="more soon-t">Soon to be revealed...</span>':'<span class="more">open case study &rarr;</span>'}</article>`).join('')}</div></section>
<div id="pm" hidden role="dialog" aria-modal="true"><div id="pmp" data-lenis-prevent><button class="cx" aria-label="Close">×</button><div id="pmb"></div></div></div>
<section id="path" class="${hd.experience?'hid':''}"><p class="lbl">// experience</p><h2 class="big">${sp('Where I work')}</h2><div class="tlw"><div class="tlline"></div>${d.experience.map(x=>`<div class="ti"><i class="nd"></i><h3>${E(x.org)}</h3><small>${[x.title,x.period].filter(Boolean).map(E).join(' · ')}</small>${x.text?`<p>${E(x.text)}</p>`:''}</div>`).join('')}</div></section>
<section id="rec" class="${hd.achievements?'hid':''}"><p class="lbl">// recognition</p><h2 class="big">${sp('Recognition')}</h2><div>${d.achievements.map((x,i)=>`<div class="ac"><button class="ah" aria-expanded="${i==0}">${x.tag?`<span class="tag">${E(x.tag)}</span>`:''}<h3>${E(x.title)}</h3><i>+</i></button><div class="ab"><p>${E(x.text)}</p></div></div>`).join('')}</div></section>
<section id="cert" class="${hd.certificates?'hid':''}"><p class="lbl">// certificates</p><h2 class="big">${sp('Certificates')}</h2><div class="cg">${(d.certificates||[]).map((c,i)=>`<button class="ct" data-i="${i}"><div class="cw"><img loading="lazy" src="${E(c.image)}" alt="${E(c.title)}"></div><span>${E(c.title)}</span>${c.issuer?`<small>${E(c.issuer)}</small>`:''}</button>`).join('')}</div></section>
<div id="lb" hidden role="dialog" aria-modal="true"><button class="x" aria-label="Close">×</button><button class="pv" aria-label="Previous">‹</button><img alt=""><button class="nx" aria-label="Next">›</button><p></p></div>
<section id="lab" class="${hd.lab?'hid':''}"><p class="lbl">// systems</p><h2 class="big">${sp('Systems, in 3D')}</h2><p class="lead" style="margin-bottom:20px">Move over it. Skills orbit the core the way tasks orbit a project.</p><div id="gl"></div></section>
<div class="mq${hd.skills?' hid':''}"><div>${[...d.skills,...d.skills].map(s=>`<span>${E(s)}</span>`).join('')}</div></div><div class="mq${hd.skills?' hid':''}"><div>${[...d.skills].reverse().concat([...d.skills].reverse()).map(s=>`<span>${E(s)}</span>`).join('')}</div></div>
<section id="contact" class="${hd.contact?'hid':''}"><div class="fg"><div><p class="lbl">// contact</p><h2>${sp('Have a project in mind?')}</h2><div class="em${hh(p.email)}"><a href="mailto:${E(p.email)}">${E(p.email)}</a><button id="cpb">Copy email</button></div><p class="${p.location?'':'hid'}" style="margin-top:14px;color:var(--m)">${E(p.location)} · <span id="clk"></span> local time</p><span class="st${hh(p.available)}"><i class="dot"></i>${E(p.available)}</span></div>
<form id="cf" class="${p.email?'':'hid'}"><input name="n" placeholder="Your name" required aria-label="Your name"><input name="e" type="email" placeholder="Your email" required aria-label="Your email"><textarea name="m" placeholder="What do you want to build?" required aria-label="Message"></textarea><button class="btn">Send message</button></form></div></section>
<footer><div class="fc2"><div class="tb"><i></i><i></i><i></i><span>/Let's Connect!</span></div>
<div class="fcols"><div><a class="logo" href="#">&lt;${E(last||f1)}/&gt;</a>${p.role?`<span class="sb">${E(p.role)}</span>`:''}${p.tagline?`<span>${E(p.tagline)}</span>`:''}</div>
<div><h4>$ contact --info</h4>${p.email?`<a href="mailto:${E(p.email)}"><b>mail</b>${E(p.email)}</a>`:''}${p.phone?`<a href="tel:${E(String(p.phone).replace(/[^\d+]/g,''))}"><b>tel</b>${E(p.phone)}</a>`:''}${p.location?`<span><b>loc</b>${E(p.location)}</span>`:''}</div>
<div class="${soc.length?'':'hid'}"><h4>$ follow --me</h4><div class="soc">${soc.map(k=>`<a ${p[k]?`href="${E(p[k])}" target="_blank" rel="noopener"`:'aria-disabled="true" class="off"'} aria-label="${k}"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">${ic[k]}</svg></a>`).join('')}</div></div></div>
<div class="fb2"><span>© 2026 ${E(p.name)}. All rights reserved.</span><span>Built with HTML, CSS, GSAP and Three.js</span><button id="top">Back to top ↑</button></div></div>
<div class="wm" aria-hidden="true"><span>${E(first)}</span> <span>${E(last)}</span></div></footer>`;
gsap.registerPlugin(ScrollTrigger);let LN;
ScrollTrigger.config({ignoreMobileResize:true});if(!R&&!touch){LN=new Lenis();LN.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>LN.raf(t*1000));gsap.ticker.lagSmoothing(0)}
/* hero network canvas */
const cv=$('#hero canvas'),cx=cv.getContext('2d');let W,H,vis=true;const m={x:-999,y:-999};
const rs=()=>{W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight};rs();addEventListener('resize',rs);
const mv=e=>{const t=e.touches?e.touches[0]:e,b=cv.getBoundingClientRect();m.x=t.clientX-b.left;m.y=t.clientY-b.top};
addEventListener('mousemove',mv);addEventListener('touchmove',mv,{passive:true});addEventListener('touchstart',mv,{passive:true});
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);
const P=Array.from({length:touch?30:Math.min(60,Math.floor(innerWidth/16)+16)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.6,vy:(Math.random()-.5)*.6,c:Math.random()<.5?'#29E0FF':'#7C6CFF'}));
(function f(){requestAnimationFrame(f);if(!vis)return;cx.clearRect(0,0,W,H);P.forEach((a,i)=>{a.x+=a.vx*(R?.4:1);a.y+=a.vy*(R?.4:1);if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1;
const dx=a.x-m.x,dy=a.y-m.y,dd=Math.hypot(dx,dy)||1;if(dd<150){a.x+=dx/dd*1.8;a.y+=dy/dd*1.8}
cx.fillStyle=a.c;cx.beginPath();cx.arc(a.x,a.y,2,0,7);cx.fill();
for(let j=i+1;j<P.length;j++){const b=P[j],l=Math.hypot(a.x-b.x,a.y-b.y);if(l<130){cx.strokeStyle=`rgba(41,224,255,${.25*(1-l/130)})`;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
if(dd<200){cx.strokeStyle=`rgba(255,79,216,${.55*(1-dd/200)})`;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(m.x,m.y);cx.stroke()}})})();
/* typing */
const typeTo=async(el,t,s=26)=>{for(const c of t){el.textContent+=c;await sleep(s)}};
const startType=async()=>{(async()=>{const el=$('#ty');let i=0;for(;;){await typeTo(el,roles[i++%roles.length],55);await sleep(1500);while(el.textContent){el.textContent=el.textContent.slice(0,-1);await sleep(22)}await sleep(300)}})();
const tm=$('#tm');for(const [c,t] of [['cm','// profile.config.js'],['','const dev = {'],['','  name: "'+p.name+'",'],...(p.role?[['','  role: "'+p.role+'",']]:[]),['','  focus: ["ops", "ui/ux", "graphics"],'],...(p.location?[['','  location: "'+p.location+'",']]:[]),...(p.available?[['','  status: "'+p.available+'"']]:[]),['','};'],['ok','✔ ready to ship']]){const r=document.createElement('div');r.className=c;tm.append(r);await typeTo(r,t,14)}};
/* preloader + hero entrance */
const o={v:0},tl=gsap.timeline();document.body.style.overflow='hidden';
tl.from('#pre p',{opacity:0,x:-20,stagger:.25,duration:.4}).to(o,{v:100,duration:1.3,ease:'power1.inOut',onUpdate:()=>{$('#pct').textContent=Math.round(o.v)+'%';$('#pre .bar i').style.width=o.v+'%'}},.2)
.to('#pre',{yPercent:-100,duration:.9,ease:'expo.inOut',onComplete:()=>{$('#pre').remove();document.body.style.overflow=''}})
.from('#hero .ch',{y:70,opacity:0,stagger:.03,duration:.9,ease:'expo.out'},'-=.3')
.from('#hero .lbl,#hero .typed,#hero .lead,#hero .cta',{y:24,opacity:0,stagger:.12,duration:.7},'-=.7').from('.term',{x:60,opacity:0,duration:.9,ease:'expo.out'},'-=.9').call(startType);
/* scroll animations (always on, also on phones) */
const dist=R?20:60;
gsap.to('#pb',{scaleX:1,ease:'none',scrollTrigger:{scrub:.3,start:0,end:'max'}});
$$('h2.big,#contact h2').forEach(h=>gsap.from(h.querySelectorAll('.wd'),{y:dist,opacity:0,stagger:.09,duration:.9,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 88%',toggleActions:'play none none reverse'}}));
gsap.fromTo('.w',{opacity:.15},{opacity:1,stagger:.08,ease:'none',scrollTrigger:{trigger:'#ab',start:'top 85%',end:'bottom 55%',scrub:true}});
const me=$('.me'),ph=$('.ph');
gsap.from(ph,{clipPath:'inset(100% 0 0 0)',duration:1.4,ease:'expo.out',scrollTrigger:{trigger:me,start:'top 80%',toggleActions:'play none none reverse'}});
gsap.fromTo('.tint',{opacity:1},{opacity:0,ease:'none',scrollTrigger:{trigger:me,start:'top 80%',end:'center 45%',scrub:true}});
gsap.to('.ring',{rotation:360,duration:36,repeat:-1,ease:'none'});
gsap.to('.chip',{y:'random(-14,14)',x:'random(-10,10)',duration:'random(2,4)',repeat:-1,yoyo:true,ease:'sine.inOut',stagger:.3});
if(!touch){me.onmousemove=e=>{const r=me.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;gsap.to(ph,{rotateY:x*16,rotateX:-y*16,duration:.5});gsap.to('.ph img',{x:-x*18,y:-y*18,duration:.6})};me.onmouseleave=()=>gsap.to([ph,'.ph img'],{rotateX:0,rotateY:0,x:0,y:0,duration:.8})}

$$('.sn').forEach(el=>{const n=+el.dataset.n,c={v:0};let tw;ScrollTrigger.create({trigger:el,start:'top 92%',onEnter:()=>{tw&&tw.kill();c.v=0;tw=gsap.to(c,{v:n,duration:1.6,ease:'power2.out',onUpdate:()=>el.textContent=Math.round(c.v)})},onLeaveBack:()=>{tw&&tw.kill();el.textContent=0}})});
gsap.from('.sv',{y:dist,opacity:0,rotateX:-25,transformPerspective:800,stagger:.12,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'#svc .g',start:'top 85%',toggleActions:'play none none reverse'}});
const pgIn=()=>gsap.from('.pc',{y:dist,opacity:0,scale:.95,stagger:.08,duration:.8,ease:'power3.out',scrollTrigger:{trigger:'.pg',start:'top 88%',toggleActions:'play none none reverse'}});pgIn();
gsap.from('.tlline',{scaleY:0,ease:'none',scrollTrigger:{trigger:'.tlw',start:'top 70%',end:'bottom 70%',scrub:true}});
$$('.ti').forEach(t=>{gsap.from(t,{x:-40,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:t,start:'top 85%',toggleActions:'play none none reverse'}});gsap.from(t.querySelector('.nd'),{scale:0,duration:.6,ease:'back.out(3)',scrollTrigger:{trigger:t,start:'top 85%',toggleActions:'play none none reverse'}})});
gsap.from('.ac',{x:-80,opacity:0,clipPath:'inset(0 100% 0 0)',stagger:.12,duration:1,ease:'expo.out',scrollTrigger:{trigger:'#rec .ac',start:'top 88%',toggleActions:'play none none reverse'}});
gsap.from('.cw',{clipPath:'inset(0 0 100% 0)',duration:.9,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'.cg',start:'top 85%',toggleActions:'play none none reverse'}});gsap.from('.cw img',{scale:1.45,duration:1.2,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'.cg',start:'top 85%',toggleActions:'play none none reverse'}});gsap.from('.ct span,.ct small',{y:16,opacity:0,stagger:.08,duration:.6,delay:.4,scrollTrigger:{trigger:'.cg',start:'top 85%',toggleActions:'play none none reverse'}});
gsap.from('.fcols>div',{y:40,opacity:0,stagger:.1,duration:.8,ease:'power3.out',scrollTrigger:{trigger:'footer',start:'top 85%',toggleActions:'play none none reverse'}});gsap.from('.wm',{yPercent:45,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:'.wm',start:'top 100%',toggleActions:'play none none reverse'}});
gsap.from('.mq',{opacity:0,scaleX:.9,duration:1,scrollTrigger:{trigger:'.mq',start:'top 95%',toggleActions:'play none none reverse'}});
/* spotlight, cursor, magnetic */
addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.sp');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}});
if(!touch){const cur=$('#cur');addEventListener('mousemove',e=>{cur.style.opacity=1;gsap.to(cur,{x:e.clientX,y:e.clientY,duration:.2})});
$$('.btn').forEach(b=>{b.onmousemove=e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.25,y:(e.clientY-r.top-r.height/2)*.4,duration:.3})};b.onmouseleave=()=>gsap.to(b,{x:0,y:0,duration:.5,ease:'elastic.out(1,.4)'})})}
/* project filter + case study */
$$('.fl button').forEach(b=>b.onclick=()=>{$$('.fl button').forEach(x=>x.classList.toggle('on',x==b));const t=b.dataset.t;$$('.pc').forEach(c=>{const ok=t=='All'||c.dataset.t==t;c.style.display=ok?'':'none';if(ok)gsap.fromTo(c,{opacity:0,y:30,scale:.94},{opacity:1,y:0,scale:1,duration:.5,clearProps:'transform'})});ScrollTrigger.refresh()});
const pm=$('#pm'),pb=$('#pmb');
const lock=v=>{document.body.style.overflow=v?'hidden':'';LN&&(v?LN.stop():LN.start())};
const openP=i=>{const x=d.projects[i];if(x.status=='Ongoing')return;pb.innerHTML=`<p class="lbl">${E(x.type)}</p><h3>${E(x.title)}</h3><div class="meta">${hs(x)?'':`<span class="tag ${stc(x)}">${stt(x)}</span>`}${x.year?`<span class="mt">${E(x.year)}</span>`:''}${x.role?`<span class="mt">${E(x.role)}</span>`:''}</div>${x.summary?`<p class="lead" style="margin-top:16px">${E(x.summary)}</p>`:''}<div class="cs">${x.problem?`<div class="cc bad"><h4><i>!</i>Problem</h4><p>${E(x.problem)}</p></div>`:''}${(x.deliverables||[]).length?`<div class="cc"><h4><i>▣</i>Deliverables</h4><ul class="ck">${L(x.deliverables)}</ul></div>`:''}${(x.process||[]).length?`<div class="cc wide"><h4><i>⚙</i>My process</h4><ol class="st">${L(x.process)}</ol></div>`:''}${(x.tools||[]).length?`<div class="cc"><h4><i>{}</i>Tools and skills</h4><div class="chips">${CH(x.tools)}</div></div>`:''}${x.result?`<div class="cc win"><h4><i>✔</i>Outcome</h4><p>${E(x.result)}</p></div>`:''}</div>${x.link?`<p style="margin-top:24px"><a class="btn" href="${E(x.link)}" target="_blank" rel="noopener">Open project</a></p>`:''}`;
pm.hidden=false;lock(1);$('#pmp').scrollTop=0;gsap.fromTo('#pmp',{y:80,opacity:0,scale:.96},{y:0,opacity:1,scale:1,duration:.6,ease:'expo.out'});gsap.from('#pmb .cc',{y:30,opacity:0,stagger:.09,delay:.25,duration:.6});$('.cx').focus()};
const closeP=()=>{gsap.to('#pmp',{y:40,opacity:0,duration:.25,onComplete:()=>{pm.hidden=true;lock(0)}})};
$$('.pc:not(.soon)').forEach(c=>{c.onclick=()=>openP(+c.dataset.i);c.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();openP(+c.dataset.i)}}});
$('.cx').onclick=closeP;pm.onclick=e=>{if(e.target==pm)closeP()};
/* accordion */
const first0=$('.ah[aria-expanded=true]');if(first0)gsap.set(first0.nextElementSibling,{height:'auto'});
$$('.ah').forEach(b=>b.onclick=()=>{const open=b.getAttribute('aria-expanded')=='true';$$('.ah[aria-expanded=true]').forEach(x=>{if(x!=b){x.setAttribute('aria-expanded','false');gsap.to(x.nextElementSibling,{height:0,duration:.5})}});b.setAttribute('aria-expanded',String(!open));gsap.to(b.nextElementSibling,{height:open?0:'auto',duration:.6,ease:'power3.out',onComplete:()=>ScrollTrigger.refresh()})});
/* certificate lightbox */
const C=d.certificates||[],lb=$('#lb'),im=lb.querySelector('img'),cap=lb.querySelector('p');let ci=0,prevEl;
const show=n=>{ci=(n+C.length)%C.length;im.src=C[ci].image;im.alt=C[ci].title;cap.textContent=[C[ci].title,C[ci].issuer].filter(Boolean).join(' · ');gsap.fromTo(im,{scale:.92,opacity:0},{scale:1,opacity:1,duration:.45,ease:'power3.out'})};
const openL=n=>{prevEl=document.activeElement;lb.hidden=false;lock(1);show(n);lb.querySelector('.x').focus()},closeL=()=>{lb.hidden=true;lock(0);prevEl&&prevEl.focus()};
$$('.ct').forEach(b=>b.onclick=()=>openL(+b.dataset.i));lb.querySelector('.x').onclick=closeL;lb.querySelector('.pv').onclick=()=>show(ci-1);lb.querySelector('.nx').onclick=()=>show(ci+1);lb.onclick=e=>{if(e.target==lb)closeL()};
addEventListener('keydown',e=>{if(!lb.hidden){if(e.key=='Escape')closeL();if(e.key=='ArrowLeft')show(ci-1);if(e.key=='ArrowRight')show(ci+1)}else if(!pm.hidden&&e.key=='Escape')closeP()});
/* footer */
const clk=()=>$('#clk').textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Dhaka',hour:'2-digit',minute:'2-digit'}).format(new Date());clk();setInterval(clk,30000);
$('#cpb').onclick=async()=>{try{await navigator.clipboard.writeText(p.email);$('#cpb').textContent='Copied ✔'}catch(e){$('#cpb').textContent='Copy failed'}setTimeout(()=>$('#cpb').textContent='Copy email',1800)};
$('#cf').onsubmit=e=>{e.preventDefault();const f=e.target;location.href=`mailto:${p.email}?subject=${encodeURIComponent('Project enquiry from '+f.n.value)}&body=${encodeURIComponent(f.m.value+'\n\n'+f.n.value+' ('+f.e.value+')')}`};
$('#top').onclick=()=>LN?LN.scrollTo(0):scrollTo({top:0,behavior:'smooth'});
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=$(a.getAttribute('href'));if(t&&LN){e.preventDefault();LN.scrollTo(t)}}));
/* 3D */
const el=$('#gl');if(window.THREE&&el&&!hd.lab){let r;try{r=new THREE.WebGLRenderer({alpha:true,antialias:true})}catch(e){el.remove()}
if(r){const w=()=>el.clientWidth,h=()=>el.clientHeight,sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(50,w()/h(),.1,100);cam.position.z=8;r.setPixelRatio(Math.min(devicePixelRatio,touch?1.25:1.75));r.setSize(w(),h());el.append(r.domElement);
const g=new THREE.Group();sc.add(g);g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.6,1),new THREE.MeshBasicMaterial({color:0x29E0FF,wireframe:true})));g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(.85,0),new THREE.MeshBasicMaterial({color:0x7C6CFF,wireframe:true})));
const pts=new Float32Array(900);for(let i=0;i<900;i++)pts[i]=(Math.random()-.5)*22;const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(pts,3));const stars=new THREE.Points(sg,new THREE.PointsMaterial({color:0x8EA0C0,size:.05}));sc.add(stars);
const lab=t=>{const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.font='700 30px monospace';x.fillStyle='#E6EDF7';x.textAlign='center';x.fillText(t,128,42);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true}));s.scale.set(1.6,.4,1);return s};
const orb=d.skills.slice(0,12).map((s,k)=>{const o=new THREE.Group(),a=new THREE.Mesh(new THREE.SphereGeometry(.11,16,16),new THREE.MeshBasicMaterial({color:k%2?0xFF4FD8:0x29E0FF})),t=lab(s);a.position.x=t.position.x=2.6+(k%3)*.6;t.position.y=.3;o.add(a,t);o.rotation.set(Math.random()*3,Math.random()*3,0);o.userData.s=.003+Math.random()*.005;g.add(o);return o});
const mm={x:0,y:0};el.onmousemove=e=>{const b=el.getBoundingClientRect();mm.x=(e.clientX-b.left)/b.width-.5;mm.y=(e.clientY-b.top)/b.height-.5};el.addEventListener('touchmove',e=>{const b=el.getBoundingClientRect(),t=e.touches[0];mm.x=(t.clientX-b.left)/b.width-.5;mm.y=(t.clientY-b.top)/b.height-.5},{passive:true});
let on=false;new IntersectionObserver(e=>on=e[0].isIntersecting).observe(el);
(function f(){requestAnimationFrame(f);if(!on)return;g.rotation.y+=.003+mm.x*.03;g.rotation.x+=(mm.y*.8-g.rotation.x)*.05;stars.rotation.y+=.0004;orb.forEach(o=>o.rotation.z+=o.userData.s*(R?.4:1));r.render(sc,cam)})();
addEventListener('resize',()=>{cam.aspect=w()/h();cam.updateProjectionMatrix();r.setSize(w(),h())})}}
ScrollTrigger.sort();setTimeout(()=>ScrollTrigger.refresh(),2200);
})();

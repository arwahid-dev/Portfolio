(async()=>{
const Q=new URLSearchParams(location.search);let d;
try{d=Q.get('preview')&&localStorage.draft?JSON.parse(localStorage.draft):await(await fetch('data/content.json?'+Date.now())).json()}catch(e){document.body.textContent='Could not load content.';return}
try{history.scrollRestoration='manual'}catch(e){}
const p=d.profile,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],sleep=ms=>new Promise(r=>setTimeout(r,ms));
const hd=d.hide||{};const cl=o=>{if(o&&o._h)for(const k in o._h)if(o._h[k]&&k!='status')o[k]=Array.isArray(o[k])?[]:'';return o};cl(d.profile);['stats','services','workflow','projects','experience','achievements','certificates'].forEach(k=>{d[k]=(d[k]||[]).filter(x=>!x.hidden).map(cl)});d.certificates=d.certificates.filter(c=>c.image);d.projects.sort((a,b)=>(parseInt(b.year)||0)-(parseInt(a.year)||0));const ptags=Array.isArray(p.photoTags)?p.photoTags:d.skills.slice(0,4);const mapHref=p.mapLink||'https://www.google.com/maps/search/'+encodeURIComponent(p.location||'');
const E=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ch=s=>[...String(s)].map(c=>c==' '?' ':`<span class="ch">${E(c)}</span>`).join('');
const sp=s=>String(s).split(' ').map(w=>`<span class="wd">${ch(w)}</span>`).join(' ');
const pts=x=>Array.isArray(x.points)?x.points:String(x.text||'').split(/(?<=\.)\s+/).filter(Boolean);
const hh=c=>c?'':' hid',hs=x=>x._h&&x._h.status,stt=x=>x.status=='Ongoing'?'Ongoing':'Done',stc=x=>stt(x).toLowerCase();
const L=a=>(a||[]).map(x=>`<li>${E(x)}</li>`).join(''),CH=a=>(a||[]).map(x=>`<span>${E(x)}</span>`).join('');
const R=matchMedia('(prefers-reduced-motion:reduce)').matches,touch=matchMedia('(hover:none)').matches;
const roles=(p.roles&&p.roles.length?p.roles:[p.role]),ringTxt=roles.join(' ✦ ').toUpperCase()+' ✦ ';
const ic={github:'<path d="M12 2a10 10 0 00-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 015 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0012 2z"/>',facebook:'<path d="M13.5 21v-7.5h2.5l.5-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8.2v3h2.5V21z"/>',instagram:'<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.2"/>',linkedin:'<path d="M5 9h3.4v10H5zM6.7 4.2a2 2 0 110 4 2 2 0 010-4zM10.6 9h3.2v1.4c.5-.9 1.7-1.7 3.4-1.7 3.4 0 4 2.2 4 5.1V19h-3.4v-4.4c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4V19h-3.4z"/>'};
const soc=['facebook','instagram','linkedin','github'].filter(k=>!(p._h&&p._h[k]));
const types=['All',...new Set(d.projects.map(x=>x.type))],[f1,...fr]=p.name.split(' ');const first=p.name.split(' ').slice(0,2).join(' '),last=p.name.split(' ').slice(2).join(' ')||'';
const stops='<stop offset="0" stop-color="#29E0FF"/><stop offset=".35" stop-color="#7C6CFF"/><stop offset=".7" stop-color="#FF4FD8"/><stop offset="1" stop-color="#29E0FF"/>';
$('#app').innerHTML=`
<div id="pre"><div><p><b>$</b> boot wahid.dev</p><p><b>&gt;</b> loading modules: ops, design, research</p><p><b>&gt;</b> compiling interface...</p><div class="bar"><i></i></div><div id="pct">0%</div></div></div>
<nav><a class="lg" href="#">&lt;${E(last||f1)}/&gt;</a><div class="lk"><i class="hl"></i><a data-s="about" class="${hd.about?'hid':''}" href="#about">about</a><a data-s="work" class="${hd.projects?'hid':''}" href="#work">work</a><a data-s="path" class="${hd.experience?'hid':''}" href="#path">experience</a><a data-s="contact" class="${hd.contact?'hid':''}" href="#contact">contact</a></div><span class="sec" id="secl">/home</span>${p.resume?`<a class="rb" href="${E(p.resume)}" target="_blank" rel="noopener">Resume</a>`:''}<button id="mb" aria-label="Menu" aria-expanded="false"><b class="bars"><i></i><i></i><i></i></b><em>menu</em></button></nav>
<div id="mn"><div class="mh"><span>$ nav --list</span><span class="mo">● online</span></div><a class="${hd.about?'hid':''}" href="#about"><i>01</i>About<b>→</b></a><a class="${hd.projects?'hid':''}" href="#work"><i>02</i>Work<b>→</b></a><a class="${hd.experience?'hid':''}" href="#path"><i>03</i>Experience<b>→</b></a><a class="${hd.contact?'hid':''}" href="#contact"><i>04</i>Contact<b>→</b></a>${p.resume?`<a href="${E(p.resume)}" target="_blank" rel="noopener"><i>05</i>Resume<b>↗</b></a>`:''}<div class="mf"><span>${E(p.location)}</span><span>${E(p.available)}</span></div></div>
<header id="hero"><canvas></canvas><i class="orb" style="width:380px;height:380px;--oc:#7c6cff;top:5%;left:-6%"></i><i class="orb" style="width:320px;height:320px;--oc:#29e0ff;bottom:0;right:8%;animation-delay:-5s"></i>
<div class="hc"><p class="mono lbl">&gt; whoami</p><h1><span class="ln">${ch(first)}</span><span class="ln">${ch(last)}</span></h1><p class="typed"><span id="ty"></span><i class="caret"></i></p><p class="lead${hh(p.tagline)}">${E(p.tagline)}</p>
<div class="cta"><a class="btn${hd.projects?' hid':''}" href="#work">View projects</a><a class="btn o" href="#contact">Get in touch</a>${p.resume?`<a class="btn o" href="${E(p.resume)}" target="_blank" rel="noopener">Download resume</a>`:''}</div></div>
<div class="term"><div><i></i><i></i><i></i><span>profile.config.js</span></div><div id="tm"></div></div></header>
<section id="about" class="${hd.about?'hid':''}${p.photo?'':' nophoto'}"><div class="me${hh(p.photo)}"><div class="glow"></div><div class="ring${hh((p.roles||[]).length)}"><svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="0">${stops}</linearGradient><path id="cp" d="M100,100 m-92,0 a92,92 0 1,1 184,0 a92,92 0 1,1 -184,0"/></defs><text fill="none" stroke="#29E0FF" stroke-width="2.6" opacity=".22"><textPath href="#cp" textLength="575" lengthAdjust="spacing">${E(ringTxt)}</textPath></text><text fill="url(#rg)"><textPath href="#cp" textLength="575" lengthAdjust="spacing">${E(ringTxt)}</textPath></text></svg></div>
<div class="ph"><img src="${E(p.photo)}" alt="Portrait of ${E(p.name)}"><div class="tint"></div></div>${ptags.map((s,i)=>{const a=(-62+i*(360/ptags.length))*Math.PI/180;return `<span class="chip" style="--cx:${Math.cos(a).toFixed(3)};--cy:${Math.sin(a).toFixed(3)}">${E(s)}</span>`}).join('')}</div>
<div><p class="lbl">// about</p><p id="ab" class="${p.about?'':'hid'}">${p.about.split(' ').map(w=>`<span class="w">${E(w)} </span>`).join('')}</p><div class="stats${hd.stats?' hid':''}">${(d.stats||[]).map(s=>`<div>${s.n!==''?`<b class="sn" data-n="${+s.n}">0</b>`:''}${s.l?`<span>${E(s.l)}</span>`:''}</div>`).join('')}</div></div></section>
<section id="svc" class="${hd.services?'hid':''}"><p class="lbl">// what I do</p><h2 class="big">${sp('How I help')}</h2><div class="px">${d.services.map((s,i)=>`<div class="pn${i?'':' on'}" tabindex="0" role="button"><span class="v">${E(s.title)}</span><div class="c"><span class="pnn">0${i+1}</span>${s.tag?`<em>${E(s.tag)}</em>`:''}<h3>${E(s.title)}</h3>${s.text?`<p>${E(s.text)}</p>`:''}</div></div>`).join('')}</div></section>
<section id="flow" class="${hd.workflow?'hid':''}"><p class="lbl">// workflow</p><h2 class="big">${sp('How I work')}</h2><div class="fw"><div class="fl0"><i></i></div>${(d.workflow||[]).map((s,i)=>`<div class="fs"><span class="fn">0${i+1}</span><div class="fc"><h3>${E(s.title)}</h3>${s.text?`<p>${E(s.text)}</p>`:''}</div></div>`).join('')}</div></section>
<section id="work" class="${hd.projects?'hid':''}"><p class="lbl">// projects</p><h2 class="big">${sp('Work and case studies')}</h2><p class="lead" style="margin-bottom:28px">Open any project to see the problem, my process, what I delivered and the outcome.</p>
<div class="fl">${types.map((t,i)=>`<button class="${i?'':'on'}" data-t="${E(t)}">${E(t)}</button>`).join('')}</div>
<div class="pg">${d.projects.map((x,i)=>`<article class="pc sp${x.status=='Ongoing'?' soon':''}" ${x.status=='Ongoing'?'':'tabindex="0" role="button"'} data-t="${E(x.type)}" data-i="${i}"><div class="pcv" data-t="${E(x.type)}">${x.image?`<img src="${E(x.image)}" alt="" loading="lazy">`:`<span>${({Operations:'⇄','UI/UX':'◧',Graphics:'✦',Research:'∑'})[x.type]||'{ }'}</span>`}</div><div class="chips">${x.type?`<span>${E(x.type)}</span>`:''}${x.year?`<span>${E(x.year)}</span>`:''}</div>${hs(x)?'':`<span class="tag ${stc(x)}">${stt(x)}</span>`}<h3>${E(x.title)}</h3>${x.summary?`<p>${E(x.summary)}</p>`:''}<div class="chips">${CH((x.tools||[]).slice(0,3))}</div>${x.status=='Ongoing'?'<span class="more soon-t">Soon to be revealed...</span>':'<span class="more">open case study &rarr;</span>'}</article>`).join('')}</div></section>
<div id="pm" hidden role="dialog" aria-modal="true"><div id="pmp" data-lenis-prevent><button class="cx" aria-label="Close">×</button><div id="pmb"></div></div></div>
<section id="path" class="${hd.experience?'hid':''}"><p class="lbl">// experience</p><h2 class="big">${sp('Where I work')}</h2><div class="tlw"><div class="tlline"></div>${d.experience.map(x=>`<div class="ti"><i class="nd"></i><div class="xc"><div class="xh">${x.logo?`<img class="xl" src="${E(x.logo)}" alt="${E(x.org)} logo" loading="lazy">`:`<span class="xl xi">${E((x.org||'?')[0])}</span>`}<h3>${E(x.org)}</h3>${x.period?`<span class="xp">${E(x.period)}</span>`:''}</div>${x.title?`<p class="xr">${E(x.title)}</p>`:''}<ul class="xu">${pts(x).map(t=>`<li>${E(t)}</li>`).join('')}</ul></div></div>`).join('')}</div></section>
<section id="rec" class="${hd.achievements?'hid':''}"><p class="lbl">// recognition</p><h2 class="big">${sp('Recognition')}</h2><div>${d.achievements.map((x,i)=>`<div class="ac"><button class="ah" aria-expanded="false">${x.tag?`<span class="tag">${E(x.tag)}</span>`:''}<h3>${E(x.title)}</h3><i>+</i></button><div class="ab"><p>${E(x.text)}</p></div></div>`).join('')}</div></section>
<section id="cert" class="${hd.certificates?'hid':''}"><p class="lbl">// certificates</p><h2 class="big">${sp('Certificates')}</h2><div class="c3" id="c3"><div class="ring3">${(d.certificates||[]).map((c,i)=>`<button class="ct" data-i="${i}" aria-label="Open ${E(c.title)}"><div class="cw"><img loading="lazy" src="${E(c.image)}" alt="${E(c.title)}" draggable="false"></div></button>`).join('')}</div></div>
<div class="cap" id="cap3"><div><b></b><small></small></div><div class="cc3"><button id="cpv" aria-label="Previous certificate">‹</button><span id="cnt3"></span><button id="cnx" aria-label="Next certificate">›</button></div></div><p class="hint">Drag to spin · click a certificate to open it</p></section>
<div id="lb" hidden role="dialog" aria-modal="true"><button class="x" aria-label="Close">×</button><button class="pv" aria-label="Previous">‹</button><img alt=""><button class="nx" aria-label="Next">›</button><p></p></div>
<section id="lab" class="${hd.lab?'hid':''}"><p class="lbl">// skills</p><h2 class="big">${sp('Skills')}</h2><p class="lead" style="margin-bottom:20px">Drag the sphere or move over it. Every skill lives on it.</p><div id="sk" aria-label="Skills"></div></section>
<div class="mq${hd.skills?' hid':''}"><div>${[...d.skills,...d.skills].map(s=>`<span>${E(s)}</span>`).join('')}</div></div><div class="mq${hd.skills?' hid':''}"><div>${[...d.skills].reverse().concat([...d.skills].reverse()).map(s=>`<span>${E(s)}</span>`).join('')}</div></div>
<section id="contact" class="${hd.contact?'hid':''}"><div class="fg"><div><p class="lbl">// contact</p><h2>${sp('Have a project in mind?')}</h2><div class="em${hh(p.email)}"><a href="mailto:${E(p.email)}">${E(p.email)}</a><button id="cpb">Copy email</button></div><p class="${p.location?'':'hid'}" style="margin-top:14px;color:var(--m)"><a class="loc" href="${E(mapHref)}" target="_blank" rel="noopener">${E(p.location)}</a> · <span id="clk"></span> local time</p><span class="st${hh(p.available)}"><i class="dot"></i>${E(p.available)}</span></div>
<form id="cf" class="${p.email?'':'hid'}"><input name="n" placeholder="Your name" required aria-label="Your name"><input name="e" type="email" placeholder="Your email" required aria-label="Your email"><textarea name="m" placeholder="What do you want to build?" required aria-label="Message"></textarea><input name="hp" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true"><button class="btn">Send message</button><p id="fs" role="status" style="color:var(--c);font-size:14px"></p></form></div></section>
<footer><div class="fc2"><div class="tb"><i></i><i></i><i></i><span>/Let's Connect!</span></div>
<div class="fcols"><div><a class="logo" href="#">&lt;${E(last||f1)}/&gt;</a>${p.role?`<span class="sb">${E(p.role)}</span>`:''}${p.tagline?`<span>${E(p.tagline)}</span>`:''}</div>
<div><h4>$ contact --info</h4>${p.email?`<a href="mailto:${E(p.email)}"><b>mail</b>${E(p.email)}</a>`:''}${p.phone?`<a href="tel:${E(String(p.phone).replace(/[^\d+]/g,''))}"><b>tel</b>${E(p.phone)}</a>`:''}${p.location?`<span><b>loc</b><a class="loc" href="${E(mapHref)}" target="_blank" rel="noopener">${E(p.location)}</a></span>`:''}</div>
<div class="${soc.length?'':'hid'}"><h4>$ follow --me</h4><div class="soc">${soc.map(k=>`<a ${p[k]?`href="${E(p[k])}" target="_blank" rel="noopener"`:'aria-disabled="true" class="off"'} aria-label="${k}"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">${ic[k]}</svg></a>`).join('')}</div></div></div>
<div class="fb2"><span>© 2026 ${E(p.name)}. All rights reserved.</span><span>Built with HTML, CSS, GSAP and Three.js</span><button id="top">Back to top ↑</button></div></div>
<div class="wm" aria-hidden="true"><span class="wd2">${[...first].map(c=>`<i class="lt">${c==' '?'&nbsp;':E(c)}</i>`).join('')}</span> <span class="wd2">${[...last].map(c=>`<i class="lt">${E(c)}</i>`).join('')}</span></div></footer><div class="dock" id="dock">${p.phone?`<a class="wa" href="https://wa.me/${E(String(p.phone).replace(/\D/g,''))}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 00-7.8 13.5L3 21l4.6-1.2A9 9 0 1012 3z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 01-1.8-1.8l.8-1-1-2z"/></svg></a>`:''}${p.email?`<a href="mailto:${E(p.email)}" aria-label="Email me"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg></a>`:''}</div>`;
gsap.registerPlugin(ScrollTrigger);let LN;
ScrollTrigger.config({ignoreMobileResize:true});if(!R&&!touch){LN=new Lenis();LN.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>LN.raf(t*1000));gsap.ticker.lagSmoothing(0)}
/* hero network canvas */
const cv=$('#hero canvas'),cx=cv.getContext('2d');let W,H,vis=true,intro=touch;const m={x:-999,y:-999};
const rs=()=>{W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight};rs();addEventListener('resize',rs);
const mv=e=>{const t=e.touches?e.touches[0]:e,b=cv.getBoundingClientRect();m.x=t.clientX-b.left;m.y=t.clientY-b.top};
addEventListener('mousemove',mv);addEventListener('touchmove',mv,{passive:true});addEventListener('touchstart',mv,{passive:true});
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);
const P=Array.from({length:touch?30:Math.min(60,Math.floor(innerWidth/16)+16)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.6,vy:(Math.random()-.5)*.6,c:Math.random()<.5?'#29E0FF':'#7C6CFF'}));
(function f(){requestAnimationFrame(f);if(!vis||intro)return;cx.clearRect(0,0,W,H);P.forEach((a,i)=>{a.x+=a.vx*(R?.4:1);a.y+=a.vy*(R?.4:1);if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1;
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
.from(touch?'#hero .ln':'#hero .ch',{y:touch?36:70,opacity:0,stagger:touch?.12:.03,duration:.9,ease:touch?'power3.out':'expo.out'},'-=.3')
.from('#hero .lbl,#hero .typed,#hero .lead,#hero .cta',{y:24,opacity:0,stagger:.12,duration:.7},'-=.7').from('.term',{x:60,opacity:0,duration:.9,ease:'expo.out'},'-=.9').call(()=>{intro=false;startType()});
tl.pause();Promise.race([document.fonts.ready,sleep(1500)]).then(()=>tl.play());
/* scroll animations (always on, also on phones) */
const dist=R?20:60;
gsap.to('#pb',{scaleX:1,ease:'none',scrollTrigger:{scrub:.3,start:0,end:'max'}});
$$('h2.big,#contact h2').forEach(h=>gsap.from(h.querySelectorAll('.wd'),{y:dist,opacity:0,stagger:.09,duration:.9,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 88%',toggleActions:'play reverse play reverse'}}));
gsap.fromTo('.w',{opacity:.15},{opacity:1,stagger:.08,ease:'none',scrollTrigger:{trigger:'#ab',start:'top 85%',end:'bottom 55%',scrub:true}});
const me=$('.me'),ph=$('.ph');
gsap.from(ph,{clipPath:'inset(100% 0 0 0)',duration:1.4,ease:'expo.out',scrollTrigger:{trigger:me,start:'top 80%',toggleActions:'play reverse play reverse'}});
gsap.fromTo('.tint',{opacity:1},{opacity:0,ease:'none',scrollTrigger:{trigger:me,start:'top 80%',end:'center 45%',scrub:true}});
gsap.to('.ring',{rotation:360,duration:36,repeat:-1,ease:'none'});
gsap.set('.chip',{xPercent:-50,yPercent:-50});gsap.to('.chip',{y:'random(-14,14)',x:'random(-10,10)',duration:'random(2,4)',repeat:-1,yoyo:true,ease:'sine.inOut',stagger:.3});
if(!touch){me.onmousemove=e=>{const r=me.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;gsap.to(ph,{rotateY:x*16,rotateX:-y*16,duration:.5});gsap.to('.ph img',{x:-x*18,y:-y*18,duration:.6})};me.onmouseleave=()=>gsap.to([ph,'.ph img'],{rotateX:0,rotateY:0,x:0,y:0,duration:.8})}

$$('.sn').forEach(el=>{const n=+el.dataset.n,c={v:0};let tw;const go=()=>{tw&&tw.kill();c.v=0;tw=gsap.to(c,{v:n,duration:1.6,ease:'power2.out',onUpdate:()=>el.textContent=Math.round(c.v)})},r0=()=>{tw&&tw.kill();el.textContent=0};ScrollTrigger.create({trigger:el,start:'top 92%',end:'bottom 5%',onEnter:go,onEnterBack:go,onLeave:r0,onLeaveBack:r0})});
gsap.from('.pn',{clipPath:'inset(100% 0 0 0)',y:60,stagger:.12,duration:1,ease:'expo.out',scrollTrigger:{trigger:'.px',start:'top 85%',toggleActions:'play reverse play reverse'}});
$$('.pn').forEach(q=>{const on=()=>$$('.pn').forEach(x=>x.classList.toggle('on',x==q));q.onmouseenter=()=>{if(!touch)on()};q.onclick=on;q.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();on()}}});
gsap.set('.pc',{opacity:0});
const pcIn=b=>{b.forEach(c=>{c.classList.add('scan');setTimeout(()=>c.classList.remove('scan'),1300)});gsap.fromTo(b,{opacity:0,x:i=>i%2?90:-90,rotate:i=>i%2?5:-5,scale:.88},{opacity:1,x:0,rotate:0,scale:1,duration:.9,stagger:.12,ease:'back.out(1.4)',overwrite:true,clearProps:'transform'})},pcOut=b=>gsap.to(b,{opacity:0,duration:.3,overwrite:true});
ScrollTrigger.batch('.pc',{start:'top 92%',end:'bottom 8%',onEnter:pcIn,onEnterBack:pcIn,onLeave:pcOut,onLeaveBack:pcOut});
const mmx=gsap.matchMedia();
/* desktop and tablet: line, node and card are driven by the same scroll position, so they stay in sync both ways */
mmx.add('(min-width:701px)',()=>{
const tlw=$('.tlw');if(tlw){const sc=(trg,a,b)=>({trigger:trg,start:a,end:b,scrub:.4,invalidateOnRefresh:true}),head=document.createElement('i');head.className='tlh';tlw.append(head);
gsap.fromTo('.tlline',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:sc(tlw,'top 62%','bottom 62%')});
gsap.timeline({defaults:{ease:'none'},scrollTrigger:sc(tlw,'top 62%','bottom 62%')}).fromTo(head,{y:0},{y:()=>tlw.offsetHeight,duration:1},0).fromTo(head,{opacity:0},{opacity:1,duration:.03},0).to(head,{opacity:0,duration:.04},.96);
$$('.ti').forEach(t=>{const c=t.querySelector('.xc'),n=t.querySelector('.nd');
gsap.fromTo(c,{x:-70,opacity:0,scale:.96},{x:0,opacity:1,scale:1,ease:'power2.out',scrollTrigger:sc(t,'top 84%','top 62%')});
gsap.fromTo(n,{scale:0},{scale:1,ease:'back.out(3)',scrollTrigger:sc(t,'top 66%','top 60%')})});
return()=>head.remove()}});
/* desktop and tablet: recognition rows enter when they come into view and leave when they pass the top */
mmx.add('(min-width:701px)',()=>{const rows=$$('.ac');if(!rows.length)return;
gsap.set(rows,{opacity:0,x:-80,clipPath:'inset(0 100% 0 0)'});
const inn=b=>gsap.to(b,{opacity:1,x:0,clipPath:'inset(0 0% 0 0)',duration:.9,stagger:.1,ease:'expo.out',overwrite:true}),out=b=>gsap.to(b,{opacity:0,x:-80,clipPath:'inset(0 100% 0 0)',duration:.5,stagger:.05,ease:'power2.in',overwrite:true});
ScrollTrigger.batch(rows,{start:'top 92%',end:'bottom 8%',onEnter:inn,onEnterBack:inn,onLeave:out,onLeaveBack:out})});
/* phones: unchanged */
mmx.add('(max-width:700px)',()=>{
gsap.from('.tlline',{scaleY:0,ease:'none',scrollTrigger:{trigger:'.tlw',start:'top 70%',end:'bottom 70%',scrub:true}});
$$('.ti').forEach(t=>{gsap.from(t,{x:-40,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:t,start:'top 85%',toggleActions:'play reverse play reverse'}});gsap.from(t.querySelector('.nd'),{scale:0,duration:.6,ease:'back.out(3)',scrollTrigger:{trigger:t,start:'top 85%',toggleActions:'play reverse play reverse'}})});
gsap.from('.ac',{x:-80,opacity:0,clipPath:'inset(0 100% 0 0)',stagger:.12,duration:1,ease:'expo.out',scrollTrigger:{trigger:'#rec .ac',start:'top 88%',toggleActions:'play reverse play reverse'}});
});
const f0=$('.ah[aria-expanded=true]');if(f0){gsap.set(f0.nextElementSibling,{height:'auto'});f0.parentElement.classList.add('open')}
$$('.ah').forEach(b=>b.onclick=()=>{const open=b.getAttribute('aria-expanded')=='true';$$('.ah[aria-expanded=true]').forEach(x=>{if(x!=b){x.setAttribute('aria-expanded','false');x.parentElement.classList.remove('open');gsap.to(x.nextElementSibling,{height:0,duration:.5})}});b.setAttribute('aria-expanded',String(!open));b.parentElement.classList.toggle('open',!open);gsap.to(b.nextElementSibling,{height:open?0:'auto',duration:.6,ease:'power3.out',onComplete:()=>ScrollTrigger.refresh()})});
const rg3=$('.ring3'),cts=$$('.ct'),n3=cts.length;
if(rg3&&n3){const S={rot:0,ent:0},step=360/n3,c3=$('#c3'),cap=$('#cap3'),cnt=$('#cnt3');let vel=0,down=false,sx=0,sr=0,moved=0,vis=false,hov=false,lastY=scrollY,idx=-1;
const upd=()=>{const W=cts[0].offsetWidth||300,Rr=Math.max(W*.5/Math.tan(Math.PI/Math.max(n3,3))*1.45,W*.9),e=S.ent,r=S.rot-(1-e)*260,RR=Rr*(.35+.65*e);
rg3.style.transform=`translateZ(${-RR}px) rotateY(${r}deg)`;let best=0,bd=999;
cts.forEach((c,i)=>{const an=(((i*step+r)%360)+540)%360-180,ab=Math.abs(an);c.style.transform=`rotateY(${i*step}deg) translateZ(${RR}px) scale(${.6+.4*e})`;c.style.opacity=Math.max(0,.25+.75*Math.cos(an*Math.PI/180))*Math.min(1,e*1.4);c.style.pointerEvents=ab<100?'auto':'none';if(ab<bd){bd=ab;best=i}});
if(best!==idx){idx=best;const c=d.certificates[best];cap.querySelector('b').textContent=c.title;cap.querySelector('small').textContent=c.issuer||'';cnt.textContent='0'+(best+1)+' / 0'+n3;gsap.fromTo(cap.firstElementChild,{y:16,opacity:0},{y:0,opacity:1,duration:.5,ease:'power3.out'})}};
(function loop(){requestAnimationFrame(loop);if(!vis)return;const y=scrollY;S.rot+=(y-lastY)*.1;lastY=y;if(!down){if(!hov)S.rot-=.25*(R?.3:1);S.rot+=vel;vel*=.94}upd()})();
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(c3);
c3.addEventListener('pointerdown',e=>{down=true;moved=0;sx=e.clientX;sr=S.rot;vel=0});
addEventListener('pointermove',e=>{if(down){const dx=e.clientX-sx;moved=Math.max(moved,Math.abs(dx));const nr=sr+dx*.35;vel=nr-S.rot;S.rot=nr}});
addEventListener('pointerup',()=>{down=false});addEventListener('pointercancel',()=>{down=false});
c3.addEventListener('mouseenter',()=>hov=true);c3.addEventListener('mouseleave',()=>hov=false);
c3.addEventListener('click',e=>{const b=e.target.closest('.ct');if(!b)return;if(moved>6){e.stopPropagation();e.preventDefault();return}const an=((((+b.dataset.i)*step+S.rot)%360)+540)%360-180;if(Math.abs(an)>35){e.stopPropagation();e.preventDefault();gsap.to(S,{rot:S.rot-an,duration:.9,ease:'expo.out'})}},true);
$('#cpv').onclick=()=>gsap.to(S,{rot:S.rot+step,duration:.8,ease:'expo.out'});$('#cnx').onclick=()=>gsap.to(S,{rot:S.rot-step,duration:.8,ease:'expo.out'});
ScrollTrigger.create({trigger:'#cert',start:'top 75%',end:'bottom 10%',onEnter:()=>gsap.to(S,{ent:1,duration:2,ease:'expo.out'}),onEnterBack:()=>gsap.to(S,{ent:1,duration:2,ease:'expo.out'}),onLeave:()=>gsap.to(S,{ent:0,duration:.5}),onLeaveBack:()=>gsap.to(S,{ent:0,duration:.5})});upd()}
gsap.from('.fcols>div',{y:40,opacity:0,stagger:.1,duration:.8,ease:'power3.out',scrollTrigger:{trigger:'footer',start:'top 85%',toggleActions:'play reverse play reverse'}});new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in',e.isIntersecting))).observe($('.wm'));
gsap.from('.mq',{opacity:0,scaleX:.9,duration:1,scrollTrigger:{trigger:'.mq',start:'top 95%',toggleActions:'play reverse play reverse'}});
/* spotlight, cursor, magnetic */
addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.sp');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}});
if(!touch){const cur=$('#cur');addEventListener('mousemove',e=>{cur.style.opacity=1;gsap.to(cur,{x:e.clientX,y:e.clientY,duration:.2})});
$$('.btn').forEach(b=>{b.onmousemove=e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.25,y:(e.clientY-r.top-r.height/2)*.4,duration:.3})};b.onmouseleave=()=>gsap.to(b,{x:0,y:0,duration:.5,ease:'elastic.out(1,.4)'})})}
/* project filter + case study */
$$('.fl button').forEach(b=>b.onclick=()=>{$$('.fl button').forEach(x=>x.classList.toggle('on',x==b));const t=b.dataset.t;$$('.pc').forEach(c=>{const ok=t=='All'||c.dataset.t==t;c.style.display=ok?'':'none';if(ok)gsap.fromTo(c,{opacity:0,y:30,scale:.94},{opacity:1,y:0,scale:1,duration:.5,clearProps:'transform'})});ScrollTrigger.refresh()});
const pm=$('#pm'),pb=$('#pmb');
const lock=v=>{document.body.style.overflow=v?'hidden':'';LN&&(v?LN.stop():LN.start())};
const openP=i=>{const x=d.projects[i];if(x.status=='Ongoing')return;pb.innerHTML=`${x.image?`<img class="pm-cv" src="${E(x.image)}" alt="${E(x.title)}">`:''}<p class="lbl">${E(x.type)}</p><h3>${E(x.title)}</h3><div class="meta">${hs(x)?'':`<span class="tag ${stc(x)}">${stt(x)}</span>`}${x.year?`<span class="mt">${E(x.year)}</span>`:''}${x.role?`<span class="mt">${E(x.role)}</span>`:''}</div>${x.summary?`<p class="lead" style="margin-top:16px">${E(x.summary)}</p>`:''}<div class="cs">${x.problem?`<div class="cc bad"><h4><i>!</i>Problem</h4><p>${E(x.problem)}</p></div>`:''}${(x.deliverables||[]).length?`<div class="cc"><h4><i>▣</i>Deliverables</h4><ul class="ck">${L(x.deliverables)}</ul></div>`:''}${(x.process||[]).length?`<div class="cc wide"><h4><i>⚙</i>My process</h4><ol class="st">${L(x.process)}</ol></div>`:''}${(x.tools||[]).length?`<div class="cc"><h4><i>{}</i>Tools and skills</h4><div class="chips">${CH(x.tools)}</div></div>`:''}${x.result?`<div class="cc win"><h4><i>✔</i>Outcome</h4><p>${E(x.result)}</p></div>`:''}</div>${x.link?`<p style="margin-top:24px"><a class="btn" href="${E(x.link)}" target="_blank" rel="noopener">Open project</a></p>`:''}`;
pm.hidden=false;lock(1);$('#pmp').scrollTop=0;gsap.fromTo('#pmp',{y:80,opacity:0,scale:.96},{y:0,opacity:1,scale:1,duration:.6,ease:'expo.out'});gsap.from('#pmb .cc',{y:30,opacity:0,stagger:.09,delay:.25,duration:.6});$('.cx').focus()};
const closeP=()=>{gsap.to('#pmp',{y:40,opacity:0,duration:.25,onComplete:()=>{pm.hidden=true;lock(0)}})};
$$('.pc:not(.soon)').forEach(c=>{c.onclick=()=>openP(+c.dataset.i);c.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();openP(+c.dataset.i)}}});
$('.cx').onclick=closeP;pm.onclick=e=>{if(e.target==pm)closeP()};
/* accordion */
/* certificate lightbox */
const C=d.certificates||[],lb=$('#lb'),im=lb.querySelector('img'),cap=lb.querySelector('p');let ci=0,prevEl;
const show=n=>{ci=(n+C.length)%C.length;im.src=C[ci].image;im.alt=C[ci].title;cap.textContent=[C[ci].title,C[ci].issuer].filter(Boolean).join(' · ');gsap.fromTo(im,{scale:.92,opacity:0},{scale:1,opacity:1,duration:.45,ease:'power3.out'})};
const openL=n=>{prevEl=document.activeElement;lb.hidden=false;lock(1);show(n);lb.querySelector('.x').focus()},closeL=()=>{lb.hidden=true;lock(0);prevEl&&prevEl.focus()};
$$('.ct').forEach(b=>b.onclick=()=>openL(+b.dataset.i));lb.querySelector('.x').onclick=closeL;lb.querySelector('.pv').onclick=()=>show(ci-1);lb.querySelector('.nx').onclick=()=>show(ci+1);lb.onclick=e=>{if(e.target==lb)closeL()};
addEventListener('keydown',e=>{if(!lb.hidden){if(e.key=='Escape')closeL();if(e.key=='ArrowLeft')show(ci-1);if(e.key=='ArrowRight')show(ci+1)}else if(!pm.hidden&&e.key=='Escape')closeP()});
/* footer */
const clk=()=>$('#clk').textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Dhaka',hour:'2-digit',minute:'2-digit'}).format(new Date());clk();setInterval(clk,30000);
$('#cpb').onclick=async()=>{try{await navigator.clipboard.writeText(p.email);$('#cpb').textContent='Copied ✔'}catch(e){$('#cpb').textContent='Copy failed'}setTimeout(()=>$('#cpb').textContent='Copy email',1800)};
$('#cf').onsubmit=async e=>{e.preventDefault();const f=e.target,fs=$('#fs'),b=f.querySelector('.btn');
if(!d.inboxUrl){fs.textContent='The message box is not set up yet. Please email '+p.email;return}
b.disabled=true;fs.textContent='Sending...';
try{const r=await fetch(d.inboxUrl,{method:'POST',body:JSON.stringify({action:'send',name:f.n.value,email:f.e.value,message:f.m.value,hp:f.hp.value})}),j=await r.json();
if(j.ok){fs.textContent='Message sent ✔ Thank you, I will reply soon.';f.reset()}else fs.textContent=j.error||'Could not send. Please try again.'}catch(x){fs.textContent='Could not send. Please email '+p.email}b.disabled=false};
$('#top').onclick=()=>LN?LN.scrollTo(0):scrollTo({top:0,behavior:'smooth'});
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=$(a.getAttribute('href'));if(t&&LN){e.preventDefault();LN.scrollTo(t)}}));
$$('a[href^="mailto:"]').forEach(a=>a.addEventListener('click',e=>{if(touch)return;e.preventDefault();window.open('https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(a.getAttribute('href').slice(7).split('?')[0]),'_blank','noopener')}));
const dk=$('#dock');addEventListener('scroll',()=>dk.classList.toggle('on',scrollY>innerHeight*.7),{passive:true});
const fw=$('.fw');if(fw){const fl=fw.querySelector('.fl0 i'),vert=innerWidth<=700;gsap.fromTo(fl,vert?{scaleY:0}:{scaleX:0},vert?{scaleY:1,ease:'none',scrollTrigger:{trigger:fw,start:'top 70%',end:'bottom 60%',scrub:true}}:{scaleX:1,ease:'none',scrollTrigger:{trigger:fw,start:'top 70%',end:'bottom 55%',scrub:true}});
$$('.fs').forEach((st,i)=>ScrollTrigger.create({trigger:st,start:'top 72%',onEnter:()=>setTimeout(()=>st.classList.add('on'),vert?0:i*180),onLeaveBack:()=>st.classList.remove('on')}));
gsap.from('.fs',{y:40,opacity:0,stagger:.12,duration:.8,scrollTrigger:{trigger:fw,start:'top 85%',toggleActions:'play reverse play reverse'}})}
/* island + scrollspy */
const hl=$('.hl'),lks=$$('.lk a:not(.hid)'),secl=$('#secl');let cur=null;
const mvh=a=>{if(!a){gsap.to(hl,{opacity:0,duration:.2});return}gsap.to(hl,{x:a.offsetLeft,width:a.offsetWidth,opacity:1,duration:.45,ease:'expo.out'})};
const act=id=>{cur=lks.find(a=>a.dataset.s==id)||null;mvh(cur);secl.textContent='/'+(id=='path'?'experience':id||'home')};
[['work','#work'],['about','#about'],['path','#path'],['contact','#contact']].forEach(([id,sel])=>ScrollTrigger.create({trigger:sel,start:'top 55%',end:'bottom 55%',onToggle:t=>{if(t.isActive)act(id)}}));
ScrollTrigger.create({trigger:'#hero',start:'top top',end:'bottom 55%',onToggle:t=>{if(t.isActive)act('')}});
lks.forEach(a=>{a.onmouseenter=()=>mvh(a);a.onmouseleave=()=>mvh(cur)});
gsap.from('nav',{y:-90,scale:.5,opacity:0,duration:1.1,ease:'elastic.out(1,.6)',delay:3.2});
/* mobile menu */
const mb=$('#mb'),mn=$('#mn');const tgl=o=>{mn.classList.toggle('on',o);document.body.classList.toggle('mo',o);mb.setAttribute('aria-expanded',o);mb.classList.toggle('x',o);document.body.style.overflow=o?'hidden':'';if(o)gsap.fromTo('#mn a',{x:70,opacity:0},{x:0,opacity:1,stagger:.07,duration:.55,ease:'expo.out',delay:.12})};
mb.onclick=()=>tgl(!mn.classList.contains('on'));$$('#mn a').forEach(a=>a.addEventListener('click',()=>tgl(false)));addEventListener('keydown',e=>{if(e.key=='Escape'&&mn.classList.contains('on'))tgl(false)});
/* map hover */
const mapSrc=()=>{const Lk=p.mapLink||'';let q=p.location;const m=Lk.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);if(m)q=m[1]+','+m[2];else{const n=Lk.match(/\/place\/([^/@?]+)/);if(n)q=decodeURIComponent(n[1].replace(/\+/g,' '))}return Lk.includes('output=embed')||Lk.includes('/maps/embed')?Lk:'https://maps.google.com/maps?q='+encodeURIComponent(q)+'&z=13&output=embed'};
const mc=document.createElement('div');mc.id='mapcard';mc.innerHTML='<iframe loading="lazy" title="Map of '+E(p.location)+'" referrerpolicy="no-referrer-when-downgrade"></iframe><span>Click to open in Maps ↗</span>';document.body.append(mc);
$$('.loc').forEach(a=>{a.onmouseenter=()=>{if(touch)return;const f=mc.querySelector('iframe');if(!f.src)f.src=mapSrc();const r=a.getBoundingClientRect();mc.style.left=Math.max(10,Math.min(innerWidth-310,r.left))+'px';mc.style.top=(r.top-250>10?r.top-250:r.bottom+10)+'px';mc.classList.add('on')};a.onmouseleave=()=>mc.classList.remove('on')});
/* skills sphere */
const sk=$('#sk');if(sk){const its=d.skills.map(t=>{const e=document.createElement('span');e.className='sk';e.textContent=t;sk.append(e);return e}),N=its.length,sl=R?.3:1;
let P=its.map((_,i)=>{const y=1-(i/Math.max(N-1,1))*2,r=Math.sqrt(Math.max(0,1-y*y)),th=Math.PI*(3-Math.sqrt(5))*i;return[Math.cos(th)*r,y,Math.sin(th)*r]});
const S={ent:0};let va=.0025*sl,vb=.005*sl,tva=va,tvb=vb,down=false,lx=0,ly=0,vis=false;
const spin=(a,b)=>{P=P.map(([x,y,z])=>{const ca=Math.cos(a),sa=Math.sin(a),y1=y*ca-z*sa,z1=y*sa+z*ca,cb=Math.cos(b),sb=Math.sin(b);return[x*cb+z1*sb,y1,-x*sb+z1*cb]})};
const draw=()=>{const Rr=Math.min(sk.clientWidth,sk.clientHeight)*.42*S.ent;P.forEach(([x,y,z],i)=>{const k=(z+1)/2,e=its[i].style;e.transform=`translate(${x*Rr}px,${y*Rr}px) translate(-50%,-50%) scale(${.55+.45*k})`;e.opacity=(.2+.8*k)*S.ent;e.zIndex=Math.round(k*100)})};
(function loop(){requestAnimationFrame(loop);if(!vis)return;if(!down){va+=(tva-va)*.05;vb+=(tvb-vb)*.05;spin(va,vb)}draw()})();
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(sk);
sk.addEventListener('pointerdown',e=>{down=true;lx=e.clientX;ly=e.clientY});
addEventListener('pointermove',e=>{if(down){const dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;vb=dx*.008;va=-dy*.008;spin(va,vb)}});
addEventListener('pointerup',()=>{down=false});addEventListener('pointercancel',()=>{down=false});
sk.addEventListener('mousemove',e=>{if(down)return;const b=sk.getBoundingClientRect();tvb=((e.clientX-b.left)/b.width-.5)*.02+.002;tva=-((e.clientY-b.top)/b.height-.5)*.02});
sk.addEventListener('mouseleave',()=>{tva=.0025*sl;tvb=.005*sl});
ScrollTrigger.create({trigger:'#lab',start:'top 75%',end:'bottom 10%',onEnter:()=>gsap.to(S,{ent:1,duration:1.6,ease:'expo.out'}),onEnterBack:()=>gsap.to(S,{ent:1,duration:1.6,ease:'expo.out'}),onLeave:()=>gsap.to(S,{ent:0,duration:.5}),onLeaveBack:()=>gsap.to(S,{ent:0,duration:.5})});draw()}
ScrollTrigger.sort();setTimeout(()=>ScrollTrigger.refresh(),2200);addEventListener('load',()=>ScrollTrigger.refresh());
})();

// Portfolio backend for Cloudflare Workers. Holds your GitHub token as a secret.
const enc=new TextEncoder(),b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))),ub=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const tb=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)};
const hx=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(b=>b.toString(16).padStart(2,'0')).join('');
async function hp(pw,salt){const k=await crypto.subtle.importKey('raw',enc.encode(pw),'PBKDF2',false,['deriveBits']);return b64(await crypto.subtle.deriveBits({name:'PBKDF2',salt:ub(salt),iterations:100000,hash:'SHA-256'},k,256))}
export default{async fetch(req,env){
const cors={'access-control-allow-origin':env.SITE_ORIGIN,'access-control-allow-headers':'content-type,authorization','access-control-allow-methods':'GET,POST,PUT,DELETE,OPTIONS',vary:'origin'};
const R=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{...cors,'content-type':'application/json'}});
if(req.method=='OPTIONS')return new Response(null,{headers:cors});
try{
const P=new URL(req.url).pathname,M=req.method,ip=req.headers.get('cf-connecting-ip')||'x',kv=env.KV;
let B={};if(M=='POST'||M=='PUT')try{B=await req.json()}catch(e){}
const get=async k=>JSON.parse(await kv.get(k)||'null'),put=(k,v,t)=>kv.put(k,JSON.stringify(v),t?{expirationTtl:t}:{});
const limit=async(k,max,ttl)=>{const n=((await get(k))||0)+1;await put(k,n,ttl);return n>max};
const drop=async n=>{const s=await get(n);await kv.delete(n);if(s&&s.did)await put('rev:'+s.did,1)};
const gh=(p,o={})=>fetch(`https://api.github.com/repos/${env.REPO}/contents/${p}`,{...o,headers:{Authorization:'Bearer '+env.GH_TOKEN,Accept:'application/vnd.github+json','User-Agent':'portfolio-admin','content-type':'application/json'}});
if(P=='/api/status')return R({setup:!!await get('acct')});
if(P=='/api/contact'&&M=='POST'){
 if(B.hp)return R({ok:1});const n=String(B.name||'').trim(),e=String(B.email||'').trim(),m=String(B.message||'').trim();
 if(!n||!/^\S+@\S+\.\S+$/.test(e)||!m)return R({error:'Please fill in your name, a valid email and a message.'},400);
 if(n.length>100||e.length>200||m.length>3000)return R({error:'Message is too long.'},400);
 if(await limit('rl:'+ip,5,3600))return R({error:'Too many messages. Please try again later.'},429);
 const id=String(Date.now())+hx(2);await put('m:'+id,{id,name:n,email:e,message:m,t:Date.now(),read:false});return R({ok:1})}
if(P=='/api/setup'&&M=='POST'){
 if(await get('acct'))return R({error:'An account already exists.'},403);
 if(!env.GH_TOKEN||B.token!==env.GH_TOKEN)return R({error:'That token does not match the one saved in your Worker.'},401);
 if(!String(B.username||'').trim()||String(B.password||'').length<10)return R({error:'Enter a username and a password of at least 10 characters.'},400);
 const salt=b64(crypto.getRandomValues(new Uint8Array(16)));await put('acct',{u:B.username.trim().toLowerCase(),salt,h:await hp(B.password,salt)});return R({ok:1})}
if(P=='/api/login'&&M=='POST'){
 if(await limit('fl:'+ip,10,900))return R({error:'Too many attempts. Try again in 15 minutes.'},429);
 const a=await get('acct');if(!a||String(B.username||'').trim().toLowerCase()!==a.u||await hp(String(B.password||''),a.salt)!==a.h)return R({error:'Wrong username or password.'},401);
 const did=String(B.did||'').slice(0,60);if(did&&await get('rev:'+did)){if(!env.GH_TOKEN||B.token!==env.GH_TOKEN)return R({error:'token_required'},403);await kv.delete('rev:'+did)}
 const t=hx(32);await put('s:'+t,{did,id:hx(6),name:String(B.device||'Device').slice(0,60),created:Date.now(),last:Date.now()},2592000);return R({token:t})}
const tok=(req.headers.get('authorization')||'').slice(7),ses=tok?await get('s:'+tok):null;
if(!ses)return R({error:'auth'},401);
if(Date.now()-ses.last>600000){ses.last=Date.now();await put('s:'+tok,ses,2592000)}
if(P=='/api/logout'){await kv.delete('s:'+tok);return R({ok:1})}
if(P=='/api/content'&&M=='GET'){const r=await gh('data/content.json?ref='+env.BRANCH);if(!r.ok)return R({error:'GitHub said '+r.status+'. Check REPO, BRANCH and the token.'},502);const j=await r.json();return R({data:JSON.parse(new TextDecoder().decode(ub(j.content.replace(/\n/g,''))))})}
if(P=='/api/content'&&M=='PUT'){const c=await gh('data/content.json?ref='+env.BRANCH),sha=c.ok?(await c.json()).sha:undefined;
 const r=await gh('data/content.json',{method:'PUT',body:JSON.stringify({message:'Update portfolio content',content:tb(enc.encode(JSON.stringify(B.data,null,1))),sha,branch:env.BRANCH})});return r.ok?R({ok:1}):R({error:'GitHub said '+r.status+'. The token needs Contents: Read and write.'},502)}
if(P=='/api/upload'&&M=='POST'){const path='assets/uploads/'+Date.now()+'-'+String(B.name||'file').replace(/[^\w.-]/g,'_');
 const r=await gh(path,{method:'PUT',body:JSON.stringify({message:'Upload file',content:B.b64,branch:env.BRANCH})});return r.ok?R({path}):R({error:'GitHub said '+r.status},502)}
if(P=='/api/devices'&&M=='GET'){const l=await kv.list({prefix:'s:'}),o=[];for(const k of l.keys){const s=await get(k.name);if(s)o.push({...s,current:k.name=='s:'+tok})}return R({devices:o})}
if(P=='/api/devices'&&M=='DELETE'){const l=await kv.list({prefix:'s:'});for(const k of l.keys)if(k.name!='s:'+tok)await drop(k.name);return R({ok:1})}
if(P.startsWith('/api/devices/')&&M=='DELETE'){const id=P.split('/').pop(),l=await kv.list({prefix:'s:'});for(const k of l.keys){const s=await get(k.name);if(s&&s.id==id)await drop(k.name)}return R({ok:1})}
if(P=='/api/password'&&M=='POST'){const a=await get('acct');
 if(!env.GH_TOKEN||B.token!==env.GH_TOKEN)return R({error:'That GitHub token does not match.'},401);
 if(await hp(String(B.current||''),a.salt)!==a.h)return R({error:'Your current password is wrong.'},401);
 if(String(B.next||'').length<10)return R({error:'The new password needs at least 10 characters.'},400);
 const salt=b64(crypto.getRandomValues(new Uint8Array(16)));await put('acct',{...a,salt,h:await hp(B.next,salt)});
 const l=await kv.list({prefix:'s:'});for(const k of l.keys)if(k.name!='s:'+tok)await drop(k.name);return R({ok:1})}
if(P=='/api/messages'&&M=='GET'){const l=await kv.list({prefix:'m:'}),o=[];for(const k of l.keys.reverse()){const m=await get(k.name);if(m)o.push(m)}return R({messages:o})}
if(P.startsWith('/api/messages/')){const k='m:'+P.split('/')[3];if(M=='DELETE'){await kv.delete(k);return R({ok:1})}if(M=='POST'){const m=await get(k);if(m){m.read=true;await put(k,m)}return R({ok:1})}}
return R({error:'Not found'},404)
}catch(e){return R({error:'Server error'},500)}}};

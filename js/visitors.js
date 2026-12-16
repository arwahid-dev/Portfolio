// Optional visitor counter (GoatCounter). Active only when a code is set in the admin under Profile and contact.
(async()=>{try{
if(/^(localhost|127\.0\.0\.1)$/.test(location.hostname)||new URLSearchParams(location.search).get('preview'))return;
const d=await(await fetch('data/content.json')).json(),c=String((d.profile&&d.profile.goatcounter)||'').trim();
if(!/^[a-z0-9-]+$/i.test(c))return;
const s=document.createElement('script');s.async=true;s.dataset.goatcounter='https://'+c+'.goatcounter.com/count';s.src='https://gc.zgo.at/count.js';document.head.append(s)}catch(e){}})();

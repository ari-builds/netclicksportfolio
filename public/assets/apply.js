(()=>{
const I=n=>`img/ob/${n}.webp`;
const ITEMS={
 site:['site','Visitors turn into calls','A fast site that answers questions 24/7 and pushes people to book'],
 permit:['house','We find homeowners starting projects','Every week we spot new home projects near you and reach the owners first'],
 credit:['postcard','We reach people who need help now','Mail goes to people who just hit a money problem, with a page to ask you for help'],
 mail:['postcard','Mail that gets homeowners calling','Postcards land at homes near your jobs, and we see who scans them'],
 text:['phone','No missed call goes cold','Miss a call and they get a text back in seconds'],
 review:['star','More reviews, more trust','Happy customers get asked for a review right after the job'],
 book:['calendar','Quotes turn into booked jobs','Every quote gets followed up until it books or they say no'],
};
const Q=[
 {k:'Business type',t:'What kind of business do you run?',h:'So we know which playbook fits.',o:[['Builder or contractor','Homes, renos, infill, commercial',['permit']],['Home services trade','Roofing, HVAC, landscaping, cleaning',['mail']],['Credit or financial services','Credit repair, mortgage, insurance',['credit']],['Other service business','Something else',[]]]},
 {k:'Main goal',t:'What do you need most?',h:'Pick all that apply.',m:1,o:[['More booked jobs','',['book']],['A website that converts','',['site']],['Every call and text answered','',['text']],['More 5-star reviews','',['review']]]},
 {k:'Average job value',t:'What is a typical job worth?',h:'This decides how we get paid.',o:[['Under $1,000'],['$1,000 to $5,000'],['$5,000 to $25,000'],['$25,000+']]},
 {k:'Jobs now',w:()=>fixed(),t:'How many jobs do you get a month right now?',h:'Not sure? That’s fine. Pick it and we’ll start you on our lowest tier, then adjust after your free audit.',o:[['0 to 5'],['6 to 15'],['16 to 30'],['30+'],['Not sure']]},
 {k:'Jobs wanted',t:'How many jobs a month can you handle?',h:'Be real about your crew. We aim for what you can actually take on.',o:[['Up to 10'],['10 to 20'],['20 to 40'],['40+']]},
 {k:'Biggest blocker',t:'What holds growth back most?',h:'Be honest. This is where we start.',o:[['Not enough leads','',['mail']],['Leads don’t close','',['book']],['I can’t answer fast enough','',['text']],['My site is outdated or missing','',['site']]]},
 {k:'Timeline',t:'When do you want to start?',h:'',o:[['Ready now'],['Within a month'],['Just exploring']]},
 {k:'_contact',t:'Where should Ari send your plan?',h:'Calls happen on weekends. You’ll hear back within 2 days.',f:[['name','Your name','text',1],['business','Business name','text',1],['phone','Phone','tel',0],['email','Email','email',0],['Where you work','City, state or province','text',1],['Website','yourbusiness.com','text',0]]},
];
const A={},picks={},body=document.querySelector('.ob-body'),bar=document.querySelector('.ob-prog i'),cnt=document.querySelector('.ob-count'),next=document.querySelector('.ob-next'),back=document.querySelector('.ob-back'),err=document.querySelector('.ob-err'),pl=document.querySelector('.pl-items'),pr=document.querySelector('.pl-price strong');let i=0;
body.innerHTML=Q.map((q,n)=>`<div class="q" data-n="${n}"><h2>${q.t}</h2><p class="hint">${q.h}</p>`+(q.o?`<div class="opts">${q.o.map((o,j)=>`<button class="opt" style="--k:${j}" data-j="${j}" data-v="${o[0]}"><b>${String.fromCharCode(65+j)}</b><span>${o[0]}${o[1]?`<small>${o[1]}</small>`:''}</span></button>`).join('')}</div>`:`<div class="fld"><div class="two2">${q.f.map(f=>`<label>${f[1]}${f[3]?'':' <span style="font-weight:400;color:var(--mute)">(optional)</span>'}<input name="${f[0]}" type="${f[2]}" ${f[2]==='tel'?'autocomplete="tel"':''}></label>`).join('')}</div><p class="hint" style="margin:0">Phone or email, at least one.</p><input name="company_fax" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px"></div>`)+`</div>`).join('')+`<div class="q" data-n="${Q.length}" id="res"></div>`;
const qs=[...body.querySelectorAll('.q')];
function plan(){const set=new Set();Q.forEach((q,n)=>{if(!q.o)return;(picks[n]||[]).forEach(j=>(q.o[j][2]||[]).forEach(x=>set.add(x)))});if(set.size&&!set.has('site')&&((A['Business type']||[])[0]==='Other service business'))set.add('site');return [...set].slice(0,5)}
function price(){const v=(A['Average job value']||[''])[0],t=(A['Business type']||[''])[0];
 if((v==='$5,000 to $25,000'||v==='$25,000+')&&t==='Builder or contractor')return '$1,500 setup + 7.5% of jobs you close. Money back if you work every lead and don’t earn it back in 90 days.';
 if(v==='$5,000 to $25,000'||v==='$25,000+')return 'Results-based: we earn when you earn. Exact split set on your call.';
 if(!v)return 'Pick a job value to see how we’d charge.';return 'Fixed monthly retainer. Your tier is set by how many jobs you want. No long contract.'}
const fixed=()=>{const v=(A['Average job value']||[''])[0];return v==='Under $1,000'||v==='$1,000 to $5,000'};
const vis=n=>!Q[n]||!Q[n].w||Q[n].w();
const step=(n,d)=>{n+=d;while(n>0&&n<Q.length&&!vis(n)){delete A[Q[n].k];delete picks[n];qs[n].querySelectorAll('.opt').forEach(x=>x.classList.remove('sel'));n+=d}return n};
let shown=[];function draw(){const p=plan();if(p.join()===shown.join()){pr.textContent=price();return}
 pl.innerHTML=p.length?p.map(k=>{const it=ITEMS[k];return `<div class="pl-it"><img src="${I(it[0])}" alt="" width="54" height="54"><div><b>${it[1]}</b><span>${it[2]}</span></div></div>`}).join(''):'<div class="pl-empty">Answer a question and your plan builds here.</div>';shown=p;pr.textContent=price()}
function valid(){const q=Q[i];if(!q)return true;if(q.o)return (A[q.k]||[]).length>0;const el=qs[i],v=n=>el.querySelector(`[name="${n}"]`).value.trim();return v('name')&&v('business')&&v('Where you work')&&(v('phone')||/\S+@\S+\.\S+/.test(v('email')))}
function show(n){qs.forEach((q,k)=>{q.classList.toggle('on',k===n);q.classList.toggle('out',k<n)});i=n;const tot=Q.filter((q,k)=>vis(k)).length,pos=Q.slice(0,n).filter((q,k)=>vis(k)).length;bar.style.width=(pos/tot*100)+'%';cnt.textContent=n<Q.length?`Step ${pos+1} of ${tot}`:'Done';back.style.visibility=n>0&&n<Q.length?'visible':'hidden';document.querySelector('.ob-nav').style.display=n<Q.length?'':'none';next.textContent=n===Q.length-1?'Send my plan →':'Next →';next.disabled=!valid();err.textContent='';const f=qs[n].querySelector('input');if(f&&innerWidth>900)setTimeout(()=>f.focus(),300)}
body.addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b)return;const q=Q[i];if(q.m){b.classList.toggle('sel')}else{qs[i].querySelectorAll('.opt').forEach(x=>x.classList.toggle('sel',x===b))}
 const sel=[...qs[i].querySelectorAll('.opt.sel')];A[q.k]=sel.map(x=>x.dataset.v);picks[i]=sel.map(x=>+x.dataset.j);draw();next.disabled=!valid();if(!q.m)setTimeout(go,300)});
body.addEventListener('input',()=>next.disabled=!valid());
body.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();if(valid())go()}});
document.addEventListener('keydown',e=>{const q=Q[i];if(!q||!q.o||/INPUT|TEXTAREA/.test(e.target.tagName))return;const b=qs[i].querySelectorAll('.opt')[e.key.toUpperCase().charCodeAt(0)-65];if(e.key.length===1&&b)b.click()});
async function go(){if(!valid()){err.textContent='Fill in the required fields.';return}
 if(i<Q.length-1){show(step(i,1));return}
 const el=qs[i],val=n=>el.querySelector(`[name="${n}"]`).value.trim();A['Where you work']=val('Where you work');A['Website']=val('Website');
 const p=plan().map(k=>ITEMS[k][1]);next.disabled=true;next.textContent='Sending…';
 const payload={name:val('name'),business:val('business'),phone:val('phone'),email:val('email'),company_fax:val('company_fax'),answers:A,recommendation:p.join(', ')+' | '+price()};
 try{const r=await fetch('https://superagent-bd01ce0e.base44.app/functions/siteLead',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const j=await r.json();if(!r.ok)throw new Error(j.error||'x')}
 catch(e){next.disabled=false;next.textContent='Try again →';err.innerHTML='That didn’t send. Email <a href="mailto:netclicksbyari@gmail.com">netclicksbyari@gmail.com</a>.';return}
 document.getElementById('res').innerHTML=`<svg class="done-ck" viewBox="0 0 84 84"><circle cx="42" cy="42" r="38" pathLength="1"/><path d="M26 43l11 11 21-23" pathLength="1"/></svg><h2 style="text-align:center">Thanks, ${payload.name.split(' ')[0]}. Your plan is in.</h2><p class="hint" style="text-align:center">Ari will look at your business and confirm it on a quick weekend call. You’ll hear back within 2 days at ${payload.phone||payload.email}.</p>`;if(window.gprefCard)document.getElementById('res').insertAdjacentHTML('beforeend',window.gprefCard());
 document.querySelector('.obplan h3').textContent='Your plan, saved';show(Q.length)}
next.onclick=go;back.onclick=()=>show(Math.max(0,step(i,-1)));draw();show(0);

})();

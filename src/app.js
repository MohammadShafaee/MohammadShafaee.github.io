(()=>{
const $=id=>document.getElementById(id),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const track=(p,t)=>{try{window.goatcounter&&goatcounter.count&&goatcounter.count({path:'next-'+p,title:t||p,event:true})}catch(_){}};
const toast=m=>{const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),1800)};
const MAIL=(document.querySelector('a.mail')?.getAttribute('href')||'').replace('mailto:',''),CV='../CV-Mohammad-Shafaee.pdf';

/* ---------- syntax highlight ---------- */
const KW=new Set('SELECT FROM WHERE GROUP BY ORDER DESC ALL AS SUM COUNT AVG CREATE OR REPLACE TABLE GRANT ON TO IN DIVIDE MERGE QUALIFY OVER PARTITION import def return for if in and not True False None'.split(' '));
function hlLine(line){
 let code=line,com='';const m=line.match(/(^|\s)(#|--)\s/);
 if(m&&!/["'`][^"'`]*$/.test(line.slice(0,m.index))){code=line.slice(0,m.index+m[1].length);com=line.slice(m.index+m[1].length)}
 const re=/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`)|\b(\d+(?:\.\d+)?)\b|([A-Za-z_][\w]*)(\s*\()?/g;let o='',k=0,x;
 while((x=re.exec(code))){o+=e(code.slice(k,x.index));
  if(x[1])o+='<span class="hs">'+e(x[1])+'</span>';
  else if(x[2])o+='<span class="hn">'+x[2]+'</span>';
  else if(KW.has(x[3]))o+='<span class="hk">'+e(x[3])+'</span>'+e(x[4]||'');
  else if(x[4])o+='<span class="hf">'+e(x[3])+'</span>'+e(x[4]);
  else o+=e(x[3]);
  k=re.lastIndex}
 o+=e(code.slice(k));if(com)o+='<span class="hc">'+e(com)+'</span>';return o}
const hl=s=>s.split('\n').map(hlLine).join('\n');

/* ---------- header, progress, nav ---------- */
const hd=$('hd'),prog=$('prog'),ask=$('ask'),tl=$('tl');
function tlUpdate(){const r=tl.getBoundingClientRect(),p=(innerHeight*.6-r.top)/r.height;tl.style.setProperty('--tp',Math.max(0,Math.min(1,p)).toFixed(3))}
const onScroll=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;hd.classList.toggle('s',y>8);prog.style.transform=`scaleX(${h>0?y/h:0})`;const c=$('contact').getBoundingClientRect();ask.classList.toggle('on',y>innerHeight*.8&&c.top>innerHeight*.7);tlUpdate()};
addEventListener('scroll',onScroll,{passive:true});
const navA=$$('.nav a');const secIO=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)navA.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+x.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
['top','work','experience','architecture','skills','certs','path','writing','life','contact'].forEach(id=>$(id)&&secIO.observe($(id)));
$('kk').textContent=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent)?'⌘K':'Ctrl K';

/* ---------- theme ---------- */
const root=document.documentElement;
try{const t=localStorage.getItem('ms-theme');if(t)root.dataset.theme=t}catch(_){}
const toggleTheme=()=>{const cur=root.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');const nx=cur==='dark'?'light':'dark';const go=()=>{root.dataset.theme=nx;try{localStorage.setItem('ms-theme',nx)}catch(_){}};document.startViewTransition&&!RM?document.startViewTransition(go):go();track('theme-'+nx)};
$('theme').addEventListener('click',toggleTheme);

/* ---------- reveal + counters ---------- */
const rio=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');rio.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});
const observeRv=()=>$$('.rv:not(.in)').forEach(el=>rio.observe(el));
const countUp=el=>{const n=+el.dataset.n,s=el.dataset.s||'';if(RM){el.textContent=n+s;return}const t0=performance.now(),d=1400;const f=t=>{const p=Math.min(1,(t-t0)/d),v=Math.round(n*(1-Math.pow(1-p,4)));el.textContent=v+s;p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)};
new IntersectionObserver((es,o)=>es.forEach(x=>{if(x.isIntersecting){$$('[data-n]',x.target).forEach(countUp);o.disconnect()}}),{threshold:.4}).observe($('mets'));

/* ---------- ask-your-data console ---------- */
const QD=[{q:"Which plant had the most quality issues last month?",l:["Plant A","Plant B","Plant C","Plant D"],v:[42,27,18,9],h:0,u:"",a:["Plant A:","42 non-conformities, 44% of the total."],sql:"SELECT plant, COUNT(*) AS ncr\nFROM quality.non_conformities\nWHERE month = '2026-11'\nGROUP BY plant ORDER BY ncr DESC;"},
{q:"Are we on track with deliveries this month?",l:["Week 1","Week 2","Week 3","Week 4"],v:[92,88,95,81],h:3,u:"%",a:["89% on time overall.","Week 4 is slipping."],sql:"SELECT week, AVG(on_time) * 100 AS pct\nFROM ops.deliveries\nWHERE month = date_trunc('month', now())\nGROUP BY week;"},
{q:"Safety incidents this quarter vs last?",l:["Last Q","This Q"],v:[14,9],h:1,u:"",a:["Down 36%","on last quarter."],sql:"SELECT quarter, COUNT(*) AS incidents\nFROM hse.incidents\nWHERE quarter IN ('Q3', 'Q4')\nGROUP BY quarter;"}];
const cqt=$('cqt'),csql=$('csql'),cbars=$('cbars'),cans=$('cans'),cfoot=$('cfoot');
cfoot.innerHTML=QD.map((d,i)=>`<button type="button" data-q="${i}" aria-label="Question ${i+1}: ${e(d.q)}">Q${i+1}</button>`).join('');
let run=0,vis=true;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function bars(d,now){const mx=Math.max(...d.v);cbars.innerHTML=d.l.map((l,j)=>`<div class="bar"><span>${e(l)}</span><div class="t"><div class="f${j===d.h?' h':''}" data-w="${d.v[j]/mx*100}"></div></div><b>${d.v[j]}${d.u}</b></div>`).join('');
 const go=()=>{$$('.f',cbars).forEach(f=>f.style.width=f.dataset.w+'%');cans.innerHTML=`<strong>${e(d.a[0])}</strong> ${e(d.a[1])}`;cans.classList.add('on')};now?go():requestAnimationFrame(()=>requestAnimationFrame(go))}
async function play(i){const my=++run,d=QD[i];$$('button',cfoot).forEach((b,j)=>b.classList.toggle('on',j===i));
 cans.classList.remove('on');cbars.innerHTML='';csql.textContent='';
 if(RM){cqt.textContent=d.q;csql.innerHTML=hl(d.sql);bars(d,true);return}
 for(let k=1;k<=d.q.length;k++){if(my!==run)return;cqt.innerHTML=e(d.q.slice(0,k))+'<span class="caret"></span>';await sleep(26)}
 cqt.textContent=d.q;await sleep(250);
 for(let k=1;k<=d.sql.length;k+=3){if(my!==run)return;csql.innerHTML=hl(d.sql.slice(0,k));await sleep(14)}
 csql.innerHTML=hl(d.sql);await sleep(200);if(my!==run)return;bars(d);
 await sleep(4200);while(!vis)await sleep(400);if(my===run)play((i+1)%QD.length)}
cfoot.addEventListener('click',ev=>{const b=ev.target.closest('[data-q]');if(b){play(+b.dataset.q);track('demo-q'+b.dataset.q)}});
new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe($('con'));
setTimeout(()=>play(0),700);

/* ---------- work ---------- */
const W=[
{id:"futsal",cls:"big",cat:"Own build · Prototype",t:"Futsal player tracking",d:"Tracks every player from one camera and turns match footage into movement data for coaches. Born from a local Serie B coach's need.",kp:["11 / 12 players found per frame","< 1 m calibration error"],media:'<video src="../futsal.mp4" muted loop playsinline autoplay preload="metadata" aria-label="Prototype output: each futsal player boxed and tracked"></video>',big:'<video src="../futsal.mp4" muted loop playsinline autoplay controls preload="metadata"></video>',
 m:"Tested on a full 84-minute Serie B futsal match.",r:[["11 / 12","people found per frame"],["< 1 m","court-calibration error"],["59%","of frames with known possession"],["41%","of home-team playing time tied to a shirt number"]],
 pipe:[["Video","1 camera · 1080p"],["Detection","YOLO11x"],["Tracking","ByteTrack"],["Teams","kit-colour vote"],["Court","homography → m"],["Identity","PARSeq + vision LLM"],["Report","Python · d3"]],
 dec:["Every 4th frame at 2560 px, so a full match runs on a GTX 1060","Homography, so distances are in metres, not pixels","Two shirt-number readers plus a roster vote, to avoid false identities"],
 lim:["Tracks break when players overlap (median 3.7 s), causing ID switches","Detector not fine-tuned yet; far-side players are only 40–60 px tall","No hand-labelled ground truth yet: figures are consistency checks"],
 nx:"Label 2–3 minutes of ground truth, fine-tune the detector, move to a re-identification tracker.",k:["Computer vision","Python","Product discovery"]},
{id:"tiktok",cat:"Own build · 2024",t:"TikTok Comment Analyzer",d:"Paste a TikTok link, get AI sentiment on every comment, exported as CSV and charts.",kp:["Hugging Face sentiment"],media:'<video src="../tiktok-demo.mp4" muted loop playsinline autoplay preload="metadata" aria-label="Demo of the TikTok Comment Analyzer"></video>',big:'<video src="../tiktok-demo.mp4" muted loop playsinline autoplay controls preload="metadata"></video>',
 m:"Personal project, 2024.",r:[["1 link","any public video analysed"],["Every","comment labelled positive or negative, with timestamps"],["CSV","and charts, ready for Excel or Power BI"]],
 pipe:[["Link","TikTok URL"],["Comments","TikTok-Api"],["Sentiment","Hugging Face"],["App","Flask"],["Output","CSV · charts"]],
 dec:["Pre-trained Hugging Face transformer: no labelled data needed","Flask web app, so non-technical people can use it","CSV export, so results flow into Excel or Power BI"],
 lim:["Sarcasm and slang get misread","Unofficial API: can break when TikTok changes","Accuracy not yet measured against hand labels"],
 nx:"Hand-label a sample to measure accuracy, and add a multilingual model.",k:["Python","Hugging Face","NLP","Data visualisation","HTML · CSS · JSON"]},
{id:"voice",cat:"Client project · Team",t:"AI voice agent for Eurodisplay",d:"I made a client's voice agent accurate: restructured their messy docs for retrieval, rewrote the prompt and fixed every wrong answer I could trigger.",kp:["CEO's public thank-you"],media:'<img src="../edp-banner.jpg" alt="C-Clop and H-Farm AI Fusion programme artwork" loading="lazy" width="900" height="515">',big:'<img src="../edp-banner.jpg" alt="C-Clop and H-Farm AI Fusion programme artwork" width="900" height="515">',
 m:"H-Farm AI Fusion programme, with Eurodisplay (C-Clop CMS). Team project.",r:[["Delivered","and demoed to the client"],["Public","thanks from Eurodisplay's CEO"]],proof:"../edp-post.jpg",
 pipe:[["Voice","caller"],["Speech-to-text","VAPI"],["LLM","system prompt · low temp"],["Retrieval","structured docs"],["Text-to-speech","VAPI"]],
 dec:["Restructured unstructured PDFs into clean, sectioned docs the agent can retrieve from","Rewrote the system prompt and lowered temperature for consistent answers","Designed how it answers and how it handles common pitfalls"],
 lim:["Built in a short hands-on programme","Tested by repeated manual calls, no automated evaluation set"],nx:"",k:["VAPI","Voice AI","Prompt engineering","RAG","LLMs"]},
{id:"study",cat:"Own build · Live",t:"AI Study Agent",d:"A personal AI tutor grounded in my own notes, that quizzes me with spaced repetition.",kp:["RAG · ChromaDB · Chainlit"],
 m:"Personal project.",r:[["Grounded","answers come from my own notes"],["Spaced","repetition schedules the quizzes"],["Live","deployed on Render.com"]],
 pipe:[["Notes","my material"],["Embeddings","vectors"],["Vector store","ChromaDB"],["Retrieve + LLM","RAG"],["Quiz","spaced repetition"],["UI","Chainlit · Render"]],
 dec:["RAG with ChromaDB, so answers come from my material, not the open web","Chainlit for a fast chat interface"],
 lim:["Built for personal use","No formal evaluation of answer quality yet"],nx:"",k:["Python","AI agents (RAG, harness, benchmark)","ChromaDB","Chainlit","LLMs"]}];
const pipeHTML=p=>`<div class="pp">${p.map((n,i)=>`${i?`<span class="pa" style="--i:${i}"></span>`:''}<div class="pn">${e(n[0])}<small>${e(n[1])}</small></div>`).join('')}</div>`;
$('bento').innerHTML=W.map((w,i)=>`<button class="tile ${w.cls||''} rv" style="--rd:${i}" type="button" data-cs="${i}" id="w${i}">${w.media?`<div class="tm">${w.media}</div>`:`<div class="tm pp2">${pipeHTML(w.pipe)}</div>`}<div class="tb"><div class="tk"><span class="dot"></span>${e(w.cat)}</div><h3>${e(w.t)}</h3><p>${e(w.d)}</p><div class="kpis">${w.kp.map(k=>`<span>${e(k)}</span>`).join('')}</div><span class="more">Read the case study <i>→</i></span></div></button>`).join('');
$('bento').addEventListener('pointermove',ev=>{const t=ev.target.closest('.tile');if(!t)return;const r=t.getBoundingClientRect();t.style.setProperty('--mx',ev.clientX-r.left+'px');t.style.setProperty('--my',ev.clientY-r.top+'px')});
const openDlg=d=>{d.showModal();const s=d.querySelector('.sheet');if(s)s.scrollTop=0};
function openCase(i){const w=W[i];
 $('csb').innerHTML=`${w.big?`<div class="shm">${w.big}</div>`:''}<div class="shb"><div class="tk"><span class="dot"></span>${e(w.cat)}</div><h2 style="margin-top:12px">${e(w.t)}</h2><p class="m">${e(w.m)}</p>
 <h4>Architecture</h4>${pipeHTML(w.pipe)}
 <h4>Results</h4><div class="resg">${w.r.map(x=>`<div><b>${e(x[0])}</b>${e(x[1])}</div>`).join('')}</div>
 ${w.proof?`<button class="thc" type="button" data-zoom="${w.proof}" style="margin-top:12px"><img src="${w.proof}" alt="Eurodisplay CEO's public thank-you post" loading="lazy"><div><small>Proof</small><b>The CEO's thank-you post</b><span>Tap to read it</span></div></button>`:''}
 <div class="two"><div><h4>Key decisions</h4><ul>${w.dec.map(x=>`<li>${e(x)}</li>`).join('')}</ul></div><div><h4>Limitations</h4><ul class="lim">${w.lim.map(x=>`<li>${e(x)}</li>`).join('')}</ul></div></div>
 ${w.nx?`<div class="nx"><b>Next</b>${e(w.nx)}</div>`:''}</div>`;
 const go=()=>openDlg($('cs'));document.startViewTransition&&!RM?document.startViewTransition(go):go();track('case-'+w.id)}
$('bento').addEventListener('click',ev=>{const t=ev.target.closest('[data-cs]');if(t)openCase(+t.dataset.cs)});

/* ---------- Danieli ---------- */
const D=[
{t:"AI agents",p:"5+ agents in pilot on Copilot and Databricks: text-to-SQL, tool calling and RAG, grounded in certified data.",k:["Copilot Studio","Azure","Databricks","AI agents (RAG, harness, benchmark)","Python","LLMs"],
 flow:[["Business question","plain language"],["Copilot Studio · Genie","agent"],["Tools","text-to-SQL · RAG · actions"],["Certified Metric Views + ontology",""],["Unity Catalog","per-user permissions"],["Answer","with SQL / source"],["Feedback","pilot users + logs"]],
 facts:["Grounded in certified Metric Views and an ontology I built, so answers match the official numbers.","Users only see the data they are allowed to see (Unity Catalog permissions).","Every answer shows its SQL or source. Pilot users flag wrong answers and I review the logs."]},
{t:"PL/SQL → PySpark migration",p:"With my team I moved 90+ Oracle PL/SQL procedures to Databricks. I built deterministic Python notebooks that translate PL/SQL into PySpark, mapped Oracle fields to SAP, and reconciled the numbers before and after.",k:["Python","PySpark","SQL","Databricks","SAP"]},
{t:"Ontology & certified metrics",p:"I designed the data-mesh ontology and the certified Metric Views the agents use, so a KPI means the same thing in every report and every answer.",k:["Data mesh & ontology","Databricks","SQL","Data modelling"]},
{t:"5 Power BI dashboards",p:"I designed and built Engineering, Sales break-even, Project management, Quality and Health & Safety dashboards end to end: data model, DAX, design.",k:["Power BI","DAX","M","Data modelling","Data visualisation","UX design"]},
{t:"Corporate reporting & APIs",p:"50+ official reports in Power BI and SAP BO kept running and faster. I also wrote SQL functions that other applications call through APIs. 400+ tickets closed in 2025.",k:["Power BI","SAP BO","SQL"]}];
$('acc').innerHTML=D.map((d,i)=>`<div class="ai${i===0?' on':''}" id="dan${i}"><button type="button" aria-expanded="${i===0}" aria-controls="danb${i}"><span class="n">0${i+1}</span><h3>${e(d.t)}</h3><span class="pl" aria-hidden="true"></span></button><div class="bd" id="danb${i}"><div><p>${e(d.p)}</p>${d.flow?`<div class="flow">${d.flow.map(f=>`<div class="fl"><div>${e(f[0])}${f[1]?`<small>${e(f[1])}</small>`:''}</div></div>`).join('')}</div><ul class="facts">${d.facts.map(f=>`<li>${e(f)}</li>`).join('')}</ul>`:''}<div class="chips">${d.k.map(k=>`<span>${e(k)}</span>`).join('')}</div></div></div></div>`).join('');
const setAcc=(i,open)=>{const it=$('dan'+i);it.classList.toggle('on',open);it.querySelector('button').setAttribute('aria-expanded',open)};
$('acc').addEventListener('click',ev=>{const b=ev.target.closest('.ai>button');if(!b)return;const it=b.parentElement,i=+it.id.slice(3);setAcc(i,!it.classList.contains('on'));track('dan-'+i)});

/* ---------- architecture ---------- */
const XN={src:["Data sources","Business data lives in SAP, Oracle, production systems and spreadsheets, each with its own keys and quirks.",["Incremental loads with watermarks, not full extracts","Credentials pulled from Key Vault, never written in code"],["Source schema changes silently and breaks the load","Late or partial extracts make morning numbers look wrong"]],
brz:["Bronze","Keep an exact, replayable copy of what each source sent.",["Append-only, no business logic","Auto Loader with checkpoints, so each file is read exactly once"],["Duplicate files from re-sent extracts","Schema drift: new columns appear without warning"]],
slv:["Silver","Turn raw data into clean, typed, de-duplicated tables you can join.",["MERGE upserts on business keys","Data-quality checks on nulls, ranges and references"],["Wrong join keys inflate the totals","Currencies or units left un-normalised"]],
gld:["Gold","Business-ready tables shaped for the questions people actually ask.",["One table per business process: order intake, deliveries, quality","Aggregations computed once, not in every report"],["Two gold tables computing the same KPI differently","Slow queries when gold is badly partitioned"]],
sem:["Semantic & governance","One meaning per KPI, and the right people seeing the right data.",["Certified Metric Views plus an ontology: humans and agents speak the same language","Unity Catalog grants per role, inherited by BI and agents"],["Departments define 'order intake' differently: mismatched KPIs","Over-broad grants expose sensitive data"]],
bi:["BI","Trusted dashboards managers open every day.",["Star schema and DAX measures, not calculated columns","Reports read only from gold and metric views"],["Slow refresh from bloated models","Report-level logic drifting from the certified KPI"]],
ai:["AI agents","Plain-language questions, answers people can verify.",["Tools query certified metric views only, never raw tables","Every answer returns its SQL; the user's permissions apply to the agent"],["Hallucinated columns or wrong filters","Questions outside the data the agent can see"]],
sec:["Security & network","Keep data and secrets off the public internet.",["Private endpoints for storage, workspace and Key Vault; public access disabled","Secrets in Key Vault via managed identity and secret scopes"],["Private DNS misconfigured: endpoint resolves to the public IP","Expired secrets breaking nightly jobs"]],
ops:["DevOps & CI/CD","Change pipelines safely and repeatably.",["Git plus Azure DevOps: tests on every pull request","Asset Bundles deploy the same code to dev, test and prod behind an approval gate"],["Manual changes in prod drifting from Git","Missing tests letting a broken transform reach production"]]};
const XSUB={src:"SAP · Oracle · MES",brz:"raw · append-only",slv:"clean · typed",gld:"business-ready",sem:"Metric Views · Ontology · UC",bi:"Power BI · DAX",ai:"Agents · RAG · Tools",sec:"Private Endpoints · Key Vault",ops:"Git · CI/CD · Bundles"};
const XTECH={src:["SAP","Oracle","MES","JDBC","Key Vault"],brz:["Auto Loader","Delta Lake","PySpark"],slv:["PySpark","Delta MERGE","Data-quality checks"],gld:["Spark SQL","Delta Lake"],sem:["Metric Views","Ontology","Unity Catalog"],bi:["Power BI","DAX","Star schema"],ai:["Copilot Studio","Databricks Genie","Tool calling","RAG"],sec:["Private Endpoints","VNet","Key Vault","Entra ID","Managed identity"],ops:["Git","Azure DevOps","pytest","Asset Bundles"]};
const XFILE={src:"ingest_sap.py",brz:"bronze.py",slv:"silver.py",gld:"gold.sql",sem:"metric_view.yaml",bi:"measures.dax",ai:"agent_tools.py",sec:"network.sh",ops:"azure-pipelines.yml"};
const XCODE=__XCODE__;
const ORDER=['src','brz','slv','gld','sem','bi','ai','sec','ops'];
const ly=k=>`<button class="ly" type="button" data-l="${k}" id="ly-${k}"><b>${e(XN[k][0])}</b><small>${e(XSUB[k])}</small></button>`;
$('dgi').innerHTML=`<svg class="wire" id="wire" aria-hidden="true"></svg><div class="col"><small>1 · INGEST</small>${ly('src')}</div><div class="col med"><small>2 · MEDALLION</small>${['brz','slv','gld'].map(ly).join('')}</div><div class="col"><small>3 · SEMANTIC</small>${ly('sem')}</div><div class="col"><small>4 · CONSUME</small>${ly('bi')}${ly('ai')}</div><div class="rail"><small>CROSS-CUTTING · EVERY LAYER</small>${ly('sec')}${ly('ops')}</div>`;
let cur='brz';
function showLayer(k,anim=true){cur=k;$$('.ly').forEach(b=>{b.classList.toggle('on',b.dataset.l===k);b.setAttribute('aria-pressed',b.dataset.l===k)});const x=XN[k],n=ORDER.indexOf(k);
 $('axb').innerHTML=`<div class="axh"><span>Layer ${n+1} / ${ORDER.length}</span><span class="stp">${ORDER.map(o=>`<i class="${o===k?'on':''}"></i>`).join('')}</span></div><div class="dp"><div class="dl${anim?' swap':''}"><div class="tk"><span class="dot"></span>${e(XSUB[k])}</div><h3 style="margin-top:10px">${e(x[0])}</h3><p class="pr">${e(x[1])}</p><div class="chips" style="margin:0">${XTECH[k].map(t=>`<span>${e(t)}</span>`).join('')}</div><h4>Design decisions</h4><ul>${x[2].map(t=>`<li>${e(t)}</li>`).join('')}</ul><h4>Failure modes</h4><ul class="fm">${x[3].map(t=>`<li>${e(t)}</li>`).join('')}</ul></div><div class="dc${anim?' swap':''}"><span class="fn">${XFILE[k]}</span><pre>${hl(XCODE[k])}</pre></div></div><div class="axn"><button class="btn sm" type="button" data-ax="-1">← ${e(XN[ORDER[(n+ORDER.length-1)%ORDER.length]][0])}</button><button class="btn sm p" type="button" data-ax="1">${e(XN[ORDER[(n+1)%ORDER.length]][0])} →</button></div>`}
const stepL=d=>{showLayer(ORDER[(ORDER.indexOf(cur)+d+ORDER.length)%ORDER.length]);$('ax').querySelector('.sheet').scrollTop=0};
$('axb').addEventListener('click',ev=>{const b=ev.target.closest('[data-ax]');if(b)stepL(+b.dataset.ax)});
$('ax').addEventListener('keydown',ev=>{if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){ev.preventDefault();stepL(ev.key==='ArrowRight'?1:-1)}});
$('dgi').addEventListener('click',ev=>{const b=ev.target.closest('[data-l]');if(b){showLayer(b.dataset.l);openDlg($('ax'));track('arch-'+b.dataset.l)}});
showLayer('brz',false);$$('.ly').forEach(b=>{b.classList.remove('on');b.removeAttribute('aria-pressed')});
function wires(){const svg=$('wire'),box=$('dgi').getBoundingClientRect();if(!box.width)return;const c=(k,side)=>{const r=$('ly-'+k).getBoundingClientRect();return[side==='r'?r.right-box.left:r.left-box.left,r.top-box.top+r.height/2]};
 const L=[['src','brz'],['brz','slv'],['slv','gld'],['gld','sem'],['sem','bi'],['sem','ai']];let o='';
 L.forEach(([a,b],i)=>{const [x1,y1]=c(a,'r'),[x2,y2]=c(b,'l');let d;if(x2>x1+4){const mx=(x1+x2)/2;d=`M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`}else{const ra=$('ly-'+a).getBoundingClientRect(),rb=$('ly-'+b).getBoundingClientRect();const xa=ra.left-box.left+16,xb=rb.left-box.left+16;d=`M${xa},${ra.bottom-box.top} L${xb},${rb.top-box.top}`}
  o+=`<path id="wp${i}" d="${d}"/>`+(RM?'':`<circle r="2.5"><animateMotion dur="${2.2+i*.15}s" repeatCount="indefinite" begin="${i*.35}s"><mpath href="#wp${i}"/></animateMotion></circle>`)});
 svg.setAttribute('width',box.width);svg.setAttribute('height',box.height);svg.innerHTML=o}
addEventListener('resize',()=>{clearTimeout(wires.t);wires.t=setTimeout(wires,150)});
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){wires();setTimeout(wires,900);o.disconnect()}}).observe($('dgi'));

/* ---------- skills ---------- */
const HARD={"Platforms":["Databricks","Azure","SAP","Azure DevOps"],"Data & BI":["SQL","Python","PySpark","Power BI","DAX","M","SAP BO","Data modelling","Data mesh & ontology","Data visualisation"],"AI":["AI agents (RAG, harness, benchmark)","RAG","LLMs","Copilot Studio","VAPI","Voice AI","Prompt engineering","Hugging Face","NLP","Computer vision","ChromaDB","Chainlit"],"Product & web":["UX design","Product discovery","HTML · CSS · JSON"]};
const USE={};const add=(k,lab,go,src)=>{(USE[k]=USE[k]||[]).push({lab,go,src})};
D.forEach((d,i)=>d.k.forEach(k=>add(k,d.t,'dan'+i,'Danieli')));W.forEach((w,i)=>w.k.forEach(k=>add(k,w.t,'w'+i,'Own build')));
$('sk').innerHTML=Object.entries(HARD).map(([g,ks])=>{const kk=ks.filter(k=>USE[k]);return kk.length?`<div class="sr2"><h3>${e(g)}</h3><div class="cl">${kk.map(k=>`<button class="ch" type="button" data-sk="${e(k)}" aria-expanded="false">${e(k)}<sup>${USE[k].length}</sup></button>`).join('')}</div></div>`:''}).join('');
let pop=null;const closePop=()=>{if(pop){pop.remove();pop=null;$$('.ch[aria-expanded=true]').forEach(b=>b.setAttribute('aria-expanded','false'))}};
$('sk').addEventListener('click',ev=>{const b=ev.target.closest('[data-sk]');if(!b)return;const was=b.getAttribute('aria-expanded')==='true';closePop();if(was)return;
 b.setAttribute('aria-expanded','true');pop=document.createElement('div');pop.className='pop';pop.setAttribute('role','dialog');
 pop.innerHTML=`<small>Where I used ${e(b.dataset.sk)}</small>${USE[b.dataset.sk].map(u=>`<a href="#${u.go}" data-go="${u.go}">${e(u.lab)}<span>${e(u.src)}</span></a>`).join('')}`;
 document.body.appendChild(pop);const r=b.getBoundingClientRect(),pw=pop.offsetWidth;pop.style.left=Math.max(16,Math.min(innerWidth-pw-16,r.left+scrollX))+'px';pop.style.top=r.bottom+scrollY+8+'px';track('skill-'+b.dataset.sk)});
document.addEventListener('click',ev=>{if(pop&&!ev.target.closest('.pop,[data-sk]'))closePop()});
addEventListener('keydown',ev=>{if(ev.key==='Escape')closePop()});
const PF=[["Presented an AI-ethics case to a live audience","ev-talk","talk"],["Owned a rejected dashboard and changed how I work","fail","story"],["Tuned a client's voice agent until I couldn't make it fail","w2","client"],["Two years in Venice restaurants while studying full time","ev-rest","2022–24"],["Built 4 projects outside my day job","bento","builds"]];
$('pf').innerHTML=PF.map(p=>`<li><a href="#${p[1]}" data-go="${p[1]}">${e(p[0])}<span>${e(p[2])} ↗</span></a></li>`).join('');

/* ---------- goTo with flash ---------- */
function goTo(id){const el=$(id);if(!el)return;closePop();if(/^dan\d$/.test(id))setAcc(+id.slice(3),true);
 const big=el.offsetHeight>innerHeight*.7;el.scrollIntoView({behavior:RM?'auto':'smooth',block:big?'start':'center'});if(!/^(work|experience|architecture|skills|certs|path|writing|life|contact|top)$/.test(id)){el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')}}
document.addEventListener('click',ev=>{const a=ev.target.closest('[data-go]');if(!a)return;ev.preventDefault();goTo(a.dataset.go)});

/* ---------- path timeline ---------- */
const tio=new IntersectionObserver(es=>es.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{rootMargin:'0px 0px -40% 0px'});$$('.st',tl).forEach(s=>tio.observe(s));

/* ---------- writing ---------- */
const WR=[["Dec 2023","Is saving people always moral? A Kantian review on an ethical dilemma","One AI model saves more patients. The other treats every patient equally. Which would you deploy?","https://medium.com/h-insiders/is-saving-people-always-moral-a-kantian-review-on-an-ethical-dilemma-dcabef09a62b",4],["Apr 2023","Paying with our attention","If an app is free, what are you paying with? A short read on attention as currency.","https://medium.com/h-insiders/paying-with-our-attention-11a1f5bc9758",2],["Oct 2023","Ambitious like a cactus","What a cactus growing through a fence in Venice taught me about ambition and patience.","https://medium.com/h-insiders/ambitious-like-a-cactus-2ff991141dcb",4]];
$('wr').innerHTML=WR.map((w,i)=>`<a href="${w[3]}" target="_blank" rel="noopener" class="rv" style="--rd:${i}" data-t="medium-${i}"><time>${w[0]}</time><div><h3>${e(w[1])}</h3><p>${e(w[2])}</p></div><span class="ar">${w[4]} min read ↗</span></a>`).join('');

/* ---------- life rail ---------- */
const rail=$('rail');const stepR=()=>(rail.querySelector('.lc')?.offsetWidth||300)+14;
$('lp').onclick=()=>rail.scrollBy({left:-stepR(),behavior:'smooth'});$('ln').onclick=()=>rail.scrollBy({left:stepR(),behavior:'smooth'});

/* ---------- lightbox ---------- */
document.addEventListener('click',ev=>{const z=ev.target.closest('[data-zoom],[data-video]');if(!z)return;ev.preventDefault();const b=$('lbb');
 if(z.dataset.video){b.innerHTML=`<video src="${z.dataset.video}" controls autoplay playsinline></video>`;track('video')}else{const im=z.querySelector('img');b.innerHTML=`<img src="${z.dataset.zoom}" alt="${e(im?im.alt:'')}">`}
 if($('cs').open)$('cs').close();openDlg($('lb'))});
$$('dialog').forEach(d=>{d.addEventListener('click',ev=>{if(ev.target===d||ev.target.closest('[data-close]'))d.close()});d.addEventListener('close',()=>{$$('video',d).forEach(v=>v.pause());if(d.id==='lb')$('lbb').innerHTML=''})});

/* ---------- actions ---------- */
const copyEmail=async()=>{try{await navigator.clipboard.writeText(MAIL);toast('Email copied ✓')}catch(_){toast(MAIL)}track('copy-email')};
const wa=()=>{const n=['39','380','630','9237'].join('');track('whatsapp');window.open('https://wa.me/'+n+'?text='+encodeURIComponent("Hi Mohammad, I saw your portfolio and I have a question: "),'_blank','noopener')};

/* ---------- command menu ---------- */
const FAQ=[["What do you do at Danieli?","I'm a Business Data Analyst in ICT Innovation. I own Power BI reports end to end, keep 50+ corporate reports running, and build AI agents on Copilot and Databricks that are in pilot with business users.",['Show me','go','experience']],
["How would you design a data platform ready for AI?","Medallion lakehouse first: bronze for raw data, silver for clean, gold for business-ready. Then one certified meaning per KPI with Metric Views and an ontology, permissions in Unity Catalog, and only then agents on top. Security and CI/CD run across every layer.",['See the architecture','go','architecture']],
["How do your agents avoid wrong answers?","They only query certified Metric Views, never raw tables. Every answer shows the SQL it ran, each user's own permissions apply, and pilot users flag errors while I review the logs. Next step: a fixed test set re-run after every change.",['See how they work','go','dan0']],
["What's your strongest project?","The futsal tracker. YOLO detection, tracking and a homography turn one camera into movement data: it finds 11 of 12 people per frame. Tracks still break when players overlap, which is what I'm fixing next.",['Open the case study','case',0]],
["Which tools do you use every day?","Python, PySpark and SQL on Databricks, Power BI with DAX, SAP BO and Azure. For AI: Copilot Studio, Databricks Genie, RAG and tool calling.",['See the stack','go','skills']],
["Where are you based?","Between Udine and Venice, Italy. I speak Italian, English, Persian and Dari.",null],
["Can I see your CV?","Sure, here it is.",['Open CV','cv']],
["How can I contact you?","Email me at "+MAIL+". I'd be glad to talk data.",['Copy email','copy']]];
const SECS=[["Work","work"],["Experience at Danieli","experience"],["Architecture","architecture"],["Skills","skills"],["Certifications","certs"],["Path","path"],["Writing","writing"],["Beyond the CV","life"],["Contact","contact"]];
const ACT=[["Copy email","copy","@"],["Download CV","dl","↓"],["Preview CV","cv","CV"],["Message on WhatsApp","wa","W"],["GitHub","gh","GH"],["Medium articles","md","M"],["Toggle light / dark","theme","◐"]];
const items=[...FAQ.map((f,i)=>({g:'Ask Momo',lab:f[0],ic:'?',kind:'faq',i})),...SECS.map(s=>({g:'Go to',lab:s[0],ic:'#',kind:'go',id:s[1]})),...ACT.map(a=>({g:'Actions',lab:a[0],ic:a[2],kind:'act',a:a[1]}))];
const cmd=$('cmd'),cin=$('cin'),clist=$('clist'),cans2=$('cans2');let vis2=[],sel=0;
function render(){const q=cin.value.trim().toLowerCase();vis2=items.filter(it=>!q||it.lab.toLowerCase().includes(q)||(it.kind==='faq'&&FAQ[it.i][1].toLowerCase().includes(q)));sel=Math.min(sel,Math.max(0,vis2.length-1));let g='',h='';
 vis2.forEach((it,j)=>{if(it.g!==g){g=it.g;h+=`<div class="cg">${e(g)}</div>`}h+=`<button class="co${j===sel?' on':''}" type="button" role="option" aria-selected="${j===sel}" data-j="${j}"><span class="ic">${e(it.ic)}</span>${e(it.lab)}${it.kind==='go'?'<span class="h">jump</span>':''}</button>`});
 clist.innerHTML=h||`<div class="cans"><p>No match. Ask the real me:</p><div class="ctas"><button class="btn sm p" type="button" data-cmd="wa">WhatsApp</button><button class="btn sm" type="button" data-cmd="copy">Copy email</button></div></div>`}
function openCmd(){cin.value='';sel=0;cans2.innerHTML='';render();cmd.showModal();if(matchMedia('(pointer:fine)').matches)cin.focus();clist.scrollTop=0;track('cmd-open')}
function runIt(it){if(!it)return;if(it.kind==='faq'){const f=FAQ[it.i];cans2.innerHTML=`<div class="cans"><small>${e(f[0])}</small><p>${e(f[1])}</p><div class="ctas">${f[2]?`<button class="btn sm p" type="button" data-fa="${it.i}">${e(f[2][0])} →</button>`:''}<button class="btn sm" type="button" data-cmd="wa">Ask me on WhatsApp</button></div></div>`;cans2.scrollIntoView({block:'nearest'});track('faq-'+it.i);return}
 cmd.close();if(it.kind==='go')setTimeout(()=>goTo(it.id),60);else doAct(it.a)}
function doAct(a){({copy:copyEmail,wa,theme:toggleTheme,cv:()=>{track('cv-open');window.open(CV,'_blank','noopener')},dl:()=>{track('cv-download');const l=document.createElement('a');l.href=CV;l.download='';document.body.appendChild(l);l.click();l.remove()},gh:()=>window.open('https://github.com/MohammadShafaee','_blank','noopener'),md:()=>window.open('https://medium.com/@mohammad.shafaee','_blank','noopener'),ask:openCmd}[a]||(()=>{}))()}
cin.addEventListener('input',()=>{sel=0;cans2.innerHTML='';render()});
cin.addEventListener('keydown',ev=>{if(!vis2.length)return;if(ev.key==='ArrowDown'||ev.key==='ArrowUp'){ev.preventDefault();sel=(sel+(ev.key==='ArrowDown'?1:-1)+vis2.length)%vis2.length;render();clist.querySelector('.co.on')?.scrollIntoView({block:'nearest'})}else if(ev.key==='Enter'){ev.preventDefault();runIt(vis2[sel])}});
clist.addEventListener('click',ev=>{const b=ev.target.closest('[data-j]');if(b){sel=+b.dataset.j;$$('.co',clist).forEach((x,j)=>x.classList.toggle('on',j===sel));runIt(vis2[sel])}});
cans2.addEventListener('click',ev=>{const b=ev.target.closest('[data-fa]');if(!b)return;const f=FAQ[+b.dataset.fa][2];cmd.close();if(f[1]==='go')setTimeout(()=>goTo(f[2]),60);else if(f[1]==='case')openCase(f[2]);else doAct(f[1])});
cmd.addEventListener('click',ev=>{if(ev.target===cmd)cmd.close()});
$('kopen').addEventListener('click',openCmd);
addEventListener('keydown',ev=>{if((ev.metaKey||ev.ctrlKey)&&ev.key.toLowerCase()==='k'){ev.preventDefault();cmd.open?cmd.close():openCmd()}else if(ev.key==='/'&&!ev.target.matches('input,textarea')&&!document.querySelector('dialog[open]')){ev.preventDefault();openCmd()}});
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-cmd]');if(!b)return;if(cmd.open&&b.dataset.cmd!=='ask')cmd.close();doAct(b.dataset.cmd)});
document.addEventListener('click',ev=>{const a=ev.target.closest('[data-t]');if(a)track(a.dataset.t)});

/* ---------- scroll-driven queries ---------- */
const QX=$$('.qx').map(el=>({el,q:el.dataset.q,t:el.querySelector('.qt'),h:el.querySelector('.qh'),last:-1}));
QX.forEach(o=>{o.el.querySelector('.qr').textContent=o.el.dataset.r;if(RM){o.t.innerHTML=hlLine(o.q);o.el.classList.add('done')}});
let qraf=0;function qtick(){qraf=0;const vh=innerHeight;for(const o of QX){const r=o.el.getBoundingClientRect();if(r.bottom<0||r.top>vh)continue;
 const span=r.height-vh,p=Math.max(0,Math.min(1,(vh*.35-r.top)/(span+vh*.35)));
 const n=Math.round(Math.max(0,Math.min(1,p/.62))*o.q.length);
 if(n!==o.last){o.last=n;o.t.innerHTML=hlLine(o.q.slice(0,n))}
 o.h.style.opacity=n?0:1;o.el.classList.toggle('done',p>.7);o.el.style.setProperty('--qp',p.toFixed(3))}}
if(!RM){addEventListener('scroll',()=>{if(!qraf)qraf=requestAnimationFrame(qtick)},{passive:true});addEventListener('resize',qtick);qtick()}
observeRv();onScroll();
})();

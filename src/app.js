(()=>{
const $=id=>document.getElementById(id),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const track=(p,t)=>{try{window.goatcounter&&goatcounter.count&&goatcounter.count({path:'next-'+p,title:t||p,event:true})}catch(_){}};
const toast=m=>{const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),1800)};
const MAIL=(document.querySelector('a.mail')?.getAttribute('href')||'').replace('mailto:',''),CV='../CV-Mohammad-Shafaee.pdf';
__TX__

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
const hb=$('hb'),mnav=$('mnav');const setM=o=>{mnav.hidden=!o;hb.setAttribute('aria-expanded',o)};
hb.addEventListener('click',()=>setM(mnav.hidden));mnav.addEventListener('click',ev=>{if(ev.target.closest('a'))setM(false)});
addEventListener('keydown',ev=>{if(ev.key==='Escape')setM(false)});
/* ---------- language ---------- */
const LANGS=[['en','🇬🇧','English','/'],['it','🇮🇹','Italiano','/it/'],['de','🇩🇪','Deutsch','/de/'],['fr','🇫🇷','Français','/fr/']];
const CUR=root.lang||'en',CL=LANGS.find(l=>l[0]===CUR)||LANGS[0];
const goLang=c=>{try{localStorage.setItem('ms-lang',c)}catch(_){}track('lang-'+c);location.href=LANGS.find(l=>l[0]===c)[3]+location.hash};
$('lang').innerHTML=`<span class="fl2">${CL[1]}</span><span class="lcd">${CL[0].toUpperCase()}</span>`;
$('lmenu').innerHTML=LANGS.map(l=>`<a href="${l[3]}" data-lang="${l[0]}"${l[0]===CUR?' aria-current="true"':''}><span class="fl2" style="margin:0;font-size:16px;color:inherit">${l[1]}</span>${l[2]}<span>${l[0].toUpperCase()}</span></a>`).join('');
$('lang').addEventListener('click',ev=>{ev.stopPropagation();const m=$('lmenu'),o=m.hidden;m.hidden=!o;$('lang').setAttribute('aria-expanded',o)});
{const mw=document.querySelector('#mnav .w');if(mw){const d=document.createElement('div');d.className='mlang';d.innerHTML=LANGS.map(l=>`<a href="${l[3]}" data-lang="${l[0]}"${l[0]===CUR?' aria-current="true"':''}>${l[1]} ${l[0].toUpperCase()}</a>`).join('');mw.appendChild(d);d.addEventListener('click',ev=>{const a=ev.target.closest('[data-lang]');if(a){ev.preventDefault();goLang(a.dataset.lang)}})}}
$('lmenu').addEventListener('click',ev=>{const a=ev.target.closest('[data-lang]');if(a){ev.preventDefault();goLang(a.dataset.lang)}});
document.addEventListener('click',ev=>{if(!ev.target.closest('.lw')){$('lmenu').hidden=true;$('lang').setAttribute('aria-expanded','false')}});

/* ---------- golden circle ---------- */
{const gc=$('gc');if(gc){const set=n=>{gc.classList.remove('h2','h3');if(n>1)gc.classList.add('h'+n)};
 $$('.gr',gc).forEach(r=>{r.addEventListener('pointerenter',()=>set(+r.dataset.g));r.addEventListener('click',()=>set(+r.dataset.g))});gc.addEventListener('pointerleave',()=>set(0));
 if(!RM){let k=0;const cyc=setInterval(()=>{if(gc.matches(':hover'))return;k=(k%3)+1;set(k)},2600);setTimeout(()=>{},0)}}}
/* ---------- reveal + counters ---------- */
const rio=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');rio.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});
const observeRv=()=>$$('.rv:not(.in)').forEach(el=>rio.observe(el));
const countUp=el=>{const n=+el.dataset.n,s=el.dataset.s||'';if(RM){el.textContent=n+s;return}const t0=performance.now(),d=1400;const f=t=>{const p=Math.min(1,(t-t0)/d),v=Math.round(n*(1-Math.pow(1-p,4)));el.textContent=v+s;p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)};
new IntersectionObserver((es,o)=>es.forEach(x=>{if(x.isIntersecting){$$('[data-n]',x.target).forEach(countUp);o.disconnect()}}),{threshold:.4}).observe($('mets'));

/* ---------- ask-your-data console ---------- */
const cqt=$('cqt'),csql=$('csql'),cbars=$('cbars'),cans=$('cans'),cfoot=$('cfoot');
cfoot.innerHTML=QD.map((d,i)=>`<button type="button" data-q="${i}" aria-label="${UI.q} ${i+1}: ${e(d.q)}">Q${i+1}</button>`).join('');
let run=0,vis=true;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const GR=[[["Metric view","quality_kpis"],["Ontology","Plant → Non-conformity"],["Trusted snippet","ncr_by_plant"],["Instructions","closed months only"]],
[["Metric view","delivery_otd"],["Ontology","Order → Delivery → Week"],["Trusted snippet","on_time definition"],["Instructions","fiscal weeks"]],
[["Metric view","hse_kpis"],["Ontology","Incident → Quarter"],["Trusted snippet","severity filter"],["Docs page","HSE glossary"]]];
function bars(d,now){const mx=Math.max(...d.v);cbars.innerHTML=d.l.map((l,j)=>`<div class="bar"><span>${e(l)}</span><div class="t"><div class="f${j===d.h?' h':''}" data-w="${d.v[j]/mx*100}"></div></div><b>${d.v[j]}${d.u}</b></div>`).join('');
 const go=()=>{$$('.f',cbars).forEach(f=>f.style.width=f.dataset.w+'%');cans.innerHTML=`<strong>${e(d.a[0])}</strong> ${e(d.a[1])}`;cans.classList.add('on');const gi=QD.indexOf(d);$('cgr').innerHTML=`<small>${e(UI.grounded)}</small>`+(GR[gi]||[]).map((g,k)=>`<span style="--k:${k}"><b>${e(g[0])}</b>${e(g[1])}</span>`).join('');$('cgr').classList.add('on')};now?go():requestAnimationFrame(()=>requestAnimationFrame(go))}
async function play(i){const my=++run,d=QD[i];$$('button',cfoot).forEach((b,j)=>b.classList.toggle('on',j===i));
 cans.classList.remove('on');$('cgr').classList.remove('on');$('cgr').innerHTML='';cbars.innerHTML='';csql.textContent='';
 if(RM){cqt.textContent=d.q;csql.innerHTML=hl(d.sql);bars(d,true);return}
 for(let k=1;k<=d.q.length;k++){if(my!==run)return;cqt.innerHTML=e(d.q.slice(0,k))+'<span class="caret"></span>';await sleep(26)}
 cqt.textContent=d.q;await sleep(250);
 if(!root.classList.contains('biz')){for(let k=1;k<=d.sql.length;k+=3){if(my!==run)return;csql.innerHTML=hl(d.sql.slice(0,k));await sleep(14)}}
 csql.innerHTML=hl(d.sql);await sleep(200);if(my!==run)return;bars(d);
 await sleep(4200);while(!vis)await sleep(400);if(my===run)play((i+1)%QD.length)}
cfoot.addEventListener('click',ev=>{const b=ev.target.closest('[data-q]');if(b){play(+b.dataset.q);track('demo-q'+b.dataset.q)}});
new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe($('con'));
setTimeout(()=>play(0),700);

/* ---------- work ---------- */
const pipeHTML=p=>`<div class="pp">${p.map((n,i)=>`${i?`<span class="pa" style="--i:${i}"></span>`:''}<div class="pn">${e(n[0])}<small>${e(n[1])}</small></div>`).join('')}</div>`;
$('bento').innerHTML=W.map((w,i)=>`<button class="tile ${w.cls||''} rv" style="--rd:${i}" type="button" data-cs="${i}" id="w${i}">${w.media?`<div class="tm">${w.media}</div>`:`<div class="tm pp2">${pipeHTML(w.pipe)}</div>`}<div class="tb"><div class="tk"><span class="dot"></span>${e(w.cat)}</div><h3>${e(w.t)}</h3><p>${e(w.d)}</p><div class="kpis">${w.kp.map(k=>`<span>${e(k)}</span>`).join('')}</div><span class="more">${UI.read} <i>→</i></span></div></button>`).join('');
{const bn=$('bento'),bd=$('bdots'),n=W.length;bd.innerHTML=W.map((_,i)=>`<button type="button" data-b="${i}"></button>`).join('')+`<span id="bcnt"></span>`;
 const cur=()=>{const t=bn.querySelector('.tile');return t?Math.round(bn.scrollLeft/(t.offsetWidth+12)):0};
 const upd=()=>{const i=Math.min(n-1,cur());$$('button',bd).forEach((b,j)=>b.classList.toggle('on',j===i));$('bcnt').textContent=`${i+1} / ${n}`};
 bn.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});
 bd.addEventListener('click',ev=>{const b=ev.target.closest('[data-b]');if(b){const t=bn.querySelector('.tile');bn.scrollTo({left:+b.dataset.b*(t.offsetWidth+12),behavior:'smooth'})}});upd()}
$('bento').addEventListener('pointermove',ev=>{const t=ev.target.closest('.tile');if(!t)return;const r=t.getBoundingClientRect();t.style.setProperty('--mx',ev.clientX-r.left+'px');t.style.setProperty('--my',ev.clientY-r.top+'px')});
const openDlg=d=>{d.showModal();const s=d.querySelector('.sheet');if(s)s.scrollTop=0};
function openCase(i){const w=W[i];
 $('csb').innerHTML=`${w.big?`<div class="shm">${w.big}</div>`:''}<div class="shb"><div class="tk"><span class="dot"></span>${e(w.cat)}</div><h2 style="margin-top:12px">${e(w.t)}</h2><p class="m">${e(w.m)}</p>
 <h4>${UI.arch}</h4>${pipeHTML(w.pipe)}
 <h4>${UI.res}</h4><div class="resg">${w.r.map(x=>`<div><b>${e(x[0])}</b>${e(x[1])}</div>`).join('')}</div>
 ${w.live?`<a class="live" href="${w.live}"><div><b>${UI.live} →</b><span>${UI.liveS}</span></div></a>`:''}
 ${w.proof?`<button class="thc" type="button" data-zoom="${w.proof}" style="margin-top:12px"><img src="${w.proof}" alt="${UI.proofAlt}" loading="lazy"><div><small>${UI.proof}</small><b>${UI.proofT}</b><span>${UI.proofS}</span></div></button>`:''}
 <div class="two"><div><h4>${UI.dec}</h4><ul>${w.dec.map(x=>`<li>${e(x)}</li>`).join('')}</ul></div><div><h4>${UI.lim}</h4><ul class="lim">${w.lim.map(x=>`<li>${e(x)}</li>`).join('')}</ul></div></div>
 ${w.nx?`<div class="nx"><b>${UI.next}</b>${e(w.nx)}</div>`:''}</div>`;
 const go=()=>openDlg($('cs'));document.startViewTransition&&!RM?document.startViewTransition(go):go();track('case-'+w.id)}
$('bento').addEventListener('click',ev=>{const t=ev.target.closest('[data-cs]');if(t)openCase(+t.dataset.cs)});

/* ---------- Danieli ---------- */
$('acc').innerHTML=D.map((d,i)=>`<div class="ai" id="dan${i}"><button type="button" aria-expanded="false" aria-controls="danb${i}"><span class="n">0${i+1}</span><h3>${e(d.t)}</h3><span class="pl" aria-hidden="true"></span></button><div class="bd" id="danb${i}"><div><p>${e(d.p)}</p>${d.flow?`<div class="flow">${d.flow.map(f=>`<div class="fl"><div>${e(f[0])}${f[1]?`<small>${e(f[1])}</small>`:''}</div></div>`).join('')}</div><ul class="facts">${d.facts.map(f=>`<li>${e(f)}</li>`).join('')}</ul>`:''}<div class="chips">${d.k.map(k=>`<span>${e(k)}</span>`).join('')}</div></div></div></div>`).join('');
const setAcc=(i,open)=>{const it=$('dan'+i);it.classList.toggle('on',open);it.querySelector('button').setAttribute('aria-expanded',open)};
$('acc').addEventListener('click',ev=>{const b=ev.target.closest('.ai>button');if(!b)return;const it=b.parentElement,i=+it.id.slice(3);setAcc(i,!it.classList.contains('on'));track('dan-'+i)});

/* ---------- architecture ---------- */
const XTECH={src:["SAP","Oracle","MES","JDBC","Key Vault"],brz:["Auto Loader","Delta Lake","PySpark"],slv:["PySpark","Delta MERGE","Data-quality checks"],gld:["Spark SQL","Delta Lake"],sem:["Metric Views","Ontology","Unity Catalog"],bi:["Power BI","DAX","Star schema"],ai:["Copilot Studio","Databricks Genie","Tool calling","RAG"],sec:["Private Endpoints","VNet","Key Vault","Entra ID","Managed identity"],ops:["Git","Azure DevOps","pytest","Asset Bundles"]};
const XFILE={src:"ingest_sap.py",brz:"bronze.py",slv:"silver.py",gld:"gold.sql",sem:"metric_view.yaml",bi:"measures.dax",ai:"agent_tools.py",sec:"network.sh",ops:"azure-pipelines.yml"};
const XCODE=__XCODE__;
__ICONS__
const ORDER=['src','brz','slv','gld','sem','bi','ai','sec','ops'];
const ly=k=>`<button class="ly" type="button" data-l="${k}" id="ly-${k}"><b>${e(XN[k][0])}</b><small>${e(XSUB[k])}</small></button>`;
$('dgi').innerHTML=`<svg class="wire" id="wire" aria-hidden="true"></svg><div class="col"><small>1 · INGEST</small>${ly('src')}</div><div class="col med"><small>2 · MEDALLION</small>${['brz','slv','gld'].map(ly).join('')}</div><div class="col"><small>3 · SEMANTIC</small>${ly('sem')}</div><div class="col"><small>4 · CONSUME</small>${ly('bi')}${ly('ai')}</div><div class="rail"><small>CROSS-CUTTING · EVERY LAYER</small>${ly('sec')}${ly('ops')}</div>`;
let cur='brz';
function showLayer(k,anim=true){cur=k;$$('.ly').forEach(b=>{b.classList.toggle('on',b.dataset.l===k);b.setAttribute('aria-pressed',b.dataset.l===k)});const x=XN[k],n=ORDER.indexOf(k);
 $('axb').innerHTML=`<div class="axh"><span>${UI.layer} ${n+1} / ${ORDER.length}</span><span class="stp">${ORDER.map(o=>`<i class="${o===k?'on':''}"></i>`).join('')}</span></div><div class="dp"><div class="dl${anim?' swap':''}"><div class="tk"><span class="dot"></span>${e(XSUB[k])}</div><h3 style="margin-top:10px">${e(x[0])}</h3><p class="pr">${e(x[1])}</p><div class="chips" style="margin:0">${XTECH[k].map(t=>`<span>${e(t)}</span>`).join('')}</div><h4>${UI.ddec}</h4><ul>${x[2].map(t=>`<li>${e(t)}</li>`).join('')}</ul><h4>${UI.fail}</h4><ul class="fm">${x[3].map(t=>`<li>${e(t)}</li>`).join('')}</ul></div><div class="dc${anim?' swap':''}"><span class="fn">${XFILE[k]}</span><pre>${hl(XCODE[k])}</pre></div></div><div class="axn"><button class="btn sm" type="button" data-ax="-1">← ${e(XN[ORDER[(n+ORDER.length-1)%ORDER.length]][0])}</button><button class="btn sm p" type="button" data-ax="1">${e(XN[ORDER[(n+1)%ORDER.length]][0])} →</button></div>`}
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
const USE={};const add=(k,lab,go,src)=>{(USE[k]=USE[k]||[]).push({lab,go,src})};
D.forEach((d,i)=>d.k.forEach(k=>add(k,d.t,'dan'+i,'Danieli')));W.forEach((w,i)=>w.k.forEach(k=>add(k,w.t,'w'+i,UI.own)));
const icon=k=>ICO[k]?`<span class="si">${ICO[k]}</span>`:'';
$('sk').innerHTML=Object.entries(HARD).map(([g,ks],gi)=>{const kk=ks.filter(k=>USE[k]);return kk.length?`<div class="sr2 sg${gi<2?' open':''}"><button class="sgh" type="button" aria-expanded="${gi<2}"><span>${e(g)}</span><em>${kk.length}</em><i aria-hidden="true"></i></button><div class="sgb"><div class="cl">${kk.map(k=>`<button class="ch" type="button" data-sk="${e(k)}" aria-expanded="false">${icon(k)}${e(k)}<sup>${USE[k].length}</sup></button>`).join('')}</div></div></div>`:''}).join('');
$('sk').addEventListener('click',ev=>{const h=ev.target.closest('.sgh');if(!h)return;const g=h.parentElement,o=!g.classList.contains('open');g.classList.toggle('open',o);h.setAttribute('aria-expanded',o);track('skills-group')});
let pop=null;const closePop=()=>{if(pop){pop.remove();pop=null;$$('.ch[aria-expanded=true]').forEach(b=>b.setAttribute('aria-expanded','false'))}};
$('sk').addEventListener('click',ev=>{const b=ev.target.closest('[data-sk]');if(!b)return;const was=b.getAttribute('aria-expanded')==='true';closePop();if(was)return;
 b.setAttribute('aria-expanded','true');pop=document.createElement('div');pop.className='pop';pop.setAttribute('role','dialog');
 pop.innerHTML=`<small>${UI.used} ${e(b.dataset.sk)}</small>${USE[b.dataset.sk].map(u=>`<a href="#${u.go}" data-go="${u.go}">${e(u.lab)}<span>${e(u.src)}</span></a>`).join('')}`;
 document.body.appendChild(pop);const r=b.getBoundingClientRect(),pw=pop.offsetWidth;pop.style.left=Math.max(16,Math.min(innerWidth-pw-16,r.left+scrollX))+'px';pop.style.top=r.bottom+scrollY+8+'px';track('skill-'+b.dataset.sk)});
document.addEventListener('click',ev=>{if(pop&&!ev.target.closest('.pop,[data-sk]'))closePop()});
addEventListener('keydown',ev=>{if(ev.key==='Escape')closePop()});
$('pf').innerHTML=PF.map(p=>`<li><a href="#${p[1]}" data-go="${p[1]}">${e(p[0])}<span>${e(p[2])} ↗</span></a></li>`).join('');

/* ---------- goTo with flash ---------- */
function goTo(id){const el=$(id);if(!el)return;closePop();if(/^dan\d$/.test(id))setAcc(+id.slice(3),true);
 const big=el.offsetHeight>innerHeight*.7;el.scrollIntoView({behavior:RM?'auto':'smooth',block:big?'start':'center'});if(!/^(work|experience|architecture|skills|certs|path|writing|life|contact|top)$/.test(id)){el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')}}
document.addEventListener('click',ev=>{const a=ev.target.closest('[data-go]');if(!a)return;ev.preventDefault();goTo(a.dataset.go)});

/* ---------- path timeline ---------- */
const tio=new IntersectionObserver(es=>es.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{rootMargin:'0px 0px -40% 0px'});$$('.st',tl).forEach(s=>tio.observe(s));

/* ---------- writing ---------- */
$('wr').innerHTML=WR.map((w,i)=>`<a href="${w[3]}" target="_blank" rel="noopener" class="rv" style="--rd:${i}" data-t="medium-${i}"><time>${w[0]}</time><div><h3>${e(w[1])}</h3><p>${e(w[2])}</p></div><span class="ar">${w[4]} ${UI.min} ↗</span></a>`).join('');

{const f=$('fail'),h=f&&f.querySelector('.fh');if(h)h.addEventListener('click',()=>{const o=!f.classList.contains('on');f.classList.toggle('on',o);h.setAttribute('aria-expanded',o);track('fail-story')})}
/* ---------- life rail ---------- */
const rail=$('rail');const stepR=()=>(rail.querySelector('.lc')?.offsetWidth||300)+14;
$('lp').onclick=()=>rail.scrollBy({left:-stepR(),behavior:'smooth'});$('ln').onclick=()=>rail.scrollBy({left:stepR(),behavior:'smooth'});

/* ---------- lightbox ---------- */
document.addEventListener('click',ev=>{const z=ev.target.closest('[data-zoom],[data-video]');if(!z)return;ev.preventDefault();const b=$('lbb');
 if(z.dataset.video){b.innerHTML=`<video src="${z.dataset.video}" controls autoplay playsinline></video>`;track('video')}else{const im=z.querySelector('img');b.innerHTML=`<img src="${z.dataset.zoom}" alt="${e(im?im.alt:'')}">`}
 if($('cs').open)$('cs').close();openDlg($('lb'))});
$$('dialog').forEach(d=>{d.addEventListener('click',ev=>{if(ev.target===d||ev.target.closest('[data-close]'))d.close()});d.addEventListener('close',()=>{$$('video',d).forEach(v=>v.pause());if(d.id==='lb')$('lbb').innerHTML=''})});

/* ---------- actions ---------- */
const copyEmail=async()=>{try{await navigator.clipboard.writeText(MAIL);toast(UI.copied)}catch(_){toast(MAIL)}track('copy-email')};
const wa=()=>{const n=['39','380','630','9237'].join('');track('whatsapp');window.open('https://wa.me/'+n+'?text='+encodeURIComponent(UI.waMsg),'_blank','noopener')};

/* ---------- command menu ---------- */
const items=[...FAQ.map((f,i)=>({g:UI.gAsk,lab:f[0],ic:'?',kind:'faq',i})),...SECS.map(s=>({g:UI.gGo,lab:s[0],ic:'#',kind:'go',id:s[1]})),...ACT.map(a=>({g:UI.gAct,lab:a[0],ic:a[2],kind:'act',a:a[1]})),...LANGS.map(l=>({g:UI.gLang,lab:l[1]+'  '+l[2],ic:l[0].toUpperCase(),kind:'lang',c:l[0]}))];
const cmd=$('cmd'),cin=$('cin'),clist=$('clist'),cans2=$('cans2');let vis2=[],sel=0;
function render(){const q=cin.value.trim().toLowerCase();vis2=items.filter(it=>!(MODE==='biz'&&it.kind==='go'&&it.id==='architecture')).filter(it=>!q||it.lab.toLowerCase().includes(q)||(it.kind==='faq'&&FAQ[it.i][1].toLowerCase().includes(q)));sel=Math.min(sel,Math.max(0,vis2.length-1));let g='',h='';
 vis2.forEach((it,j)=>{if(it.g!==g){g=it.g;h+=`<div class="cg">${e(g)}</div>`}h+=`<button class="co${j===sel?' on':''}" type="button" role="option" aria-selected="${j===sel}" data-j="${j}"><span class="ic">${e(it.ic)}</span>${e(it.lab)}${it.kind==='go'?'<span class="h">${UI.jump}</span>':''}</button>`});
 clist.innerHTML=h||`<div class="cans"><p>${UI.nomatch}</p><div class="ctas"><button class="btn sm p" type="button" data-cmd="wa">WhatsApp</button><button class="btn sm" type="button" data-cmd="copy">${UI.copy}</button></div></div>`}
function openCmd(){cin.value='';sel=0;cans2.innerHTML='';render();cmd.showModal();if(matchMedia('(pointer:fine)').matches)cin.focus();clist.scrollTop=0;track('cmd-open')}
function runIt(it){if(!it)return;if(it.kind==='faq'){const f=FAQ[it.i];cans2.innerHTML=`<div class="cans"><small>${e(f[0])}</small><p>${e(f[1])}</p><div class="ctas">${f[2]?`<button class="btn sm p" type="button" data-fa="${it.i}">${e(f[2][0])} →</button>`:''}<button class="btn sm" type="button" data-cmd="wa">${UI.askwa}</button></div></div>`;cans2.scrollIntoView({block:'nearest'});track('faq-'+it.i);return}
 if(it.kind==='lang'){goLang(it.c);return}cmd.close();if(it.kind==='go')setTimeout(()=>goTo(it.id),60);else doAct(it.a)}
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

/* ---------- scroll-driven queries + business/tech mode ---------- */
let MODE='biz',FIRST=false;try{const sm=localStorage.getItem('ms-mode');FIRST=sm===null;MODE=sm||'biz'}catch(_){}
const QX=$$('.qx').map(el=>({el,t:el.querySelector('.qt'),h:el.querySelector('.qh'),p:el.querySelector('.qp'),last:-1}));
const qtext=o=>MODE==='tech'?o.el.dataset.q:o.el.dataset.qb;
const qrender=(o,s)=>MODE==='tech'?hlLine(s):e(s);
QX.forEach(o=>{o.el.querySelector('.qr').textContent=o.el.dataset.r});
let qraf=0;function qtick(){qraf=0;const vh=innerHeight;for(const o of QX){const r=o.el.getBoundingClientRect();if(r.bottom<0||r.top>vh)continue;
 const q=qtext(o),span=r.height-vh,p=RM?1:Math.max(0,Math.min(1,(vh*.35-r.top)/(span+vh*.35)));
 const n=Math.round(Math.max(0,Math.min(1,p/.62))*q.length);
 if(n!==o.last){o.last=n;o.t.innerHTML=qrender(o,q.slice(0,n))}
 o.h.style.opacity=n?0:1;o.el.classList.toggle('done',p>.7)}}
function setMode(m){MODE=m;try{localStorage.setItem('ms-mode',m)}catch(_){}root.classList.toggle('biz',m==='biz');
 $$('.mode .ml').forEach(b=>b.classList.toggle('on',b.dataset.mode===m));const sw=$('msw');if(sw)sw.setAttribute('aria-checked',m==='tech');
 QX.forEach(o=>{o.last=-1;o.p.textContent=m==='tech'?'$':'→';if(RM)o.t.innerHTML=qrender(o,qtext(o))});qtick()}
document.addEventListener('click',ev=>{const b=ev.target.closest('.mode [data-mode]');const s=ev.target.closest('#msw');if(!b&&!s)return;const m=b?b.dataset.mode:(MODE==='tech'?'biz':'tech');setMode(m);track('mode-'+m)});
setMode(MODE);
{const it=$('intro');if(FIRST&&it){it.hidden=false;root.classList.add('pre');setTimeout(()=>it.querySelector('[data-pick]').focus({preventScroll:true}),400);
 const done=m=>{setMode(m);track('intro-'+m);it.classList.add('out');root.classList.remove('pre');setTimeout(()=>{it.hidden=true},500)};
 it.addEventListener('click',ev=>{const b=ev.target.closest('[data-pick]');if(b)done(b.dataset.pick)});
 addEventListener('keydown',ev=>{if(it.hidden)return;if(ev.key==='Escape'||ev.key==='ArrowLeft')done('biz');else if(ev.key==='ArrowRight')done('tech')});
 let sx=null;it.addEventListener('touchstart',ev=>{sx=ev.touches[0].clientX},{passive:true});
 it.addEventListener('touchmove',ev=>{if(sx==null)return;const dx=ev.touches[0].clientX-sx;it.classList.toggle('sl',dx<-30);it.classList.toggle('sr',dx>30)},{passive:true});
 it.addEventListener('touchend',ev=>{if(sx==null)return;const dx=ev.changedTouches[0].clientX-sx;sx=null;it.classList.remove('sl','sr');if(dx<-60)done('biz');else if(dx>60)done('tech')})}}
addEventListener('scroll',()=>{if(!qraf)qraf=requestAnimationFrame(qtick)},{passive:true});addEventListener('resize',qtick);
observeRv();onScroll();
})();

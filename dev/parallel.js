// ---------- meerdere groepen per leerjaar (bv. 4A en 4B) ----------
// De resultaten per groep staan in S.p: [jaar, meting, vak, groep, aantal, I..V, vs, nog niet 1F, 1F, 2F/1S, letter].
// Het leerjaartotaal in S.d wordt daaruit berekend, zodat alle analyses op leerjaarniveau blijven werken.
const LET="ABCDEF";
if(!Array.isArray(S.p))S.p=[];
function pkey(r){return[...r.slice(0,4),r[14]].join("|")}
function npar(j,g){const n=S.i.pg?.[g];if(Array.isArray(n)&&n.length>1)return Math.min(6,n.length);const x=S.i.par?.[j]?.[g];return x>1&&x<=6?x:1}
const pname=(g,l)=>{const n=S.i.pg?.[g],i=LET.indexOf(l);return Array.isArray(n)&&n[i]?n[i]:g+l};
const prow=(j,m,v,g,l)=>S.p.find(r=>r[0]==j&&r[1]==m&&r[2]==v&&r[3]==g&&r[14]==l);
const subsOf=(j,m,v,g)=>S.p.filter(r=>r[0]==j&&r[1]==m&&r[2]==v&&r[3]==g&&LET.indexOf(r[14])>-1&&LET.indexOf(r[14])<npar(j,g)).sort((a,b)=>a[14]<b[14]?-1:1);
const leegR=r=>!r.slice(4,14).some(isN);
// zorgt dat er per groep een rij is; staan er nog geen groepsgegevens maar wel een leerjaartotaal, dan gaat dat naar groep A (er gaat niets verloren)
function ensureP(j,m,v,g){const d=S.d.find(r=>r[0]==j&&r[1]==m&&r[2]==v&&r[3]==g);for(let i=0;i<npar(j,g);i++){const l=LET[i];if(!prow(j,m,v,g,l))S.p.push([j,m,v,g,null,null,null,null,null,null,null,null,null,null,l])}
 const R=subsOf(j,m,v,g);if(d&&!leegR(d)&&R.every(leegR)){const a=R[0];for(let i=4;i<14;i++)a[i]=d[i];if(xOf(d)&&!xOf(a))xSet(a,xOf(d))}}
function sumUp(j,m,v,g){const R=subsOf(j,m,v,g),d=S.d.find(r=>r[0]==j&&r[1]==m&&r[2]==v&&r[3]==g);if(!d||!R.length)return;
 const s=i=>{const x=R.filter(r=>isN(r[i]));return x.length?x.reduce((t,r)=>t+r[i],0):null};for(const i of[4,5,6,7,8,9,11,12,13])d[i]=s(i);
 const w=R.filter(r=>isN(r[10])&&isN(r[4])&&r[4]>0),nw=w.reduce((t,r)=>t+r[4],0);d[10]=nw?Math.round(w.reduce((t,r)=>t+r[10]*r[4],0)/nw*10)/10:null}
// zelfde berekening als agg(), maar voor losse rijen (één groep)
function aggR(R){const sum=g=>R.reduce((t,r)=>t+(g(r)||0),0),n=sum(r=>r[4]),nv=sum(r=>isN(r[10])?r[4]:0),niv=[5,6,7,8,9].map(i=>n?sum(r=>r[i])/n:null),V=R.filter(r=>isN(r[10]));
 const ref=R.filter(r=>[11,12,13].some(i=>isN(r[i]))),rs=i=>ref.reduce((t,r)=>t+(r[i]||0),0),a=rs(11),b=rs(12),c=rs(13),rn=a+b+c;
 return{n,vs:nv?sum(r=>isN(r[10])?r[10]*r[4]:0)/nv:null,niv,raw:V.length?V.reduce((t,r)=>t+r[10],0)/V.length:null,ref:{n:rn,a,b,c,pa:rn?a/rn:null,p1:rn?(b+c)/rn:null,p2:rn?c/rn:null}}}
// Instellingen: aantal groepen per leerjaar met eigen namen (geldt voor de hele school, alle schooljaren)
const pgN=g=>{const n=S.i.pg?.[g];return Array.isArray(n)&&n.length>1?n.length:Math.max(1,...JAREN.map(j=>{const x=S.i.par?.[j]?.[g];return x>1&&x<=6?x:1}))};
function parBox(){const ed=CAN_EDIT?"":" disabled";return`<section id="pgroepen"><h2>Groepen per leerjaar</h2><p>Heeft een leerjaar meer groepen, zoals 3A en 3B? Kies het aantal en geef elke groep de naam die jullie gebruiken, bijvoorbeeld "3A" of "3 Noord". Bij Invoer vul je dan per groep de resultaten in; Groepskompas telt ze op tot het leerjaar en je kunt ze vergelijken bij Groepen.</p>
<div class="pgl">${GR.map(g=>{const n=pgN(g);return`<div class="pgr"><label>Groep ${g}<select data-par="${g}"${ed} aria-label="Aantal groepen in leerjaar ${g}">${[1,2,3,4,5,6].map(k=>`<option value="${k}"${n==k?" selected":""}>${k==1?"1 groep":k+" groepen"}</option>`).join("")}</select></label>${n>1?`<span class="pgn">${LET.slice(0,n).split("").map((l,i)=>`<label class="vhl"><span>Naam groep ${g}${l}</span><input data-pgn="${g}" data-pi="${i}" maxlength="30" value="${esc(pname(g,l))}"${ed}></label>`).join("")}</span>`:""}</div>`}).join("")}</div>
<p class="note">Een combinatiegroep (bijvoorbeeld 3/4) hoef je niet apart aan te geven: vul de leerlingen van groep 3 in bij groep 3 en die van groep 4 bij groep 4.</p></section>`}
function parHint(){const meer=GR.filter(g=>npar(S.k.jaar,g)>1);return`<p class="note pnote">${meer.length?`Meerdere groepen: ${meer.map(g=>LET.slice(0,npar(S.k.jaar,g)).split("").map(l=>esc(pname(g,l))).join(", ")).join(" · ")}. `:"Heeft een leerjaar meer groepen, zoals 3A en 3B? "}Het aantal groepen en hun namen stel je in bij <a href="#instellingen">Instellingen</a>.</p>`}
function pgItems(){return[]}
const fv=(v,q)=>v==null?"–":q==10?String(v).replace(".",","):v;
// rijen van één leerjaar met meerdere groepen: per groep invullen, daaronder het berekende totaal
function parRows(r,i){const[j,m,v,g]=r;ensureP(j,m,v,g);sumUp(j,m,v,g);xSum(j,m,v,g);const b8=g==8?" (B8)":"";
 return subsOf(j,m,v,g).map(pr=>{const pi=S.p.indexOf(pr),k=ctrl(pr);return`<tr class="sub"><td><b>${esc(pname(g,pr[14]))}${b8}</b></td>${xCells("p",pi,pr,pname(g,pr[14]))}${HI.map((h,q)=>q?`<td>${inp(`p-${pi}-${q+4}`,pr[q+4],`${pname(g,pr[14])}, ${h}`,q>6&&(g<REFV||v==DMT)?"disabled":`data-si="${pi}" data-q="${q+4}"`)}</td>`:"").join("")}<td><span class="tag ${k[0]}" id="cp-${pi}">${k[1]}</span></td></tr><tr class="fout" id="fp-${pi}"${k[2]?"":" hidden"}><td colspan="${HI.length+3}">${k[2]||""}</td></tr>`}).join("")
 +`<tr class="ptot"><td><b>Groep ${g} totaal${b8}</b><br><span class="note">berekend</span></td>${HI.map((h,q)=>`<td id="t-${i}-${q+4}">${fv(q?r[q+4]:tOf(r),q+4)}</td>${q?"":`<td id="tx-${i}">${xOf(r)||"–"}</td>`}`).join("")}<td>${(k=>`<span class="tag ${k[0]}" id="c-${i}">${k[1]}</span>`)(ctrl(r))}</td></tr>`}
$("m").addEventListener("change",e=>{const t=e.target;if(!t.dataset.par||!CAN_EDIT)return;const g=+t.dataset.par,n=+t.value;if(!(n>=1&&n<=6))return;
 S.i.pg=S.i.pg||{};const oud=Array.isArray(S.i.pg[g])?S.i.pg[g]:[];
 if(n>1)S.i.pg[g]=LET.slice(0,n).split("").map((l,i)=>oud[i]||g+l);else delete S.i.pg[g];
 // de oude instelling per schooljaar vervalt voor dit leerjaar; gegevens per groep blijven bewaard
 if(S.i.par)for(const j in S.i.par){delete S.i.par[j][g];if(!Object.keys(S.i.par[j]).length)delete S.i.par[j]}
 save();show();setTimeout(()=>document.querySelector(`[data-par="${g}"]`)?.focus(),30)});
$("m").addEventListener("input",e=>{const t=e.target;if(t.dataset.pgn==null||!CAN_EDIT)return;const g=+t.dataset.pgn,i=+t.dataset.pi;if(!Array.isArray(S.i.pg?.[g]))return;S.i.pg[g][i]=t.value.slice(0,30).trim()||g+LET[i];save()});
$("m").addEventListener("input",e=>{const t=e.target,D=t.dataset;if(D.si==null||!CAN_EDIT)return;const n=num(t.value),bad=n===undefined||(+D.q!=10&&n!=null&&!Number.isInteger(n));t.setAttribute("aria-invalid",bad);t.style.borderColor=bad?"var(--no)":"";if(bad)return;
 const pr=S.p[+D.si];if(!pr)return;pr[+D.q]=n;const k=ctrl(pr),o=$("cp-"+D.si);if(o){o.className="tag "+k[0];o.textContent=k[1]}const fo=$("fp-"+D.si);if(fo){fo.hidden=!k[2];fo.firstChild.textContent=k[2]||""}
 sumUp(pr[0],pr[1],pr[2],pr[3]);const di=S.d.findIndex(r=>r[0]==pr[0]&&r[1]==pr[1]&&r[2]==pr[2]&&r[3]==pr[3]);if(di>-1){const d=S.d[di];for(let q=4;q<14;q++){const c=$(`t-${di}-${q}`);if(c)c.textContent=fv(q==4?tOf(d):d[q],q)}const kt=ctrl(d),ot=$("c-"+di);if(ot){ot.className="tag "+kt[0];ot.textContent=kt[1]}}save()});

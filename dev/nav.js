// ---------- navigatie: zes hoofdtabbladen, elk met een uitklapmenu naar de onderdelen ----------
// Interne weergaven blijven bestaan (groep, cohort, dwars, team, account) met hun eigen #adres.
const GROEPEN=["groep","cohort","dwars"],INSTEL=["instellingen","team","account"];
const TOP=()=>[["start","Start"],["school","School"],["groepen","Groepen"],["ref","Referentieniveaus"],["invoer","Invoer"],["instel",CAN_EDIT?"Instellingen":"Account"]].filter(([k])=>k=="groepen"||k=="instel"?true:TABS.some(t=>t[0]==k));
const topOf=k=>GROEPEN.includes(k)?"groepen":INSTEL.includes(k)?"instel":k;
const gsub=()=>GROEPEN.includes(S.k.gsub)?S.k.gsub:"groep";
const isub=()=>TABS.some(t=>t[0]=="instellingen")?"instellingen":"account";
const hrefOf=k=>"#"+(HASH[k]||k);
const SUBNAAM={groep:"Groep door de jaren",cohort:"Cohort",dwars:"Dwarsdoorsnede",instellingen:"Normen en toetsen",team:"Team",account:"Account en privacy"};
// onderdelen per hoofdtabblad: [label, weergave, doel] met doel = css-selector, "h2:N" (n-de kop) of "~tekst" (kop die zo begint)
function navItems(t){
 if(t=="start")return[["Overzicht per vak en groep","start","table.mx"],["Downloads: rapport, PowerPoint, groepsanalyses","start",".head .acts"],["Naar de analyses","start",".go"]];
 if(t=="groepen")return GROEPEN.filter(k=>TABS.some(x=>x[0]==k)).map(k=>[SUBNAAM[k]+(k=="cohort"?": dezelfde leerlingen":k=="dwars"?": alle groepen in één jaar":": één groep in eerdere jaren"),k,""]);
 if(t=="school"||t=="ref"){let m;try{m=M[t]()}catch(e){return[]}const L=[];if(m.kpi&&m.kpi.length)L.push(["Kerncijfers",t,".kpi"]);let n=0;for(const p of m.parts){L.push([p.h,t,"h2:"+n++]);if(p.chart2)L.push([p.chart2.h,t,"h2:"+n++])}return L}
 if(t=="invoer")return[["Resultaten invoeren","invoer",".head"],...(typeof pgItems=="function"?pgItems():[]),["Versies","invoer","#versies"]];
 if(t=="instel"){const L=[];if(TABS.some(x=>x[0]=="instellingen"))L.push(["Toetsen en leerlingvolgsysteem","instellingen","#lvs"],["Huisstijl","instellingen","~Huisstijl"],["Niveaunormen","instellingen","~Niveaunormen"],["Norm voor de vaardigheidsscore","instellingen","~Norm: minimale"],["Referentieniveaus: doelen","instellingen","~Referentieniveaus"]);
  if(TABS.some(x=>x[0]=="team"))L.push(["Team","team",""]);L.push(["Account en privacy","account",""]);return L}
 return[]}
function navHtml(){const cur=topOf(tab);return TOP().map(([k,t])=>{const def=k=="groepen"?gsub():k=="instel"?isub():k;
 return`<div class="tb" data-top="${k}"><a href="${hrefOf(def)}"${k==cur?' aria-current="page"':""}>${t}</a><button type="button" class="tbx" aria-expanded="false" aria-haspopup="true" aria-label="Onderdelen van ${esc(t)}"><span aria-hidden="true">▾</span></button><div class="dd" role="menu"></div></div>`}).join("")}
const navFill=w=>{const dd=w.querySelector(".dd");if(dd.dataset.ok)return;dd.dataset.ok=1;dd.innerHTML=navItems(w.dataset.top).map(([l,k,s])=>`<button type="button" role="menuitem" data-nk="${k}" data-ns="${esc(s)}"${k==tab&&!s?' aria-current="true"':""}>${esc(l)}</button>`).join("")||`<span class="note">Geen onderdelen</span>`};
const navClose=x=>document.querySelectorAll("#nav .tb.open").forEach(w=>{if(w!==x){w.classList.remove("open");w.querySelector(".tbx").setAttribute("aria-expanded","false")}});
let PEND=null;
function navGo(k,s){navClose();PEND=s||null;if(k!=tab){location.hash=hrefOf(k)}else if(PEND){navScroll()}else scrollTo(0,0)}
function navScroll(){const s=PEND;PEND=null;if(!s)return;const m=$("m");let el=null;
 if(s.startsWith("h2:"))el=m.querySelectorAll("section h2")[+s.slice(3)];else if(s[0]=="~")el=[...m.querySelectorAll("h2")].find(h=>h.textContent.trim().startsWith(s.slice(1)));else el=m.querySelector(s);
 if(el){if(el.tagName=="DETAILS")el.open=true;el.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});const f=el.matches("h2,h1")?el:el.querySelector("h2,h1,button,input,select,a");if(f){if(!f.matches("button,input,select,a"))f.tabIndex=-1;f.focus({preventScroll:true})}}}
function afterShow(){if(GROEPEN.includes(tab)&&S.k.gsub!==tab){S.k.gsub=tab;save()}if(PEND)setTimeout(navScroll,30)}
// subnavigatie bovenaan Groepen en Instellingen
function segHtml(){const set=GROEPEN.includes(tab)?GROEPEN:INSTEL.includes(tab)?INSTEL:null;if(!set)return"";const ks=set.filter(k=>TABS.some(t=>t[0]==k));if(ks.length<2)return"";
 return`<div class="seg" role="navigation" aria-label="${GROEPEN.includes(tab)?"Weergaven van Groepen":"Onderdelen van Instellingen"}">${ks.map(k=>`<a href="${hrefOf(k)}"${k==tab?' aria-current="page"':""}>${SUBNAAM[k]}</a>`).join("")}</div>`}
{const N=$("nav");
 N.addEventListener("mouseover",e=>{const w=e.target.closest(".tb");if(w)navFill(w)});
 N.addEventListener("focusin",e=>{const w=e.target.closest(".tb");if(w)navFill(w)});
 N.addEventListener("click",e=>{const b=e.target.closest(".tbx");if(b){const w=b.closest(".tb"),o=!w.classList.contains("open");navClose(w);navFill(w);w.classList.toggle("open",o);b.setAttribute("aria-expanded",String(o));if(o)w.querySelector(".dd button")?.focus();return}
  const it=e.target.closest(".dd button");if(it){navGo(it.dataset.nk,it.dataset.ns)}});
 N.addEventListener("keydown",e=>{const w=e.target.closest(".tb");if(!w)return;
  if(e.key=="Escape"){const o=w.classList.contains("open");navClose();w.classList.add("noh");setTimeout(()=>w.classList.remove("noh"),400);if(o||e.target.closest(".dd"))w.querySelector(".tbx").focus();return}
  if((e.key=="ArrowDown"||e.key=="ArrowUp")&&e.target.closest(".dd")){e.preventDefault();const B=[...w.querySelectorAll(".dd button")],i=B.indexOf(e.target);B[(i+(e.key=="ArrowDown"?1:B.length-1))%B.length]?.focus()}
  if(e.key=="ArrowDown"&&e.target.matches(".tbx")){e.preventDefault();e.target.click()}});
 document.addEventListener("click",e=>{if(!e.target.closest("#nav .tb"))navClose()});
 document.addEventListener("keydown",e=>{if(e.key=="Escape")navClose()});}

// ---------- dwarsdoorsnede: alle groepen van één schooljaar en meting naast elkaar ----------
FN.dwars="Dwarsdoorsnede";PICK.dwars=["vak","met","jaar"];
const dwarsGroepen=(v,m,j)=>GR.map(g=>{const mm=g==8?"Midden":m;return{g,m:mm,b8:g==8,lab:g==8?"Gr 8 (B8)":"Gr "+g,naam:g==8?"Groep 8 (B8)":"Groep "+g,a:agg({j,m:mm,v,g}),nv:nVS(v,mm,g)}});
M.dwars=function(){const{vak:v,met:m,jaar:j}=S.k,G=(typeof dwarsMetParallel=="function"?dwarsMetParallel:dwarsGroepen)(v,m,j),T={a:agg({j,m,v}),nv:nVS(v,m)};
 const st=x=>tVS(x.a.vs,x.nv),H=G.filter(x=>!x.sub),t=H.filter(x=>!x.b8&&st(x)),no=t.filter(x=>st(x)=="no").map(x=>x.g),Q=nc(v,[...G.map(x=>({a:x.a,g:x.g})),{a:T.a}]);
 const kleur=x=>x.sub?(st(x)=="no"?"#f9b97a":"#7fc9c9"):st(x)=="ok"?C.d:st(x)=="no"?C.o:C.l;
 return{title:"Dwarsdoorsnede",sub:`${v}, ${gem(m)}meting ${j}`,
  lead:(t.length?`In ${j} halen ${t.length-no.length} van de ${t.length} groepen de norm voor de vaardigheidsscore${no.length?`; onder de norm: groep ${lijst(no)}`:""}. `:"Voor deze keuze zijn geen resultaten ingevuld. ")+"Alle groepen van hetzelfde schooljaar en dezelfde meting naast elkaar, elk met andere leerlingen.",
  kpi:kpis(["Gem. vaardigheidsscore school",f1(T.a.vs),T.nv?"norm "+f1(T.nv).replace(",0",""):"gewogen, groep 3 t/m 7",tVS(T.a.vs,T.nv)],["Groepen op of boven de norm",t.length?`${t.length-no.length} van ${t.length}`:"–",no.length?"onder de norm: groep "+lijst(no):t.length?"alle getoetste groepen":"nog geen norm of resultaten",t.length?(no.length?"no":"ok"):""],kN(v,0,T.a,"schoolnorm"),["Aantal leerlingen",T.a.n||"–","getoetst, groep 3 t/m 7"]),
  parts:[{h:`Gemiddelde vaardigheidsscore per groep, ${gem(m)}meting ${j}`,chart:{k:"vsbar",l:G.map(x=>x.lab),v:G.map(x=>x.a.vs),nv:G.map(x=>x.nv||null),c:G.map(kleur),sub:G.map(x=>!!x.sub)},h1:62,
   chart2:{h:"Verdeling over de niveaus per groep",k:"stack",l:G.map(x=>x.naam),n:NLG,c:NC,v:G.map(x=>x.a.niv),mk:[],per:1},h2:14+G.length*7.4,f:20,
   head:["Groep","Aantal lln","Gem. VS","Norm VS",...NIV,...hA(Q),...hB(Q)],
   rows:[...G.map((x,i)=>({c:[c(x.naam),c(x.a.n||"–"),c(f1(x.a.vs),x.sub?"":st(x)),c(x.nv?f1(x.nv).replace(",0",""):"–"),...x.a.niv.map(y=>c(pc(y))),...cA(Q,i),...cB(Q,i)]})),
    {tot:1,c:[c("School (groep 3 t/m 7)"),c(T.a.n||"–"),c(f1(T.a.vs),tVS(T.a.vs,T.nv)),c(T.nv?f1(T.nv).replace(",0",""):"–"),...T.a.niv.map(y=>c(pc(y))),...cA(Q,G.length),...cB(Q,G.length)]}],
   note:"De vaardigheidsscore loopt op met de leerjaren: vergelijk elke groep met zijn eigen norm, niet met de andere groepen. "+G8}]}};
// staafgrafiek van de vaardigheidsscore per groep met de norm als streepje
CH.vsbar=function(g,d,x,y,w,h,u){const y0=legend(g,[["Norm behaald",C.d],["Norm niet behaald",C.o],["Norm van de school",g.ink,1]],x,y+u,w,u)+u*.9,V=[...d.v,...d.nv].filter(isN);
 if(!d.v.some(isN)){g.text("Geen gegevens voor deze keuze",x+w/2,y+h/2,u*1.2,g.mut,0,"middle");return}
 const mn=Math.min(...V),mx=Math.max(...V),sp=Math.max(mx-mn,10),st=[1,2,5,10,20,25,50,100].find(s=>sp/s<=5)||100,lo=Math.max(0,Math.floor((mn-sp*.3)/st)*st),hi=Math.ceil((mx+st*.3)/st)*st;
 const L=x+u*3.2,R=x+w,B=y+h-u*2,Y=v=>B-(B-y0)*(v-lo)/(hi-lo),gw=(R-L)/d.l.length,bw=Math.min(gw*.62,u*5.5);
 for(let v=lo;v<=hi+1e-9;v+=st){g.path([[L,Y(v)],[R,Y(v)]],g.line,u*.08);g.text(String(v),L-u*.5,Y(v)+u*.35,u,g.mut,0,"end")}
 d.l.forEach((t,i)=>{const cx=L+gw*(i+.5),v=d.v[i];if(isN(v)){g.rect(cx-bw/2,Y(v),bw,B-Y(v),d.c[i]);g.text(f1(v),cx,Y(v)-u*.45,u*.9,g.ink,1,"middle")}
  if(isN(d.nv[i]))g.path([[cx-bw*.62,Y(d.nv[i])],[cx+bw*.62,Y(d.nv[i])]],g.ink,u*.22,1);
  g.text(t,cx,B+u*1.5,u*(gw<u*4?.8:1),g.mut,0,"middle")})};

// expliciete menulabels die afwijken van de sectiekop op de pagina (menu en kop blijven zo ontkoppeld)
const NAVLABEL=(t,h)=>t=="ref"&&/^Percentage 1F/.test(h)?"Percentage 1F, 2F en 1S door de jaren":h;
// ---------- navigatie: zes hoofdtabbladen, elk met een uitklapmenu naar de onderdelen ----------
// Interne weergaven blijven bestaan (groep, cohort, dwars, team, account) met hun eigen #adres.
const GROEPEN=["groep","cohort","dwars"],INSTEL=["instellingen","team","account"];
const SLOT="Alleen voor intern begeleiders en directie";
const TOP=()=>[["start","Start"],["school","School"],["groepen","Groepen"],["ref","Referentieniveaus"],["invoer","Invoer"],["normen","Normen"],["instel","Instellingen"]].filter(([k])=>k=="groepen"||k=="instel"||k=="normen"?true:TABS.some(t=>t[0]==k));
const topOf=k=>GROEPEN.includes(k)?"groepen":INSTEL.includes(k)?"instel":k;
const gsub=()=>GROEPEN.includes(S.k.gsub)?S.k.gsub:"groep";
const isub=()=>"instellingen";
const hrefOf=k=>"#"+(HASH[k]||k);
const SUBNAAM={groep:"Groep door de jaren",cohort:"Cohort",dwars:"Dwarsdoorsnede: parallelgroepen vergelijken",instellingen:"Instellingen",normen:"Normen en bespreking",team:"Team",account:"Account en privacy"};
// onderdelen per hoofdtabblad: [label, weergave, doel] met doel = css-selector, "h2:N" (n-de kop) of "~tekst" (kop die zo begint)
// menu-items in dezelfde volgorde als de onderdelen op de pagina (van boven naar beneden), hooguit een handvol hoofdonderdelen
function navItems(t){
 if(t=="start")return[["Downloads: rapport, PowerPoint, groepsanalyses","start",".head .acts"],["Overzicht per vak en groep","start","table.mx"],["Naar de analyses","start",".go"]];
 if(t=="groepen")return GROEPEN.filter(k=>TABS.some(x=>x[0]==k)).map(k=>[SUBNAAM[k]+(k=="cohort"?": dezelfde leerlingen":k=="dwars"?"":": één groep door de jaren"),k,""]);
 if(t=="school"||t=="ref"){let m;try{m=M[t]()}catch(e){return[]}const L=[];if(m.kpi&&m.kpi.length)L.push(["Kerncijfers",t,".kpi"]);let n=0;
  for(const p of m.parts){const i=n++;if(p.chart2)n++;if(t=="ref"&&p.h.startsWith("Kerncijfers"))continue;L.push([NAVLABEL(t,p.h),t,"h2:"+i])}return L.slice(0,5)}
 if(t=="instel"){const L=[],I=TABS.some(x=>x[0]=="instellingen");
  if(I){if(IS_ADMIN)L.push(["Abonnement","instellingen","#abo"]);L.push(["Groepen per leerjaar en toetsen","instellingen","#pgroepen"],["Huisstijl en logo","instellingen","#hs"])}
  if(TABS.some(x=>x[0]=="team"))L.push(["Team","team",""]);L.push(["Account en privacy","account",""]);return L}
 if(t=="normen")return[["Normen en doelen","normen","~Niveaunormen"],["Groepsbespreking","normen","#gbv"],["Schoolbespreking","normen","#sbv"]];
 return[]}
const navHas=k=>{const n=navItems(k).length;return n>=(k=="ref"||k=="normen"?2:3)};
function navHtml(){const cur=topOf(tab);return TOP().map(([k,t])=>{if((k=="instel"||k=="normen")&&!CAN_EDIT)return`<div class="tb slot"><span class="tbl" aria-disabled="true" title="${SLOT}"><span aria-hidden="true">🔒</span> ${t}<span class="sr"> (${SLOT})</span></span></div>`;const def=k=="groepen"?gsub():k=="instel"?isub():k;
 return`<div class="tb" data-top="${k}"><a href="${hrefOf(def)}"${k==cur?' aria-current="page"':""}>${t}</a>${navHas(k)?`<button type="button" class="tbx" aria-expanded="false" aria-haspopup="true" aria-label="Onderdelen van ${esc(t)}"><span aria-hidden="true">▾</span></button><div class="dd" role="menu"></div>`:""}</div>`}).join("")}
const navFill=w=>{const dd=w.querySelector(".dd");if(!dd||dd.dataset.ok)return;dd.dataset.ok=1;dd.innerHTML=navItems(w.dataset.top).map(([l,k,s])=>`<button type="button" role="menuitem" data-nk="${k}" data-ns="${esc(s)}"${k==tab&&!s?' aria-current="true"':""}>${esc(l)}</button>`).join("")||`<span class="note">Geen onderdelen</span>`};
const navClose=x=>document.querySelectorAll("#nav .tb.open").forEach(w=>{if(w!==x){w.classList.remove("open");w.querySelector(".tbx")?.setAttribute("aria-expanded","false")}});
let PEND=null;
function navGo(k,s){navClose();PEND=s||null;if(k!=tab){location.hash=hrefOf(k)}else if(PEND){navScroll()}else scrollTo(0,0)}
function navScroll(){const s=PEND;PEND=null;if(!s)return;const m=$("m");let el=null;
 if(s.startsWith("h2:"))el=m.querySelectorAll("section h2")[+s.slice(3)];else if(s[0]=="~")el=[...m.querySelectorAll("h2")].find(h=>h.textContent.trim().startsWith(s.slice(1)));else el=m.querySelector(s);
 if(el){if(el.tagName=="DETAILS")el.open=true;el.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});const f=el.matches("h2,h1")?el:el.querySelector("h2,h1,button,input,select,a");if(f){if(!f.matches("button,input,select,a"))f.tabIndex=-1;f.focus({preventScroll:true})}}}
function afterShow(){if(GROEPEN.includes(tab)&&S.k.gsub!==tab){S.k.gsub=tab;save()}if(PEND)setTimeout(navScroll,30)}
// subnavigatie bovenaan Groepen en Instellingen
function segHtml(){if(!GROEPEN.includes(tab))return"";const ks=GROEPEN.filter(k=>TABS.some(t=>t[0]==k));if(ks.length<2)return"";
 return`<div class="seg" role="navigation" aria-label="Weergaven van Groepen">${ks.map(k=>`<a href="${hrefOf(k)}"${k==tab?' aria-current="page"':""}>${SUBNAAM[k]}</a>`).join("")}</div><label class="segsel">Weergave<select id="segsel">${ks.map(k=>`<option value="${k}"${k==tab?" selected":""}>${k=="dwars"?"Dwarsdoorsnede":SUBNAAM[k]}</option>`).join("")}</select></label>`}
document.addEventListener("change",e=>{if(e.target.id=="segsel")location.hash=hrefOf(e.target.value)});
{const N=$("nav");
 N.addEventListener("mouseover",e=>{const w=e.target.closest(".tb");if(w)navFill(w)});
 N.addEventListener("focusin",e=>{const w=e.target.closest(".tb");if(w)navFill(w)});
 N.addEventListener("click",e=>{const b=e.target.closest(".tbx");if(b){const w=b.closest(".tb"),o=!w.classList.contains("open");navClose(w);navFill(w);w.classList.toggle("open",o);b.setAttribute("aria-expanded",String(o));if(o)w.querySelector(".dd button")?.focus();return}
  const it=e.target.closest(".dd button");if(it){navGo(it.dataset.nk,it.dataset.ns)}});
 N.addEventListener("keydown",e=>{const w=e.target.closest(".tb");if(!w)return;
  if(e.key=="Escape"){const o=w.classList.contains("open");navClose();w.classList.add("noh");setTimeout(()=>w.classList.remove("noh"),400);if(o||e.target.closest(".dd"))w.querySelector(".tbx")?.focus();return}
  if((e.key=="ArrowDown"||e.key=="ArrowUp")&&e.target.closest(".dd")){e.preventDefault();const B=[...w.querySelectorAll(".dd button")],i=B.indexOf(e.target);B[(i+(e.key=="ArrowDown"?1:B.length-1))%B.length]?.focus()}
  if(e.key=="ArrowDown"&&e.target.matches(".tbx")){e.preventDefault();e.target.click()}});
 document.addEventListener("click",e=>{if(!e.target.closest("#nav .tb"))navClose()});
 document.addEventListener("keydown",e=>{if(e.key=="Escape")navClose()});}

// ---------- dwarsdoorsnede: de parallelgroepen van één leerjaar naast elkaar, eventueel midden en eind en voorgaande jaren ----------
FN.dwars="Dwarsdoorsnede";PICK.dwars=["vak","pmet","gr","jaar","pnj"];
PK.pmet=()=>{if(!S.k.pmet)S.k.pmet=S.k.met;return sel("pmet","Meting",[...same(MET),["beide","Midden en eind"]])};
PK.pnj=()=>sel("pnj","Vergelijk met",[0,1,2,3,4,5,6,7,8,9,10].map(n=>[n,n==0?"Alleen dit schooljaar":n==1?"1 schooljaar ervoor":n+" schooljaren ervoor"]));
const PKL=["#007c80","#f28c28","#5a3fa0","#2d8a3e","#b03a6e","#4a5f5e"];
const licht=h=>{const n=parseInt(h.slice(1),16),m=x=>Math.round(x+(255-x)*.55);return"#"+[n>>16,n>>8&255,n&255].map(x=>m(x).toString(16).padStart(2,"0")).join("")};
M.dwars=function(){const{vak:v,gr:g}=S.k,beide=g!=8&&S.k.pmet=="beide",ms=g==8?["Midden"]:beide?MET:[MET.includes(S.k.pmet)?S.k.pmet:S.k.met],
  Jsel=SJ(),ji=JAREN.indexOf(Jsel),nj=Math.max(0,Math.min(10,+S.k.pnj||0)),W=PRINTMODE?printJaren(Jsel):JAREN.slice(Math.max(Math.min(FJ(),ji),ji-nj),ji+1),gn0=gn(g,ms[0]);
 const mnaam=m=>g==8?"begintoets (B8)":gem(m)+"meting",mk=m=>m=="Midden"?"M":"E",T="Dwarsdoorsnede: parallelgroepen vergelijken";
 const nmax=Math.max(1,...W.map(j=>npar(j,g))),L=LET.slice(0,nmax).split("");
 const B=[];for(const j of W){if(npar(j,g)<2)continue;for(const m of ms)for(const r of subsOf(j,m,v,g)){if(leegR(r))continue;B.push({j,m,l:r[14],naam:pname(g,r[14]),a:aggR([r]),nv:nVS(v,m,g)})}}
 const wat=ms.map(mnaam).join(" en "),leeg={title:T,sub:`${v}, ${gn0}`,kpi:[],parts:[]};
 if(nmax<2)return{...leeg,lead:`${gn0} heeft één groep. Stel bij Instellingen, onder Groepen per leerjaar, meerdere groepen in om ze hier te vergelijken.`};
 if(!B.length)return{...leeg,lead:`Voor ${L.map(l=>pname(g,l)).join(" en ")} zijn nog geen resultaten per groep ingevuld voor ${v}, ${wat}${W.length>1?`, ${W[0]} tot en met ${Jsel}`:`, ${Jsel}`}.`};
 const Y=[...new Set(B.map(x=>x.j))].sort(),lastJ=Y.at(-1),last=B.filter(x=>x.j==lastJ),lab=x=>x.naam+(beide?" "+mk(x.m):""),kleur=(x,i)=>beide&&x.m=="Midden"?licht(PKL[i]):PKL[i];
 const lastE=last.filter(x=>x.m==ms.at(-1)),best=lastE.filter(x=>isN(x.a.vs)).sort((a,b)=>b.a.vs-a.a.vs),vv=best.length>1&&best[0].a.vs-best.at(-1).a.vs>=.05?best[0].a.vs-best.at(-1).a.vs:null;
 let chart,h1;
 if(Y.length==1){const R=L.flatMap(l=>ms.map(m=>last.find(x=>x.l==l&&x.m==m)).filter(Boolean));
  chart={k:"vsbar",l:R.map(lab),v:R.map(x=>x.a.vs),nv:R.map(x=>x.nv),c:R.map(x=>isN(x.a.vs)&&x.nv&&x.a.vs<x.nv?C.o:C.d)};h1=46}
 else{const ser=[];L.forEach((l,i)=>ms.forEach(m=>ser.push({n:pname(g,l)+(beide?" "+gem(m).toLowerCase():""),c:beide&&m=="Midden"?licht(PKL[i]):PKL[i],v:Y.map(j=>B.find(x=>x.j==j&&x.l==l&&x.m==m)?.a.vs??null),lab:1})));
  for(const m of ms){const nv=nVS(v,m,g);if(nv)ser.push({n:"Norm "+(beide?gem(m).toLowerCase()+" ":"")+f1(nv).replace(",0",""),c:"#12302f",v:Y.map(()=>nv),dash:1,vol:1})}
  chart={k:"line",x:Y,s:ser};h1=58}
 const lastR=L.flatMap(l=>ms.map(m=>last.find(x=>x.l==l&&x.m==m)).filter(Boolean));
 return{title:T,sub:`${v}, ${gn0}, ${wat}`,
  lead:`De groepen van ${gn0.toLowerCase()} naast elkaar${Y.length>1?`, ${Y[0]} tot en met ${lastJ}`:`, ${lastJ}`}${beide?", midden en eind":""}. `+(vv!=null?`${beide?"Bij de eindmeting":"In "+lastJ} scoort ${best[0].naam} het hoogst (${f1(best[0].a.vs)}), ${best.at(-1).naam} het laagst (${f1(best.at(-1).a.vs)}): een verschil van ${f1(vv)} punten. `:"")+"Elke groep heeft andere leerlingen; kijk ook naar het aantal leerlingen en de verdeling over de niveaus.",
  kpi:lastE.slice(0,4).map(x=>[x.naam+", "+lastJ+(beide?" eind":""),f1(x.a.vs),(x.nv?"norm "+f1(x.nv).replace(",0","")+" · ":"")+x.a.n+" leerlingen",tVS(x.a.vs,x.nv)]),
  parts:[{h:`Gemiddelde vaardigheidsscore per groep${Y.length>1?" door de jaren":", "+lastJ}`,chart,h1,
   chart2:{h:`Verdeling over de niveaus, ${lastJ}`,k:"stack",l:lastR.map(lab),n:NLG,c:NC,v:lastR.map(x=>x.a.niv),mk:[],per:1},h2:14+lastR.length*7.4,f:20,
   head:["Schooljaar",...(beide?["Meting"]:[]),"Groep","Aantal lln","Gem. VS","Norm VS",...NIV],
   rows:B.map(x=>({c:[c(x.j),...(beide?[c(gem(x.m))]:[]),c(x.naam),c(x.a.n||"–"),c(f1(x.a.vs),tVS(x.a.vs,x.nv)),c(x.nv?f1(x.nv).replace(",0",""):"–"),...x.a.niv.map(y=>c(pc(y)))]})),
   note:(beide&&Y.length>1?"Lichte kleur: middenmeting, volle kleur: eindmeting. ":"")+"Kies bij 'vergelijk met' of je alleen dit schooljaar bekijkt of ook voorgaande jaren. "+(g==8?G8:"")}]}};
// staafgrafiek van de vaardigheidsscore per groep met de norm als streepje
CH.vsbar=function(g,d,x,y,w,h,u){const y0=legend(g,[["Norm behaald",C.d],["Norm niet behaald",C.o],["Norm van de school",g.ink,1]],x,y+u,w,u)+u*.9,V=[...d.v,...d.nv].filter(isN);
 if(!d.v.some(isN)){g.text("Geen gegevens voor deze keuze",x+w/2,y+h/2,u*1.2,g.mut,0,"middle");return}
 const mn=Math.min(...V),mx=Math.max(...V),sp=Math.max(mx-mn,10),st=[1,2,5,10,20,25,50,100].find(s=>sp/s<=5)||100,lo=Math.max(0,Math.floor((mn-sp*.3)/st)*st),hi=Math.ceil((mx+st*.3)/st)*st;
 const L=x+u*3.2,R=x+w,B=y+h-u*2,Y=v=>B-(B-y0)*(v-lo)/(hi-lo),gw=(R-L)/d.l.length,bw=Math.min(gw*.62,u*5.5);
 for(let v=lo;v<=hi+1e-9;v+=st){g.path([[L,Y(v)],[R,Y(v)]],g.line,u*.08);g.text(String(v),L-u*.5,Y(v)+u*.35,u,g.mut,0,"end")}
 d.l.forEach((t,i)=>{const cx=L+gw*(i+.5),v=d.v[i];if(isN(v)){g.rect(cx-bw/2,Y(v),bw,B-Y(v),d.c[i]);g.text(f1(v),cx,Y(v)-u*.45,u*.9,g.ink,1,"middle")}
  if(isN(d.nv[i]))g.path([[cx-bw*.62,Y(d.nv[i])],[cx+bw*.62,Y(d.nv[i])]],g.ink,u*.22,1);
  g.text(t,cx,B+u*1.5,u*(gw<u*4?.8:1),g.mut,0,"middle")})};

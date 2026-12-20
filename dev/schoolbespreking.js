// ---------- schoolbespreking: dezelfde vier vaste rubrieken als de groepsbespreking, met eigen vragen ----------
// Opslag: S.i.sb = {q:[{s,rub,q,h}]} (s = index van een standaardvraag of -1); zonder sb gelden de standaardvragen.
const SB_DEF=[
 {s:0,rub:0,q:"Welke groepen en vakgebieden liggen op koers voor onze ambitie?",h:""},
 {s:1,rub:0,q:"Waar zien we onvoldoende groei of opvallende verschillen tussen groepen?",h:""},
 {s:2,rub:0,q:"Zien we een patroon door de school heen?",h:"Bijvoorbeeld een dip in dezelfde leerjaren of bij hetzelfde vak."},
 {s:3,rub:1,q:"Past wat we zien bij onze visie op goed onderwijs?",h:""},
 {s:4,rub:1,q:"Worden onze kwaliteitskaarten in alle groepen op dezelfde manier uitgevoerd?",h:""},
 {s:5,rub:1,q:"Krijgt de brede basisgroep voldoende instructie, oefentijd en feedback?",h:""},
 {s:6,rub:1,q:"Worden sterke leerlingen voldoende verdiepend en uitdagend bediend?",h:""},
 {s:7,rub:1,q:"Laten de resultaten nog dezelfde ondersteuningsbehoeften zien als waar nu op wordt ingezet?",h:"Kijk naar de ondersteuning die de zwakste leerlingen nu krijgen."},
 {s:8,rub:2,q:"Wat moet er in het basisaanbod voor de hele school veranderen voor de komende periode?",h:""},
 {s:9,rub:2,q:"Welke groepen leerlingen hebben aanvullende ondersteuning of verrijking nodig?",h:""},
 {s:10,rub:2,q:"Welke kwaliteitskaarten moeten worden bijgewerkt, of welke nieuwe zijn er nodig?",h:""},
 {s:11,rub:2,q:"Op welk gebied heeft het team meer kennis nodig?",h:""},
 {s:12,rub:3,q:"Welke bijscholing of cursus heeft het team nodig, en hoe kunnen we komend schooljaar de studiedagen invullen?",h:""},
 {s:13,rub:3,q:"Wie is eigenaar van welke actie, en wanneer kijken we terug?",h:""},
 {s:14,rub:3,q:"Wat nemen we op in het jaarplan of schoolplan?",h:""}];
// vaste hulpvraag per rubriek voor de schoolbespreking: de school als geheel
const SB_RUB_H=["Kijk naar de school als geheel: patronen door de leerjaren en vakken heen.","Wat zegt dit over onze visie, ons aanbod en de uitvoering in de groepen?","Wat passen we schoolbreed aan: aanbod, afspraken en kennis van het team?","Wat zetten we in het jaarplan: wie, wat, wanneer, en hoe kijken we terug?"];
const SB_LIM={q:160,h:200,perRub:5,tot:16};
function sbItem(o){if(!o||typeof o!="object")return null;const s=Number.isInteger(o.s)&&SB_DEF[o.s]?o.s:-1,rub=s>=0?SB_DEF[s].rub:Math.max(0,Math.min(3,+o.rub|0));
 const q=gbClean(o.q).slice(0,SB_LIM.q)||(s>=0?SB_DEF[s].q:"");if(!q)return null;return{s,rub,q,h:gbClean(o.h).slice(0,SB_LIM.h)}}
function sbList(){const G=S.i.sb;let L=gbCopy(SB_DEF);if(G&&Array.isArray(G.q))L=G.q.map(sbItem).filter(Boolean);
 const out=[],per=[0,0,0,0];for(let r=0;r<4;r++)for(const x of L)if(x.rub==r&&per[r]<SB_LIM.perRub&&out.length<SB_LIM.tot){per[r]++;out.push(x)}return out}
function sbSet(L){if(JSON.stringify(L)==JSON.stringify(SB_DEF))delete S.i.sb;else S.i.sb={q:L}}
const sbAangepast=x=>x.s>=0&&(x.q!=SB_DEF[x.s].q||x.h!=SB_DEF[x.s].h);
const sbTag=x=>x.s<0?`<span class="tag">toegevoegd</span>`:sbAangepast(x)?`<span class="tag no">aangepast</span>`:`<span class="note">standaard</span>`;
function sbQ(x,i,L){const same=L.filter(y=>y.rub==x.rub),p=same.indexOf(x),n=i+1;
 return`<div class="gbq" data-sbi="${i}"><div class="gbh"><b>Vraag ${n}</b> <span class="gbtag">${sbTag(x)}</span><span class="gbb">
${x.s>=0?`<button type="button" class="btn sm" data-sbact="std:${i}"${sbAangepast(x)?"":" hidden"}>Standaard</button>`:""}
<button type="button" class="btn sm" data-sbact="up:${i}"${p==0?" disabled":""} aria-label="Vraag ${n} omhoog">↑</button><button type="button" class="btn sm" data-sbact="down:${i}"${p==same.length-1?" disabled":""} aria-label="Vraag ${n} omlaag">↓</button>
<button type="button" class="btn sm" data-sbact="del:${i}">Verwijderen</button></span></div>
<label>Vraag<input data-sbf="${i}:q" maxlength="${SB_LIM.q}" value="${esc(x.q)}"></label>
<label>Hulptekst<input data-sbf="${i}:h" maxlength="${SB_LIM.h}" value="${esc(x.h)}" placeholder="(geen hulptekst)"></label></div>`}
function schoolbespreking(){if(!CAN_EDIT)return"";const L=sbList(),vol=L.length>=SB_LIM.tot;
 return`<section id="sbv"><h2>Schoolbespreking</h2><p>De vragen voor de bespreking van de schoolresultaten, bijvoorbeeld met het team of het bestuur. Dezelfde vier rubrieken als bij de groepsbespreking. Per rubriek kun je vragen toevoegen (hoogstens ${SB_LIM.perRub} per rubriek).</p>
${GB_RUB.map((h,k)=>{const R=L.filter(x=>x.rub==k);return`<div class="gbr"><div class="gbrh"><h3 class="gbrt">${k+1}. ${esc(h)}</h3></div><p class="note gbrhv">${esc(SB_RUB_H[k])}</p>
${R.length?R.map(x=>sbQ(x,L.indexOf(x),L)).join(""):`<p class="note">Nog geen vragen in deze rubriek.</p>`}
<button type="button" class="btn sm gbadd" data-sbact="add:${k}"${R.length>=SB_LIM.perRub||vol?" disabled":""}>+ Vraag toevoegen</button></div>`}).join("")}
<p><button type="button" class="btn" data-sbact="all"${S.i.sb?"":" disabled"}>Alles terugzetten naar standaard</button></p></section>`}
function sbRedraw(focus){const s=$("sbv");if(!s)return show();s.outerHTML=schoolbespreking();if(focus){const e=document.querySelector(`#sbv [data-sbact="${focus}"]:not([disabled])`)||document.querySelector(`#sbv [data-sbf^="${focus}"]`);if(e)e.focus()}}
$("m").addEventListener("change",e=>{const t=e.target,D=t.dataset;if(D.sbf==null||!CAN_EDIT)return;const L=sbList(),[a,f]=D.sbf.split(":"),x=L[+a];if(!x)return;
 if(f=="q"){x.q=gbClean(t.value).slice(0,SB_LIM.q)||(x.s>=0?SB_DEF[x.s].q:"Nieuwe vraag");t.value=x.q}else if(f=="h"){x.h=gbClean(t.value).slice(0,SB_LIM.h);t.value=x.h}
 sbSet(L);save();const w=document.querySelector(`#sbv [data-sbi="${a}"]`);if(w){w.querySelector(".gbtag").innerHTML=sbTag(x);const b=w.querySelector(`[data-sbact="std:${a}"]`);if(b)b.hidden=!sbAangepast(x)}const A=document.querySelector('#sbv [data-sbact="all"]');if(A)A.disabled=!S.i.sb});
$("m").addEventListener("click",e=>{const b=e.target.closest("#sbv [data-sbact]");if(!b||!CAN_EDIT||b.disabled)return;
 const ae=document.activeElement;if(ae&&ae.dataset&&ae.dataset.sbf!=null)ae.blur();
 const[act,v]=b.dataset.sbact.split(":"),L=sbList();let focus="";
 if(act=="all"){if(!confirm("Alle vragen van de schoolbespreking terugzetten naar de standaard? Eigen vragen worden verwijderd."))return;delete S.i.sb;save();sbRedraw();return}
 if(act=="add"){const k=+v,R=L.filter(x=>x.rub==k);if(R.length>=SB_LIM.perRub||L.length>=SB_LIM.tot)return;const at=R.length?L.indexOf(R[R.length-1])+1:L.filter(x=>x.rub<k).length;
  L.splice(at,0,{s:-1,rub:k,q:"Nieuwe vraag",h:""});sbSet(L);save();sbRedraw();const n=document.querySelector(`#sbv [data-sbf="${at}:q"]`);if(n){n.focus();n.select()}return}
 const i=+v,x=L[i];if(!x)return;const same=L.filter(y=>y.rub==x.rub),p=same.indexOf(x);
 if(act=="std")L[i]=gbCopy(SB_DEF[x.s]);else if(act=="del"){if(!confirm(`"${x.q}" verwijderen?`))return;L.splice(i,1)}
 else if(act=="up"||act=="down"){const o=same[p+(act=="up"?-1:1)];if(!o)return;const j=L.indexOf(o);L[i]=o;L[j]=x;focus=act+":"+j}
 sbSet(L);save();sbRedraw(focus)});
// voor de PowerPoint (teambespreking): rubrieken met hun vragen
function sbQuestions(){const L=sbList();return GB_RUB.map((h,k)=>({h,hv:SB_RUB_H[k],q:L.filter(x=>x.rub==k)})).filter(r=>r.q.length)}
window.__t.sbList=sbList;window.__t.sbQuestions=sbQuestions;

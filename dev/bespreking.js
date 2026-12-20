// ---------- Groepsbespreking: bespreekformulier van de groepsanalyse (pagina 2) instellen ----------
// Vier vaste rubrieken (kopjes niet aan te passen) met vragen. Alles staat standaard ingevuld; de school kan de vragen aanpassen, toevoegen, verplaatsen en verwijderen.
// Alleen directie en IB (de rest ziet Instellingen niet; de server weigert opslaan voor leerkrachten).
// {volgende meting} wordt bij het printen ingevuld: "eindmeting", "volgende middenmeting" of bij groep 8 "doorstroomtoets".
// Opslag: S.i.gb = {v:2, r:[4 koppen, "" = standaard], q?:[{s,rub,q,h,tab,th,rows}]}; zonder q gelden de standaardvragen.
const GB_RUB=["Signaleren","Verklaren","Onderwijskeuzes maken","Concretiseren"];
// vaste hulpvraag per rubriek, onder het kopje in Instellingen en op het formulier
const GB_RUB_H=["Kijk eerst naar de groep als geheel: de cijfers, nog zonder namen.","Wie zitten er achter de score, en wat in ons onderwijs verklaart het?","Wat doen we anders, voor wie, en met welk doel?","Wie doet wat, wanneer, en hoe zien we of het werkt?"];
const GB_DEF=[
 {s:0,rub:0,q:"Wat valt op in de resultaten van de groep, en herken je dat in de klas?",h:"Kijk naar de groei sinds de vorige meting en naar de norm.",tab:false,th:[],rows:0},
 {s:1,rub:0,q:"Zie je verschil tussen de vakken?",h:"Bijvoorbeeld wel groei bij rekenen, maar niet bij begrijpend lezen.",tab:false,th:[],rows:0},
 {s:2,rub:1,q:"Welke leerlingen zitten er achter deze score?",h:"Wie groeit sterk, wie blijft achter, wie verrast je? Alleen op papier, niet in de app.",tab:true,th:["Leerling","Niveau","Wat zien we?","Wat heeft de leerling nodig?"],rows:4},
 {s:3,rub:1,q:"Hoe verklaar je wat je ziet?",h:"Instructie, leertijd, aanbod, groepssamenstelling. Wat werkte wel en wat niet?",tab:false,th:[],rows:0},
 {s:4,rub:2,q:"Wat doe je tot de {volgende meting} anders in de klas?",h:"Instructie, groepering, weekrooster.",tab:false,th:[],rows:0},
 {s:5,rub:2,q:"Welke leerlingen krijgen extra ondersteuning of verrijking, en hoe?",h:"",tab:false,th:[],rows:0},
 {s:6,rub:2,q:"Wat heb je nodig van de IB'er, een collega of de directie?",h:"",tab:false,th:[],rows:0},
 {s:7,rub:3,q:"Welke afspraken maken we?",h:"Klein en concreet: wie doet wat, en wanneer is het klaar?",tab:true,th:["Actie","Wie","Wanneer","Klaar"],rows:4},
 {s:8,rub:3,q:"Wanneer kijken we of het werkt, en welke leerlingen komen in de leerlingbespreking?",h:"Bij de {volgende meting}, eventueel met een tussenmeting.",tab:false,th:[],rows:0}];
const GB_W={2:[40,18,62,62],7:[92,36,30,24]}; // kolombreedtes (mm) van de standaardtabellen
const GB_NEWTH=["Onderwerp","Wat zien we?","Wat doen we?"];
const GB_LIM={q:160,h:200,th:40,r:60,perRub:4,tot:10};
const gbClean=v=>String(v==null?"":v).replace(/<[^>]*>/g,"").replace(/[\u0000-\u001f\u007f<>]/g,"").trim();
const gbCopy=x=>JSON.parse(JSON.stringify(x));
// één vraag netjes maken (ook voor gegevens van de server of oude opslag)
function gbItem(o){if(!o||typeof o!="object")return null;const s=Number.isInteger(o.s)&&GB_DEF[o.s]?o.s:-1,rub=s>=0?GB_DEF[s].rub:Math.max(0,Math.min(3,+o.rub|0));
 const q=gbClean(o.q).slice(0,GB_LIM.q)||(s>=0?GB_DEF[s].q:"");if(!q)return null;const tab=!!o.tab;
 let th=[],rows=0;if(tab){th=(Array.isArray(o.th)?o.th:[]).slice(0,4).map((t,k)=>gbClean(t).slice(0,GB_LIM.th)||"Kolom "+(k+1));while(th.length<2)th.push("Kolom "+(th.length+1));rows=Math.max(3,Math.min(6,+o.rows||4))}
 return{s,rub,q,h:gbClean(o.h).slice(0,GB_LIM.h),tab,th,rows}}
// de vragenlijst zoals die nu geldt (standaard, opgeslagen, of omgezet uit de oude opslag met 5 vragen)
function gbList(){const G=S.i.gb;let L=gbCopy(GB_DEF);
 if(G&&typeof G=="object"){
  if(G.v==2&&Array.isArray(G.q))L=G.q.map(gbItem).filter(Boolean);
  else if(G.v!=2&&Array.isArray(G.q)){G.q.slice(0,5).forEach((x,i)=>{if(!Array.isArray(x))return;const a=gbClean(x[0]).slice(0,GB_LIM.q),b=gbClean(x[1]).slice(0,GB_LIM.h);if(a)L[i].q=a;if(b)L[i].h=b});
   if(Array.isArray(G.th))G.th.slice(0,4).forEach((t,k)=>{t=gbClean(t).slice(0,GB_LIM.th);if(t)L[2].th[k]=t})}}
 const out=[],per=[0,0,0,0];for(let r=0;r<4;r++)for(const x of L)if(x.rub==r&&per[r]<GB_LIM.perRub&&out.length<GB_LIM.tot){per[r]++;out.push(x)}return out}
function gbHeads(){return GB_RUB.slice()}
function gbSet(L,H){const r=H.map((t,k)=>t==GB_RUB[k]?"":t),dflt=JSON.stringify(L)==JSON.stringify(GB_DEF);
 if(dflt&&!r.some(Boolean))delete S.i.gb;else S.i.gb={v:2,r,...(dflt?{}:{q:L})}}
const gbAangepast=x=>x.s>=0&&JSON.stringify(x)!=JSON.stringify(GB_DEF[x.s]);
const gbVM=(b8,cm)=>b8?"doorstroomtoets":cm=="Eind"?"volgende middenmeting":"eindmeting";
// voor de PDF: koppen en vragen met de volgende meting ingevuld, plus kolombreedtes per tabel
function gbQuestions(b8,cm){const vm=gbVM(b8,cm),f=t=>t.replace(/\{volgende meting\}/g,vm);
 return{r:gbHeads(),rh:GB_RUB_H.slice(),q:gbList().map(x=>({...x,q:f(x.q),h:f(x.h),w:x.tab?(GB_W[x.s]&&GB_W[x.s].length==x.th.length?GB_W[x.s]:x.th.map(()=>182/x.th.length)):null}))}}
const gbTag=x=>x.s<0?`<span class="tag">toegevoegd</span>`:gbAangepast(x)?`<span class="tag no">aangepast</span>`:`<span class="note">standaard</span>`;
function gbQ(x,i,L){const same=L.filter(y=>y.rub==x.rub),p=same.indexOf(x),n=L.indexOf(x)+1;
 return`<div class="gbq" data-gbi="${i}"><div class="gbh"><b>Vraag ${n}</b> <span class="gbtag">${gbTag(x)}</span><span class="gbb">
${x.s>=0?`<button type="button" class="btn sm" data-gbact="std:${i}"${gbAangepast(x)?"":" hidden"}>Standaard</button>`:""}
<button type="button" class="btn sm" data-gbact="up:${i}"${p==0?" disabled":""} aria-label="Vraag ${n} omhoog">↑</button><button type="button" class="btn sm" data-gbact="down:${i}"${p==same.length-1?" disabled":""} aria-label="Vraag ${n} omlaag">↓</button>
<button type="button" class="btn sm" data-gbact="del:${i}">Verwijderen</button></span></div>
<label>Vraag<input data-gbf="${i}:q" maxlength="${GB_LIM.q}" value="${esc(x.q)}"></label>
<label>Hulptekst<input data-gbf="${i}:h" maxlength="${GB_LIM.h}" value="${esc(x.h)}" placeholder="(geen hulptekst)"></label>
<label class="gbtab"><input type="checkbox" data-gbf="${i}:tab"${x.tab?" checked":""}> Met tabel</label>
${x.tab?`<div class="gbtt"><label>Kolommen<select data-gbf="${i}:nc">${[2,3,4].map(c=>`<option${c==x.th.length?" selected":""}>${c}</option>`).join("")}</select></label>
<label>Rijen<select data-gbf="${i}:rows">${[3,4,5,6].map(c=>`<option${c==x.rows?" selected":""}>${c}</option>`).join("")}</select></label></div>
<div class="gbth"><span class="note">Kopjes van de kolommen</span>${x.th.map((t,k)=>`<input data-gbf="${i}:th:${k}" maxlength="${GB_LIM.th}" value="${esc(t)}" aria-label="Vraag ${n}, kolom ${k+1}">`).join("")}</div>`:""}</div>`}
function bespreking(){if(!CAN_EDIT)return"";const L=gbList(),H=gbHeads(),vol=L.length>=GB_LIM.tot,anders=!!S.i.gb;
 return`<section id="gbv"><h2>Groepsbespreking</h2><p>Zo ziet het bespreekformulier van de groepsanalyse (pagina 2) eruit. Alles staat al klaar; pas het alleen aan als jullie school anders werkt. Per rubriek kun je vragen toevoegen (hoogstens ${GB_LIM.perRub} per rubriek en ${GB_LIM.tot} in totaal) en per vraag kiezen of er een tabel bij hoort.</p>
<p class="note">Schrijf <b>{volgende meting}</b> waar de volgende meting moet komen; Groepskompas vult dan zelf "eindmeting", "volgende middenmeting" of bij groep 8 "doorstroomtoets" in. Past het formulier net niet op één pagina, dan worden de tabellen eerst iets korter (minstens 3 rijen); anders loopt het door op een volgende pagina.</p>
${H.map((h,k)=>{const R=L.filter(x=>x.rub==k);return`<div class="gbr"><div class="gbrh"><h3 class="gbrt">${k+1}. ${esc(h)}</h3></div><p class="note gbrhv">${esc(GB_RUB_H[k])}</p>
${R.length?R.map(x=>gbQ(x,L.indexOf(x),L)).join(""):`<p class="note">Geen vragen in deze rubriek; de rubriek komt dan niet op het formulier.</p>`}
<button type="button" class="btn sm gbadd" data-gbact="add:${k}"${R.length>=GB_LIM.perRub||vol?" disabled":""}>+ Vraag toevoegen</button></div>`}).join("")}
<p><button type="button" class="btn" data-gbact="all" id="gb-all"${anders?"":" disabled"}>Alles terugzetten naar standaard</button></p></section>`}
// labels en knoppen bijwerken zonder elementen te vervangen (een klik op een knop direct na het typen blijft zo werken)
function gbSync(){const L=gbList(),H=gbHeads();L.forEach((x,i)=>{const w=document.querySelector(`#gbv [data-gbi="${i}"]`);if(!w)return;const t=w.querySelector(".gbtag"),h=gbTag(x);if(t&&t.innerHTML!=h)t.innerHTML=h;const b=w.querySelector(`[data-gbact="std:${i}"]`);if(b)b.hidden=!gbAangepast(x)});
 H.forEach((h,k)=>{const t=$("gbrt-"+k),a=h!=GB_RUB[k];if(t)t.innerHTML=a?`<span class="tag no">aangepast</span>`:"";const b=document.querySelector(`#gbv [data-gbact="rstd:${k}"]`);if(b)b.hidden=!a});const A=$("gb-all");if(A)A.disabled=!S.i.gb}
// alleen dit onderdeel opnieuw tekenen, zodat de pagina niet verspringt
function gbRedraw(focus){const s=$("gbv");if(!s)return show();s.outerHTML=bespreking();if(focus){const e=document.querySelector(`#gbv [data-gbact="${focus}"]:not([disabled])`)||document.querySelector(`#gbv [data-gbf^="${focus}"]`);if(e)e.focus()}}
$("m").addEventListener("change",e=>{const t=e.target,D=t.dataset;if((D.gbf==null&&D.gbr==null)||!CAN_EDIT)return;
 const L=gbList(),H=gbHeads();let focus="";
 if(D.gbr!=null){const k=+D.gbr,v=gbClean(t.value).slice(0,GB_LIM.r);H[k]=v||GB_RUB[k];t.value=H[k]}
 else{const[a,f,c]=D.gbf.split(":"),x=L[+a];if(!x)return;
  if(f=="q"){const v=gbClean(t.value).slice(0,GB_LIM.q);x.q=v||(x.s>=0?GB_DEF[x.s].q:"Nieuwe vraag");t.value=x.q}
  else if(f=="h"){x.h=gbClean(t.value).slice(0,GB_LIM.h);t.value=x.h}
  else if(f=="tab"){x.tab=t.checked;if(x.tab){const d=x.s>=0&&GB_DEF[x.s].tab?GB_DEF[x.s]:null;x.th=d?[...d.th]:[...GB_NEWTH];x.rows=d?d.rows:4}else{x.th=[];x.rows=0}focus=a+":tab"}
  else if(f=="nc"){const n=+t.value;const d=x.s>=0&&GB_DEF[x.s].tab?GB_DEF[x.s].th:GB_NEWTH;while(x.th.length<n)x.th.push(d[x.th.length]||"Kolom "+(x.th.length+1));x.th=x.th.slice(0,n);focus=a+":nc"}
  else if(f=="rows"){x.rows=Math.max(3,Math.min(6,+t.value||4))}
  else if(f=="th"){const k=+c,v=gbClean(t.value).slice(0,GB_LIM.th);x.th[k]=v||(x.s>=0&&GB_DEF[x.s].th[k]&&GB_DEF[x.s].th.length==x.th.length?GB_DEF[x.s].th[k]:"Kolom "+(k+1));t.value=x.th[k]}}
 gbSet(L,H);save();
 // tabel aan/uit en aantal kolommen: opnieuw tekenen; tekst: alleen de labels bijwerken
 if(focus)gbRedraw(focus);else gbSync()});
$("m").addEventListener("click",e=>{const b=e.target.closest("#gbv [data-gbact]");if(!b||!CAN_EDIT||b.disabled)return;
 const ae=document.activeElement;if(ae&&ae.dataset&&(ae.dataset.gbf!=null||ae.dataset.gbr!=null)&&ae.type!="checkbox")ae.blur(); // eerst de lopende invoer verwerken
 const[act,v]=b.dataset.gbact.split(":"),L=gbList(),H=gbHeads();let focus="";
 if(act=="all"){if(!confirm("Alle rubrieken en vragen terugzetten naar de standaard? Eigen vragen worden verwijderd."))return;delete S.i.gb;save();gbRedraw();return}
 if(act=="rstd"){H[+v]=GB_RUB[+v]}
 else if(act=="add"){const k=+v,R=L.filter(x=>x.rub==k);if(R.length>=GB_LIM.perRub||L.length>=GB_LIM.tot)return;const at=R.length?L.indexOf(R[R.length-1])+1:L.filter(x=>x.rub<k).length;
  L.splice(at,0,{s:-1,rub:k,q:"Nieuwe vraag",h:"",tab:false,th:[],rows:0});gbSet(L,H);save();gbRedraw();const n=document.querySelector(`#gbv [data-gbf="${at}:q"]`);if(n){n.focus();n.select()}return}
 else{const i=+v,x=L[i];if(!x)return;const same=L.filter(y=>y.rub==x.rub),p=same.indexOf(x);
  if(act=="std")L[i]=gbCopy(GB_DEF[x.s]);
  else if(act=="del"){if(!confirm(`"${x.q}" verwijderen?`))return;L.splice(i,1)}
  else if(act=="up"||act=="down"){const o=same[p+(act=="up"?-1:1)];if(!o)return;const j=L.indexOf(o);L[i]=o;L[j]=x;focus=act+":"+j}}
 gbSet(L,H);save();gbRedraw(focus)});
window.__t.gbQuestions=gbQuestions;window.__t.gbList=gbList;

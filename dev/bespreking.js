// ---------- Groepsbespreking: bespreekvragen van de groepsanalyse (pagina 2) aanpassen ----------
// Alleen directie en IB (de rest ziet Instellingen niet; de server weigert opslaan voor leerkrachten).
// {volgende meting} wordt bij het printen ingevuld: "eindmeting", "volgende middenmeting" of bij groep 8 "doorstroomtoets".
const GB_STD=[["Wat valt op?","Wat herken je in de cijfers, en wat verrast je?"],
 ["Hoe verklaren we dit?","Denk aan aanbod, leertijd, instructie en de groep zelf."],
 ["Welke leerlingen vragen nu aandacht?","Op niveau IV en V, en op niveau I. Alleen op papier, niet in de app."],
 ["Wat doen we vanaf nu tot de {volgende meting} anders in de klas?","Instructie, groepering, weekrooster."],
 ["Hoe en wanneer zien we of het werkt?","Bij de {volgende meting}, eventueel met een tussenmeting."]];
const GB_TH=["Leerling","Niveau","Wat zien we?","Wat heeft de leerling nodig?"],GB_MAX=[160,200],GB_THMAX=40;
const gbCur=(i,k)=>{const c=S.i.gb&&Array.isArray(S.i.gb.q)&&Array.isArray(S.i.gb.q[i])?S.i.gb.q[i][k]:"";return typeof c=="string"&&c.trim()?c:""};
const gbGet=i=>[gbCur(i,0)||GB_STD[i][0],gbCur(i,1)||GB_STD[i][1]];
const gbTh=k=>{const c=S.i.gb&&Array.isArray(S.i.gb.th)?S.i.gb.th[k]:"";return typeof c=="string"&&c.trim()?c:GB_TH[k]};
const gbAangepast=i=>!!(gbCur(i,0)||gbCur(i,1))||(i==2&&GB_TH.some((_,k)=>gbTh(k)!=GB_TH[k]));
function gbQuestions(b8,cm){const vm=b8?"doorstroomtoets":cm=="Eind"?"volgende middenmeting":"eindmeting";return GB_STD.map((_,i)=>gbGet(i).map(t=>t.replace(/\{volgende meting\}/g,vm)))}
function gbNorm(){const q=GB_STD.map((_,i)=>[gbCur(i,0),gbCur(i,1)]),th=GB_TH.map((_,k)=>{const t=gbTh(k);return t==GB_TH[k]?"":t});
 if(q.some(x=>x[0]||x[1])||th.some(Boolean))S.i.gb={q,th};else delete S.i.gb}
function gbHead(i){return`<b>Vraag ${i+1}</b>${i==2?` <span class="note">met een tabel voor leerlingen</span>`:""}${gbAangepast(i)?` <span class="tag no">aangepast</span> <button type="button" class="btn sm" data-gbstd="${i}">Standaard</button>`:` <span class="note">standaard</span>`}`}
function bespreking(){if(!CAN_EDIT)return"";
 return`<section id="gbv"><h2>Groepsbespreking</h2><p>Deze vragen staan op het bespreekformulier van de groepsanalyse (pagina 2). Pas ze aan aan de werkwijze van jullie school. Een leeg veld gebruikt weer de standaardtekst.</p>
<p class="note">Schrijf <b>{volgende meting}</b> waar de volgende meting moet komen; Groepskompas vult dan zelf "eindmeting", "volgende middenmeting" of bij groep 8 "doorstroomtoets" in.</p>
${GB_STD.map((_,i)=>{const[q,h]=gbGet(i);return`<div class="gbq"><div class="gbh" id="gbh-${i}">${gbHead(i)}</div>
<label>Vraag<input data-gb="${i}:0" maxlength="${GB_MAX[0]}" value="${esc(q)}"></label>
<label>Hulptekst<input data-gb="${i}:1" maxlength="${GB_MAX[1]}" value="${esc(h)}"></label>
${i==2?`<div class="gbth"><span class="note">Kolommen van de tabel</span>${GB_TH.map((_,k)=>`<input data-gbth="${k}" maxlength="${GB_THMAX}" value="${esc(gbTh(k))}" aria-label="Kolom ${k+1} van de tabel">`).join("")}</div>`:""}</div>`}).join("")}
<p><button type="button" class="btn" id="gb-std"${GB_STD.some((_,i)=>gbAangepast(i))?"":" disabled"}>Alle vragen terugzetten naar standaard</button></p></section>`}
function gbRefresh(){GB_STD.forEach((_,i)=>{const e=$("gbh-"+i),h=gbHead(i);if(e&&e.innerHTML!=h)e.innerHTML=h});const b=$("gb-std");if(b)b.disabled=!GB_STD.some((_,i)=>gbAangepast(i))}
$("m").addEventListener("change",e=>{const t=e.target,D=t.dataset;if((D.gb==null&&D.gbth==null)||!CAN_EDIT)return;
 S.i.gb=S.i.gb||{};const cur={q:GB_STD.map((_,i)=>[gbCur(i,0),gbCur(i,1)]),th:GB_TH.map((_,k)=>gbTh(k)==GB_TH[k]?"":gbTh(k))};
 let v=t.value.replace(/<[^>]*>/g,"").replace(/[\u0000-\u001f\u007f<>]/g,"").trim();
 if(D.gb!=null){const[i,k]=D.gb.split(":").map(Number);v=v.slice(0,GB_MAX[k]);cur.q[i][k]=v==GB_STD[i][k]?"":v;if(!v)t.value=GB_STD[i][k]}
 else{const k=+D.gbth;v=v.slice(0,GB_THMAX);cur.th[k]=v==GB_TH[k]?"":v;if(!v)t.value=GB_TH[k]}
 S.i.gb=cur;gbNorm();gbRefresh();save()});
$("m").addEventListener("click",e=>{const b=e.target.closest("[data-gbstd],#gb-std");if(!b||!CAN_EDIT)return;
 const ae=document.activeElement;if(ae&&ae.dataset&&(ae.dataset.gb!=null||ae.dataset.gbth!=null))ae.blur(); // eerst de lopende invoer verwerken, dan terugzetten
 if(b.id=="gb-std")delete S.i.gb;else{const i=+b.dataset.gbstd;if(S.i.gb){S.i.gb.q[i]=["",""];if(i==2)S.i.gb.th=["","","",""];gbNorm()}}
 save();show();setTimeout(()=>{const s=$("gbv");if(s)s.scrollIntoView({block:"start"})},0)});
window.__t.gbQuestions=gbQuestions;

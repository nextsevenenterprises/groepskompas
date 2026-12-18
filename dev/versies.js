const logEv=t=>{try{if(LOADED&&!GATE)api("event",{t}).catch(()=>{})}catch{}};
// ---------- versies: handmatig opslaan, eerdere versies terugzetten, wie wijzigde wat ----------
const SOORT={automatisch:"Automatisch opgeslagen",opgeslagen:"Opgeslagen","voor terugzetten":"Stand vóór terugzetten",teruggezet:"Teruggezet","voor wissen":"Stand vóór wissen"};
const nuTxt=()=>{const d=new Date(),p=n=>String(n).padStart(2,"0");return`${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`};
function wieLaatst(){const{vak,met,jaar}=S.k;let b=null;for(const r of S.d)if(r[0]==jaar&&r[1]==met&&r[2]==vak){const w=WHO[rkey(r)];if(w&&(!b||w[0]>b[0]))b=w}
 return b?`<p class="note" style="margin-top:-8px">Laatst gewijzigd door <b>${esc(b[1])}</b> op ${dt(b[0])}.</p>`:""}
function versies(){if(!CAN_EDIT)return"";if(VERS===null){VERS=false;api("versions").then(d=>{VERS=d.versions;if(tab=="invoer")show()},()=>{VERS=[]})}
 const L=VERS||[];
 return`<section id="versies" style="margin-top:28px"><h2>Versies</h2><p class="note">Elke wijziging wordt meteen opgeslagen. Wijzigingen van één persoon binnen een half uur vormen samen één versie; met <b>Opslaan</b> leg je de stand vast als aparte versie. Zet je een oudere versie terug, dan wordt de huidige stand eerst zelf als versie bewaard.</p>
<div class="scroll"><table><thead><tr><th>Datum en tijd</th><th>Door</th><th>Soort</th><th>Ingevulde regels</th><th></th></tr></thead><tbody>${VERS===false?`<tr><td colspan="5">Versies laden…</td></tr>`:L.map((v,i)=>`<tr><td>${dt(v.created_at)}</td><td>${esc(v.name||"verwijderd account")}</td><td>${esc(SOORT[v.kind]||v.kind)}${v.note?` <span class="note">(${esc(v.note)})</span>`:""}</td><td>${v.nrows}</td><td>${i==0?`<span class="note">huidige stand</span>`:`<button class="btn sm" data-vr="${v.id}">Terugzetten</button>`}</td></tr>`).join("")||`<tr><td colspan="5">Nog geen versies. Zodra er resultaten worden ingevuld, verschijnen ze hier.</td></tr>`}</tbody></table></div><p class="note">De laatste 100 versies blijven bewaard.</p></section>`}
$("m").addEventListener("click",async e=>{const b=e.target.closest("button[data-vs],button[data-vr]");if(!b)return;
 try{if(b.dataset.vs){b.disabled=true;clearTimeout(syncT);await push();if(pending)throw new Error("de laatste wijzigingen zijn nog niet opgeslagen");await api("version_save",{});VERS=null;setSt("Versie opgeslagen om "+nuTxt().slice(11,16));show();return}
  if(!b.dataset.sure){b.dataset.sure=1;b.textContent="Zeker? Klik nogmaals";return}
  b.disabled=true;clearTimeout(syncT);await push();await api("version_restore",{id:+b.dataset.vr});location.reload()}
 catch(err){b.disabled=false;alert("Dat lukte niet: "+err.message)}});

// melding zolang de school nog de voorbeeldgegevens heeft
function demoBar(){if(!S.i.demo||!S.d.some(r=>isN(r[4])))return"";
 return`<div class="demo" role="status"><p><b>Dit zijn voorbeeldgegevens</b> van een fictieve school, zodat je meteen ziet wat Groepskompas doet. ${CAN_EDIT?"Klaar om te beginnen? Wis ze en voer je eigen resultaten in.":"De directie of intern begeleider kan ze wissen en de eigen resultaten invoeren."}</p>${CAN_EDIT?`<button class="btn" data-demo="1">Voorbeeldgegevens wissen</button>`:""}</div>`}
$("m").addEventListener("click",e=>{const b=e.target.closest("button[data-demo]");if(!b)return;
 if(!b.dataset.sure){b.dataset.sure=1;b.textContent="Zeker weten? Klik nogmaals";return}
 b.disabled=true;clearTimeout(syncT);push().then(()=>api("version_save",{note:"voorbeeldgegevens vóór wissen"})).catch(()=>{}).finally(()=>{S.d=leeg();delete S.i.demo;S.i.demo=false;VERS=null;save();tab="invoer";location.hash="#invoer";show()})});

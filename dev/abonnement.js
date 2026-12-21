// ---------- abonnement (alleen directie) en verwijzen ("Tip een collega") ----------
const eur=x=>"€ "+(Math.round(x*100)/100).toLocaleString("nl-NL",{minimumFractionDigits:Number.isInteger(Math.round(x*100)/100)?0:2,maximumFractionDigits:2});
const datum=s=>s?new Date(s.replace(" ","T")).toLocaleDateString("nl-NL",{day:"numeric",month:"long",year:"numeric"}):"";
function aboHtml(){return`<section id="abo"><h2>Abonnement</h2><div id="abo-in"><p class="note">Abonnement laden…</p></div></section>`}
let ABO=null;
function aboRender(){const b=$("abo-in");if(!b||!ABO)return;const A=ABO,n=A.pupils,p=A.price||1,ex=n?n*p:null,inc=ex==null?null:ex*(1+(A.vat||21)/100);
 const plan=A.plan=="proef"?`<p><b>Eerste meting gratis</b>${A.free_until?` (tot en met ${datum(A.free_until)})`:""}. Daarna ${eur(p)} per leerling in groep 3 t/m 8 per schooljaar, excl. btw (${eur(p*(1+(A.vat||21)/100))} incl. btw), met één factuur per schooljaar.${A.cancel_before?` Opzeggen kan kosteloos tot ${datum(A.cancel_before)}.`:""}</p>`
  :`<p><b>Kostenvrij.</b> Je school gebruikt Groepskompas nu zonder kosten. Verandert dat, dan hoor je het ruim van tevoren en beslis je zelf of je doorgaat.</p>`;
 b.innerHTML=`${plan}
<div class="abo-n"><label for="abo-n">Aantal leerlingen in groep 3 t/m 8</label><div class="row"><input id="abo-n" type="number" inputmode="numeric" min="1" max="2000" value="${n??""}"><button class="btn" id="abo-save">Opslaan</button><span id="abo-out" class="out" aria-live="polite"></span></div>
<p class="note">Je betaalt alleen voor de leerlingen waarvoor je Groepskompas gebruikt; groep 1 en 2 tellen niet mee.</p></div>
<p class="abo-som">${ex==null?"Vul het aantal leerlingen in om het jaarbedrag te zien.":`${n} leerlingen × ${eur(p)} = <b>${eur(inc)} per schooljaar incl. ${A.vat||21}% btw</b> (${eur(ex)} excl. btw)`}</p>
<h3>Facturen</h3>${A.invoices&&A.invoices.length?`<ul>${A.invoices.map(f=>`<li>${esc(f.number)} · ${esc(f.date)} · ${eur(f.amount)}</li>`).join("")}</ul>`:`<p class="note">Nog geen facturen. Zodra er een factuur is, vind je hem hier.</p>`}
<p class="note">Wil je opzeggen of heb je een vraag over je abonnement? Mail naar <a href="mailto:${esc(BOOT.billing||BOOT.contact)}?subject=${encodeURIComponent("Abonnement Groepskompas")}">${esc(BOOT.billing||BOOT.contact)}</a>.</p>`}
async function aboLoad(){if(!IS_ADMIN||!$("abo-in"))return;try{ABO=await api("abonnement");aboRender()}catch(e){$("abo-in").innerHTML=`<p class="note">${esc(e.message)}</p>`}}
{const _as=afterShow;afterShow=function(){_as();aboLoad()}}
document.addEventListener("click",async e=>{const t=e.target;if(t.id!="abo-save")return;const o=$("abo-out"),v=$("abo-n").value.trim();
 if(!/^\d+$/.test(v)||+v<1||+v>2000){o.className="out no";o.textContent="Vul een aantal tussen 1 en 2000 in.";return}
 t.disabled=true;try{ABO=await api("abonnement_save",{pupils:+v});aboRender();const o2=$("abo-out");if(o2){o2.className="out ok";o2.textContent="Opgeslagen."}}catch(err){o.className="out no";o.textContent=err.message;t.disabled=false}});
// Tip een collega: alleen de openbare homepage, nooit gegevens of pagina's van de eigen school
const TIP=()=>BOOT.tip||location.origin+location.pathname.replace(/[^/]*$/,"");
const tipTekst=()=>"Ik gebruik Groepskompas voor onze toetsanalyses en de teambespreking. Misschien ook iets voor jouw school? De eerste meting is gratis: "+TIP();
function tipOpen(){if(document.getElementById("tip"))return;const d=document.createElement("div");d.id="tip";d.className="fbwrap";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-labelledby","tip-h");
 d.innerHTML=`<div class="fbbox"><h2 id="tip-h">Tip een collega</h2><p>Ken je een intern begeleider of schoolleider op een andere school die hier ook iets aan heeft? Stuur de website door. Je deelt alleen de algemene website, niets van je eigen school.</p>
<p class="fbact">${navigator.share?`<button class="btn p" id="tip-share">Delen…</button>`:""}<a class="btn" href="mailto:?subject=${encodeURIComponent("Tip: Groepskompas voor je toetsanalyses")}&body=${encodeURIComponent("Hoi,\n\n"+tipTekst()+"\n")}">Mail</a><a class="btn" href="https://wa.me/?text=${encodeURIComponent(tipTekst())}" target="_blank" rel="noopener">WhatsApp</a><button class="btn" id="tip-copy">Link kopiëren</button></p>
<label class="fbl" for="tip-url">Link naar de website</label><input id="tip-url" class="copy" readonly value="${esc(TIP())}">
<p class="fbact"><button class="btn" id="tip-close">Sluiten</button> <span id="tip-out" class="out" aria-live="polite"></span></p></div>`;
 document.body.append(d);d.querySelector("button,a").focus()}
function tipClose(){document.getElementById("tip")?.remove();document.getElementById("tip-open")?.focus()}
document.addEventListener("click",async e=>{const t=e.target;
 if(t.closest("#tip-open"))return tipOpen();
 if(t.id=="tip-close"||t.id=="tip")return tipClose();
 if(t.id=="tip-share"){try{await navigator.share({title:"Groepskompas",text:tipTekst(),url:TIP()})}catch(err){}return}
 if(t.id=="tip-copy"){const o=$("tip-out");try{await navigator.clipboard.writeText(TIP());o.className="out ok";o.textContent="Link gekopieerd."}catch(err){$("tip-url").select();o.className="out";o.textContent="Kopieer de link hierboven."}}});
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&document.getElementById("tip"))tipClose()});

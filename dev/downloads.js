// ---------- downloads: keuzes voor het volledige rapport en de PowerPoint, laatste downloads ----------
// Jarenregel: in alle downloads alle schooljaren met gegevens, maximaal de laatste 5 (printJaren, PRINTMODE).
// Laatste downloads: de server bewaart per school alleen de instellingen en een korte omschrijving, nooit het document.
const RDEF={school:true,groep:false,cohort:false,dwars:false,ref:true};
let RAPP=null; // keuze voor het volledige rapport tijdens het maken
const kKey=w=>"gk-keuze-"+w+"-"+(ME.id||ME.email||"");
function keuze(w,def){let o=null;try{o=JSON.parse(localStorage.getItem(kKey(w))||"null")}catch(e){}const r={...def};if(o&&typeof o=="object")for(const k in def)if(typeof o[k]=="boolean")r[k]=o[k];return r}
function keuzeBewaar(w,o){try{localStorage.setItem(kKey(w),JSON.stringify(o))}catch(e){}}
const metSom=(m,mb)=>mb?"midden en eind":gem(m)+"meting";
function jarenSom(j){const J=printJaren(JAREN.includes(j)?j:SJ());return J.length>1?` · ${J[0]} t/m ${J.at(-1)}`:""}
// leerjaren met parallelgroepen in de printjaren
function dwarsGr(j=SJ()){const J=printJaren(j);return GR.filter(g=>J.some(y=>npar(y,g)>1))}
function pptDwarsGr(j,v,m){return printJaren(j).length?GR.filter(g=>printJaren(j).some(y=>npar(y,g)>1&&subsOf(y,g==8?"Midden":m,v,g).some(r=>!leegR(r)))):[]}
// cohorten van de huidige groepen 3 t/m 8 (uitstroomjaar groep 8), alleen als er gegevens zijn
function cohorten(){const E=+SJ().slice(5),v=S.k.vak;return GR.map(g=>({g,c:E+8-g})).filter(({c})=>GR.some(g2=>(g2==8?["Midden"]:MET).some(mm=>{const e=c-8+g2,j=(e-1)+"-"+e;return JAREN.includes(j)&&isN(agg({j,m:mm,v,g:g2}).vs)})))}
function rapModels(o=RAPP||keuze("rapport",RDEF)){return printSync(()=>rapModels0(o))}
function rapModels0(o){const k0={...S.k},out=[];
 try{if(o.school)out.push(...models0("school"));
  if(o.groep)for(const g of GR){S.k.gr=g;S.k.gb=!!k0.mb&&g<8;out.push(M.groep())}
  if(o.cohort)for(const{g,c}of cohorten()){S.k.coh=c;const m=M.cohort();out.push({...m,title:`${m.title} (nu groep ${g})`})}
  if(o.dwars)for(const g of dwarsGr()){S.k.gr=g;out.push(M.dwars())}
  if(o.ref&&S.k.vak!==DMT)out.push(M.ref())}
 finally{for(const k of Object.keys(S.k))if(!(k in k0))delete S.k[k];Object.assign(S.k,k0)}
 return out.length?out:models0("school")}
function rapSom(s){const o=s.o,d=[o.school&&"school",o.groep&&"alle groepen door de jaren",o.cohort&&"cohorten",o.dwars&&"dwarsdoorsnede",o.ref&&s.vak!==DMT&&"referentieniveaus"].filter(Boolean);
 return`${s.vak}, ${metSom(s.met,s.mb)} ${s.jaar}: ${d.join(", ")||"school"}`+jarenSom(s.jaar)}
function rapRec(){const o=RAPP||keuze("rapport",RDEF),s={vak:S.k.vak,met:S.k.met,jaar:S.k.jaar,mb:!!S.k.mb,o:{...o}};return{s,sum:rapSom(s)}}
function pptSom(P){const o=P.o,V=pptVakken(P),d=[o.school&&"trend van de school",o.groepen&&"groepen",o.dwars&&V.some(v=>pptDwarsGr(P.jaar,v,P.met).length)&&"dwarsdoorsnede",o.ref&&V.some(v=>v!==DMT)&&"referentieniveaus",o.vragen&&"bespreekvragen"].filter(Boolean);
 return`${V.length==VAK.length?"Alle vakken":V.join(", ")}, ${gem(P.met)}meting ${P.jaar}: ${d.join(", ")}`+jarenSom(P.jaar)}
// rapport maken met vaste instellingen (ook bij 'Opnieuw downloaden'); S.k is direct daarna weer zoals het was
function rapMaak(s){const k0={vak:S.k.vak,met:S.k.met,jaar:S.k.jaar,mb:S.k.mb};
 if(s){if(VAK.includes(s.vak))S.k.vak=s.vak;if(MET.includes(s.met))S.k.met=s.met;if(JAREN.includes(s.jaar))S.k.jaar=s.jaar;S.k.mb=!!s.mb}
 RAPP={...RDEF,...(s?.o||keuze("rapport",RDEF))};let p;try{p=exp("alles")}finally{Object.assign(S.k,k0);RAPP=null}return p}
// ---------- keuzevenster ----------
function kvClose(){document.getElementById("kv")?.remove()}
function kvOpen(w){kvClose();const isR=w=="rapport",DG=isR?dwarsGr():[...new Set(VAK.flatMap(v=>pptDwarsGr(S.k.jaar,v,S.k.met)))].sort((a,b)=>a-b),J=printJaren(S.k.jaar);
 const def=isR?RDEF:PPT_DEF,o=keuze(isR?"rapport":"ppt",def),ref=isR?S.k.vak!==DMT:true;
 let pv=null;if(!isR){try{pv=JSON.parse(localStorage.getItem(kKey("ppt-vak"))||"null")}catch(e){}}const pvak=Array.isArray(pv)&&pv.some(v=>VAK.includes(v))?pv:[...VAK];
 const opt=isR?[["school","School in één oogopslag","schoolgemiddelde door de jaren en alle groepen van dit schooljaar naast elkaar"],["groep","Groep door de jaren: alle groepen","groep 3 tot en met 8, elk met de vorige schooljaren"],["cohort","Cohort: alle groepen","dezelfde leerlingen volgen, voor elke huidige groep"],...(DG.length?[["dwars","Dwarsdoorsnede: alle leerjaren met parallelgroepen",DG.map(g=>"groep "+g).join(", ")]]:[]),...(ref?[["ref","Referentieniveaus","groep 6, 7 en 8: 1F, 2F en 1S"]]:[])]
  :[["school","Trend van de school","per vak het schoolgemiddelde en de niveaus door de jaren"],["groepen","Groepen vergelijken","per vak alle groepen van dit schooljaar naast elkaar en per groep de vorige schooljaren"],...(DG.length?[["dwars","Dwarsdoorsnede","parallelgroepen vergeleken: "+DG.map(g=>"groep "+g).join(", ")]]:[]),["ref","Referentieniveaus","1F, 2F en 1S in groep 6, 7 en 8 (niet bij technisch lezen)"],["vragen","Bespreekvragen","de vragen van de schoolbespreking (Normen)"]];
 const wrap=document.createElement("div");wrap.className="fbwrap";wrap.id="kv";
 wrap.innerHTML=`<div class="fbbox" role="dialog" aria-modal="true" aria-labelledby="kv-t"><h2 id="kv-t">${isR?"Volledig rapport (PDF)":"Teambespreking (PowerPoint)"}</h2>
<p class="note">${isR?esc(S.k.vak)+", "+metSom(S.k.met,S.k.mb):"Schoolbespreking over de gekozen vakken,"} ${esc(S.k.jaar)}. Grafieken door de jaren: ${J.length>1?`${J[0]} tot en met ${J.at(-1)}`:J[0]||S.k.jaar} (alle schooljaren met gegevens, maximaal 5).</p>
${isR?"":`<fieldset class="kvset kvrow"><legend class="fbl">Meting</legend>${MET.map(mm=>`<label class="check"><input type="radio" name="kv-met" value="${mm}"${mm==S.k.met?" checked":""}><span><b>${gem(mm)}meting</b></span></label>`).join("")}<span class="note">Groep 8 heeft altijd de begintoets (B8).</span></fieldset>
<fieldset class="kvset kvrow"><legend class="fbl">Vakken</legend>${VAK.map(v=>`<label class="check"><input type="checkbox" data-kvv="${esc(v)}"${pvak.includes(v)?" checked":""}><span><b>${esc(v)}</b></span></label>`).join("")}</fieldset>`}
<fieldset class="kvset"><legend class="fbl">Wat wil je ${isR?"in het rapport":"in de PowerPoint"}?</legend>${opt.map(([k,t,u])=>`<label class="check"><input type="checkbox" data-kv="${k}"${o[k]?" checked":""}><span><b>${t}</b><br><span class="note">${esc(u)}</span></span></label>`).join("")}</fieldset>
${isR?`<p class="note">Groepen, cohorten en de dwarsdoorsnede gaan altijd over alle groepen of over geen enkele.</p>`:`<p class="note">Eerst alle vakken in één oogopslag, daarna per vak een eigen deel met een scheidingsdia.</p>`}
<p id="kv-out" class="out" role="status"></p>
<div class="fbact"><button class="btn p" id="kv-go" type="button">${isR?"Download PDF":"Download PowerPoint"}</button>${isR?`<button class="btn" id="kv-pv" type="button">Voorbeeld</button>`:""}<button class="btn" id="kv-x" type="button">Annuleren</button></div></div>`;
 document.body.append(wrap);const get=()=>{const r={...def};for(const k in def){const c=wrap.querySelector(`[data-kv="${k}"]`);r[k]=c?c.checked:o[k]}return r};
 const vks=()=>VAK.filter(v=>wrap.querySelector(`[data-kvv="${CSS.escape(v)}"]`)?.checked),mtg=()=>wrap.querySelector('input[name="kv-met"]:checked')?.value||S.k.met;
 const chk=()=>{const any=[...wrap.querySelectorAll("[data-kv]")].some(c=>c.checked),vv=isR||vks().length>0;$("kv-go").disabled=!any||!vv;$("kv-out").textContent=!vv?"Kies minstens één vak.":any?"":"Kies minstens één onderdeel."};chk();
 wrap.addEventListener("change",chk);wrap.addEventListener("click",e=>{if(e.target==wrap)kvClose()});wrap.addEventListener("keydown",e=>{if(e.key=="Escape")kvClose()});
 $("kv-x").onclick=kvClose;
 if(isR)$("kv-pv").onclick=()=>{const o2=get();keuzeBewaar("rapport",o2);kvClose();RAPP=o2;try{preview("alles")}finally{RAPP=null}};
 $("kv-go").onclick=async()=>{const o2=get();keuzeBewaar(isR?"rapport":"ppt",o2);
  if(isR){kvClose();RAPP=o2;try{await exp("alles")}finally{RAPP=null}}
  else{const b=$("kv-go"),V=vks();try{localStorage.setItem(kKey("ppt-vak"),JSON.stringify(V))}catch(e){}await exportPptx(b,{vakken:V,met:mtg(),jaar:S.k.jaar,o:o2});kvClose()}};
 wrap.querySelector("input,button")?.focus()}
document.addEventListener("click",e=>{const b=e.target.closest('#m button[data-x="alles"],#m button[data-ppt]');if(!b)return;e.preventDefault();e.stopPropagation();kvOpen(b.dataset.ppt?"ppt":"rapport")},true);
// ---------- laatste downloads (Start) ----------
let DLS=null;const DLN={"rapport-pdf":"Volledig rapport (PDF)","groepsanalyse-pdf":"Groepsanalyse (PDF)","teambespreking-pptx":"Teambespreking (PowerPoint)"};
function dlLoad(force){if(DLS&&!force)return;if(!DLS)DLS=[];api("downloads").then(d=>{DLS=d.downloads||[];if(tab=="start"&&!document.getElementById("kv"))show()},()=>{})}
const dlWanneer=t=>{const d=new Date(String(t).replace(" ","T"));return isNaN(d)?t:d.toLocaleDateString("nl-NL",{day:"numeric",month:"short"})+", "+d.toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"})};
function dlBlock(){dlLoad();if(!DLS||!DLS.length)return`<section class="dlr"><h2>Laatste downloads</h2><p class="note">Nog geen downloads. Als iemand van het team een rapport, groepsanalyse of PowerPoint maakt, staat die hier en kun je hem met één klik opnieuw maken met de actuele gegevens.</p></section>`;
 return`<section class="dlr"><h2>Laatste downloads</h2><p class="note">Opnieuw downloaden maakt het document opnieuw met dezelfde keuzes en de gegevens van nu.</p><ul class="dll">${DLS.slice(0,5).map((d,i)=>`<li><div><b>${esc(DLN[d.kind]||d.kind)}</b><br>${esc(d.summary)}<br><span class="note">${esc(d.name||"Onbekend")} · ${esc(dlWanneer(d.created_at))}</span></div><button class="btn" data-dlr="${i}" aria-label="Opnieuw downloaden: ${esc(DLN[d.kind]||d.kind)}, ${esc(d.summary)}">Opnieuw downloaden</button></li>`).join("")}</ul></section>`}
{const _st=start;start=function(){return _st()+dlBlock()}}
document.addEventListener("click",async e=>{const b=e.target.closest("button[data-dlr]");if(!b)return;const d=DLS?.[+b.dataset.dlr];if(!d)return;const s=d.settings||{};
 if(d.kind=="rapport-pdf"){const old=b.textContent;b.disabled=true;b.textContent="Bezig…";try{await rapMaak(s)}finally{b.disabled=false;b.textContent=old}}
 else if(d.kind=="groepsanalyse-pdf")await exportGa(b,s.which=="all"?"all":"one",s);
 else if(d.kind=="teambespreking-pptx")await exportPptx(b,{vakken:s.vakken,met:s.met,jaar:s.jaar,o:{...PPT_DEF,...(s.o||{})}})});
window.__t.rapModels=rapModels;window.__t.DLS=()=>DLS;window.__t.setSLogo=setSLogo;window.__t.makePdf2=w=>makePdf(w);window.__t.venster=j=>venster(j);window.__t.printJaren=printJaren;window.__t.cohorten=cohorten;

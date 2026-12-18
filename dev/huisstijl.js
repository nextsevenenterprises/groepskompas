// ---------- huisstijl: eigen kleuren per school ----------
const STD={d:"#007c80",o:"#f28c28"},PAL0={d:"#007c80",t:"#00a6a6",l:"#9ed9d9",lo:"#f9b872",o:"#f28c28",s:"#e6f6f5"};
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),tohex=a=>"#"+a.map(x=>Math.round(Math.max(0,Math.min(255,x))).toString(16).padStart(2,"0")).join("");
const mixw=(h,f)=>tohex(hx(h).map(x=>x+(255-x)*f));
const lum=h=>{const[r,g,b]=hx(h).map(x=>{x/=255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b},contrast=h=>1.05/(lum(h)+.05);
function palette(k){if(!k||(k.d.toLowerCase()==STD.d&&k.o.toLowerCase()==STD.o))return{...PAL0};return{d:k.d,t:mixw(k.d,.28),l:mixw(k.d,.62),o:k.o,lo:mixw(k.o,.42),s:mixw(k.d,.9)}}
function applyTheme(){const P=palette(S.i.kleur);Object.assign(C,P);NC.splice(0,NC.length,C.d,C.t,C.l,C.lo,C.o);
 const R=document.documentElement.style,own=!!S.i.kleur;R.setProperty("--teal",C.d);R.setProperty("--or",C.o);
 if(own){R.setProperty("--soft",`light-dark(${C.s},#143638)`);R.setProperty("--link",`light-dark(${C.d},#6fd6d3)`)}else{R.removeProperty("--soft");R.removeProperty("--link")}}
function huisstijl(){const k=S.i.kleur||STD,P=palette(S.i.kleur),c=contrast(k.d);
 return`<section id="hs"><h2>Huisstijl</h2><p>Gebruik de kleuren van je school in de app, de PDF-rapporten en de PowerPoint. Het logo van Groepskompas blijft zoals het is.</p>
<div class="hs"><label>Hoofdkleur<input type="color" id="k-d" value="${k.d}"></label><label>Accentkleur<input type="color" id="k-o" value="${k.o}"></label>
<div class="sw" aria-label="Voorbeeld van de kleuren">${[P.d,P.t,P.l,P.lo,P.o].map(x=>`<span style="background:${x}"></span>`).join("")}</div>
${S.i.kleur?`<button class="btn" id="k-std">Standaardkleuren terugzetten</button>`:`<span class="note">Nu: de standaardkleuren van Groepskompas.</span>`}</div>
<p class="note"${c<4.5?' style="color:var(--no);font-weight:600"':""}>${c<4.5?"Let op: de hoofdkleur is erg licht, waardoor witte tekst in de kopbalk slecht leesbaar is. Kies een donkerdere hoofdkleur.":"De hoofdkleur wordt gebruikt voor de kopbalk, titels en grafieken; de accentkleur voor markeringen. Niveau I t/m V krijgen tinten van beide."}</p></section>`}
$("m").addEventListener("input",e=>{const t=e.target;if(t.id!="k-d"&&t.id!="k-o")return;S.i.kleur={d:$("k-d").value,o:$("k-o").value};applyTheme();const P=palette(S.i.kleur);document.querySelectorAll("#hs .sw span").forEach((x,i)=>x.style.background=[P.d,P.t,P.l,P.lo,P.o][i])});
$("m").addEventListener("change",e=>{const t=e.target;if(t.id!="k-d"&&t.id!="k-o")return;S.i.kleur={d:$("k-d").value,o:$("k-o").value};applyTheme();save();show()});
$("m").addEventListener("click",e=>{if(e.target.id!="k-std")return;delete S.i.kleur;applyTheme();save();show()});

// ---------- toetsaanbieder: Cito (standaard), IEP of Boom ----------
// Alle drie geven niveaus I t/m V, een vaardigheidsscore en referentieniveaus, dus de analyses blijven gelijk.
// Wat verschilt: de schaal van de vaardigheidsscore (dus de normen) en de namen van de toetsmomenten.
const LVS={
 cito:{n:"Cito (Leerling in beeld / LOVS)",k:"Cito",u:"Midden- en eindtoetsen, niveaus I t/m V en de vaardigheidsscore van Cito. De voorbeeldnormen voor de vaardigheidsscore staan op de Cito-schaal."},
 iep:{n:"IEP LVS",k:"IEP",u:"Vul bij midden de M-toets en bij eind de E-toets in, met de niveaus I t/m V en de vaardigheidsscore uit IEP. Die score heeft een eigen schaal: vul daarom bij de normen hieronder de eigen IEP-normen van de school in."},
 boom:{n:"Boom LVS",k:"Boom",u:"Boom LVS kan het hele jaar toetsen. Vul de toets rond januari/februari in bij midden en die rond juni bij eind, met de niveaus I t/m V en de vaardigheidsscore uit Boom. Die score heeft een eigen schaal: vul daarom bij de normen hieronder de eigen Boom-normen van de school in."}};
const lvs=()=>LVS[S.i.lvs]?S.i.lvs:"cito",lvsN=()=>LVS[lvs()].n,lvsK=()=>LVS[lvs()].k;
const vsLeeg=()=>Object.fromEntries(Object.keys(INST.vs).map(q=>[q,Array(7).fill(null)]));
const vsStd=o=>JSON.stringify(o)==JSON.stringify(INST.vs),vsNul=o=>Object.values(o).every(a=>a.every(x=>x==null));
function toetsen(){const c=lvs();
 return`<section id="lvs"><h2>Toetsen en leerlingvolgsysteem</h2><p>Kies met welk leerlingvolgsysteem de school toetst. Groepskompas werkt met de niveaus I t/m V, de gemiddelde vaardigheidsscore en de referentieniveaus. Die geven Cito, IEP en Boom alle drie.</p>
<div class="lvs" role="radiogroup" aria-label="Leerlingvolgsysteem">${Object.entries(LVS).map(([k,x])=>`<label class="opt${k==c?" on":""}"><input type="radio" name="lvs" value="${k}"${k==c?" checked":""}> ${x.n}${k=="cito"?" <span class=\"note\">(standaard)</span>":""}</label>`).join("")}</div>
<p class="note">${LVS[c].u}</p></section>`}
$("m").addEventListener("change",e=>{const t=e.target;if(t.name!="lvs")return;const was=lvs(),nu=t.value;if(!LVS[nu]||nu==was)return;
 if(nu=="cito"){delete S.i.lvs;if(vsNul(S.i.vs))S.i.vs=clone(INST.vs)}else{S.i.lvs=nu;if(vsStd(S.i.vs))S.i.vs=vsLeeg()}
 save();show()});

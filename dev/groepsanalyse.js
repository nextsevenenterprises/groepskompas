// ---------- Groepsanalyse: per groep de cijfers + bespreekvragen + agendapunten (PDF) ----------
// Pagina 1: groep door de jaren (zelfde tabel en grafiek als in de app). Pagina 2: vragen van data naar de klas, en concrete afspraken.
function gaFacts(g){const v=S.k.vak,Y=LJ(),iY=JAREN.indexOf(Y),Yp=JAREN[iY-1],z0=S.i.nn[0],b8=g==8;
 const mid=agg({j:Y,m:"Midden",v,g}),eind=b8?null:agg({j:Y,m:"Eind",v,g}),cur=b8?mid:isN(eind.vs)?eind:mid,cm=b8?"Midden":isN(eind.vs)?"Eind":"Midden";
 const nM=nVS(v,"Midden",g),nE=nVS(v,"Eind",g),nc=nVS(v,cm,g),prev=Yp?agg({j:Yp,m:cm,v,g}):null;
 const coh=g>3&&Yp?agg({j:Yp,m:"Eind",v,g:g-1}):null;
 return{v,Y,g,b8,mid,eind,cur,cm,nM,nE,nc,prev,coh,z0,n:cur.n||0,
  ivv:cur.n?cur.niv[3]+cur.niv[4]:null,i1:cur.n?cur.niv[0]:null,gr:b8?null:dif(eind.vs,mid.vs),ex:b8?null:dif(nE,nM),
  ref:g>=REFV&&v!==DMT?{r:cur.ref,D1:S.i.sig[v][g][0]||null,D2:S.i.sig[v][g][1]||null,hoog:v===VAK[1]?"1S":"2F"}:null}}
const ll=(p,n)=>isN(p)&&n?Math.round(p*n):null,dmy=d=>d.toLocaleDateString("nl-NL",{day:"numeric",month:"long"});
function gaText(F){const{g,v,cur,cm,nc,b8}=F,lab=b8?"groep 8 (B8)":"groep "+g,meet=b8?"begintoets (B8)":gem(cm)+"meting",t=tVS(cur.vs,nc);
 const A=[];
 A.push(`Gemiddelde vaardigheidsscore ${meet} ${F.Y}: ${f1(cur.vs)}${nc?`, norm ${f1(nc).replace(",0","")} (${t=="ok"?"behaald":"niet behaald"}, ${sg(cur.vs-nc)})`:""}. Past dit bij wat je dagelijks in de klas ziet?`);
 if(isN(F.gr))A.push(`Groei van midden naar eind: ${sg(F.gr)} punten${isN(F.ex)?`, verwacht ${sg(F.ex)}`:""}. ${isN(F.ex)?(Math.abs(F.gr-F.ex)<1?"Ongeveer zoals verwacht. Bij welke leerlingen zat de groei, en bij wie niet?":F.gr>F.ex?"Meer dan verwacht: wat werkte er goed?":"Minder dan verwacht: bij welke leerlingen bleef de groei achter?"):"Bij welke leerlingen zat de groei, en bij wie niet?"}`);
 if(isN(F.ivv)){const k=ll(F.ivv,F.n);A.push(`${pc(F.ivv)} van de groep${k?` (ongeveer ${k} leerlingen)`:""} zit op niveau IV of V. Zijn dit dezelfde leerlingen als bij de vorige meting, en krijgen zij nu verlengde instructie?`)}
 if(isN(F.i1)){const k=ll(F.i1,F.n);A.push(`${pc(F.i1)}${k?` (ongeveer ${k} leerlingen)`:""} zit op niveau I. Krijgen zij genoeg uitdaging, of vooral herhaling?`)}
 if(F.coh&&isN(F.coh.vs)&&isN(F.mid.vs))A.push(`Dezelfde leerlingen scoorden vorig jaar aan het eind van groep ${g-1} ${f1(F.coh.vs)}; nu bij de ${b8?"B8":"middenmeting"} ${f1(F.mid.vs)} (${sg(F.mid.vs-F.coh.vs)}). Hoe kwamen ze de zomer en de start van het jaar door?`);
 if(F.prev&&isN(F.prev.vs)&&isN(cur.vs))A.push(`Vorig jaar scoorde groep ${g} (andere leerlingen) ${f1(F.prev.vs)}. Het verschil is ${sg(cur.vs-F.prev.vs)}: ligt dat aan de groep, of aan onze aanpak?`);
 if(F.ref&&F.ref.r.n){const{r,D1,D2,hoog}=F.ref;A.push(`Referentieniveaus: 1F of hoger ${pc(r.p1)}${D1?` (doel ${pc(D1)})`:""}, ${hoog} ${pc(r.p2)}${D2?` (doel ${pc(D2)})`:""}.${b8?" De inspectie kijkt naar de doorstroomtoets; wat betekent dit voor de komende weken tot die toets?":" Liggen we op koers richting groep 8?"}`)}
 const B=["Welke doelen of hoofdstukken van de methode waren vóór de toets nog niet (goed) behandeld?",
  `Hoeveel effectieve leertijd kreeg ${v.toLowerCase()} per week, en waar ging tijd verloren?`,
  "Werkt de instructie in niveaus: wie krijgt verlengde instructie, hoe vaak, en van wie?",
  "Spelen groepsdynamiek, verzuim, nieuwe leerlingen of een wisseling van leerkracht mee?",
  "Welke leerlingen hebben een eigen leerlijn of extra ondersteuning, en wegen zij zwaar mee in het gemiddelde?"];
 const C=["Welke twee of drie doelen krijgen de komende zes weken voorrang?",
  "Hoe delen we de instructiegroepen opnieuw in (basis, verlengd, verdiept), en wie zit waar?",
  "Waar in het weekrooster plannen we extra instructie- en oefentijd, zonder dat er iets anders wegvalt?",
  "Welke werkvormen en materialen zetten we in voor niveau IV en V, en welke voor niveau I?",
  "Hoe zien we na drie en na zes weken of het werkt (korte methodetoets, observatie, werk in schriften)?"];
 if(b8)C[0]="Welke twee of drie doelen krijgen voorrang tot de doorstroomtoets in februari?";
 // agendapunten: klein, concreet en haalbaar, afgeleid van de cijfers
 const now=new Date(),w2=new Date(now.getTime()+14*864e5),w6=new Date(now.getTime()+42*864e5),D=[];
 const laag=t=="no"||isN(F.gr)&&isN(F.ex)&&F.gr<F.ex-1;
 D.push(`${laag?"Groepsbespreking":"Korte groepsbespreking"} ${lab} (leerkracht en IB, 30 minuten) over ${v.toLowerCase()}, binnen twee schoolweken.`);
 if(isN(F.ivv)&&F.ivv>=.25){const k=ll(F.ivv,F.n);D.push(`Instructiegroep voor de${k?` ${k}`:""} leerlingen op niveau IV en V: 3× per week 15 minuten verlengde instructie, start binnen een week.`)}
 else D.push("Bespreek de leerlingen op niveau IV en V één voor één: wat heeft ieder nodig?");
 if(isN(F.i1)&&F.i1>=.2)D.push("Leerlingen op niveau I: 2× per week verrijking in plaats van herhaling; IB levert materiaal aan.");
 D.push(`Kies twee doelen van ${v.toLowerCase()} met voorrang en toets ze na zes schoolweken met een korte methodetoets.`);
 if(F.ref&&F.ref.r.n&&F.ref.D2&&isN(F.ref.r.p2)&&F.ref.r.p2<F.ref.D2)D.push(`Selecteer de leerlingen die bijna ${F.ref.hoog} halen en geef hun extra uitdagende opdrachten.`);
 D.push(`Leg de afspraken vast in het groepsplan of de groepskaart en evalueer ze bij de ${b8?"doorstroomtoets":cm=="Eind"?"volgende middenmeting":"eindmeting"}.`);
 return{A,B,C,D,lab,meet}}
function gaPages(d,groups){const g=pdfCtx(d),X=14,W=182;let first=true;
 for(const gr of groups){const F=gaFacts(gr);if(!F.cur.n&&!isN(F.cur.vs))continue;const T=gaText(F);
  // pagina 1: de cijfers
  const old={gr:S.k.gr,gb:S.k.gb};S.k.gr=gr;S.k.gb=gr<8;const m=M.groep();S.k.gr=old.gr;S.k.gb=old.gb;
  if(!first)d.addPage();first=false;
  page(g,{...m,title:`Groepsanalyse ${T.lab}`,sub:`${F.v} · ${gr==8?"begintoets (B8)":"midden- en eindmeting"} · t/m ${F.Y}`},1,1);
  // pagina 2: bespreken en afspreken
  d.addPage();let y=sheet(g,{title:`Groepsanalyse ${T.lab}: bespreken en afspreken`,sub:`${F.v} · ${T.meet} ${F.Y}`,lead:"Van de cijfers, via de verklaring, naar wat je morgen in de klas anders doet, en dan kleine, haalbare afspraken.",kpi:[],parts:[]},2,2,0);
  const top=()=>{d.addPage();y=sheet(g,{title:`Groepsanalyse ${T.lab} (vervolg)`,sub:`${F.v} · ${T.meet} ${F.Y}`,lead:"",kpi:[],parts:[]},3,3,0)};
  const sect=(nr,h,items,mode)=>{if(y>255)top();g.rect(X,y-1,W,6.4,"#e6f6f5",1.2);g.text(`${nr}. ${h}`,X+2.5,y+3.5,3.8,C.d,1);y+=9;
   for(const t of items){const L=wrap(g,t,W-9,2.95);if(y+L.length*3.8>279)top();
    if(mode=="box"){const a=X+1.2,b=y-2.6;g.path([[a,b],[a+3,b],[a+3,b+3],[a,b+3],[a,b]],C.d,.3)}else g.dot(X+2.4,y-1.1,.75,mode=="data"?C.o:C.d);
    L.forEach((l,i)=>{g.text(l,X+6.5,y,2.95,g.ink);y+=3.8});y+=.9}y+=1.6};
  sect(1,"Wat laten de cijfers zien?",T.A,"data");
  sect(2,"Hoe verklaren we dit?",T.B);
  sect(3,"Wat doen we morgen in de klas?",T.C);
  sect(4,"Agenda: afspraken (voorstel, vink af of pas aan)",T.D,"box");
  // invultabel
  if(y>252)top();g.text("Eigen afspraken",X,y+1,3.6,C.d,1);y+=4;const cw=[92,36,30,24],hd=["Actie","Wie","Wanneer","Klaar"];
  let x=X;hd.forEach((h,i)=>{g.rect(x,y,cw[i]-.6,6,C.d,.6);g.text(h,x+2,y+4.1,3,"#ffffff",1);x+=cw[i]});y+=6.6;
  for(let r=0;r<3;r++){x=X;cw.forEach(w=>{g.path([[x,y],[x+w-.6,y],[x+w-.6,y+7],[x,y+7],[x,y]],"#d3e4e3",.25);x+=w});y+=7.5}}
 // paginanummers over het geheel
 const n=d.getNumberOfPages();for(let i=1;i<=n;i++){d.setPage(i);g.rect(X+120,285.5,W-120,4.5,"#ffffff");g.text(`Pagina ${i} van ${n}`,X+W,288.5,2.6,g.mut,0,"end")}}
async function exportGa(btn,which){const old=btn.textContent;btn.disabled=true;btn.textContent="PDF wordt gemaakt…";
 try{if(!window.jspdf)throw new Error("De PDF-module is niet geladen.");const d=new window.jspdf.jsPDF({unit:"mm",format:"a4"}),groups=which=="all"?GR:[S.k.gr];
  d.setProperties({title:"Groepsanalyse Groepskompas"});gaPages(d,groups);
  const data=d.output("blob"),filename=`Groepskompas_groepsanalyse_${which=="all"?"alle_groepen":"groep_"+S.k.gr}_${S.k.vak}_${LJ()}.pdf`.replace(/[()]/g,"").replace(/ /g,"_");
  if(!dlReady){const a=document.createElement("a");a.href=URL.createObjectURL(data);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)}
  else{if(dl===undefined)await dlReady;if(!dl)throw new Error("Opslaan kan niet in deze weergave.");await dl.save({filename,data})}}
 catch(e){alert("De groepsanalyse is niet gemaakt: "+e.message)}finally{btn.disabled=false;btn.textContent=old}}
$("m").addEventListener("click",e=>{const b=e.target.closest("button[data-ga]");if(b)exportGa(b,b.dataset.ga)});
window.__t.gaPages=gaPages;window.__t.gaText=g=>gaText(gaFacts(g));

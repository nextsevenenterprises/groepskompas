// ---------- Groepsanalyse: per groep de cijfers + bespreekvragen + agendapunten (PDF) ----------
// Pagina 1: groep door de jaren (zelfde tabel en grafiek als in de app). Pagina 2: kerncijfers, open vragen met schrijfruimte voor het team, en een afsprakentabel.
function gaFacts(g){const v=S.k.vak,Y=SJ(),iY=JAREN.indexOf(Y),Yp=JAREN[iY-1],z0=S.i.nn[0],b8=g==8;
 const mid=agg({j:Y,m:"Midden",v,g}),eind=b8?null:agg({j:Y,m:"Eind",v,g}),cur=b8?mid:isN(eind.vs)?eind:mid,cm=b8?"Midden":isN(eind.vs)?"Eind":"Midden";
 const nM=nVS(v,"Midden",g),nE=nVS(v,"Eind",g),nc=nVS(v,cm,g),prev=Yp?agg({j:Yp,m:cm,v,g}):null;
 const coh=g>3&&Yp?agg({j:Yp,m:"Eind",v,g:g-1}):null;
 return{v,Y,g,b8,mid,eind,cur,cm,nM,nE,nc,prev,coh,z0,n:cur.n||0,
  ivv:cur.n?cur.niv[3]+cur.niv[4]:null,i1:cur.n?cur.niv[0]:null,gr:b8?null:dif(eind.vs,mid.vs),ex:b8?null:dif(nE,nM),
  ref:g>=REFV&&v!==DMT?{r:cur.ref,D1:S.i.sig[v][g][0]||null,D2:S.i.sig[v][g][1]||null,hoog:v===VAK[1]?"1S":"2F"}:null}}
const ll=(p,n)=>isN(p)&&n?Math.round(p*n):null;
function gaText(F){const{g,v,cur,cm,nc,b8}=F,lab=b8?"groep 8 (B8)":"groep "+g,meet=b8?"begintoets (B8)":gem(cm)+"meting";
 // kerncijfers: alleen feiten en een korte duiding van de getallen, geen conclusies; die trekt het team
 const K=[];
 {const xt=xTekst(F.Y,cm,v,[g]);if(xt)K.push(["Leerlingen",xt+" (de cijfers gaan over de meegetelde leerlingen)"])}
 K.push(["Vaardigheidsscore",`${f1(cur.vs)}${nc?` · norm ${f1(nc).replace(",0","")} (${sg(cur.vs-nc)})`:""}`]);
 if(isN(F.gr))K.push(["Groei midden-eind",`${sg(F.gr)}${isN(F.ex)?` · verwacht ${sg(F.ex)}`:""}`]);
 if(isN(F.ivv))K.push(["Niveau IV en V",`${pc(F.ivv)}${ll(F.ivv,F.n)?` · ongeveer ${ll(F.ivv,F.n)} leerlingen`:""}`]);
 if(isN(F.i1))K.push(["Niveau I",`${pc(F.i1)}${ll(F.i1,F.n)?` · ongeveer ${ll(F.i1,F.n)} leerlingen`:""}`]);
 if(F.coh&&isN(F.coh.vs)&&isN(F.mid.vs))K.push(["Zelfde leerlingen",`eind gr ${g-1}: ${f1(F.coh.vs)}, nu ${b8?"B8":"midden"}: ${f1(F.mid.vs)} (${sg(F.mid.vs-F.coh.vs)})`]);
 if(F.prev&&isN(F.prev.vs)&&isN(cur.vs))K.push([`Groep ${g} vorig jaar`,`${f1(F.prev.vs)} (andere leerlingen, ${sg(cur.vs-F.prev.vs)})`]);
 if(F.ref&&F.ref.r.n){const{r,D1,D2,hoog}=F.ref;K.push(["Referentieniveaus",`1F+ ${pc(r.p1)}${D1?` (doel ${pc(D1)})`:""} · ${hoog} ${pc(r.p2)}${D2?` (doel ${pc(D2)})`:""}`])}
 const Q=[["Wat valt op?","Wat herken je in de cijfers, en wat verrast je?"],
  ["Hoe verklaren we dit?","Denk aan aanbod, leertijd, instructie en de groep zelf."],
  ["Welke leerlingen vragen nu aandacht?","Op niveau IV en V, en op niveau I. Alleen op papier, niet in de app."],
  [b8?"Wat doen we vanaf nu tot de doorstroomtoets anders in de klas?":`Wat doen we vanaf nu tot de ${cm=="Eind"?"volgende middenmeting":"eindmeting"} anders in de klas?`,"Instructie, groepering, weekrooster."],
  ["Hoe en wanneer zien we of het werkt?",b8?"Bij de doorstroomtoets, eventueel met een tussenmeting.":`Bij de ${cm=="Eind"?"volgende middenmeting":"eindmeting"}, eventueel met een tussenmeting.`]];
 return{K,Q,lab,meet}}
function gaPages(d,groups){const g=pdfCtx(d),X=14,W=182;let first=true;
 for(const gr of groups){const F=gaFacts(gr);if(!F.cur.n&&!isN(F.cur.vs))continue;const T=gaText(F);
  // pagina 1: de cijfers
  const old={gr:S.k.gr,gb:S.k.gb};S.k.gr=gr;S.k.gb=gr<8;const m=M.groep();S.k.gr=old.gr;S.k.gb=old.gb;
  if(!first)d.addPage();first=false;
  page(g,{...m,title:`Groepsanalyse ${T.lab}`,sub:`${F.v} · ${gr==8?"begintoets (B8)":"midden- en eindmeting"} · t/m ${F.Y}`},1,1);
  // pagina 2: het team bespreekt en schrijft de antwoorden op
  d.addPage();let y=sheet(g,{title:`Groepsbespreking ${T.lab}`,sub:`${F.v} · ${T.meet} ${F.Y}`,lead:"",kpi:[],parts:[]},2,2,0)-4;
  g.text("Datum: ..........................................   Aanwezig: ..........................................................................................",X,y,2.9,g.mut);y+=5;
  // kerncijfers in twee kolommen
  const half=W/2,rows=Math.ceil(T.K.length/2),kh=rows*5.4+4;g.rect(X,y,W,kh,"#e6f6f5",1.5);
  T.K.forEach((k,i)=>{const cx=X+3+(i%2)*half,cy=y+5.6+Math.floor(i/2)*5.4;g.text(k[0],cx,cy,2.7,g.mut,1);g.text(k[1],cx+31,cy,fit(g,k[1],half-37,2.9),g.ink)});
  y+=kh+7;
  // vragen met ruimte voor de antwoorden
  const ruimte=3;
  T.Q.forEach(([q,h],i)=>{g.text(`${i+1}. ${q}`,X,y,3.6,C.d,1);if(h)g.text(h,X+g.w(`${i+1}. ${q}`,3.6,1)+3,y,2.8,g.mut);y+=2.2;
   if(i==2){y+=1.6;const tw=[40,18,62,62],th=["Leerling","Niveau","Wat zien we?","Wat heeft de leerling nodig?"];let x=X;
    th.forEach((h,k)=>{g.rect(x,y,tw[k]-.6,5.6,C.t,.6);g.text(h,x+2,y+3.9,2.9,"#ffffff",1);x+=tw[k]});y+=6.2;
    for(let r=0;r<4;r++){x=X;tw.forEach(w=>{g.path([[x,y],[x+w-.6,y],[x+w-.6,y+6.4],[x,y+6.4],[x,y]],"#cfdede",.25);x+=w});y+=7}y+=7.5;return}
   for(let r=0;r<ruimte;r++){y+=6.6;g.path([[X,y],[X+W,y]],"#cfdede",.2)}y+=6.2});
  // afspraken
  g.text("Afspraken",X,y,3.6,C.d,1);y+=3;const cw=[92,36,30,24],hd=["Actie","Wie","Wanneer","Klaar"];
  let x=X;hd.forEach((h,i)=>{g.rect(x,y,cw[i]-.6,5.6,C.d,.6);g.text(h,x+2,y+3.9,2.9,"#ffffff",1);x+=cw[i]});y+=6.2;
  const nr=Math.max(3,Math.min(5,Math.floor((280-y)/7.4)));
  for(let r=0;r<nr;r++){x=X;cw.forEach(w=>{g.path([[x,y],[x+w-.6,y],[x+w-.6,y+6.8],[x,y+6.8],[x,y]],"#cfdede",.25);x+=w});y+=7.4}}
 // paginanummers over het geheel
 const n=d.getNumberOfPages();for(let i=1;i<=n;i++){d.setPage(i);g.rect(X+120,285.5,W-120,4.5,"#ffffff");g.text(`Pagina ${i} van ${n}`,X+W,288.5,2.6,g.mut,0,"end")}}
// P = {vak, jaar, which, gr} bij 'Opnieuw downloaden'; zonder P de huidige keuze. Grafieken door de jaren: max. 5 schooljaren (printJaren).
async function exportGa(btn,which,P){const old=btn.textContent;btn.disabled=true;btn.textContent="PDF wordt gemaakt…";const k0={vak:S.k.vak,jaar:S.k.jaar,gr:S.k.gr};
 try{if(!window.jspdf)throw new Error("De PDF-module is niet geladen.");
  if(P){if(VAK.includes(P.vak))S.k.vak=P.vak;if(JAREN.includes(P.jaar))S.k.jaar=P.jaar;if(GR.includes(+P.gr))S.k.gr=+P.gr}
  const d=new window.jspdf.jsPDF({unit:"mm",format:"a4"}),groups=which=="all"?GR:[S.k.gr];
  d.setProperties({title:"Groepsanalyse Groepskompas"});printSync(()=>gaPages(d,groups));
  const s={vak:S.k.vak,jaar:SJ(),which,gr:S.k.gr},filename=`Groepskompas_groepsanalyse_${which=="all"?"alle_groepen":"groep_"+S.k.gr}_${S.k.vak}_${SJ()}.pdf`.replace(/[()]/g,"").replace(/ /g,"_");
  Object.assign(S.k,k0);logEv("groepsanalyse-pdf",{s,sum:`${which=="all"?"Alle groepen":s.gr==8?"Groep 8 (B8)":"Groep "+s.gr}, ${s.vak}`+(jarenSom(s.jaar)||" · "+s.jaar)});
  const data=d.output("blob");
  if(!dlReady){const a=document.createElement("a");a.href=URL.createObjectURL(data);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)}
  else{if(dl===undefined)await dlReady;if(!dl)throw new Error("Opslaan kan niet in deze weergave.");await dl.save({filename,data})}}
 catch(e){alert("De groepsanalyse is niet gemaakt: "+e.message)}finally{Object.assign(S.k,k0);btn.disabled=false;btn.textContent=old}}
$("m").addEventListener("click",e=>{const b=e.target.closest("button[data-ga]");if(b)exportGa(b,b.dataset.ga)});
window.__t.gaPages=gaPages;window.__t.gaText=g=>gaText(gaFacts(g));

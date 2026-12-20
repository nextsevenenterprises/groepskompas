// ---------- PowerPoint voor de schoolbespreking (knop: Teambespreking) ----------
// Opbouw: titeldia, alle vakken in één oogopslag, dan per vak een hoofdstuk (scheidingsdia, trend van de school,
// scheidingsdia "groepen vergelijken", groepen naast elkaar, in cijfers, niveaus, groei, dwarsdoorsnede, referentieniveaus,
// groepen door de jaren) en tot slot de vragen van de schoolbespreking. Per onderdeel aan of uit te zetten.
// Tussen de hoofdstukken een scheidingsdia in de stijl van de titeldia. Grafieken door de jaren: alle schooljaren met gegevens, maximaal de laatste 5 (printJaren).
const PX={d:"007c80",t:"00a6a6",l:"9ed9d9",lo:"f9b872",o:"f28c28",ink:"12302f",mut:"4c6867",ok:"1e7a3c",okb:"dcf2e3",no:"b3261e",nob:"fbe0de",line:"d3e4e3",soft:"eaf6f6"};
const NIVC=[PX.d,PX.t,PX.l,PX.lo,PX.o],FONT="Calibri";
function loadPptx(){if(window.PptxGenJS)return Promise.resolve();return new Promise((ok,no)=>{const s=document.createElement("script");s.src="assets/pptxgen.bundle.js";s.onload=ok;s.onerror=()=>no(new Error("De PowerPoint-module kon niet worden geladen."));document.head.append(s)})}
function logoPng(){return new Promise(ok=>{const g=svgCtx();logo(g,0,0,100,1);const img=new Image();img.onload=()=>{const c=document.createElement("canvas");c.width=c.height=200;c.getContext("2d").drawImage(img,0,0,200,200);ok(c.toDataURL("image/png"))};img.onerror=()=>ok(null);img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${g.o}</svg>`)})}
const r1=x=>isN(x)?Math.round(x*10)/10:null,p0=x=>isN(x)?Math.round(x*1000)/10:null;
async function makePptx(PO={}){
 await loadPptx();Object.assign(PX,{d:C.d.slice(1),t:C.t.slice(1),l:C.l.slice(1),lo:C.lo.slice(1),o:C.o.slice(1),soft:C.s.slice(1)});NIVC.splice(0,5,PX.d,PX.t,PX.l,PX.lo,PX.o);
 const VV=pptVakken(PO),m=MET.includes(PO.met)?PO.met:S.k.met,j=JAREN.includes(PO.jaar)?PO.jaar:S.k.jaar,o={...PPT_DEF,...(PO.o||{})},school=S.i.school||"School",vj=JAREN[JAREN.indexOf(j)-1],W=printJaren(j),LG=GR.filter(g=>g<8),z0=S.i.nn[0];
 const gm=g=>g==8?"Midden":m,gl=g=>g==8?"Groep 8 (B8)":"Groep "+g,mt=gem(m)+"meting";
 const pp=new PptxGenJS();pp.layout="LAYOUT_WIDE";pp.author="Groepskompas";pp.company=school;pp.title=`Schoolbespreking ${mt} ${j}`;
 pp.theme={headFontFace:FONT,bodyFontFace:FONT};
 const LOGO=await logoPng(),foot=`Groepskompas · ${school} · schoolbespreking, ${mt} ${j}`;
 pp.defineSlideMaster({title:"G",background:{color:"FFFFFF"},objects:[{rect:{x:0,y:0,w:13.333,h:.12,fill:{color:PX.d}}},{text:{text:foot,options:{x:.5,y:7.02,w:9,h:.3,fontSize:10,color:PX.mut,fontFace:FONT}}},...(SLOGO?[{image:{data:SLOGO.d,x:12.83-Math.min(.4*SLOGO.r,1.6),y:.24,w:Math.min(.4*SLOGO.r,1.6),h:Math.min(.4*SLOGO.r,1.6)/SLOGO.r}}]:[]),{text:{text:school,options:{x:8.83,y:SLOGO?.24+Math.min(.4*SLOGO.r,1.6)/SLOGO.r+.04:.3,w:4,h:.3,fontSize:11,bold:true,color:PX.ink,fontFace:FONT,align:"right",margin:0}}}],slideNumber:{x:12.3,y:7.02,w:.6,h:.3,fontSize:10,color:PX.mut,fontFace:FONT,align:"right"}});
 const slide=(t,sub)=>{const s=pp.addSlide({masterName:"G"});s.addText(t,{x:.5,y:.3,w:8.6,h:.7,fontSize:28,bold:true,color:PX.ink,fontFace:FONT,fit:"shrink"});if(sub)s.addText(sub,{x:.5,y:.95,w:9.4,h:.45,fontSize:15,color:PX.mut,fontFace:FONT});return s};
 const ax={catAxisLabelFontSize:12,valAxisLabelFontSize:11,catAxisLabelColor:PX.mut,valAxisLabelColor:PX.mut,valGridLine:{color:"E5EEEE",size:.75},catAxisLineShow:false,valAxisLineShow:false,legendFontSize:12,legendColor:PX.ink,legendFontFace:FONT,catAxisLabelFontFace:FONT,valAxisLabelFontFace:FONT};
 const tile=(s,x,y,w,label,val,sub,t)=>{s.addShape(pp.ShapeType.roundRect,{x,y,w,h:1.9,fill:{color:t=="ok"?PX.okb:t=="no"?PX.nob:PX.soft},line:{color:t=="ok"?PX.okb:t=="no"?PX.nob:PX.soft},rectRadius:.12});
  s.addText(label,{x:x+.2,y:y+.15,w:w-.4,h:.4,fontSize:15,color:PX.ink,fontFace:FONT});
  s.addText(val+(t=="ok"?"  ✓":t=="no"?"  ✗":""),{x:x+.2,y:y+.55,w:w-.4,h:.85,fontSize:40,bold:true,color:t=="ok"?PX.ok:t=="no"?PX.no:PX.ink,fontFace:FONT});
  s.addText(sub,{x:x+.2,y:y+1.35,w:w-.4,h:.4,fontSize:12,color:PX.mut,fontFace:FONT})};
 const cell=(t,o={})=>({text:String(t),options:{fontSize:12,fontFace:FONT,color:o.c||PX.ink,bold:!!o.b,fill:o.f?{color:o.f}:undefined,align:o.a||"right",valign:"middle"}});
 const tc=t=>t=="ok"?{c:PX.ok,f:PX.okb}:t=="no"?{c:PX.no,f:PX.nob}:{};
 const mk=t=>t=="ok"?" ✓":t=="no"?" ✗":"";
 // titeldia en scheidingsdia's: Groepskompas links, schoollogo met de schoolnaam eronder rechts
 const datum=new Date().toLocaleDateString("nl-NL",{day:"numeric",month:"long",year:"numeric"});
 const kop=s=>{s.background={color:PX.d};if(LOGO)s.addImage({data:LOGO,x:.7,y:.7,w:1.1,h:1.1});
  s.addText("Groepskompas",{x:2,y:.8,w:5.5,h:.5,fontSize:20,bold:true,color:"FFFFFF",fontFace:FONT});s.addText("Groepsresultaten in één oogopslag",{x:2,y:1.25,w:5.5,h:.4,fontSize:14,color:"DDF2F2",fontFace:FONT});
  let y=.75;if(SLOGO){const h=.95,w=Math.min(h*SLOGO.r,2.85),hh=w/SLOGO.r;s.addShape("roundRect",{x:12.63-w-.3,y:.55,w:w+.3,h:hh+.3,fill:{color:"FFFFFF"},line:{color:"FFFFFF"},rectRadius:.1});s.addImage({data:SLOGO.d,x:12.63-w-.15,y:.7,w,h:hh});y=.55+hh+.4}
  s.addText(school,{x:7.6,y,w:5.03,h:.45,fontSize:18,bold:true,color:"FFFFFF",fontFace:FONT,align:"right",margin:0})};
 // scheidingsdia in de stijl van de titeldia
 const sepS=(boven,titel,sub,onder)=>{const s=pp.addSlide();kop(s);
  s.addText(boven,{x:.7,y:2.75,w:12,h:.5,fontSize:18,color:"DDF2F2",fontFace:FONT});
  s.addText(titel,{x:.7,y:3.25,w:11.9,h:1.5,fontSize:38,bold:true,color:"FFFFFF",fontFace:FONT,valign:"top",fit:"shrink"});
  if(sub)s.addText(sub,{x:.7,y:4.85,w:11.9,h:.9,fontSize:20,color:"FFFFFF",fontFace:FONT,valign:"top"});
  s.addText(onder,{x:.7,y:6.4,w:12,h:.4,fontSize:14,color:"DDF2F2",fontFace:FONT})};
 const NV=VV.length+(o.vragen?1:0),sepV=()=>{if(NV>1)sepS(`Deel ${NV} van ${NV}`,"Bespreekvragen","Van data naar morgen in de klas: wat zien we, wat verklaart het en wat doen we?",`${mt} ${j} · ${datum}`)};
 // 1. titel
 {const s=pp.addSlide();kop(s);
  s.addText("Schoolbespreking",{x:.7,y:2.7,w:12,h:1.1,fontSize:48,bold:true,color:"FFFFFF",fontFace:FONT});
  s.addText(`${m}meting ${j}`,{x:.7,y:3.8,w:12,h:.6,fontSize:26,color:"FFFFFF",fontFace:FONT});
  s.addText("In deze bespreking: "+[...VV,...(o.vragen?["bespreekvragen"]:[])].map((x,i)=>`${i+1}. ${x}`).join("   "),{x:.7,y:5.1,w:12,h:.8,fontSize:15,color:"DDF2F2",fontFace:FONT,valign:"top"});
  s.addText(datum,{x:.7,y:6.3,w:12,h:.4,fontSize:14,color:"DDF2F2",fontFace:FONT})}
 // 2. alle vakken in één oogopslag
 {const Z=z0,s=slide("In één oogopslag: alle vakken",`${m}meting ${j} · schoolgemiddelde groep 3 t/m 7; referentieniveaus: groep 8 (B8)`);
  const hd=["Vak","Leerlingen","Gem. VS","Norm VS","Vorig jaar",...(Z?[`Niv. ${lR(Z)}`]:[]),"Groepen op norm","2F / 1S groep 8"].map(t=>cell(t,{b:1,c:"FFFFFF",f:PX.d,a:"center"}));
  const rows=VV.map(v=>{const A=agg({j,m,v}),P=vj?agg({j:vj,m,v}):null,nv=nVS(v,m),t=tVS(A.vs,nv),d=dif(A.vs,P?.vs);
   const tl=LG.map(g=>tVS(agg({j,m,v,g}).vs,nVS(v,m,g))).filter(Boolean),okn=tl.filter(x=>x=="ok").length,tg=tl.length?okn==tl.length?"ok":okn<tl.length/2?"no":"":"";
   const r8=v!==DMT?agg({j,m:"Midden",v,g:8}).ref:null,d8=v!==DMT?S.i.sig[v][8][1]||null:null,t8=r8&&r8.n?tP(r8.p2,d8):"";
   const x1=Z?xN(Z,A):null,n1=Z?nN(Z,v,0):null,tz=Z?tN(x1,Z,n1):"";
   return[cell(v,{a:"left",b:1}),cell(A.n||"–"),cell(f1(A.vs)+mk(t),{...tc(t),b:1}),cell(nv?f1(nv).replace(",0",""):"–"),cell(sg(d),{c:tD(d)=="up"?PX.ok:tD(d)=="dn"?PX.no:PX.ink}),...(Z?[cell(pc(x1)+mk(tz),tc(tz))]:[]),cell(tl.length?`${okn} van ${tl.length}`+mk(tg):"–",tc(tg)),cell(r8&&r8.n?pc(r8.p2)+mk(t8):"–",tc(t8))]});
  const cw=[3,1.2,1.5,1.1,1.2,...(Z?[1.3]:[]),1.6,1.6],k=12.3/cw.reduce((a,b)=>a+b,0);
  s.addTable([hd,...rows],{x:.5,y:1.6,w:12.3,colW:cw.map(x=>x*k),rowH:.6,border:{type:"solid",color:PX.line,pt:.75},fontFace:FONT});
  s.addText(`Gem. VS: gewogen gemiddelde vaardigheidsscore van groep 3 t/m 7, met de norm van de school. Vorig jaar = verschil met ${vj||"het vorige schooljaar"}. Groepen op norm: groep 3 t/m 7. ✓ norm of doel gehaald, ✗ niet gehaald.`,{x:.5,y:5.7,w:12.3,h:.8,fontSize:12,color:PX.mut,fontFace:FONT,valign:"top"});
  s.addNotes("Begin met het totaalbeeld over alle vakken: waar staan we goed, waar is aandacht nodig? Daarna per vak de trend en de groepen.")}
 // 3. per vak een hoofdstuk: scheidingsdia, trend van de school, dan de groepen van dit schooljaar vergelijken
 for(const[vi,v]of VV.entries()){
 const A=agg({j,m,v}),P=vj?agg({j:vj,m,v}):null,nv=nVS(v,m),Gs=GR.map(g=>({g,a:agg({j,m:gm(g),v,g}),p:vj?agg({j:vj,m:gm(g),v,g}):null,nv:nVS(v,gm(g),g)}));
 const DG=o.dwars?pptDwarsGr(j,v,m):[],g3r=GR.filter(g=>g>=REFV),hasRef=v!==DMT&&g3r.some(g=>agg({j,m:gm(g),v,g}).ref.n);
 sepS(`Deel ${vi+1} van ${NV}`,v,"Eerst de trend van de school, daarna de groepen van dit schooljaar naast elkaar.",`${v}, ${mt} ${j} · ${datum}`);
 if(o.school){
 // 3. schoolgemiddelde door de jaren
 {const J=W.map(y=>({y,a:agg({j:y,m,v})})),s=slide("Schoolgemiddelde door de jaren",`${v}, ${mt}, gewogen gemiddelde vaardigheidsscore`);
  const data=[{type:pp.ChartType.line,data:[{name:"Schoolgemiddelde",labels:W,values:J.map(x=>r1(x.a.vs))}],options:{chartColors:[PX.d],lineSize:4,lineDataSymbol:"circle",lineDataSymbolSize:10,showValue:true,dataLabelFormatCode:"0.0",dataLabelPosition:"t",dataLabelFontSize:13,dataLabelColor:PX.ink}}];
  if(nv)data.push({type:pp.ChartType.line,data:[{name:"Norm "+f1(nv).replace(",0",""),labels:W,values:W.map(()=>nv)}],options:{chartColors:[PX.o],lineSize:2,lineDash:"dash",lineDataSymbol:"none"}});
  const vals=J.map(x=>x.a.vs).filter(isN).concat(nv?[nv]:[]);
  s.addChart(data,{x:.5,y:1.5,w:12.3,h:5.3,...ax,showLegend:true,legendPos:"b",valAxisMinVal:vals.length?Math.floor(Math.min(...vals)/5)*5-5:0,valAxisMaxVal:vals.length?Math.ceil(Math.max(...vals)/5)*5+5:100,valAxisLabelFormatCode:"0"});
  s.addNotes("Elk jaar zitten er andere leerlingen in de groepen. Kijk naar de lijn: is er een trend, of schommelt het?")}
 // 4. niveauverdeling door de jaren
 {const s=slide("Verdeling over de niveaus door de jaren",`${v}, ${mt}, alle leerlingen groep 3 t/m 7`),J=W.map(y=>agg({j:y,m,v}));
  s.addChart(pp.ChartType.bar,NLG.map((n,i)=>({name:n,labels:W,values:J.map(a=>p0(a.niv[i]))})),{x:.5,y:1.5,w:12.3,h:5.3,...ax,barDir:"bar",barGrouping:"percentStacked",chartColors:NIVC,showLegend:true,legendPos:"b",showValue:true,dataLabelFormatCode:'0"%"',dataLabelFontSize:11,dataLabelColor:"FFFFFF",valAxisHidden:true,catAxisOrientation:"maxMin",barGapWidthPct:40});
  s.addNotes(z0?`Norm: ${MN(z0)} ${pc(nN(z0,v,0))} van de leerlingen op niveau ${lR(z0)}.`:"Niveau I is het hoogst, niveau V het laagst.")}
 }
 if(o.groepen||DG.length||(o.ref&&hasRef))sepS(`${v} · ${mt} ${j}`,`Groepen vergelijken – schooljaar ${j}`,"De groepen van dit schooljaar naast elkaar: elke groep tegen de eigen norm.",datum);
 if(o.groepen){
 // 5. groepen naast elkaar
 {const s=slide("De groepen naast elkaar",`${v}, ${mt} ${j} · gemiddelde vaardigheidsscore per groep`),lab=Gs.map(x=>x.g==8?"Gr 8 (B8)":"Gr "+x.g);
  s.addChart([{type:pp.ChartType.bar,data:[{name:"Gem. vaardigheidsscore",labels:lab,values:Gs.map(x=>r1(x.a.vs))}],options:{chartColors:[PX.t],barGapWidthPct:60,showValue:true,dataLabelFormatCode:"0.0",dataLabelFontSize:13,dataLabelColor:PX.ink,dataLabelPosition:"outEnd"}},
   {type:pp.ChartType.line,data:[{name:"Norm per groep",labels:lab,values:Gs.map(x=>x.nv||null)}],options:{chartColors:[PX.o],lineSize:0,lineDataSymbol:"dash",lineDataSymbolSize:24}}],
   {x:.5,y:1.5,w:12.3,h:5.3,...ax,showLegend:true,legendPos:"b",valAxisMinVal:0,valAxisLabelFormatCode:"0"});
  s.addNotes("De score loopt op met de leerjaren, dus vergelijk elke groep met zijn eigen norm (oranje streepje), niet met de andere groepen. Groep 8: begintoets (B8).")}
 // 6. tabel groepen
 {const s=slide("Groepen in cijfers",`${v}, ${mt} ${j}`),Z=S.i.nn;
  const head=["Groep","Leerlingen","Gem. VS","Norm VS","T.o.v. norm",...Z.map(z=>`Niv. ${lR(z)}`),"Vorig jaar","Verschil"].map(t=>cell(t,{b:1,c:"FFFFFF",f:PX.d,a:"center"}));
  const row=(lb,a,p,nvx,v8,tot)=>{const t=tVS(a.vs,nvx),d=dif(a.vs,p?.vs);return[cell(lb,{a:"left",b:tot}),cell(a.n||"–",{b:tot}),cell(f1(a.vs)+mk(t),{...tc(t),b:1}),cell(nvx?f1(nvx).replace(",0",""):"–"),cell(nvx&&isN(a.vs)?sg(a.vs-nvx):"–",{c:t=="no"?PX.no:t=="ok"?PX.ok:PX.ink}),...Z.map(z=>{const x=xN(z,a),n=nN(z,v,v8),tt=tN(x,z,n);return cell(pc(x)+mk(tt),tc(tt))}),cell(f1(p?.vs)),cell(sg(d),{c:tD(d)=="up"?PX.ok:tD(d)=="dn"?PX.no:PX.ink})]};
  const rows=[head,...Gs.map(x=>row(gl(x.g),x.a,x.p,x.nv,x.g)),row("School (gr 3-7)",A,P,nv,0,1)];
  s.addTable(rows,{x:.5,y:1.5,w:12.3,colW:[2.2,1.3,1.5,1.2,1.3,...Z.map(()=>(12.3-2.2-1.3-1.5-1.2-1.3-1.4-1.3)/Math.max(Z.length,1)),1.4,1.3].slice(0,head.length),rowH:.42,border:{type:"solid",color:PX.line,pt:.75},fontFace:FONT});
  s.addText("Vorig jaar = dezelfde jaargroep met andere leerlingen. Groep 8 (B8) telt niet mee in de schoolrij.",{x:.5,y:6.5,w:12.3,h:.35,fontSize:11,color:PX.mut,fontFace:FONT})}
 // 7. niveauverdeling per groep
 {const s=slide("Niveauverdeling per groep",`${v}, ${mt} ${j}`),lab=Gs.map(x=>gl(x.g));
  s.addChart(pp.ChartType.bar,NLG.map((n,i)=>({name:n,labels:lab,values:Gs.map(x=>p0(x.a.niv[i]))})),{x:.5,y:1.5,w:12.3,h:5.3,...ax,barDir:"bar",barGrouping:"percentStacked",chartColors:NIVC,showLegend:true,legendPos:"b",showValue:true,dataLabelFormatCode:'0"%"',dataLabelFontSize:11,dataLabelColor:"FFFFFF",valAxisHidden:true,catAxisOrientation:"maxMin",barGapWidthPct:40});
  s.addNotes("Welke groepen hebben veel leerlingen op niveau IV en V? Wat betekent dat voor de instructie en de groepering?")}
 // 8. groei midden naar eind
 if(m=="Eind"){const R=LG.map(g=>({g,md:agg({j,m:"Midden",v,g}).vs,ed:agg({j,m:"Eind",v,g}).vs}));if(R.some(x=>isN(x.md)&&isN(x.ed))){
  const s=slide("Groei van midden naar eind",`${v}, ${j} · dezelfde leerlingen, groep 3 t/m 7`),lab=R.map(x=>"Gr "+x.g);
  s.addChart(pp.ChartType.bar,[{name:"Midden",labels:lab,values:R.map(x=>r1(x.md))},{name:"Eind",labels:lab,values:R.map(x=>r1(x.ed))}],{x:.5,y:1.5,w:8.2,h:5.3,...ax,barGrouping:"clustered",chartColors:[PX.o,PX.d],showLegend:true,legendPos:"b",showValue:true,dataLabelFormatCode:"0",dataLabelFontSize:11,valAxisMinVal:0,barGapWidthPct:50});
  const gr=R.map(x=>({g:x.g,d:dif(x.ed,x.md),nd:dif(nVS(v,"Eind",x.g),nVS(v,"Midden",x.g))}));
  s.addTable([[cell("Groep",{b:1,c:"FFFFFF",f:PX.d,a:"left"}),cell("Groei",{b:1,c:"FFFFFF",f:PX.d}),cell("Verwacht",{b:1,c:"FFFFFF",f:PX.d})],...gr.map(x=>{const t=isN(x.d)&&isN(x.nd)?(x.d>=x.nd-1e-9?"ok":"no"):"";return[cell("Groep "+x.g,{a:"left"}),cell(sg(x.d)+mk(t),tc(t)),cell(isN(x.nd)?sg(x.nd):"–")]})],{x:9,y:1.7,w:3.8,colW:[1.4,1.3,1.1],rowH:.45,border:{type:"solid",color:PX.line,pt:.75}});
  s.addText("Verwacht = verschil tussen de eind- en middennorm van de groep.",{x:9,y:5,w:3.8,h:.8,fontSize:11,color:PX.mut,fontFace:FONT});
  s.addNotes("Hier zie je wat het onderwijs in de tweede helft van het jaar heeft opgeleverd, bij dezelfde leerlingen.")}}
 }
 // dwarsdoorsnede: per leerjaar met parallelgroepen de groepen naast elkaar, door de jaren (max. 5)
 if(DG.length){for(const g of DG){const mm=gm(g),Y=W.filter(y=>npar(y,g)>1&&subsOf(y,mm,v,g).some(r=>!leegR(r)));if(!Y.length)continue;
  const L=[...new Set(Y.flatMap(y=>subsOf(y,mm,v,g).filter(r=>!leegR(r)).map(r=>r[14])))].sort(),cel=(y,l)=>{const r=subsOf(y,mm,v,g).find(r=>r[14]==l&&!leegR(r));return r?aggR([r]):null};
  const nvg=nVS(v,mm,g),lastJ=Y.at(-1),wat=g==8?"begintoets (B8)":mt,s=slide(`Dwarsdoorsnede groep ${g}`,`${v}, ${wat} · ${Y.length>1?Y[0]+" t/m "+lastJ:lastJ} · elke groep heeft andere leerlingen`);
  const kl=PKL.map(c=>c.slice(1));
  if(Y.length==1){s.addChart([{type:pp.ChartType.bar,data:[{name:"Gem. vaardigheidsscore",labels:L.map(l=>pname(g,l)),values:L.map(l=>r1(cel(lastJ,l)?.vs))}],options:{chartColors:[PX.t],barGapWidthPct:60,showValue:true,dataLabelFormatCode:"0.0",dataLabelFontSize:13,dataLabelColor:PX.ink,dataLabelPosition:"outEnd"}},
    ...(nvg?[{type:pp.ChartType.line,data:[{name:"Norm "+f1(nvg).replace(",0",""),labels:L.map(l=>pname(g,l)),values:L.map(()=>nvg)}],options:{chartColors:[PX.o],lineSize:2,lineDash:"dash",lineDataSymbol:"none"}}]:[])],{x:.5,y:1.5,w:7.6,h:5.3,...ax,showLegend:true,legendPos:"b",valAxisMinVal:0,valAxisLabelFormatCode:"0"})}
  else{const data=L.map((l,i)=>({type:pp.ChartType.line,data:[{name:pname(g,l),labels:Y,values:Y.map(y=>r1(cel(y,l)?.vs))}],options:{chartColors:[kl[i%kl.length]],lineSize:3,lineDataSymbol:"circle",lineDataSymbolSize:9,showValue:true,dataLabelFormatCode:"0.0",dataLabelPosition:"t",dataLabelFontSize:11}}));
   if(nvg)data.push({type:pp.ChartType.line,data:[{name:"Norm "+f1(nvg).replace(",0",""),labels:Y,values:Y.map(()=>nvg)}],options:{chartColors:[PX.mut],lineSize:2,lineDash:"dash",lineDataSymbol:"none"}});
   const vals=Y.flatMap(y=>L.map(l=>cel(y,l)?.vs)).filter(isN).concat(nvg?[nvg]:[]);
   s.addChart(data,{x:.5,y:1.5,w:7.6,h:5.3,...ax,showLegend:true,legendPos:"b",valAxisMinVal:Math.floor(Math.min(...vals)/5)*5-5,valAxisMaxVal:Math.ceil(Math.max(...vals)/5)*5+5,valAxisLabelFormatCode:"0"})}
  const hd=["Groep","Lln","Gem. VS",...(z0?[`Niv. ${lR(z0)}`]:[])].map(t=>cell(t,{b:1,c:"FFFFFF",f:PX.d,a:"center"}));
  s.addTable([hd,...L.map(l=>{const a=cel(lastJ,l);if(!a)return[cell(pname(g,l),{a:"left"}),cell("–"),cell("–"),...(z0?[cell("–")]:[])];const t=tVS(a.vs,nvg);return[cell(pname(g,l),{a:"left"}),cell(a.n||"–"),cell(f1(a.vs)+mk(t),tc(t)),...(z0?[cell(pc(xN(z0,a)))]:[])]})],{x:8.4,y:1.7,w:4.4,colW:z0?[1.6,.7,1.1,1]:[2.1,.9,1.4],rowH:.45,border:{type:"solid",color:PX.line,pt:.75}});
  s.addText(`Cijfers van ${lastJ}${nvg?", norm "+f1(nvg).replace(",0",""):""}. Kijk ook naar het aantal leerlingen en de verdeling over de niveaus.`,{x:8.4,y:5.6,w:4.4,h:1,fontSize:11,color:PX.mut,fontFace:FONT,valign:"top"});
  s.addNotes("Verschillen tussen parallelgroepen: ligt het aan de aanpak, de groepssamenstelling of de leerkracht? Wat kunnen de groepen van elkaar leren?")}}
 // 9. referentieniveaus
 if(o.ref&&hasRef){const g3=GR.filter(g=>g>=REFV),R=g3.map(g=>({g,r:agg({j,m:gm(g),v,g}).ref})),hoog=v===VAK[1]?"1S":"2F",D1=g=>S.i.sig[v][g][0]||null,D2=g=>S.i.sig[v][g][1]||null;
  if(R.some(x=>x.r.n)){const s=slide("Referentieniveaus groep 6, 7 en 8",`${v}, ${mt} ${j} · groep 8: begintoets (B8)`),lab=R.map(x=>gl(x.g));
   s.addChart(pp.ChartType.bar,[{name:hoog,labels:lab,values:R.map(x=>p0(x.r.p2))},{name:"1F",labels:lab,values:R.map(x=>x.r.n?p0(x.r.b/x.r.n):null)},{name:"Nog niet 1F",labels:lab,values:R.map(x=>p0(x.r.pa))}],{x:.5,y:1.5,w:7.4,h:4.6,...ax,barDir:"bar",barGrouping:"percentStacked",chartColors:[PX.d,PX.l,PX.o],showLegend:true,legendPos:"b",showValue:true,dataLabelFormatCode:'0"%"',dataLabelFontSize:12,valAxisHidden:true,catAxisOrientation:"maxMin",barGapWidthPct:40});
   const H=cell;s.addTable([[H("Groep",{b:1,c:"FFFFFF",f:PX.d,a:"left"}),H("1F of hoger",{b:1,c:"FFFFFF",f:PX.d}),H("Doel",{b:1,c:"FFFFFF",f:PX.d}),H(hoog,{b:1,c:"FFFFFF",f:PX.d}),H("Doel",{b:1,c:"FFFFFF",f:PX.d})],...R.map(({g,r})=>{const t1=tP(r.p1,D1(g)),t2=tP(r.p2,D2(g));return[H(gl(g),{a:"left"}),H(pc(r.p1)+mk(t1),tc(t1)),H(pc(D1(g))),H(pc(r.p2)+mk(t2),tc(t2)),H(pc(D2(g)))]})],{x:8.2,y:1.7,w:4.6,colW:[1.4,1,.7,.8,.7],rowH:.45,border:{type:"solid",color:PX.line,pt:.75}});
   s.addText("Doel: streefwaarde voor groep 6 en 7, signaalwaarde voor groep 8. De inspectie kijkt naar de doorstroomtoets; de B8 geeft een eerste indruk.",{x:8.2,y:4,w:4.6,h:1.4,fontSize:11,color:PX.mut,fontFace:FONT});
   const Wr=W,Hr=Wr.map(y=>g3.map(g=>agg({j:y,m:gm(g),v,g}).ref));
   s.addNotes(`Door de jaren (${hoog}): `+g3.map((g,i)=>`groep ${g}: ${Hr.map(r=>pc(r[i].p2)).join(", ")}`).join("; ")+".")}}
 // 10. per groep door de jaren (hoort bij het hoofdstuk groepen)
 if(o.groepen)for(const g of GR){const mm=gm(g),L=W.map(y=>({y,a:agg({j:y,m:mm,v,g})}));if(!L.some(x=>isN(x.a.vs)))continue;const nvg=nVS(v,mm,g),cur=L.at(-1).a,t=tVS(cur.vs,nvg),okj=L.filter(x=>tVS(x.a.vs,nvg)=="ok").length,tt=L.filter(x=>tVS(x.a.vs,nvg)).length;
  const s=slide(`${gl(g)} door de jaren`,`${v}, ${g==8?"begintoets (B8)":mt} · elk jaar andere leerlingen`);
  const data=[{type:pp.ChartType.line,data:[{name:gl(g),labels:W,values:L.map(x=>r1(x.a.vs))}],options:{chartColors:[g==8||m=="Midden"?PX.o:PX.d],lineSize:4,lineDataSymbol:"circle",lineDataSymbolSize:10,showValue:true,dataLabelFormatCode:"0.0",dataLabelPosition:"t",dataLabelFontSize:13}}];
  if(nvg)data.push({type:pp.ChartType.line,data:[{name:"Norm "+nvg,labels:W,values:W.map(()=>nvg)}],options:{chartColors:[PX.mut],lineSize:2,lineDash:"dash",lineDataSymbol:"none"}});
  const vals=L.map(x=>x.a.vs).filter(isN).concat(nvg?[nvg]:[]);
  s.addChart(data,{x:.5,y:1.5,w:8.6,h:5.3,...ax,showLegend:true,legendPos:"b",valAxisMinVal:Math.floor(Math.min(...vals)/5)*5-5,valAxisMaxVal:Math.ceil(Math.max(...vals)/5)*5+5,valAxisLabelFormatCode:"0"});
  tile(s,9.4,1.6,3.4,`${gl(g)}, ${j}`,f1(cur.vs),nvg?`norm ${nvg}`:"geen norm",t);
  tile(s,9.4,3.7,3.4,"Norm gehaald",tt?`${okj} van ${tt}`:"–","schooljaren","");
  s.addText(z0?`Niveau ${lR(z0)}: ${pc(xN(z0,cur))}`:"",{x:9.4,y:5.8,w:3.4,h:.5,fontSize:14,color:PX.ink,fontFace:FONT})}
 }
 // 11. bespreekvragen
 if(o.vragen){sepV();let n=0;
  for(const r of sbQuestions()){const s=slide(r.h,r.hv),fs=r.q.length>4?18:20,T=[];
   r.q.forEach((x,i)=>{const last=i==r.q.length-1;n++;T.push({text:`${n}. ${x.q}`,options:{breakLine:!!x.h||!last,paraSpaceAfter:x.h?2:12}});
    if(x.h)T.push({text:x.h,options:{fontSize:fs-5,color:PX.mut,breakLine:!last,paraSpaceAfter:12}})});
   s.addText(T,{x:.7,y:1.6,w:11.8,h:5,fontSize:fs,color:PX.ink,fontFace:FONT,valign:"top"})}}
 return pp};
const PPT_DEF={school:true,groepen:true,dwars:true,ref:true,vragen:true};
// vakken in de PowerPoint: P.vakken (in de volgorde van VAK); oude instellingen met één vak (P.vak) geven alle vakken,
// want de PowerPoint is nu een schoolbespreking over alle vakken
function pptVakken(P){const L=Array.isArray(P&&P.vakken)?VAK.filter(v=>P.vakken.includes(v)):[];return L.length?L:[...VAK]}
// P = {vakken, met, jaar, o:{school,groepen,dwars,ref,vragen}}; zonder P: alle vakken en de huidige meting en het huidige schooljaar
async function exportPptx(btn,P){const old=btn.textContent;btn.disabled=true;btn.textContent="PowerPoint wordt gemaakt…";
 P={met:S.k.met,jaar:S.k.jaar,o:{...PPT_DEF},...(P||{})};P.vakken=pptVakken(P);delete P.vak;
 try{const pp=await makePptx(P),data=await pp.write({outputType:"blob"});logEv("teambespreking-pptx",{s:P,sum:pptSom(P)});const filename=`Groepskompas_schoolbespreking_${P.jaar}_${gem(P.met)}meting.pptx`.replace(/[()]/g,"").replace(/ /g,"_");
  if(!dlReady){const a=document.createElement("a");a.href=URL.createObjectURL(data);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)}
  else{if(dl===undefined)await dlReady;if(!dl)throw new Error("Opslaan kan niet in deze weergave.");await dl.save({filename,data})}}
 catch(e){alert("De PowerPoint is niet gemaakt: "+e.message)}finally{btn.disabled=false;btn.textContent=old}}
window.__t.makePptx=makePptx;

// ---------- niet meegetelde leerlingen (bv. doublures of korter dan een jaar in Nederland) ----------
// r[4] is het aantal leerlingen IN DE ANALYSE (daar rekenen alle analyses mee). Leerlingen in de groep = r[4] + niet in de analyse.
// S.x bewaart het aantal niet meegetelde leerlingen per "jaar|meting|vak|groep|letter" ('' = het hele leerjaar).
const xk=r=>[r[0],r[1],r[2],r[3],r[14]||""].join("|");
const xOf=r=>(S.x&&S.x[xk(r)])||0;
const xSet=(r,n)=>{S.x=S.x||{};const k=xk(r);if(n>0)S.x[k]=n;else delete S.x[k]};
const tOf=r=>isN(r[4])?r[4]+xOf(r):null;
// het niet meegetelde aantal van een leerjaar met meerdere groepen = som van de groepen
function xSum(j,m,v,g){const R=subsOf(j,m,v,g);if(!R.length)return;const d=S.d.find(r=>r[0]==j&&r[1]==m&&r[2]==v&&r[3]==g);if(d)xSet(d,R.reduce((t,r)=>t+xOf(r),0))}
// verschil-tekst voor de controle
const xNoem=(r)=>{const x=xOf(r);return x?`${r[4]} in de analyse (${tOf(r)} in de groep, ${x} niet in de analyse)`:`${r[4]} in de groep`};
// cellen "Getoetst" en "Niet meegeteld" voor een invoerrij; kind "d" = leerjaar, "p" = groep binnen een leerjaar
function xCells(kind,i,r,lab){const x=xOf(r),ed=CAN_EDIT?"":" disabled";
 return`<td>${inp(`${kind=="d"?"i":"p"}-${i}-4`,tOf(r),`${lab}, leerlingen in de groep`,`data-gt="${kind}:${i}"${ed}`)}</td><td>${inp(`x-${kind}-${i}`,x||null,`${lab}, niet in de analyse`,`data-xx="${kind}:${i}" class="xin"${ed}`)}<span class="xa" id="xa-${kind}-${i}">${xA(r)}</span></td>`}
function xA(r){return isN(r[4])&&xOf(r)?r[4]+" in de analyse":""}
const HX=["Leerlingen in de groep","Niet in de analyse",...HI.slice(1)];
const xUitleg=`<p class="note"><b>Leerlingen in de groep:</b> alle leerlingen van de groep die de toets maakten. <b>Niet in de analyse:</b> leerlingen die je niet meeneemt, bijvoorbeeld doublures of leerlingen die korter dan een jaar in Nederland wonen. Groepskompas rekent zelf uit hoeveel leerlingen in de analyse zitten; vul bij de niveaus I t/m V, de vaardigheidsscore en de referentieniveaus alleen hun resultaten in.</p>`;
// kort zinnetje voor overzichten: "24 getoetst, 2 niet meegeteld" (alleen als er niet meegetelde leerlingen zijn)
function xTekst(j,m,v,gs){let t=0,n=0;for(const g of gs){const d=S.d.find(r=>r[0]==j&&r[1]==m&&r[2]==v&&r[3]==g);if(!d||!isN(d[4]))continue;const x=xOf(d);t+=d[4]+x;n+=x}return n?`${t} in de groep, ${n} niet in de analyse`:""}
function xDiff(){const a=S.x||{},b=(last&&last.xo)||{},out=[];for(const k of new Set([...Object.keys(a),...Object.keys(b)])){if((a[k]||0)===(b[k]||0))continue;const p=k.split("|");out.push([p[0],p[1],p[2],+p[3],p[4]||"",a[k]||0])}return out}
function xRefresh(kind,i){const r=kind=="d"?S.d[i]:S.p[i];if(!r)return;const xe=$(`xa-${kind}-${i}`);if(xe)xe.textContent=xA(r);const k=ctrl(r),o=$(kind=="d"?"c-"+i:"cp-"+i),f=$(kind=="d"?"f-"+i:"fp-"+i);if(o){o.className="tag "+k[0];o.textContent=k[1]}if(f){f.hidden=!k[2];f.firstChild.textContent=k[2]||""}
 if(kind=="p"){sumUp(r[0],r[1],r[2],r[3]);xSum(r[0],r[1],r[2],r[3]);const di=S.d.findIndex(d=>d[0]==r[0]&&d[1]==r[1]&&d[2]==r[2]&&d[3]==r[3]);if(di>-1){const d=S.d[di];for(let q=4;q<14;q++){const c=$(`t-${di}-${q}`);if(c)c.textContent=fv(q==4?tOf(d):d[q],q)}const cx=$("tx-"+di);if(cx)cx.textContent=xOf(d)||"–";const kt=ctrl(d),ot=$("c-"+di);if(ot){ot.className="tag "+kt[0];ot.textContent=kt[1]}}}}
$("m").addEventListener("input",e=>{const t=e.target,D=t.dataset;if((D.gt==null&&D.xx==null)||!CAN_EDIT)return;
 const[kind,si]=(D.gt||D.xx).split(":"),i=+si,r=kind=="d"?S.d[i]:S.p[i];if(!r)return;const n=num(t.value);
 let bad=n===undefined||(n!=null&&(!Number.isInteger(n)||n<0||n>999));const x=xOf(r),T=tOf(r);
 if(!bad&&D.gt!=null){if(n!=null&&n<x)bad=true;else r[4]=n==null?null:n-x}
 else if(!bad){const nx=n||0;if(T!=null&&nx>T)bad=true;else{xSet(r,nx);if(T!=null)r[4]=T-nx}}
 t.setAttribute("aria-invalid",bad);t.style.borderColor=bad?"var(--no)":"";t.title=bad?(D.gt!=null?"Het aantal leerlingen in de groep kan niet kleiner zijn dan het aantal dat niet in de analyse zit.":"Er kunnen niet meer leerlingen buiten de analyse vallen dan er in de groep zitten."):"";if(bad)return;
 xRefresh(kind,i);save()});

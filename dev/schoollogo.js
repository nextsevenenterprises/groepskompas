// ---------- schoollogo: upload door de directie, naast de schoolnaam in app, PDF's en PowerPoint ----------
let SLOGO=null; // {d: data-URL, r: breedte/hoogte}
function setSLogo(d){SLOGO=null;const im=document.getElementById("slogo");if(im)im.remove();if(!d)return;const i=new Image();i.onload=()=>{SLOGO={d,r:i.naturalWidth/i.naturalHeight||1};
 const b=document.querySelector("header .brand span");if(b&&!document.getElementById("slogo")){const x=document.createElement("img");x.id="slogo";x.alt="Logo van de school";x.src=d;b.prepend(x)}
 if(document.getElementById("slp"))show()};i.src=d}
function schoolLogo(g,xr,y,h){if(!SLOGO||!g.img)return;const w=Math.min(h*SLOGO.r,h*3);g.img(SLOGO.d,xr-w,y+(h-w/SLOGO.r)/2,w,w/SLOGO.r)}
function logoBlock(){return`<div class="slb" id="slp"><h3>Logo van de school</h3><p class="note">Komt naast de schoolnaam in de app, de PDF-rapporten, de groepsanalyses en de PowerPoint. Het logo van Groepskompas blijft daarnaast staan. PNG of JPG.</p>
<div class="slrow">${SLOGO?`<img src="${SLOGO.d}" alt="Huidig logo van de school" class="slprev">`:`<span class="slleeg">Nog geen logo</span>`}
${IS_ADMIN?`<label class="btn" for="sl-file">${SLOGO?"Ander logo kiezen":"Logo uploaden"}</label><input type="file" id="sl-file" accept="image/png,image/jpeg" class="vh">${SLOGO?`<button class="btn" id="sl-del">Logo verwijderen</button>`:""}`:`<span class="note">Alleen de directie kan het logo wijzigen.</span>`}
<span id="sl-out" class="out" aria-live="polite"></span></div></div>`}
{const _hs=huisstijl;huisstijl=function(){const h=_hs(),i=h.lastIndexOf("</section>");return i<0?h+logoBlock():h.slice(0,i)+logoBlock()+h.slice(i)}}
// verkleinen in de browser (max 400 px), daarna controleert de server het nog eens
function slShrink(file){return new Promise((ok,no)=>{if(!/^image\/(png|jpeg)$/.test(file.type))return no(new Error("Kies een PNG- of JPG-bestand."));if(file.size>8e6)return no(new Error("Dit bestand is te groot (meer dan 8 MB)."));
 const u=URL.createObjectURL(file),i=new Image();i.onload=()=>{URL.revokeObjectURL(u);const s=Math.min(1,400/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(i.naturalWidth*s));c.height=Math.max(1,Math.round(i.naturalHeight*s));
  const x=c.getContext("2d");if(file.type=="image/jpeg"){x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height)}x.drawImage(i,0,0,c.width,c.height);let d=c.toDataURL(file.type=="image/png"?"image/png":"image/jpeg",.9);
  if(d.length>400000)d=c.toDataURL("image/jpeg",.82);if(d.length>400000)return no(new Error("Het logo is na verkleinen nog te groot. Probeer een eenvoudiger afbeelding."));ok(d)};
 i.onerror=()=>{URL.revokeObjectURL(u);no(new Error("Dit bestand kan niet worden gelezen als afbeelding."))};i.src=u})}
document.addEventListener("change",async e=>{if(e.target.id!="sl-file")return;const f=e.target.files[0],o=$("sl-out");if(!f)return;o.className="out";o.textContent="Bezig…";
 try{const d=await slShrink(f);const r=await api("logo_save",{data:d});setSLogo(r.logo)}catch(err){o.className="out no";o.textContent=err.message}});
document.addEventListener("click",async e=>{if(e.target.id!="sl-del")return;if(!confirm("Het logo van de school verwijderen?"))return;try{await api("logo_delete",{});setSLogo(null);show()}catch(err){$("sl-out").className="out no";$("sl-out").textContent=err.message}});

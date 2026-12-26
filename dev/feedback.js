// ---------- feedback: knop in de voettekst, venster met een kort formulier ----------
function fbOpen(){if(document.getElementById("fb"))return;const d=document.createElement("div");d.id="fb";d.className="fbwrap";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-labelledby","fb-h");
 d.innerHTML=`<div class="fbbox"><h2 id="fb-h">Feedback geven</h2><p>Mis je iets, werkt iets niet of heb je een vraag? We lezen alles en gebruiken het om Groepskompas beter te maken.</p>
<div class="fbkind" role="radiogroup" aria-label="Soort feedback">${[["idee","Idee"],["probleem","Iets werkt niet"],["vraag","Vraag"]].map(([k,l],i)=>`<label><input type="radio" name="fbk" value="${k}"${i==0?" checked":""}> ${l}</label>`).join("")}</div>
<label for="fb-msg" class="fbl">Je feedback</label><textarea id="fb-msg" rows="6" maxlength="2000" placeholder="Bijvoorbeeld: ik zou graag ook ... willen zien"></textarea>
<p class="note">Zet hier geen namen of andere gegevens van leerlingen in.</p>
<label class="check"><input type="checkbox" id="fb-ok" checked> Jullie mogen contact met mij opnemen over deze feedback (${esc(ME.email)})</label>
<p class="fbact"><button class="btn p" id="fb-send">Versturen</button> <button class="btn" id="fb-close">Annuleren</button> <span id="fb-out" class="out" aria-live="polite"></span></p></div>`;
 document.body.append(d);$("fb-msg").focus()}
function fbClose(){document.getElementById("fb")?.remove();document.getElementById("fb-open")?.focus()}
document.addEventListener("click",async e=>{const t=e.target;
 if(t.closest("#fb-open"))return fbOpen();
 if(t.id=="fb-close"||t.id=="fb")return fbClose();
 if(t.id=="fb-send"){const msg=$("fb-msg").value.trim(),kind=document.querySelector('input[name="fbk"]:checked')?.value,o=$("fb-out");
  if(msg.length<3){o.className="out no";o.textContent="Schrijf je feedback in het tekstvak.";return}
  t.disabled=true;try{await api("feedback",{kind,message:msg,contact:$("fb-ok").checked,page:tab});
   document.querySelector("#fb .fbbox").innerHTML=`<h2 id="fb-h">Dank je wel!</h2><p>Je feedback is verstuurd. We nemen het mee in de volgende verbeteringen.</p><p><button class="btn p" id="fb-close">Sluiten</button></p>`;document.getElementById("fb-close").focus()}
  catch(err){t.disabled=false;o.className="out no";o.textContent=err.message}}});
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&document.getElementById("fb"))fbClose()});

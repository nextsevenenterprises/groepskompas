# Bouwt de online versie (assets/app.js, assets/app.css, inc/app.html) uit de prototype-bron app/src.html.
import json, re, pathlib
R = pathlib.Path('/home/claude')
src = (R / 'app/src.html').read_text()
out = R / 'online/jetamania'
demo = json.loads((R / 'data.json').read_text())

css = '\n'.join(re.findall(r'<style>(.*?)</style>', src, re.S))
fonts = ''.join(f'@font-face{{font-family:"Fira Sans";font-weight:{w};font-display:swap;src:url(fonts/fira-sans-latin-{w}-normal.woff2) format("woff2")}}\n' for w in (400, 600, 700))
css = fonts + css + '''
.user{margin-left:auto;display:flex;gap:10px;align-items:center;font-size:14px;text-align:right}.user b{display:block;font-size:15px}
.user form{margin:0}.user button{min-height:40px;padding:6px 14px;border-radius:8px;border:2px solid #fff;background:transparent;color:#fff;font-weight:600}
#st{font-size:13px;opacity:.9;min-height:1em}#st.bad{background:#a32a1e;color:#fff;padding:2px 8px;border-radius:5px;opacity:1}
.panel{background:var(--soft);border-radius:10px;padding:16px;display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}
.panel label{font-size:14px;font-weight:600;display:block}.panel input,.panel select{display:block;width:100%;max-width:420px;min-height:44px;margin-top:3px;padding:6px 10px;border:2px solid var(--line);border-radius:8px;background:var(--bg);font-size:16px;font-weight:400}
.panel .row{display:flex;flex-wrap:wrap;gap:12px;align-items:end}.panel .row label{flex:1 1 220px}
.btn.danger{border-color:var(--no);color:var(--no)}.btn.sm{min-height:40px;padding:5px 12px;font-size:14px}
td select{min-height:40px;border:1px solid var(--mut);border-radius:6px;background:var(--bg);font-size:15px;padding:4px}
.gate{max-width:720px;display:grid;gap:14px}.gate ul{margin:0;padding-left:20px}.gate li{margin-bottom:6px}
.check{display:flex;gap:10px;align-items:flex-start}.check input{width:22px;height:22px;flex:none;margin-top:2px}
.out{font-weight:600}.out.ok{color:var(--ok)}.out.no{color:var(--no)}
input.copy{width:100%;max-width:640px}
@media(max-width:600px){.user span{display:none}}
'''
(out / 'assets/app.css').write_text(css)

js = re.findall(r'<script>\n(\{\n// ---------- gegevens.*?)</script>', src, re.S)[0]
n_repl = 0
def r(a, b, cnt=1):
    global js, n_repl
    assert js.count(a) == cnt, (a[:90], js.count(a))
    js = js.replace(a, b); n_repl += 1
def rre(pat, b):
    global js
    js, k = re.subn(pat, lambda m: b, js, flags=re.S); assert k == 1, pat

r('const DATA=/*DATA*/;', 'const DEMO=' + json.dumps(demo, separators=(',', ':')) + ''';
// online: wie is ingelogd en wat mag die persoon (de server controleert dit ook bij elke actie)
const BOOT=JSON.parse(document.getElementById("boot").textContent),ME=BOOT.user,CAN_EDIT=ME.role!="leerkracht",IS_ADMIN=ME.role=="beheerder";''')
r('const JAREN=["2020-2021","2021-2022","2022-2023","2023-2024","2024-2025","2025-2026"],', '''// de laatste zes schooljaren; een nieuw schooljaar begint op 1 augustus
const NU=new Date(),CY=NU.getMonth()>=7?NU.getFullYear():NU.getFullYear()-1;
const JAREN=Array.from({length:6},(_,i)=>`${CY-5+i}-${CY-4+i}`),''')
r('const COH=Array.from({length:11},(_,i)=>2021+i);', 'const COH=Array.from({length:11},(_,i)=>CY-4+i);')
r('const INST={school:"Jetamania",', 'const INST={school:BOOT.school.name,')
r('const KEY="jetamania-cito-1",', 'const KEY="jetamania-keuzes-"+ME.id,')
r('const fresh=()=>({d:clone(DATA),i:clone(INST),k:{vak:VAK[1],met:"Eind",jaar:"2025-2026",gr:6,coh:2026,nj:5}});',
  '''const leeg=()=>JAREN.flatMap(j=>MET.flatMap(m=>VAK.flatMap(v=>GR.map(g=>[j,m,v,g,null,null,null,null,null,null,null,null,null,null]))));
const fresh=()=>({d:leeg(),i:clone(INST),k:{vak:VAK[1],met:"Eind",jaar:JAREN.at(-1),gr:6,coh:CY+1,nj:5}});''')
rre(r'// eerder bewaarde instellingen kenden.*?const save=\(\)=>\{try\{localStorage\.setItem\(KEY,JSON\.stringify\(S\)\)\}catch\{\}\};',
  '''// normen van de server aanvullen tot de vorm die de app verwacht
const mig=i=>{const b=clone(INST);if(!i||typeof i!="object")return b;b.nn=Array.isArray(i.nn)?i.nn:b.nn;for(const q in b.vs)if(Array.isArray(i.vs?.[q]))b.vs[q]=Array.from({length:7},(_,n)=>i.vs[q][n]??null);for(const v in b.sig)for(const g of[6,7,8])if(Array.isArray(i.sig?.[v]?.[g]))b.sig[v][g]=i.sig[v][g];return b};
let S=fresh(),LOADED=false,GATE=null,SCHOOL={},TEAM=null,LOG=null,pending=false,syncT=null,last={rows:{},i:""};
try{const k=JSON.parse(localStorage.getItem(KEY));if(k&&typeof k=="object")Object.assign(S.k,k)}catch{}
if(!JAREN.includes(S.k.jaar))S.k.jaar=JAREN.at(-1);if(!COH.includes(S.k.coh))S.k.coh=CY+1;
const rkey=r=>r.slice(0,4).join("|"),snap=()=>{last={rows:Object.fromEntries(S.d.map(r=>[rkey(r),JSON.stringify(r)])),i:JSON.stringify(S.i)}};
// keuzes (vak, jaar, ...) blijven in deze browser; resultaten en normen gaan naar de server
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S.k))}catch{}if(CAN_EDIT&&LOADED&&!GATE){pending=true;setSt("Wijzigingen worden opgeslagen…");clearTimeout(syncT);syncT=setTimeout(push,700)}};
async function api(a,body){const r=await fetch("api.php?a="+a,{method:body?"POST":"GET",headers:body?{"Content-Type":"application/json","X-CSRF":BOOT.csrf}:{},body:body?JSON.stringify(body):undefined,credentials:"same-origin"});let d={};try{d=await r.json()}catch{}if(r.status==401){location.href="login.php";throw new Error("Je bent uitgelogd.")}if(!r.ok)throw new Error(d.error||"Er ging iets mis. Probeer het opnieuw.");return d}
const setSt=(t,bad)=>{const e=document.getElementById("st");if(e){e.textContent=t;e.className=bad?"bad":""}};
async function push(){const rows=S.d.filter(r=>last.rows[rkey(r)]!==JSON.stringify(r)),i=JSON.stringify(S.i),body={rows};if(i!==last.i)body.settings=S.i;if(!rows.length&&!body.settings){pending=false;setSt("Alles is opgeslagen");return}
 try{await api("save",body);rows.forEach(r=>last.rows[rkey(r)]=JSON.stringify(r));if(body.settings)last.i=i;pending=false;setSt("Alles is opgeslagen")}catch(e){setSt("Niet opgeslagen: "+e.message,1);clearTimeout(syncT);syncT=setTimeout(push,15000)}}
addEventListener("beforeunload",e=>{if(pending){push();e.preventDefault();e.returnValue=""}});''')
# tabbladen per rol
r('const TABS=[["start","Start"],["school","School"],["groep","Groep door de jaren"],["cohort","Cohort"],["ref","Referentieniveaus"],["invoer","Invoer"],["instellingen","Instellingen"]];',
  'const TABS=[["start","Start"],["school","School"],["groep","Groep door de jaren"],["cohort","Cohort"],["ref","Referentieniveaus"],["invoer","Invoer"],["instellingen","Instellingen"]].filter(t=>CAN_EDIT||!["invoer","instellingen"].includes(t[0])).concat(IS_ADMIN?[["team","Team"]]:[],[["account","Account en privacy"]]);')
# invoer: voorbeeldgegevens laden of alles wissen
r('<div class="acts"><button class="btn" id="reset">Voorbeeldgegevens terugzetten</button></div>', '<div class="acts"><button class="btn" id="reset">Voorbeeldgegevens laden</button><button class="btn danger" id="wipe">Alle resultaten wissen</button></div>')
r('<p class="lead">Vul per groep de aantallen en de gemiddelde vaardigheidsscore in. De analyses rekenen direct mee.</p>', '<p class="lead">Vul per groep de aantallen en de gemiddelde vaardigheidsscore in. Alles wordt automatisch opgeslagen. Vul alleen groepsgegevens in, nooit namen of andere gegevens van leerlingen.</p>')
r('''if(b.id=="reset"||b.id=="reseti"){if(!b.dataset.sure){b.dataset.sure=1;b.textContent="Zeker weten? Klik nogmaals";return}const f=fresh();b.id=="reset"?S.d=f.d:S.i=f.i;save();show()}});''',
  '''if(b.id=="reset"||b.id=="reseti"||b.id=="wipe"){if(!b.dataset.sure){b.dataset.sure=1;b.textContent=b.id=="reset"?"Dit overschrijft alle resultaten. Klik nogmaals":"Zeker weten? Klik nogmaals";return}
  if(b.id=="reseti")S.i={...fresh().i,school:S.i.school};else{S.d=leeg();if(b.id=="reset"){const sh=CY-2026,ix=Object.fromEntries(S.d.map((r,i)=>[rkey(r),i]));for(const d of DEMO){const y=+d[0].slice(0,4)+sh,k=[`${y}-${y+1}`,...d.slice(1,4)].join("|");if(k in ix)S.d[ix[k]]=[...S.d[ix[k]].slice(0,4),...d.slice(4)]}S.k.jaar=JAREN.at(-2)}}save();show()}
 if(b.dataset.act)act(b,b.dataset.act)});''')
# geen schoolnaam bij de normen: die beheert de directie bij Account en privacy
rre(r'<section><h2>School</h2>.*?</section>\n', '')
r('<p class="lead">Dit zijn voorbeeldnormen. Pas ze aan naar de eigen schoolnormen; een leeg vak wordt niet getoetst.</p>', '<p class="lead">Een nieuwe school begint met voorbeeldnormen. Pas ze aan naar de eigen schoolnormen; een leeg vak wordt niet getoetst. Wijzigingen gelden voor iedereen van de school.</p>')
r('"Prototype met fictieve gegevens. Groen met vinkje: norm behaald. Rood met kruisje: norm niet behaald."', '"Groen met vinkje: norm behaald. Rood met kruisje: norm niet behaald. Gemaakt met Jetamania."')
# lege start
r('<p class="lead">${esc(S.i.school)}, ${gem(m)}meting ${j}. Gemiddelde vaardigheidsscore per vak en groep. Klik op een vakje voor de groep door de jaren.</p>',
  '<p class="lead">${esc(S.i.school)}, ${gem(m)}meting ${j}. Gemiddelde vaardigheidsscore per vak en groep. Klik op een vakje voor de groep door de jaren.${n?"":CAN_EDIT?" Vul eerst resultaten in bij Invoer, of laad daar voorbeeldgegevens om de app te verkennen.":" Er zijn voor dit schooljaar nog geen resultaten ingevuld."}</p>')
# schermen
r('function show(){$("nav").innerHTML=', 'function show(){if(!LOADED){$("m").innerHTML=`<p class="lead">Gegevens laden…</p>`;return}if(GATE){$("nav").innerHTML="";$("m").innerHTML=GATE();return}if(!TABS.some(t=>t[0]==tab))tab="start";$("nav").innerHTML=')
r('tab=="instellingen"?inst():analyse(tab);', 'tab=="instellingen"?inst():tab=="team"?team():tab=="account"?account():analyse(tab);')
r('const HASH={ref:"referentieniveaus",instellingen:"normen"}', 'const HASH={ref:"referentieniveaus",instellingen:"normen",account:"account"}')
r('$("m").addEventListener("input",e=>{const t=e.target,D=t.dataset;', '$("m").addEventListener("input",e=>{const t=e.target,D=t.dataset;if(!CAN_EDIT||t.closest(".panel"))return;')
r('const hot=window.claude?.hot;hot?.snapshot?.(()=>S);const boot=d=>{if(d?.d?.length===DATA.length)S=mig(d);show()};\nshow();hot?.ready?hot.ready(boot):0;', 'show();queueMicrotask(load);')
r('window.__t={M,models,S:()=>S,makePdf,fname,page};', 'window.__t={M,models,S:()=>S,makePdf,fname,page,push};\n' + (R / "online/jetamania/dev/online_views.js").read_text())
# ---------- naam en logo: Groepskompas ----------
import re as _re
js=_re.sub(r'function logo\(g,x,y,z\)\{.*?C\.o\)\}', lambda m: """function logo(g,x,y,z){const q=z/100,P=a=>a.map(p=>[x+p[0]*q,y+p[1]*q]);
 g.rect(x,y,z,z,"#ffffff",22*q);g.rect(x+4*q,y+4*q,92*q,92*q,C.t,19*q);
 const ring=[];for(let i=0;i<=96;i++){const t=2*Math.PI*i/96;ring.push([50+31*Math.cos(t),50+31*Math.sin(t)])}
 g.path(P(ring),"#ffffff",7*q);
 g.path(P([[50,50],[64,36]]),"#f9b872",11*q);g.path(P([[50,50],[38,62]]),"#ffffff",11*q);
 g.dot(x+50*q,y+50*q,5*q,C.t);g.dot(x+70*q,y+19*q,7*q,C.o)}""", js, count=1, flags=_re.S)
for a,b in [("Jetamania Cito-analyse","Groepskompas"),('"Cito-analyse"','"Groepsresultaten in één oogopslag"'),("Jetamania","Groepskompas"),("jetamania-keuzes-","groepskompas-keuzes-")]:
    js=js.replace(a,b)
assert "Jetamania" not in js and "Cito-analyse" not in js and "ring.push" in js
(out / 'assets/app.js').write_text(js)

body = re.findall(r'<body>(.*?)<script src=', src, re.S)[0]
body = re.sub(r'<style>.*?</style>', '', body, flags=re.S)
body = body.replace('<div class="brand"><b>Jetamania</b><span>Cito-analyse</span></div></div>',
  '<div class="brand"><b>Jetamania</b><span>{{SCHOOL}}</span></div><div class="user"><span><b>{{NAME}}</b>{{ROLE}}<br><i id="st"></i></span><form method="post" action="uitloggen.php"><input type="hidden" name="csrf" value="{{CSRF}}"><button>Uitloggen</button></form></div></div>')
body = body.replace('Prototype met fictieve gegevens. Voer hier geen echte leerlinggegevens in.', 'Vul alleen groepsgegevens in: geen namen of andere gegevens van leerlingen.')
assert '{{NAME}}' in body and 'groepsgegevens' in body
html = ('<!DOCTYPE html>\n<html lang="nl"><head><meta charset="utf-8"><title>Jetamania · {{SCHOOL}}</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">'
        '<link rel="icon" href="assets/logo.svg"><link rel="stylesheet" href="assets/app.css?v={{V}}"></head><body>' + body +
        '<script type="application/json" id="boot">{{BOOT}}</script><script src="assets/jspdf.umd.min.js"></script><script src="assets/app.js?v={{V}}"></script></body></html>\n')
html=html.replace('Jetamania','Groepskompas')
(out / 'inc/app.html').write_text(html)
print('vervangingen', n_repl, 'js', len(js), 'css', len(css))

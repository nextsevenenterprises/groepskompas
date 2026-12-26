# Bouwt de online versie (assets/app.js, assets/app.css, inc/app.html) uit de prototype-bron app/src.html.
import json, re, pathlib
R = pathlib.Path('/home/claude')
src = (R / 'app/src.html').read_text()
out = R / 'online/jetamania'
demo = [d if not (d[1]=='Eind' and d[3]==8) else d[:4]+[None]*10 for d in json.loads((R / 'data.json').read_text())]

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
.user em.sch{display:block;font-style:normal;font-weight:700;font-size:13px;letter-spacing:.02em;opacity:.9;margin-bottom:1px}.user small.rl,.user i#st{display:block}.user small.rl{font-size:13px}
@media(max-width:600px){.user small.rl,.user a.me,.user i#st{display:none}.user em.sch{font-size:13px;margin:0}}
.hs{display:flex;flex-wrap:wrap;gap:16px;align-items:end}.hs label{font-weight:600;font-size:14px;display:grid;gap:4px}.hs input[type=color]{width:72px;height:44px;border:2px solid var(--line);border-radius:8px;background:var(--bg);padding:2px}.sw{display:flex;height:44px;border-radius:8px;overflow:hidden;border:1px solid var(--line)}.sw span{width:40px}
.demo{background:#fff4e5;border:2px solid var(--or);border-radius:10px;padding:12px 16px;margin:0 0 20px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;color:#3d2a12}.demo p{margin:0;max-width:760px}
#versies td,#versies th{text-align:left}
@media(min-width:721px) and (max-width:980px){nav a{padding:11px 8px;font-size:14px}.tb.slot .tbl{padding:11px 8px!important;font-size:14px!important}}.kvrow{display:flex;flex-wrap:wrap;gap:2px 22px;align-items:center}.kvrow legend{width:100%}.kvrow .note{flex-basis:100%}.tb.slot .tbl{display:block;color:rgba(255,255,255,.6);padding:11px 14px;font-weight:600;font-size:15px;cursor:not-allowed;white-space:nowrap}.tb.slot .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}.gbrt{margin:0;font-size:16px;color:var(--ink,#16323a)}.gbrhv{margin:2px 0 6px;font-style:italic}.gbq{border:1px solid var(--line);border-radius:10px;padding:10px 14px;margin:10px 0;display:grid;gap:6px}.gbq label{display:grid;gap:3px;font-weight:600;font-size:14px}.gbq input{min-height:40px;padding:6px 10px;font:inherit;font-weight:400;border:2px solid var(--line);border-radius:8px}.gbth{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;align-items:center}.gbr{border-left:4px solid var(--line);padding:2px 0 8px 14px;margin:18px 0}.gbrh label{display:grid;gap:3px;font-weight:700;font-size:15px;flex:0 1 560px}.gbrh input{width:100%;min-height:42px;padding:6px 10px;font:inherit;font-weight:700;border:2px solid var(--line);border-radius:8px}.gbq button:disabled{opacity:.35}.gbrh{display:flex;flex-wrap:wrap;gap:8px;align-items:end}.gbh{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.gbb{margin-left:auto;display:flex;gap:4px;flex-wrap:wrap}.gbq label.gbtab{display:flex;align-items:center;gap:8px;font-weight:600}.gbq label.gbtab input{min-height:0;width:20px;height:20px}.gbtt{display:flex;gap:14px}.gbtt select{min-height:36px;font:inherit;border:2px solid var(--line);border-radius:8px;padding:2px 8px}#gbv [hidden]{display:none!important}.gbth .note{grid-column:1/-1}.btn.sm{min-height:32px;padding:2px 10px;font-size:13px}td .xa{display:block;font-size:11px;color:#5b6f6e;white-space:nowrap}@media(max-width:720px){.gbth{grid-template-columns:1fr 1fr}}
.lvs{display:flex;flex-wrap:wrap;gap:10px;margin:8px 0}.lvs .opt{display:flex;align-items:center;gap:8px;min-height:44px;padding:8px 14px;border:2px solid var(--line);border-radius:10px;font-weight:600;cursor:pointer}.lvs .opt.on{border-color:var(--teal);background:var(--soft)}.lvs input{width:18px;height:18px;accent-color:var(--teal)}
nav#nav{overflow:visible;flex-wrap:wrap;position:relative;z-index:30}.tb{position:relative;display:flex;align-items:stretch;flex:none}.tb>a{padding-right:6px!important}.tb>a[aria-current]{border-top-right-radius:0!important}.tbx{background:none;border:0;color:#fff;padding:0 10px 0 2px;min-height:44px;min-width:28px;font-size:14px;cursor:pointer;border-radius:0 8px 0 0}.tb>a[aria-current]+.tbx{background:var(--bg);color:var(--link)}.tbx:focus-visible,.dd button:focus-visible{outline:3px solid var(--or,#f28c28);outline-offset:-3px}
.dd{display:none;position:absolute;left:0;top:100%;min-width:260px;max-width:min(360px,92vw);background:#fff;border:1px solid var(--line);border-radius:0 10px 10px 10px;box-shadow:0 10px 28px rgba(0,0,0,.16);padding:6px;z-index:40}.tb:hover:not(.noh)>.dd,.tb.open>.dd{display:block}.dd button{display:block;width:100%;text-align:left;background:none;border:0;padding:10px 12px;min-height:44px;border-radius:7px;font:inherit;font-size:15px;color:var(--ink);cursor:pointer}.dd button:hover{background:var(--soft)}.dd button[aria-current]{font-weight:700;color:var(--link)}
.seg{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 18px}.seg a{padding:8px 14px;min-height:40px;display:inline-flex;align-items:center;border:2px solid var(--line);border-radius:999px;color:var(--ink);text-decoration:none;font-weight:600;font-size:15px}.seg a[aria-current]{border-color:var(--teal);background:var(--soft);color:var(--link)}.user a.me{color:inherit;text-decoration:none}.user a.me:hover b{text-decoration:underline}
@media(max-width:600px){.dd{left:auto;right:auto;min-width:230px}}
.pbox{margin:0 0 16px;border:1px solid var(--line);border-radius:10px;padding:10px 14px;background:var(--soft)}.pbox summary{cursor:pointer;min-height:28px;padding:4px 0}.pbox .note{margin:8px 0}.prow{display:flex;flex-wrap:wrap;gap:12px}.prow label{display:grid;gap:4px;font-weight:600;font-size:14px}.prow select{min-height:40px}
tr.sub td:first-child{padding-left:18px}tr.ptot td{background:var(--soft);font-weight:600}tr.ptot td .note{font-weight:400}
.appfoot{max-width:1200px;margin:32px auto 0;padding:16px 24px 28px;border-top:1px solid var(--line);font-size:14px;color:var(--muted,#4a5f5e);display:flex;gap:8px;align-items:center;flex-wrap:wrap}.appfoot .lnk{background:none;border:0;padding:6px 4px;min-height:36px;color:var(--teal);font:inherit;font-weight:600;text-decoration:underline;cursor:pointer}
#abo .abo-n .row{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:6px 0}#abo .abo-n label{font-weight:600}#abo input#abo-n{width:120px;min-height:44px;padding:6px 10px;font:inherit;border:2px solid var(--line);border-radius:8px}.abo-som{font-size:17px;margin:14px 0}#tip .copy{width:100%;min-height:44px;padding:8px 10px;font:inherit;border:2px solid var(--line);border-radius:8px;margin:4px 0 8px}
#slogo{height:22px;max-width:80px;object-fit:contain;background:#fff;border-radius:4px;padding:2px 3px;margin-right:6px;vertical-align:middle}.slb{margin-top:18px}.slrow{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.slprev{max-height:70px;max-width:200px;object-fit:contain;border:1px solid var(--line);border-radius:8px;padding:6px;background:#fff}.slleeg{display:inline-flex;align-items:center;justify-content:center;width:120px;height:60px;border:2px dashed var(--line);border-radius:8px;font-size:13px;color:var(--muted,#4a5f5e)}.vh{position:absolute;width:1px;height:1px;opacity:0;overflow:hidden}label.btn{cursor:pointer}
.segsel{display:none}.pnote{margin:4px 0 12px}.pgl{display:grid;gap:12px 24px;margin:10px 0;grid-template-columns:repeat(auto-fill,minmax(380px,1fr))}@media(max-width:600px){.pgl{grid-template-columns:1fr}}.pgr{display:flex;flex-wrap:wrap;gap:10px;align-items:end}.pgr>label{font-weight:600;display:grid;gap:4px}.pgr select,.pgn input{min-height:44px;padding:6px 10px;font:inherit;border:2px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink)}.pgn{display:flex;flex-wrap:wrap;gap:8px}.pgn input{width:150px}.vhl span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media(max-width:600px){.top{flex-wrap:wrap;row-gap:8px}.user{width:100%;justify-content:flex-end}.user button,.user .fbb{min-height:40px;padding:6px 12px}}
@media(max-width:720px){#nav{flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none}#nav::-webkit-scrollbar{display:none}.tbx,.dd{display:none!important}.tb>a{padding-right:14px!important;min-height:44px;display:flex;align-items:center}.seg{display:none}.segsel{display:grid;gap:4px;font-weight:600;margin:0 0 14px}.segsel select{min-height:44px;font:inherit;padding:6px 10px;border:2px solid var(--line);border-radius:8px}}
#fb-open{min-height:40px;padding:6px 14px;border-radius:8px;border:2px solid #fff;background:#fff;color:var(--teal);font-weight:600}
.fbwrap{position:fixed;inset:0;background:rgba(10,30,30,.55);display:flex;align-items:center;justify-content:center;padding:16px;z-index:50}
.fbbox{background:var(--bg);color:var(--ink);border-radius:14px;padding:22px 24px;max-width:560px;width:100%;max-height:90vh;overflow:auto;box-shadow:0 20px 60px rgba(0,0,0,.3)}.fbbox h2{margin-top:0}
.fbkind{display:flex;flex-wrap:wrap;gap:8px 18px;margin:6px 0 12px}.fbkind label{display:flex;gap:6px;align-items:center;font-weight:600}.fbkind input{width:20px;height:20px}
.fbl{font-weight:600;display:block;margin-bottom:4px}#fb-msg{width:100%;font:inherit;font-size:16px;padding:10px;border:2px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink)}
.fbbox .check{display:flex;gap:10px;align-items:flex-start;margin:8px 0}.fbbox .check input{width:20px;height:20px;flex:none;margin-top:2px}.fbact{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
tr.fout td{color:var(--no);font-weight:600;font-size:14px;padding:0 8px 10px;text-align:left}
'''
css += '.dlr{margin-top:28px}.dll{list-style:none;padding:0;margin:8px 0 0;display:grid;gap:8px}.dll li{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;border:1px solid var(--line);border-radius:10px;padding:10px 14px;background:var(--bg)}.dll li>div{flex:1 1 320px;line-height:1.45}.kvset{border:0;padding:0;margin:10px 0}.kvset .check b{font-weight:600}'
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
const mig=i=>{const b=clone(INST);if(!i||typeof i!="object")return b;if(i.demo===true)b.demo=true;if(i.kleur&&/^#[0-9a-f]{6}$/i.test(i.kleur.d||"")&&/^#[0-9a-f]{6}$/i.test(i.kleur.o||""))b.kleur={d:i.kleur.d,o:i.kleur.o};b.nn=Array.isArray(i.nn)?i.nn:b.nn;for(const q in b.vs)if(Array.isArray(i.vs?.[q]))b.vs[q]=Array.from({length:7},(_,n)=>i.vs[q][n]??null);for(const v in b.sig)for(const g of[6,7,8])if(Array.isArray(i.sig?.[v]?.[g]))b.sig[v][g]=i.sig[v][g];return b};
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
r('window.__t={M,models,S:()=>S,makePdf,fname,page};', 'window.__t={M,models,S:()=>S,makePdf,fname,page,push};\n' + (R / "online/jetamania/dev/online_views.js").read_text() + "\n" + (R / "online/jetamania/dev/pptx_export.js").read_text() + "\n" + (R / "online/jetamania/dev/groepsanalyse.js").read_text() + "\n" + (R / "online/jetamania/dev/huisstijl.js").read_text() + "\n" + (R / "online/jetamania/dev/versies.js").read_text() + "\n" + (R / "online/jetamania/dev/feedback.js").read_text() + "\n" + (R / "online/jetamania/dev/toetsen.js").read_text() + "\n" + (R / "online/jetamania/dev/nav.js").read_text() + "\n" + (R / "online/jetamania/dev/parallel.js").read_text() + "\n" + (R / "online/jetamania/dev/abonnement.js").read_text() + "\n" + (R / "online/jetamania/dev/schoollogo.js").read_text() + "\n" + (R / "online/jetamania/dev/excl.js").read_text() + "\n" + (R / "online/jetamania/dev/downloads.js").read_text() + "\n" + (R / "online/jetamania/dev/bespreking.js").read_text() + "\n" + (R / "online/jetamania/dev/schoolbespreking.js").read_text())
# ---------- naam en logo: Groepskompas ----------
import re as _re
js=_re.sub(r'function logo\(g,x,y,z\)\{.*?C\.o\)\}', lambda m: """function logo(g,x,y,z,dark){const q=z/44,P=a=>a.map(p=>[x+p[0]*q,y+p[1]*q]);
 // kompas in een cirkel, vaste kleuren van Groepskompas (licht: teal cirkel; dark: witte cirkel voor op teal)
 const bg=dark?"#ffffff":"#007c80",rc=dark?"#007c80":"#ffffff",s1=dark?"#007c80":"#ffffff",s2=dark?"#005a5d":"#cfe7e6";
 g.dot(x+22*q,y+22*q,20*q,bg);
 const ring=[];for(let i=0;i<=96;i++){const t=2*Math.PI*i/96;ring.push([22+15*Math.cos(t),22+15*Math.sin(t)])}
 g.path(P(ring),rc,2*q);
 g.tri(P([[22,8],[27,22],[22,22]]),"#f28c28");g.tri(P([[22,8],[17,22],[22,22]]),"#d9731a");
 g.tri(P([[22,36],[17,22],[22,22]]),s1);g.tri(P([[22,36],[27,22],[22,22]]),s2);
 if(dark)g.dot(x+22*q,y+22*q,2.2*q,"#ffffff")}""", js, count=1, flags=_re.S)
for a,b in [("Jetamania Cito-analyse","Groepskompas"),('"Cito-analyse"','"Groepsresultaten in één oogopslag"'),("Jetamania","Groepskompas"),("jetamania-keuzes-","groepskompas-keuzes-")]:
    js=js.replace(a,b)
assert "Jetamania" not in js and "Cito-analyse" not in js and "ring.push" in js

r(' dot(x,y,r,f){this.o+=', ' tri(p,f){this.o+=`<polygon points="${p.map(q=>n2(q[0])+","+n2(q[1])).join(" ")}" fill="${f}"/>`},\n dot(x,y,r,f){this.o+=')
r(' dot(x,y,r,f){d.setFillColor(f);d.circle(x,y,r,"F")},', ' dot(x,y,r,f){d.setFillColor(f);d.circle(x,y,r,"F")},\n tri(p,f){d.setFillColor(f);d.triangle(p[0][0],p[0][1],p[1][0],p[1][1],p[2][0],p[2][1],"F")},')
r('{const g=svgCtx();logo(g,0,0,100);$("logo").innerHTML=`<svg viewBox="0 0 100 100" role="img" aria-label="Logo Groepskompas">${g.o}</svg>`}', '{const g=svgCtx();logo(g,0,0,44,1);$("logo").innerHTML=`<svg viewBox="0 0 44 44" role="img" aria-label="Logo Groepskompas">${g.o}</svg>`}')
r(' tri(p,f){this.o+=', ' img(h,x,y,w,hh){this.o+=`<image href="${h}" x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(hh)}" preserveAspectRatio="xMidYMid meet"/>`},\n tri(p,f){this.o+=')
r(' tri(p,f){d.setFillColor(f);', ' img(h,x,y,w,hh){try{d.addImage(h,h.startsWith("data:image/png")?"PNG":"JPEG",x,y,w,hh)}catch(e){}},\n tri(p,f){d.setFillColor(f);')
r('g.text(S.i.school,X+W,y+6.5,3.8,g.ink,1,"end");', 'schoolLogo(g,X+W-Math.max(g.w(S.i.school,3.8,1),g.w("30 september 2026",3.2))-3,y-.5,12);g.text(S.i.school,X+W,y+6.5,3.8,g.ink,1,"end");')
r('dot:nul,text:nul,w:(...a)=>g.w(...a)}', 'dot:nul,tri:nul,img:nul,text:nul,w:(...a)=>g.w(...a)}')
# ---------- groep 8: alleen de begintoets (B8) ----------
# B8 staat op de plek van de middenmeting: telt mee bij midden, niet bij eind, en valt weg bij de vergelijking midden-eind.
r('function agg(f){const R=S.d.filter(r=>(!f.j||r[0]===f.j)&&r[1]===f.m&&r[2]===f.v&&(!f.g||r[3]===f.g));',
  'function agg(f){const R=S.d.filter(r=>(!f.j||r[0]===f.j)&&r[1]===f.m&&r[2]===f.v&&(!f.g||r[3]===f.g)&&!(r[3]==8&&(f.m=="Eind"||f.x8)));')
r('const gem=(s)=>s.toLowerCase();', 'const gem=(s)=>s.toLowerCase(),G8="Groep 8 maakt alleen de begintoets (B8). Die telt mee bij de middenmeting, niet bij de eindmeting, en niet bij de vergelijking van midden en eind.",gn=(g,m)=>"Groep "+g+(g==8&&m!="Eind"?" (B8)":"");')
# school
r('const J=W.flatMap(y=>{const i=JAREN.indexOf(y);return ms.map(m=>({y,m,a:agg({j:y,m,v}),p:i?agg({j:JAREN[i-1],m,v}).vs:null,',
  'const J=W.flatMap(y=>{const i=JAREN.indexOf(y);return ms.map(m=>({y,m,a:agg({j:y,m,v,x8:bd}),p:i?agg({j:JAREN[i-1],m,v,x8:bd}).vs:null,')
r('const G=GR.flatMap(g=>ms.map(m=>({g,m,a:agg({j,m,v,g}),p:vj?agg({j:vj,m,v,g}).vs:null,nv:nVS(v,m,g)}))),T=ms.map(m=>({m,a:agg({j,m,v}),p:vj?agg({j:vj,m,v}).vs:null,nv:nVS(v,m)}))',
  'const G=GR.filter(g=>g<8||!bd&&ms[0]=="Midden").flatMap(g=>ms.map(m=>({g,m,a:agg({j,m,v,g}),p:vj?agg({j:vj,m,v,g}).vs:null,nv:nVS(v,m,g)}))),T=ms.map(m=>({m,a:agg({j,m,v,x8:bd}),p:vj?agg({j:vj,m,v,x8:bd}).vs:null,nv:nVS(v,m)}))')
r('chart:{k:"stack",l:G.map(x=>"Groep "+x.g+nm(x.m))', 'chart:{k:"stack",l:G.map(x=>gn(x.g,x.m)+nm(x.m))')
r('rows:[...G.map((x,i)=>({c:[c("Groep "+x.g+nm(x.m))', 'rows:[...G.map((x,i)=>({c:[c(gn(x.g,x.m)+nm(x.m))')
r('note:"Gewogen gemiddelde: elke leerling telt even zwaar, ongeacht de groepsgrootte."', 'note:"Gewogen gemiddelde: elke leerling telt even zwaar, ongeacht de groepsgrootte. "+G8')
# groep door de jaren
r('groep(){const{vak:v,gr:g}=S.k,bd=!!S.k.gb,ms=bd?MET:[S.k.met]', 'groep(){const{vak:v,gr:g}=S.k,bd=!!S.k.gb&&g<8,ms=g==8?["Midden"]:bd?MET:[S.k.met]')
r('sub:`${v}, ${bd?"midden- en eindmeting":gem(ms[0])+"meting"}`,lead:(K.length', 'sub:`${v}, ${bd?"midden- en eindmeting":g==8?"begintoets (B8)":gem(ms[0])+"meting"}`,lead:(g==8?G8+" ":"")+(K.length')
r('s:[{n:`${n}, ${gem(m)}meting`,c,', 's:[{n:`${n}, ${/Groep 8$/.test(n)&&m=="Midden"?"begintoets (B8)":gem(m)+"meting"}`,c,')
# cohort
r('cohort(){const{vak:v,coh}=S.k,R=GR.flatMap(g=>MET.map(m=>', 'cohort(){const{vak:v,coh}=S.k,R=GR.flatMap(g=>(g==8?["Midden"]:MET).map(m=>')
r('x:R.map(x=>`Gr ${x.g} ${x.m[0]}`)', 'x:R.map(x=>`Gr ${x.g} ${x.g==8?"B":x.m[0]}`)')
r('c(`Groep ${x.g} ${gem(x.m)}`)', 'c(x.g==8?"Groep 8 begin (B8)":`Groep ${x.g} ${gem(x.m)}`)')
r('F.length+" van 12"', 'F.length+" van 11"')
r('note:"M = middenmeting, E = eindmeting. Regels met een streepje hebben (nog) geen gegevens."', 'note:"M = middenmeting, E = eindmeting, B = begintoets groep 8 (B8). Regels met een streepje hebben (nog) geen gegevens."')
# referentieniveaus: groep 8 altijd uit de B8
r('R=g3.map(g=>({g,r:agg({j,m,v,g}).ref}))', 'R=g3.map(g=>({g,r:agg({j,m:g==8?"Midden":m,v,g}).ref}))')
r('H=W.map(y=>g3.map(g=>agg({j:y,m,v,g}).ref))', 'H=W.map(y=>g3.map(g=>agg({j:y,m:g==8?"Midden":m,v,g}).ref))')
r('lead:any?["Groep 6 en 7 toetsen we aan een streefwaarde, groep 8 aan de signaalwaarde.",', 'lead:any?["Groep 6 en 7 toetsen we aan een streefwaarde, groep 8 aan de signaalwaarde. Voor groep 8 gebruiken we de begintoets (B8).",')
r('chart:{k:"stack",l:R.map(x=>"Groep "+x.g),n:[hoog', 'chart:{k:"stack",l:R.map(x=>gn(x.g)),n:[hoog')
# start
r('const rows=VAK.map(v=>`<tr><td>${v}</td>${GR.map(g=>{', 'const GS=GR.filter(g=>g<8||m!="Eind"),rows=VAK.map(v=>`<tr><td>${v}</td>${GS.map(g=>{')
r('<thead><tr><th>Vak</th>${GR.map(g=>`<th>Gr ${g}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div><p class="note">',
  '<thead><tr><th>Vak</th>${GS.map(g=>`<th>Gr ${g}${g==8?" (B8)":""}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div><p class="note">${m=="Eind"?"Groep 8 heeft geen eindmeting en staat daarom niet in dit overzicht. ":"Groep 8: begintoets (B8). "}')
# invoer
r('r[0]==jaar&&r[1]==met&&r[2]==vak?`<tr><td><b>Groep ${r[3]}</b></td>', 'r[0]==jaar&&r[1]==met&&r[2]==vak&&!(r[3]==8&&met=="Eind")?`<tr><td><b>${r[3]==8?"Groep 8<br>begintoets (B8)":"Groep "+r[3]}</b></td>')
r('Referentieniveaus gelden vanaf groep 6 en niet voor technisch lezen. Wijzigingen blijven alleen in deze browser bewaard.', 'Referentieniveaus gelden vanaf groep 6 en niet voor technisch lezen. Groep 8 maakt alleen de begintoets (B8): vul die in bij de middenmeting.')
# instellingen: geen eindnorm voor groep 8
r('${r.map((x,q)=>`<td>${inp(`v-${a}-${q}`,x,k+(GR[q]?" groep "+GR[q]:" school"),`data-n="${esc(k)}" data-q="${q}"`)}</td>`).join("")}',
  '${r.map((x,q)=>`<td>${q==5&&k.endsWith("|Eind")?"–":inp(`v-${a}-${q}`,x,k+(GR[q]?" groep "+GR[q]:" school"),`data-n="${esc(k)}" data-q="${q}"`)}</td>`).join("")}')
r('<p class="note">De kolom School is de norm voor het schoolgemiddelde. Als voorbeeld staat daar het gemiddelde van de zes groepsnormen.</p>', '<p class="note">De kolom School is de norm voor het schoolgemiddelde. Bij groep 8 geldt de middennorm voor de begintoets (B8); groep 8 heeft geen eindmeting.</p>')

# groep door de jaren: tot en met het laatste schooljaar met gegevens (niet een leeg lopend schooljaar)
import re as _re2
_m=_re2.search(r'groep\(\)\{.*?\n cohort\(\)|groep\(\)\{.*?\ncohort\(\)', js, _re2.S); assert _m
_g=_m.group(0); assert _g.count("JAREN.at(-1)")>=2
js=js.replace(_g,_g.replace("JAREN.at(-1)","LJ()"))
r('const gem=(s)=>s.toLowerCase(),', 'const LJ=()=>[...JAREN].reverse().find(y=>S.d.some(r=>r[0]==y&&isN(r[4])))||JAREN.at(-1),gem=(s)=>s.toLowerCase(),')

# schoolnorm: bij eind (en bij midden-en-eind) het gemiddelde van groep 3 t/m 7, want groep 8 telt daar niet mee
r('const KEY="groepskompas-keuzes-"+ME.id,', 'for(const q in INST.vs)if(q.endsWith("|Eind"))INST.vs[q][6]=gemN(INST.vs[q].slice(0,5));\nconst KEY="groepskompas-keuzes-"+ME.id,')
_a=js.index('school(){const{vak:v,jaar:j}=S.k,W=venster(j),bd=!!S.k.mb,'); _b=js.index('\ngroep(){',_a)
_sch=js[_a:_b]; _n=_sch.count('nVS(v,m)'); assert _n>=3, _n
_sch=_sch.replace('nVS(v,m)','nS(m)').replace('bd=!!S.k.mb,','bd=!!S.k.mb,nS=m=>bd&&m=="Midden"?gemN(GR.slice(0,5).map(g=>nVS(v,m,g))):nVS(v,m),',1)
_sch=_sch.replace('ongeacht de groepsgrootte. "+G8','ongeacht de groepsgrootte. "+G8+(bd?" De norm voor het schoolgemiddelde midden is hier het gemiddelde van de groepsnormen van groep 3 t/m 7.":"")')
js=js[:_a]+_sch+js[_b:]
r('Bij groep 8 geldt de middennorm voor de begintoets (B8); groep 8 heeft geen eindmeting.', 'Bij groep 8 geldt de middennorm voor de begintoets (B8); groep 8 heeft geen eindmeting. Het voorbeeld voor de schoolnorm is het gemiddelde van de groepsnormen: bij midden groep 3 t/m 8, bij eind groep 3 t/m 7.')

# ---------- versie 2 groep 8: B8 wel tonen, nooit meetellen in schoolberekeningen ----------
r('!(r[3]==8&&(f.m=="Eind"||f.x8))', '!(r[3]==8&&(f.m=="Eind"||!f.g))')
r('G8="Groep 8 maakt alleen de begintoets (B8). Die telt mee bij de middenmeting, niet bij de eindmeting, en niet bij de vergelijking van midden en eind."',
  'G8="Groep 8 maakt alleen de begintoets (B8). Die staat bij de groepen, maar telt niet mee in het schoolgemiddelde. Zo gaan midden en eind over dezelfde leerlingen."')
r('GR.filter(g=>g<8||!bd&&ms[0]=="Midden").flatMap(g=>ms.map(m=>({g,m,a:agg({j,m,v,g}),p:vj?agg({j:vj,m,v,g}).vs:null,nv:nVS(v,m,g)})))',
  '[...GR.filter(g=>g<8).flatMap(g=>ms.map(m=>({g,m,a:agg({j,m,v,g}),p:vj?agg({j:vj,m,v,g}).vs:null,nv:nVS(v,m,g)}))),{g:8,m:"Midden",b8:1,a:agg({j,m:"Midden",v,g:8}),p:vj?agg({j:vj,m:"Midden",v,g:8}).vs:null,nv:nVS(v,"Midden",8)}]')
r('gn(x.g,x.m)+nm(x.m)', '(x.b8?"Groep 8 (B8)":"Groep "+x.g+nm(x.m))', 2)
r('tel=m=>{const t=G.filter(x=>x.m==m&&tVS(x.a.vs,x.nv))', 'tel=m=>{const t=G.filter(x=>!x.b8&&x.m==m&&tVS(x.a.vs,x.nv))')
js=js.replace('note:"Vorig jaar is dezelfde jaargroep','note:"Groep 8 (B8) telt niet mee in de schoolrij. Vorig jaar is dezelfde jaargroep',1)
r('(d.l.length/per-1)', '(Math.ceil(d.l.length/per)-1)')
r('nS=m=>bd&&m=="Midden"?gemN(GR.slice(0,5).map(g=>nVS(v,m,g))):nVS(v,m),', 'nS=m=>nVS(v,m),')
r('+(bd?" De norm voor het schoolgemiddelde midden is hier het gemiddelde van de groepsnormen van groep 3 t/m 7.":"")', '')
r('for(const q in INST.vs)if(q.endsWith("|Eind"))INST.vs[q][6]=', 'for(const q in INST.vs)INST.vs[q][6]=')
r('Het voorbeeld voor de schoolnorm is het gemiddelde van de groepsnormen: bij midden groep 3 t/m 8, bij eind groep 3 t/m 7.', 'Groep 8 telt niet mee in het schoolgemiddelde; het voorbeeld voor de schoolnorm is daarom het gemiddelde van de groepsnormen van groep 3 t/m 7.')
# start: B8 altijd tonen, niet in de telling
r('const GS=GR.filter(g=>g<8||m!="Eind"),', 'const GS=GR,')
r('const a=agg({j,m,v,g}).vs,t=tVS(a,nVS(v,m,g));if(t){n++;ok+=t=="ok"}', 'const mm=g==8?"Midden":m,a=agg({j,m:mm,v,g}).vs,t=tVS(a,nVS(v,mm,g));if(t&&g<8){n++;ok+=t=="ok"}')
r('${m=="Eind"?"Groep 8 heeft geen eindmeting en staat daarom niet in dit overzicht. ":"Groep 8: begintoets (B8). "}', 'Groep 8 toont de begintoets (B8) en telt niet mee in het aantal bovenaan. ')
# referentieniveaus: ook 1F door de jaren
r('{h:`Percentage ${hoog} door de jaren`,chart:{k:"bars",x:W,s:g3.map((g,i)=>({n:"Groep "+g,c:[C.d,C.o,C.l][i],v:H.map(r=>r[i].p2),ref:g==8?null:D2(g)})),rn:"Streefwaarde groep 6 en 7",sig:D2(8),sn:"Signaalwaarde groep 8: "+pc(D2(8))},h1:52,',
  '{h:"Percentage 1F of hoger door de jaren",chart:{k:"bars",x:W,s:g3.map((g,i)=>({n:gn(g),c:[C.d,C.o,C.l][i],v:H.map(r=>r[i].p1),ref:g==8?null:D1(g)})),rn:"Streefwaarde groep 6 en 7",sig:D1(8),sn:"Signaalwaarde groep 8: "+pc(D1(8))},h1:46,chart2:{h:`Percentage ${hoog} door de jaren`,k:"bars",x:W,s:g3.map((g,i)=>({n:gn(g),c:[C.d,C.o,C.l][i],v:H.map(r=>r[i].p2),ref:g==8?null:D2(g)})),rn:"Streefwaarde groep 6 en 7",sig:D2(8),sn:"Signaalwaarde groep 8: "+pc(D2(8))},h2:46,')

r('rows:R.map(({g,r})=>({c:[c("Groep "+g)', 'rows:R.map(({g,r})=>({c:[c(gn(g))')
r('<button class="btn p" data-x="alles">Download volledig rapport (PDF)</button>', '<button class="btn p" data-x="alles">Download volledig rapport (PDF)</button><button class="btn p" data-ppt="1">Teambespreking (PowerPoint)</button>')
r('Het rapport bevat alle analyses voor ${esc(S.k.vak)}.', 'Het rapport en de PowerPoint gaan over ${esc(S.k.vak)}, ${gem(m)}meting ${j}.')
r('const acts=w=>`<div class="acts"><button class="btn p" data-x="${w}">Download PDF (A4)</button>', 'const acts=w=>`<div class="acts"><button class="btn p" data-x="${w}">Download PDF (A4)</button>${w=="groep"?`<button class="btn p" data-ga="one">Groepsanalyse met bespreekvragen (PDF)</button>`:""}')
r('<button class="btn p" data-ppt="1">Teambespreking (PowerPoint)</button>', '<button class="btn p" data-ppt="1">Teambespreking (PowerPoint)</button><button class="btn p" data-ga="all">Groepsanalyses (PDF)</button>')
# ---------- huisstijl: eigen kleuren per school (standaard: Groepskompas) ----------
# het logo van Groepskompas houdt altijd zijn eigen kleuren
_a=js.index('function logo(g,x,y,z,dark){'); _b=js.index('\nconst legend',_a); _lg=js[_a:_b]
js=js[:_a]+_lg.replace('C.t','"#00a6a6"').replace('C.o','"#f28c28"')+js[_b:]
r('const C={d:"#007c80",t:"#00a6a6",l:"#9ed9d9",lo:"#f9b872",o:"#f28c28"},', 'const C={d:"#007c80",t:"#00a6a6",l:"#9ed9d9",lo:"#f9b872",o:"#f28c28",s:"#e6f6f5"},')
js=js.replace('"#e6f6f5"','C.s')
js=js.replace('o:"#f28c28",s:C.s}','o:"#f28c28",s:"#e6f6f5"}',1)
r('S.i={...fresh().i,school:S.i.school}', 'S.i={...fresh().i,school:S.i.school,kleur:S.i.kleur}')
r('SCHOOL=d.school;S.i=mig(d.settings);', 'SCHOOL=d.school;S.i=mig(d.settings);applyTheme();setSLogo(d.logo);')
r('<section id="nn"><h2>Niveaunormen</h2>', '${huisstijl()}<section id="nn"><h2>Niveaunormen</h2>')

# ---------- invoer: duidelijke controlemelding ----------
r('const ctrl=r=>{if(!isN(r[4]))return["",""];const s=r.slice(5,10).reduce((a,b)=>a+(b||0),0),q=r.slice(11,14);return s!==r[4]?["no",`Niveaus: ${s}, aantal: ${r[4]}`]:q.some(isN)&&q.reduce((a,b)=>a+(b||0),0)!==r[4]?["no",`Referentie: ${q.reduce((a,b)=>a+(b||0),0)}, aantal: ${r[4]}`]:["ok","Klopt"]};',
  'const lln=n=>n+(n==1?" leerling":" leerlingen"),verschil=(wat,s,n)=>`Bij ${wat} ${lln(Math.abs(s-n))} te ${s>n?"veel":"weinig"} (${s} ingevuld, ${n} getoetst)`;\nconst ctrl=r=>{const s=r.slice(5,10).reduce((a,b)=>a+(b||0),0),q=r.slice(11,14),t=q.reduce((a,b)=>a+(b||0),0);if(!isN(r[4]))return s||q.some(isN)||isN(r[10])?["no","Klopt niet","Vul het aantal getoetste leerlingen in."]:["",""];return s!==r[4]?["no","Klopt niet",verschil("de niveaus",s,r[4])+". Pas het aantal leerlingen of de niveaus aan."]:q.some(isN)&&t!==r[4]?["no","Klopt niet",verschil("de referentieniveaus",t,r[4])+". Pas de referentieniveaus aan."]:["ok","Klopt"]};')

r('<td><span class="tag ${ctrl(r)[0]}" id="c-${i}">${ctrl(r)[1]}</span></td></tr>', '<td><span class="tag ${ctrl(r)[0]}" id="c-${i}">${ctrl(r)[1]}</span></td></tr><tr class="fout" id="f-${i}"${ctrl(r)[2]?"":" hidden"}><td colspan="${HI.length+2}">${ctrl(r)[2]||""}</td></tr>')
r('const[k,x]=ctrl(r),o=$("c-"+D.i);o.className="tag "+k;o.textContent=x', 'const[k,x,l]=ctrl(r),o=$("c-"+D.i);o.className="tag "+k;o.textContent=x;const fo=$("f-"+D.i);if(fo){fo.hidden=!l;fo.firstChild.textContent=l||""}')

# ---------- schooljaren: van 2010-2011 tot twee jaar vooruit ----------
r('const JAREN=Array.from({length:6},(_,i)=>`${CY-5+i}-${CY-4+i}`),', 'const JAREN=Array.from({length:CY+3-2010},(_,i)=>`${2010+i}-${2011+i}`),NUJ=`${CY}-${CY+1}`,')
r('const COH=Array.from({length:11},(_,i)=>CY-4+i);', 'const COH=Array.from({length:CY+8-2010},(_,i)=>2011+i);')
r('jaar:JAREN.at(-1),gr:6,coh:CY+1,nj:5}', 'jaar:NUJ,gr:6,coh:CY+1,nj:5}')
r('if(!JAREN.includes(S.k.jaar))S.k.jaar=JAREN.at(-1);', 'if(!JAREN.includes(S.k.jaar))S.k.jaar=NUJ;')
r('S.k.jaar=JAREN.at(-2)}}save();show()}', 'S.k.jaar=`${CY-1}-${CY}`}}save();show()}')
r('const LJ=()=>[...JAREN].reverse().find(y=>S.d.some(r=>r[0]==y&&isN(r[4])))||JAREN.at(-1),', 'const LJ=()=>[...JAREN].reverse().find(y=>S.d.some(r=>r[0]==y&&isN(r[4])))||NUJ,FJ=()=>Math.max(0,JAREN.findIndex(y=>S.d.some(r=>r[0]==y&&isN(r[4])))),')
# venster begint niet vóór het eerste schooljaar met gegevens
r('const venster=j=>{const i=JAREN.indexOf(j);return JAREN.slice(Math.max(0,i-S.k.nj),i+1)};', 'const venster=j=>{const i=JAREN.indexOf(j),f=Math.min(FJ(),i);return JAREN.slice(Math.max(f,i-S.k.nj),i+1)};')
r('const kort=k=>{const n=JAREN.indexOf(S.k.jaar);', 'const kort=k=>{const n=Math.max(0,JAREN.indexOf(S.k.jaar)-FJ());')
r('[1,2,3,4,5].map(n=>[n,n==1?"1 schooljaar":n+" schooljaren"])', '[1,2,3,4,5,6,7,8,9,10].map(n=>[n,n==1?"1 schooljaar":n+" schooljaren"])')

# ---------- versies ----------
r('let S=fresh(),LOADED=false,GATE=null,', 'let WHO={},VERS=null,S=fresh(),LOADED=false,GATE=null,')
r(';for(const r of d.rows){const k=rkey(r);if(k in ix)S.d[ix[k]]=r}', ';for(const r of d.rows){const k=rkey(r);if(k in ix)S.d[ix[k]]=r}WHO=Object.fromEntries((d.meta||[]).map(m=>[m[0],[m[1],m[2]]]));')
# opslaan in delen van hoogstens 400 regels; daarna weten we wie het laatst wijzigde
r('try{await api("save",body);rows.forEach(r=>last.rows[rkey(r)]=JSON.stringify(r));', 'try{for(let k=0;k<Math.max(rows.length,1);k+=400){const part={rows:rows.slice(k,k+400)};if(!k&&body.settings)part.settings=body.settings;await api("save",part)}rows.forEach(r=>{last.rows[rkey(r)]=JSON.stringify(r);WHO[rkey(r)]=[nuTxt(),ME.name]});VERS=null;')
r('<button class="btn" id="reset">Voorbeeldgegevens laden</button>', '<button class="btn p" data-vs="1">Opslaan</button><button class="btn" id="reset">Voorbeeldgegevens laden</button>')
r('${pick(["jaar","met","vak"])}<div class="scroll"><table><thead><tr><th>Groep', '${pick(["jaar","met","vak"])}${wieLaatst()}<div class="scroll"><table><thead><tr><th>Groep')
r('de begintoets (B8): vul die in bij de middenmeting.</p>`}', 'de begintoets (B8): vul die in bij de middenmeting.</p>${versies()}`}')
# vóór wissen of voorbeeldgegevens: de huidige stand eerst als versie vastleggen
r('if(b.id=="reseti")S.i={...fresh().i,school:S.i.school,kleur:S.i.kleur};else{S.d=leeg();', 'const doIt=()=>{if(b.id=="reseti")S.i={...fresh().i,school:S.i.school,kleur:S.i.kleur};else{S.d=leeg();')
r('S.k.jaar=`${CY-1}-${CY}`}}save();show()}', 'S.k.jaar=`${CY-1}-${CY}`}}save();show()};if(b.id=="reseti")doIt();else{clearTimeout(syncT);push().then(()=>api("version_save",{note:b.id=="wipe"?"stand vóór alle resultaten wissen":"stand vóór voorbeeldgegevens laden"})).catch(()=>{}).finally(()=>{VERS=null;doIt()})}}')

# ---------- referentieniveaus: vaste landelijke ambitie (85% 1F, 65% 1S/2F) en eigen doelen per groep ----------
r('sig:{"Begrijpend lezen":{6:[.65,.3],7:[.75,.4],8:[.85,.55]},"Spelling":{6:[.65,.3],7:[.75,.4],8:[.85,.55]},"Rekenen-Wiskunde":{6:[.65,.15],7:[.75,.25],8:[.85,.35]}}};',
  'sig:{"Begrijpend lezen":{6:[.75,.45],7:[.8,.55],8:[.9,.7]},"Spelling":{6:[.75,.45],7:[.8,.55],8:[.9,.7]},"Rekenen-Wiskunde":{6:[.75,.45],7:[.8,.55],8:[.9,.7]}}};\nconst LA=[.85,.65]; // landelijke ambitie eind groep 8: 85% 1F, 65% 1S/2F (vast, voor alle scholen)')
r('dn=g=>g==8?"signaalwaarde":"streefwaarde";', 'dn=g=>"eigen doel";')
r('lead:any?["Groep 6 en 7 toetsen we aan een streefwaarde, groep 8 aan de signaalwaarde. Voor groep 8 gebruiken we de begintoets (B8).",',
  'lead:any?["Elke groep toetsen we aan het eigen doel van de school. De doorgetrokken lijn is de landelijke ambitie voor het einde van groep 8: 85% 1F en 65% 1S/2F. Voor groep 8 gebruiken we de begintoets (B8).",')
r('note:"Doel = de eigen streefwaarde voor groep 6 en 7, en de signaalwaarde voor groep 8. Verschil in procentpunten (pp). Bewust geen schooltotaal."',
  'note:"Doel = het eigen doel van de school voor die groep. Landelijke ambitie eind groep 8: 85% 1F of hoger en 65% 1S/2F. Verschil in procentpunten (pp). Bewust geen schooltotaal."')
r('v:H.map(r=>r[i].p1),ref:g==8?null:D1(g)})),rn:"Streefwaarde groep 6 en 7",sig:D1(8),sn:"Signaalwaarde groep 8: "+pc(D1(8))}',
  'v:H.map(r=>r[i].p1),ref:D1(g)})),rn:"Eigen doel per groep",sig:LA[0],sn:"Landelijke ambitie eind groep 8: 85%"}')
r('v:H.map(r=>r[i].p2),ref:g==8?null:D2(g)})),rn:"Streefwaarde groep 6 en 7",sig:D2(8),sn:"Signaalwaarde groep 8: "+pc(D2(8))}',
  'v:H.map(r=>r[i].p2),ref:D2(g)})),rn:"Eigen doel per groep",sig:LA[1],sn:"Landelijke ambitie eind groep 8: 65%"}')
r('<h2>Referentieniveaus: streefwaarden en signaalwaarden (%)</h2><p>De signaalwaarden gelden voor groep 8. Voor groep 6 en 7 vul je eigen streefwaarden in, zodat je ziet of de leerlingen op weg zijn.</p>',
  '<h2>Referentieniveaus: landelijke ambitie en eigen doelen (%)</h2><p><b>Landelijke ambitie aan het einde van groep 8</b> (vast, voor alle scholen): <b>85%</b> van de leerlingen 1F of hoger en <b>65%</b> 1S/2F. Deze lijn staat in alle grafieken.</p><p>Vul hieronder de eigen doelen van je school in. Begin bij groep 8 (liefst ambitieuzer dan de landelijke ambitie) en reken terug naar groep 7 en 6, zodat je ziet of de leerlingen op koers liggen.</p>')
r('<th>Groep ${g} ${g==8?"signaalwaarde":"streefwaarde"}<br>${t}</th>', '<th>Groep ${g} eigen doel<br>${t}</th>')
r('<p class="note">2F geldt voor lezen en spelling, 1S voor rekenen. De signaalwaarde 2F/1S hangt af van de schoolweging: vul de waarden van de Inspectie voor de eigen school in. De streefwaarden voor groep 6 en 7 zijn voorbeelden.</p>',
  '<p class="note">2F geldt voor lezen en spelling, 1S voor rekenen. De ingevulde doelen zijn voorbeelden. De inspectie beoordeelt groep 8 op de doorstroomtoets; haar ondergrens voor 1S/2F hangt af van de schoolweging en ligt bij de meeste scholen lager dan de landelijke ambitie.</p>')
r('"Groep 6, 7 en 8: percentage 1F en 2F/1S tegen de signaalwaarden."', '"Groep 6, 7 en 8: percentage 1F en 2F/1S tegen de eigen doelen en de landelijke ambitie."')
r('s.addText("Doel: streefwaarde voor groep 6 en 7, signaalwaarde voor groep 8. De inspectie kijkt naar de doorstroomtoets; de B8 geeft een eerste indruk.",',
  's.addText("Doel: het eigen doel van de school per groep. Landelijke ambitie eind groep 8: 85% 1F en 65% 1S/2F. Groep 8: begintoets (B8).",')

# ---------- groep door de jaren: ook een keuze voor het schooljaar ----------
r('groep:["vak","metG","gr","nj"]', 'groep:["vak","metG","gr","jaar","nj"]')
r('const LJ=()=>', 'const SJ=()=>S.d.some(r=>r[0]==S.k.jaar&&isN(r[4]))?S.k.jaar:LJ(),LJ=()=>')
_a=js.index('groep(){'); _b=js.index('cohort(){',_a); js=js[:_a]+js[_a:_b].replace('LJ()','SJ()')+js[_b:]

r('const data=makePdf(w).output("blob"),filename=fname(w);', 'const data=makePdf(w).output("blob"),filename=fname(w);logEv("rapport-pdf");')

# ---------- voorbeeldgegevens bij een nieuwe school: melding met wisknop ----------
r('charts=[];$("m").innerHTML=tab=="start"?start()', 'charts=[];$("m").innerHTML=demoBar()+(tab=="start"?start()')
r(':tab=="account"?account():analyse(tab);draw();', ':tab=="account"?account():analyse(tab));draw();')
r('S.d=leeg();if(b.id=="reset"){', 'S.d=leeg();if(b.id=="wipe")delete S.i.demo;if(b.id=="reset"){')

# ---------- toetsaanbieder: Cito (standaard), IEP, Boom of DIA ----------
r('if(b.id=="reseti")S.i={...fresh().i,school:S.i.school,kleur:S.i.kleur};else{', 'if(b.id=="reseti"){S.i={...fresh().i,school:S.i.school,kleur:S.i.kleur,lvs:S.i.lvs};if(lvs()!="cito")S.i.vs=vsLeeg()}else{')
r('${huisstijl()}<section id="nn">', '${IS_ADMIN?aboHtml():""}${parBox()}${toetsen()}${huisstijl()}<section id="nn">')
# lijngrafiek: ook leesbaar bij een groot bereik, zoals DIA van groep 3 tot en met 8
r('st=[1,2,5,10,20,25,50,100].find(s=>sp/s<=4.5)/k;', 'st=([1,2,5,10,20,25,50,100,200].find(s=>sp/s<=4.5)||500)/k;')
# scores boven de 1000 (DIA): een punt als duizendtalteken, 1.020,5, is ook goed
r('const num=s=>{s=s.trim().replace(",",".");', r'const num=s=>{s=s.trim();if(/^\d\.\d{3}(,\d*)?$/.test(s))s=s.replace(".","");s=s.replace(",",".");')
r('Vul per groep de aantallen en de gemiddelde vaardigheidsscore in. Alles wordt automatisch opgeslagen.', 'Vul per groep de aantallen en de gemiddelde vaardigheidsscore uit ${lvsN()} in. Alles wordt automatisch opgeslagen.')
r('<h2>Norm: minimale gemiddelde vaardigheidsscore</h2>', '<h2>Norm: minimale gemiddelde vaardigheidsscore (schaal van ${lvsK()})</h2>${lvs()!="cito"&&vsNul(S.i.vs)?`<p class="note">Nog geen normen ingevuld. Vul de normen voor de vaardigheidsscore van ${lvsK()} in; tot die tijd toetst Groepskompas alleen de niveaus en referentieniveaus.</p>`:""}')
r('if(i.demo===true)b.demo=true;', 'if(i.demo===true)b.demo=true;if(i.lvs=="iep"||i.lvs=="boom"||i.lvs=="dia")b.lvs=i.lvs;')

# ---------- navigatie: zes hoofdtabbladen met uitklapmenu, dwarsdoorsnede ----------
r('[["start","Start"],["school","School"],["groep","Groep door de jaren"],["cohort","Cohort"],["ref","Referentieniveaus"],["invoer","Invoer"],["instellingen","Instellingen"]].filter(', '[["start","Start"],["school","School"],["groep","Groep door de jaren"],["cohort","Cohort"],["dwars","Dwarsdoorsnede"],["ref","Referentieniveaus"],["invoer","Invoer"],["instellingen","Normen en toetsen"]].filter(')
r('const HASH={ref:"referentieniveaus",instellingen:"normen",account:"account"}', 'const HASH={ref:"referentieniveaus",instellingen:"normen",account:"account",dwars:"dwarsdoorsnede"}')
r('parts:[{h:`Groep 6, 7 en 8 in ${j}`,', 'parts:[{h:`Kerncijfers per groep, ${j}`,')
r('$("nav").innerHTML=TABS.map(([k,t])=>`<a href="#${HASH[k]||k}"${k==tab?\' aria-current="page"\':""}>${t}</a>`).join("");', '$("nav").innerHTML=navHtml();')
r('$("m").innerHTML=demoBar()+(', '$("m").innerHTML=demoBar()+segHtml()+(')
r('draw();const N=$("nav"),A=N.querySelector("[aria-current]");N.scrollLeft=A.offsetLeft-N.offsetLeft-40}', 'draw();afterShow()}')

# ---------- meerdere groepen per leerjaar (4A, 4B): rijen per groep in S.p, totaal in S.d ----------
r('${S.d.map((r,i)=>r[0]==jaar&&r[1]==met&&r[2]==vak&&!(r[3]==8&&met=="Eind")?', '${S.d.map((r,i)=>r[0]==jaar&&r[1]==met&&r[2]==vak&&!(r[3]==8&&met=="Eind")?npar(jaar,r[3])>1?parRows(r,i):')
r('${pick(["jaar","met","vak"])}${wieLaatst()}', '${pick(["jaar","met","vak"])}${wieLaatst()}${parHint()}')
r('for(const r of d.rows){const k=rkey(r);if(k in ix)S.d[ix[k]]=r}', 'for(const r of d.rows){const k=rkey(r);if(k in ix)S.d[ix[k]]=r}S.p=Array.isArray(d.subs)?d.subs:[];')
r('last={rows:Object.fromEntries(S.d.map(r=>[rkey(r),JSON.stringify(r)])),i:JSON.stringify(S.i)}', 'last={rows:Object.fromEntries(S.d.map(r=>[rkey(r),JSON.stringify(r)])),i:JSON.stringify(S.i),p:Object.fromEntries((S.p||[]).map(r=>[pkey(r),JSON.stringify(r)]))}')
r('const rows=S.d.filter(r=>last.rows[rkey(r)]!==JSON.stringify(r)),i=JSON.stringify(S.i),body={rows};if(i!==last.i)body.settings=S.i;if(!rows.length&&!body.settings){', 'const rows=S.d.filter(r=>last.rows[rkey(r)]!==JSON.stringify(r)),subs=(S.p||[]).filter(r=>(last.p||{})[pkey(r)]!==JSON.stringify(r)),i=JSON.stringify(S.i),body={rows};if(i!==last.i)body.settings=S.i;if(!rows.length&&!subs.length&&!body.settings){')
r('for(let k=0;k<Math.max(rows.length,1);k+=400){const part={rows:rows.slice(k,k+400)};', 'for(let k=0;k<Math.max(rows.length,subs.length,1);k+=400){const part={rows:rows.slice(k,k+400),subs:subs.slice(k,k+400)};')
r('rows.forEach(r=>{last.rows[rkey(r)]=JSON.stringify(r);WHO[rkey(r)]=[nuTxt(),ME.name]});', 'rows.forEach(r=>{last.rows[rkey(r)]=JSON.stringify(r);WHO[rkey(r)]=[nuTxt(),ME.name]});last.p=last.p||{};subs.forEach(r=>last.p[pkey(r)]=JSON.stringify(r));')
r('S.d=leeg();if(b.id=="wipe")delete S.i.demo;', 'S.d=leeg();(S.p||[]).forEach(r=>{for(let q=4;q<14;q++)r[q]=null});if(b.id=="wipe")delete S.i.demo;')
r('if(i.lvs=="iep"||i.lvs=="boom"||i.lvs=="dia")b.lvs=i.lvs;', 'if(i.lvs=="iep"||i.lvs=="boom"||i.lvs=="dia")b.lvs=i.lvs;if(i.par&&typeof i.par=="object"&&!Array.isArray(i.par))b.par=i.par;if(i.pg&&typeof i.pg=="object"&&!Array.isArray(i.pg))b.pg=i.pg;')



# ---------- niet meegetelde leerlingen ----------
r('const ctrl=r=>{const s=r.slice(5,10).reduce((a,b)=>a+(b||0),0),q=r.slice(11,14),t=q.reduce((a,b)=>a+(b||0),0);if(!isN(r[4]))return s||q.some(isN)||isN(r[10])?["no","Klopt niet","Vul het aantal getoetste leerlingen in."]:["",""];return s!==r[4]?["no","Klopt niet",verschil("de niveaus",s,r[4])+". Pas het aantal leerlingen of de niveaus aan."]:q.some(isN)&&t!==r[4]?["no","Klopt niet",verschil("de referentieniveaus",t,r[4])+". Pas de referentieniveaus aan."]:["ok","Klopt"]};',
  'const xv=(wat,s,r)=>`Bij ${wat} ${lln(Math.abs(s-r[4]))} te ${s>r[4]?"veel":"weinig"}: ${s} ingevuld, ${xNoem(r)}`;\nconst ctrl=r=>{const s=r.slice(5,10).reduce((a,b)=>a+(b||0),0),q=r.slice(11,14),t=q.reduce((a,b)=>a+(b||0),0);if(!isN(r[4]))return s||q.some(isN)||isN(r[10])||xOf(r)?["no","Klopt niet","Vul het aantal leerlingen in de groep in."]:["",""];return s!==r[4]?["no","Klopt niet",xv("de niveaus",s,r)+". Pas het aantal leerlingen of de niveaus aan."]:q.some(isN)&&t!==r[4]?["no","Klopt niet",xv("de referentieniveaus",t,r)+". Pas de referentieniveaus aan."]:["ok","Klopt"]};')
r('<th>Groep</th>${HI.map(h=>`<th>${h}</th>`).join("")}<th>Controle</th>', '<th>Groep</th>${HX.map(h=>`<th>${h}</th>`).join("")}<th>Controle</th>')
r('${HI.map((h,q)=>`<td>${inp(`i-${i}-${q+4}`,r[q+4],`Groep ${r[3]}, ${h}`,q>6&&(r[3]<REFV||vak==DMT)?"disabled":`data-i="${i}" data-q="${q+4}"`)}</td>`).join("")}',
  '${xCells("d",i,r,`Groep ${r[3]}`)}${HI.map((h,q)=>q?`<td>${inp(`i-${i}-${q+4}`,r[q+4],`Groep ${r[3]}, ${h}`,q>6&&(r[3]<REFV||vak==DMT)?"disabled":`data-i="${i}" data-q="${q+4}"`)}</td>`:"").join("")}')
r('<tr class="fout" id="f-${i}"${ctrl(r)[2]?"":" hidden"}><td colspan="${HI.length+2}">', '<tr class="fout" id="f-${i}"${ctrl(r)[2]?"":" hidden"}><td colspan="${HI.length+3}">')
r('<p class="note">Niveau I is het hoogst, niveau V het laagst.', '${xUitleg}<p class="note">Niveau I is het hoogst, niveau V het laagst.')
r('S.p=Array.isArray(d.subs)?d.subs:[];', 'S.p=Array.isArray(d.subs)?d.subs:[];S.x=Object.fromEntries((Array.isArray(d.x)?d.x:[]).filter(x=>Array.isArray(x)&&x.length==6).map(x=>[x.slice(0,5).join("|"),+x[5]]));')
r(',p:Object.fromEntries((S.p||[]).map(r=>[pkey(r),JSON.stringify(r)]))}', ',p:Object.fromEntries((S.p||[]).map(r=>[pkey(r),JSON.stringify(r)])),xo:Object.assign({},S.x||{})}')
r('subs=(S.p||[]).filter(r=>(last.p||{})[pkey(r)]!==JSON.stringify(r)),i=JSON.stringify(S.i),body={rows};if(i!==last.i)body.settings=S.i;if(!rows.length&&!subs.length&&!body.settings){',
  'subs=(S.p||[]).filter(r=>(last.p||{})[pkey(r)]!==JSON.stringify(r)),xs=xDiff(),i=JSON.stringify(S.i),body={rows};if(i!==last.i)body.settings=S.i;if(!rows.length&&!subs.length&&!xs.length&&!body.settings){')
r('const part={rows:rows.slice(k,k+400),subs:subs.slice(k,k+400)};', 'const part={rows:rows.slice(k,k+400),subs:subs.slice(k,k+400),x:k?[]:xs};')
r('last.p=last.p||{};subs.forEach(r=>last.p[pkey(r)]=JSON.stringify(r));', 'last.p=last.p||{};subs.forEach(r=>last.p[pkey(r)]=JSON.stringify(r));last.xo=Object.assign({},S.x||{});')
r('S.d=leeg();(S.p||[]).forEach(r=>{for(let q=4;q<14;q++)r[q]=null});', 'S.d=leeg();S.x={};(S.p||[]).forEach(r=>{for(let q=4;q<14;q++)r[q]=null});')

r('kk,["Aantal leerlingen",E.a.n||"–","getoetst bij eind"]):', 'kk,["Aantal leerlingen",E.a.n||"–",xTekst(j,"Eind",v,[3,4,5,6,7])||"in de analyse bij eind"]):')
r('kk,["Aantal leerlingen",E.a.n||"–","getoetst"]),', 'kk,["Aantal leerlingen",E.a.n||"–",xTekst(j,ms[0],v,[3,4,5,6,7])||"in de analyse"]),')
# ---------- downloads: jarenregel (max. 5), schoolkop rechts, keuzes rapport, laatste downloads ----------
r('const venster=j=>{const i=JAREN.indexOf(j),f=Math.min(FJ(),i);return JAREN.slice(Math.max(f,i-S.k.nj),i+1)};',
  'let PRINTMODE=false; // true tijdens het maken van een download\n'
  'const PRINTMAX=5,printJaren=j=>{const i=JAREN.indexOf(j),f=Math.min(FJ(),i);return i<0?[]:JAREN.slice(Math.max(f,i-PRINTMAX+1),i+1)},printSync=fn=>{const o=PRINTMODE;PRINTMODE=true;try{return fn()}finally{PRINTMODE=o}};\n'
  'const venster=j=>{if(PRINTMODE)return printJaren(j);const i=JAREN.indexOf(j),f=Math.min(FJ(),i);return JAREN.slice(Math.max(f,i-S.k.nj),i+1)};')
r('schoolLogo(g,X+W-Math.max(g.w(S.i.school,3.8,1),g.w("30 september 2026",3.2))-3,y-.5,12);g.text(S.i.school,X+W,y+6.5,3.8,g.ink,1,"end");g.text(new Date().toLocaleDateString("nl-NL",{day:"numeric",month:"long",year:"numeric"}),X+W,y+12,3.2,g.mut,0,"end");',
  'schoolHead(g,X+W,y);')
r('const models=w=>(w=="alles"?', 'const models=w=>w=="alles"?rapModels():models0(w),models0=w=>(w=="alles"?')
r('function makePdf(w){const d=', 'function makePdf(w){return printSync(()=>makePdf0(w))}\nfunction makePdf0(w){const d=')
r('function preview(w,t=""){', 'function preview(w,t){return printSync(()=>preview0(w,t))}\nfunction preview0(w,t=""){')
r('logEv("rapport-pdf");', 'logEv("rapport-pdf",w=="alles"?rapRec():null);')
r('const logEv=t=>{try{if(LOADED&&!GATE)api("event",{t}).catch(()=>{})}catch{}};', 'const logEv=(t,x)=>{try{if(LOADED&&!GATE)api("event",{t,...(x||{})}).then(()=>{if(x)dlLoad(1)},()=>{})}catch{}};')
# ---------- groepsbespreking: eigen bespreekvragen ----------
r('ligt bij de meeste scholen lager dan de landelijke ambitie.</p></section>`}', 'ligt bij de meeste scholen lager dan de landelijke ambitie.</p></section>${bespreking()}`}')
r('if(i.demo===true)b.demo=true;', 'if(i.demo===true)b.demo=true;if(i.gb&&typeof i.gb=="object"&&(Array.isArray(i.gb.q)||Array.isArray(i.gb.r)))b.gb=i.gb.v==2?{v:2,r:Array.isArray(i.gb.r)?i.gb.r:[],...(Array.isArray(i.gb.q)?{q:i.gb.q}:{})}:{q:i.gb.q,th:Array.isArray(i.gb.th)?i.gb.th:[]};')
r('kleur:S.i.kleur,lvs:S.i.lvs};', 'kleur:S.i.kleur,lvs:S.i.lvs,par:S.i.par,pg:S.i.pg,gb:S.i.gb};')
# Instellingen gesplitst: Instellingen (abonnement, groepen, toetsen, huisstijl, team, account) en Normen en bespreking (normen, doelen, groepsbespreking)
r('["instellingen","Normen en toetsen"]].filter(t=>CAN_EDIT||!["invoer","instellingen"].includes(t[0]))', '["normen","Normen en bespreking"],["instellingen","Instellingen"]].filter(t=>CAN_EDIT||!["invoer","instellingen","normen"].includes(t[0]))')
r('instellingen:"normen",account:"account",dwars:"dwarsdoorsnede"}', 'instellingen:"instellingen",normen:"normen",account:"account",dwars:"dwarsdoorsnede"}')
r('tab=="instellingen"?inst():', 'tab=="instellingen"?inst(1):tab=="normen"?inst(2):')
r('function inst(){const p=x=>x?Math.round(x*100):null;return`<div class="head"><div><h1>Normen en instellingen</h1><p class="lead">Een nieuwe school begint met voorbeeldnormen.', 'function inst(P){const p=x=>x?Math.round(x*100):null;if(P==1)return`<div class="head"><div><h1>Instellingen</h1><p class="lead">Abonnement, groepen, toetssysteem en huisstijl van de school. Wijzigingen gelden voor iedereen van de school. Team en Account en privacy vind je in het menu onder Instellingen.</p></div></div>${IS_ADMIN?aboHtml():""}${parBox()}${toetsen()}${huisstijl()}`;return`<div class="head"><div><h1>Normen en bespreking</h1><p class="lead">Een nieuwe school begint met voorbeeldnormen.')
r('${IS_ADMIN?aboHtml():""}${parBox()}${toetsen()}${huisstijl()}<section id="nn">', '<section id="nn">')
r('</p></section>${bespreking()}`}', '</p></section>${bespreking()}${schoolbespreking()}`}')
r('lvs:S.i.lvs,par:S.i.par,pg:S.i.pg,gb:S.i.gb};', 'lvs:S.i.lvs,par:S.i.par,pg:S.i.pg,gb:S.i.gb,sb:S.i.sb};')
r('if(i.demo===true)b.demo=true;', 'if(i.demo===true)b.demo=true;if(i.sb&&typeof i.sb=="object"&&Array.isArray(i.sb.q))b.sb={q:i.sb.q};')
(out / 'assets/app.js').write_text(js)

body = re.findall(r'<body>(.*?)<script src=', src, re.S)[0]
body = re.sub(r'<style>.*?</style>', '', body, flags=re.S)
body = body.replace('<div class="brand"><b>Jetamania</b><span>Cito-analyse</span></div></div>',
  '<div class="brand"><b>Jetamania</b><span>Groepsresultaten in één oogopslag</span></div><div class="user"><span><em class="sch">{{SCHOOL}}</em><a href="#account" class="me" title="Account en privacy"><b>{{NAME}}</b></a><small class="rl">{{ROLE}}</small><i id="st"></i></span><button type="button" id="fb-open" class="fbb">Feedback</button><form method="post" action="uitloggen.php"><input type="hidden" name="csrf" value="{{CSRF}}"><button>Uitloggen</button></form></div></div>')
body = body.replace('Prototype met fictieve gegevens. Voer hier geen echte leerlinggegevens in.', 'Vul alleen groepsgegevens in: geen namen of andere gegevens van leerlingen.')
assert body.count('</main></div>')==1
body = body.replace('</main></div>', '</main><footer class="appfoot"><span>Bevalt Groepskompas?</span> <button type="button" id="tip-open" class="lnk">Tip een collega</button></footer></div>')
assert '{{NAME}}' in body and 'groepsgegevens' in body
html = ('<!DOCTYPE html>\n<html lang="nl"><head><meta charset="utf-8"><title>Jetamania · {{SCHOOL}}</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">'
        '<link rel="icon" href="assets/logo.svg"><link rel="stylesheet" href="assets/app.css?v={{V}}"></head><body>' + body +
        '<script type="application/json" id="boot">{{BOOT}}</script><script src="assets/jspdf.umd.min.js"></script><script src="assets/app.js?v={{V}}"></script></body></html>\n')
html=html.replace('Jetamania','Groepskompas')
(out / 'inc/app.html').write_text(html)
print('vervangingen', n_repl, 'js', len(js), 'css', len(css))



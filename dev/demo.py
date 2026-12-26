# Bouwt een losse demo-pagina (zonder server) van de online app, met voorbeeldgegevens.
import json, base64, pathlib, sys
J = pathlib.Path('/home/claude/online/jetamania'); OUT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/online/demo/index.html')
css = (J / 'assets/app.css').read_text()
for w in (400, 600, 700):
    b = base64.b64encode((J / f'assets/fonts/fira-sans-latin-{w}-normal.woff2').read_bytes()).decode()
    css = css.replace(f'url(fonts/fira-sans-latin-{w}-normal.woff2)', f'url(data:font/woff2;base64,{b})')
html = (J / 'inc/app.html').read_text()
data = [d if not (d[1] == 'Eind' and d[3] == 8) else d[:4] + [None] * 10 for d in json.loads(pathlib.Path('/home/claude/data.json').read_text())]
boot = {"user": {"id": 1, "name": "Demo Directeur", "email": "directie@demoschool.nl", "role": "beheerder"}, "school": {"name": "OBS De Demo"}, "csrf": "demo", "contact": "info@mijngroepskompas.nl", "billing": "facturen@mijngroepskompas.nl", "tip": "https://www.mijngroepskompas.nl/"}
mock = r'''<script>
// Demo: nep-server in de browser, er wordt niets opgeslagen.
(function(){const D=__DATA__,NU=new Date(),CY=NU.getMonth()>=7?NU.getFullYear():NU.getFullYear()-1,sh=CY-2026;
const rows=D.map(r=>{const y=+r[0].slice(0,4)+sh;return[`${y}-${y+1}`,...r.slice(1)]});
const team={users:[{id:1,name:"Demo Directeur",email:"directie@demoschool.nl",role:"beheerder",active:1,last_login_at:"2026-12-18 09:12:00"},{id:2,name:"Ilse de IB'er",email:"ib@demoschool.nl",role:"ib",active:1,last_login_at:"2026-12-17 15:40:00"},{id:3,name:"Meester Tom",email:"tom@demoschool.nl",role:"leerkracht",active:1,last_login_at:"2026-12-16 08:05:00"}],invites:[{id:9,email:"juf.sanne@demoschool.nl",role:"leerkracht",expires_at:"2026-12-24 10:00:00"}]};
const log=[{created_at:"2026-12-18 09:12:00",name:"Demo Directeur",action:"inloggen",detail:""},{created_at:"2026-12-17 15:41:00",name:"Ilse de IB'er",action:"resultaten opgeslagen",detail:"12 regels"},{created_at:"2026-12-15 11:00:00",name:"Demo Directeur",action:"verwerkersovereenkomst geaccepteerd",detail:"VWO-4.0/2026-12"}];
// groep 4 en 6 hebben twee groepen met eigen namen; de leerjaartotalen worden netjes verdeeld
const PG={"4":["4 Noord","4 Zuid"],"6":["6A","6B"]},subs=[];
rows.forEach((r,ri)=>{if(!PG[r[3]]||r[4]==null)return;const n=r[4],a=Math.floor(n/2),b=n-a,sp=x=>{if(x==null)return[null,null];const xa=Math.round(x*a/n);return[xa,x-xa]};
 const d=(((ri*7)%4)+1)*(ri%2?1:-1)*1.1,va=r[10]==null?null:Math.round((r[10]+d)*10)/10,vb=r[10]==null?null:Math.round(((r[10]*n-va*a)/b)*10)/10;
 const A=[r[0],r[1],r[2],r[3],a],B=[r[0],r[1],r[2],r[3],b];const la=[5,6,7,8,9].map(i=>r[i]==null?null:Math.round(r[i]*a/n));if(la.every(x=>x!=null)){let df=a-la.reduce((t,x)=>t+x,0),k=0;while(df!=0&&k<50){const i=k%5;if(df>0){la[i]++;df--}else if(la[i]>0&&la[i]>0&&r[5+i]-la[i]<(r[5+i])){la[i]--;df++}k++}}for(let i=5;i<10;i++){const p=la[i-5];A.push(p);B.push(r[i]==null||p==null?null:r[i]-p)}A.push(va);B.push(vb);for(let i=11;i<14;i++){const[p,q]=sp(r[i]);A.push(p);B.push(q)}
 subs.push([...A,"A"],[...B,"B"])});
// niet meegetelde leerlingen in het laatste schooljaar (bv. een doublure of een nieuwkomer); aantal = meegeteld
const LY=rows.reduce((m,r)=>r[4]!=null&&r[0]>m?r[0]:m,""),X=[];
rows.forEach(r=>{if(r[0]!=LY||r[4]==null)return;if(r[3]==5)X.push([r[0],r[1],r[2],5,"",2]);if(r[3]==7&&r[2]=="Begrijpend lezen")X.push([r[0],r[1],r[2],7,"",1])});
subs.forEach(s=>{if(s[0]==LY&&s[3]==4&&s[14]=="A"&&s[2]=="Spelling"&&s[4]!=null){X.push([s[0],s[1],s[2],4,"A",1]);X.push([s[0],s[1],s[2],4,"",1])}});
const NM=["Ilse de IB'er","Demo Directeur"],meta=rows.map((r,i)=>[r.slice(0,4).join("|"),`${r[0].slice(5)}-0${r[1]=="Midden"?2:6}-1${i%9} 1${i%8}:2${i%6}:00`,NM[i%2]]);
const vers=[{id:5,created_at:"2026-12-17 15:41:00",kind:"automatisch",note:"",nrows:276,name:"Ilse de IB'er"},{id:4,created_at:"2026-12-15 11:05:00",kind:"opgeslagen",note:"",nrows:270,name:"Demo Directeur"},{id:3,created_at:"2026-07-02 16:10:00",kind:"automatisch",note:"",nrows:252,name:"Ilse de IB'er"},{id:2,created_at:"2026-02-10 15:00:00",kind:"opgeslagen",note:"",nrows:230,name:"Ilse de IB'er"},{id:1,created_at:"2026-02-09 18:00:00",kind:"automatisch",note:"",nrows:226,name:"Demo Directeur"}];
let ABO={plan:"proef",free_until:"2027-04-30",cancel_before:"2027-05-01",pupils:186,price:1,vat:21,invoices:[]};
let DLS=[{id:2,kind:"teambespreking-pptx",settings:{vakken:["Begrijpend lezen","Rekenen-Wiskunde","Spelling","Technisch lezen (DMT)"],met:"Eind",jaar:LY,o:{school:true,groepen:true,dwars:true,ref:true,vragen:true}},summary:"Alle vakken, eindmeting "+LY+": trend van de school, groepen, dwarsdoorsnede, referentieniveaus, bespreekvragen",created_at:"2026-12-17 15:20:00",name:"Ilse de IB'er"},{id:1,kind:"groepsanalyse-pdf",settings:{vak:"Rekenen-Wiskunde",jaar:LY,which:"all",gr:6},summary:"Alle groepen, Rekenen-Wiskunde · 2021-2022 t/m "+LY,created_at:"2026-12-16 09:05:00",name:"Demo Directeur"}];
const dlAdd=b=>{if(b&&b.s&&b.sum){const d=new Date(),p=n=>String(n).padStart(2,"0");DLS.unshift({id:Date.now(),kind:b.t,settings:b.s,summary:b.sum,created_at:`${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:00`,name:"Demo Directeur"});DLS.splice(20)}return{ok:true}};
const ans=(a,b)=>a=="event"?dlAdd(b):a=="downloads"?{downloads:DLS.slice(0,5)}:a=="logo_save"?{logo:b&&b.data}:a=="logo_delete"?{ok:true}:a=="abonnement"?ABO:a=="abonnement_save"?(ABO={...ABO,pupils:+(b&&b.pupils)||ABO.pupils}):a=="versions"?{versions:vers}:a=="state"?{rows,subs,x:X,logo:__LOGO__,meta,settings:{pg:PG},school:{name:"OBS De Demo",dpa:true,dpa_at:"2026-12-15 11:00:00",dpa_by:"D. Directeur, directeur",dpa_version:"VWO-4.0/2026-12"},me:{privacy_ok:true}}:a=="team"?team:a=="log"?{log}:a=="invite"?{link:"https://www.mijngroepskompas.nl/uitnodiging.php?token=demo",mailed:true}:a=="user_link"?{link:"https://www.mijngroepskompas.nl/wachtwoord-herstel.php?token=demo"}:{ok:true};
const of=window.fetch;window.fetch=(u,o)=>{const m=String(u).match(/api\.php\?a=(\w+)/);if(!m)return of(u,o);return new Promise(r=>setTimeout(()=>r(new Response(JSON.stringify(ans(m[1],(()=>{try{return JSON.parse(o&&o.body||"{}")}catch(e){return{}}})())),{status:200,headers:{"Content-Type":"application/json"}})),150))};
document.addEventListener("submit",e=>{e.preventDefault();alert("Dit is een demo: uitloggen werkt hier niet.")},true);
document.addEventListener("click",e=>{const a=e.target.closest("a[href]");if(a&&/\.php/.test(a.getAttribute("href"))){e.preventDefault();alert("Dit is een demo: deze pagina staat op de echte site.")}},true);})();
</script>'''.replace('__DATA__', json.dumps(data, separators=(',', ':'))).replace('__LOGO__', json.dumps('data:image/png;base64,' + base64.b64encode((J / 'dev/demo-logo.png').read_bytes()).decode()))
for k, v in {'{{BOOT}}': json.dumps(boot), '{{NAME}}': 'Demo Directeur', '{{ROLE}}': 'Directie (beheerder)', '{{SCHOOL}}': 'OBS De Demo', '{{CSRF}}': 'demo', '{{V}}': '1'}.items():
    html = html.replace(k, v)
html = html.replace('<link rel="stylesheet" href="assets/app.css?v=1">', '<style>' + css + '</style>')
html = html.replace('<link rel="icon" href="assets/logo.svg">', '<link rel="icon" href="data:image/svg+xml;base64,' + base64.b64encode((J / 'assets/logo.svg').read_bytes()).decode() + '">')
html = html.replace('<script src="assets/jspdf.umd.min.js"></script>', '<script>' + (J / 'assets/jspdf.umd.min.js').read_text() + '</script><script>' + (J / 'assets/pptxgen.bundle.js').read_text() + '</script>' + mock)
html = html.replace('<script src="assets/app.js?v=1"></script>', '<script>' + (J / 'assets/app.js').read_text() + '</script>')
html = html.replace('Vul alleen groepsgegevens in: geen namen of andere gegevens van leerlingen.', 'Demo met fictieve gegevens. Wijzigingen worden niet bewaard.')
OUT.parent.mkdir(parents=True, exist_ok=True); OUT.write_text(html); print(OUT, len(html))

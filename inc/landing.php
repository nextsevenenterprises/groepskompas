<?php
// Openbare productpagina van Groepskompas (voor wie niet is ingelogd).
declare(strict_types=1);
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');
header('X-Frame-Options: DENY');
header("Content-Security-Policy: default-src 'self'; script-src 'none'; style-src 'self'; img-src 'self' data:; font-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'");
if (is_https()) header('Strict-Transport-Security: max-age=31536000');
referral_visit();
$contact = defined('CONTACT_EMAIL') ? CONTACT_EMAIL : PRIVACY_CONTACT;
require_once __DIR__ . '/aanbod.php';
$camp = campaign_scan(); // persoonlijke code uit een brief (?c=GK-XXXX)
$mail = 'aanmelden.php';
// verwijzen: alleen de openbare homepage delen, zonder JavaScript
$home = url('');
$tipTekst = 'Ik kwam Groepskompas tegen: je zet de toetsresultaten van je school in een paar minuten om in analyses en bespreekvragen voor het team. De eerste meting is gratis. ' . $home;
$tipMail = 'mailto:?subject=' . rawurlencode('Tip: Groepskompas voor je toetsanalyses') . '&body=' . rawurlencode("Hoi,\n\n" . $tipTekst . "\n");
$tipApp = 'https://wa.me/?text=' . rawurlencode($tipTekst);
$hostLoc = defined('HOSTING_LOCATION') && HOSTING_LOCATION !== '' ? HOSTING_LOCATION : 'de EU';
// foto's voor 'Wie zijn wij': zet assets/site/tamara.jpg en jelmer.jpg neer, anders tonen we initialen
$foto = fn(string $n) => is_file(__DIR__ . '/../assets/site/' . $n . '.jpg') ? 'assets/site/' . $n . '.jpg' : '';
// echte ervaringen van scholen: pas toevoegen met toestemming, [quote, naam, functie en school]
$ervaringen = [];
?><!DOCTYPE html>
<html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Groepskompas · Groepsresultaten in één oogopslag</title>
<meta name="description" content="Groepskompas: toetsresultaten (Cito, IEP of Boom) van je school op groepsniveau in één oogopslag. Eigen normen, groei door de jaren, teambespreking en groepsanalyses. De eerste meting is gratis.">
<link rel="icon" href="assets/logo.svg"><link rel="stylesheet" href="assets/site.css?v=<?= h(asset_version('site.css')) ?>"></head>
<body>
<header class="top"><div class="wrap nav"><span class="brand"><img src="assets/logo-op-teal.svg" alt="" width="40" height="40"><span><b>Groepskompas</b>Groepsresultaten in één oogopslag</span></span>
<a class="btn light" href="login.php">Inloggen</a></div>
<?php if ($camp): ?><div class="wrap"><p class="camp" role="status">Welkom<?= $camp['school_label'] !== '' ? ' ' . h($camp['school_label']) : '' ?>! Met je persoonlijke code <b><?= h($camp['code']) ?></b> meld je je school direct aan. <a class="btn or" href="aanmelden.php">School aanmelden</a> <a class="btn" href="demo.php">Bekijk de demo</a></p></div><?php endif; ?>
<?php $fl = $_SESSION['flash'] ?? ''; unset($_SESSION['flash']); if ($fl): ?><div class="wrap"><p class="flash" role="status"><?= h($fl) ?></p></div><?php endif; ?>
<div class="wrap hero"><div>
<p class="free">Eerste meting gratis</p>
<p class="eyebrow">Voor schoolleiders en intern begeleiders</p>
<p class="pain">Na de LVS-toetsen weer uren kwijt aan tabellen?</p>
<h1>Van Cito-uitslag naar teambespreking</h1>
<p class="lead">Groepskompas maakt van je groepsgemiddelden in een paar minuten analyses en bespreekvragen: per groep, per vak, midden- en/of eindmeting, door de jaren heen. Voor Cito, IEP en Boom LVS.<br><b>Minder tijd voor cijfers, meer tijd voor goed onderwijs.</b></p>
<p class="cta"><a class="btn or" href="<?= h($mail) ?>">School aanmelden</a> <a class="btn light" href="demo.php">Probeer de demo</a></p>
<p class="risk">Eerste meting gratis · kosteloos opzeggen tot 1 mei 2027 · geen creditcard nodig</p>
<p class="small">De demo is een fictieve school; je opent hem met je e-mailadres. Liever op papier? <a href="#voorbeeld">Bekijk de voorbeelden</a> · <a href="#delen">Tip een collega</a></p>
</div><img class="shot" src="assets/site/start.jpg" alt="Startscherm van Groepskompas met de resultaten per vak en groep" width="700" height="560"></div>
</header>

<main>
<section class="trust"><div class="wrap trustl">
<span><b>Geen leerlingnamen</b> alleen aantallen en gemiddelden per groep</span>
<span><b>Verwerkersovereenkomst</b> model 4.0 Privacyconvenant Onderwijs · <a href="verwerkersovereenkomst.php">lees en download</a></span>
<span><b>Hosting in <?= h($hostLoc) ?></b> versleuteld, zonder tracking of advertenties</span>
<span><b>Gemaakt door een IB'er</b> voor intern begeleiders en schoolleiders</span>
</div></section>
<section class="wrap"><h2>Wat kun je ermee?</h2>
<div class="grid">
<div class="f"><h3>Alles op één plek</h3><p>Gemiddelde vaardigheidsscore, niveau I t/m V en referentieniveaus voor begrijpend lezen, rekenen-wiskunde, spelling en technisch lezen.</p></div>
<div class="f"><h3>Je eigen normen</h3><p>Stel per vak en groep je eigen schoolnormen in. Groen of rood laat meteen zien waar je staat.</p></div>
<div class="f"><h3>Groei door de jaren</h3><p>Midden- en/of eindmeting, per vak, door de jaren heen, groei per schooljaar en dezelfde leerlingen door de groepen heen (cohort).</p></div>
<div class="f"><h3>Teambespreking in één klik</h3><p>Een kant-en-klare PowerPoint: van het grote schoolbeeld naar de verschillen tussen groepen, met bespreekvragen.</p></div>
<div class="f"><h3>Groepsanalyses</h3><p>Per groep een A4 met de cijfers en een invulblad: wat valt op, hoe verklaren we het, wat doen we in de klas.</p></div>
<div class="f"><h3>Samen werken</h3><p>Eigen accounts voor directie, intern begeleider en leerkrachten. Elke wijziging wordt bewaard en is terug te zetten.</p></div>
</div></section>

<section class="wrap quote"><p class="qk">Gemaakt door een intern begeleider, voor intern begeleiders</p><div class="qwrap"><?php $ft = $foto('tamara'); ?><?= $ft ? '<img class="av" src="' . h($ft) . '" alt="Tamara van Meersbergen" width="120" height="120">' : '<span class="av ini" aria-hidden="true">TM</span>' ?><blockquote><p>“In de bespreking ging het vaak over hóe we de cijfers lieten zien, in plaats van over wat ze betekenen voor ons onderwijs.”</p><footer>Tamara van Meersbergen, intern begeleider en bedenker van Groepskompas</footer></blockquote></div></section>
<?php if ($ervaringen): ?><section class="wrap ervaringen"><h2>Ervaringen van scholen</h2><div class="grid"><?php foreach ($ervaringen as [$q, $n, $f]): ?><blockquote class="f"><p>“<?= h($q) ?>”</p><footer><b><?= h($n) ?></b>, <?= h($f) ?></footer></blockquote><?php endforeach; ?></div></section><?php endif; ?>

<section class="band"><div class="wrap two"><div><h2>Van cijfers naar het gesprek</h2><p>De grafieken laten zien wat er gebeurt: groei van midden naar eind, de normlijn erdoor, en hoe dat zich door de jaren ontwikkelt. Geen spreadsheets meer bijhouden; vul de groepsresultaten in en de analyses staan klaar.</p></div>
<img class="shot" src="assets/site/school.jpg" loading="lazy" alt="Grafiek met het schoolgemiddelde van midden- naar eindmeting door de jaren" width="700" height="291"></div></section>

<section class="wrap two rev"><img class="shot" src="assets/site/ppt.jpg" loading="lazy" alt="Dia uit de PowerPoint voor de teambespreking" width="600" height="338"><div><h2>Klaar voor de teamvergadering</h2><p>Download met één klik een PowerPoint of PDF-rapport. Begin groot met de school, zoom in op de groepen en sluit af met vragen waar het team zelf de antwoorden op geeft.</p></div></section>

<section class="band"><div class="wrap two"><div><h2>Per groep de diepte in</h2><p>De groepsanalyse zet de kerncijfers op een rij en laat ruimte voor het gesprek: welke leerlingen vragen aandacht, wat doen we tot de volgende meting anders, en wie doet wat.</p></div>
<img class="shot narrow" src="assets/site/groepsanalyse.jpg" loading="lazy" alt="Invulblad van de groepsanalyse" width="310" height="438"></div></section>

<section class="wrap" id="invoer"><h2>Zo voer je de gegevens in</h2>
<p class="intro">Je hebt alleen de groepsoverzichten uit je leerlingvolgsysteem nodig. Per groep, vak en meting vul je een paar getallen over; namen of andere leerlinggegevens komen er niet in.</p>
<div class="two start">
<ol class="steps">
<li><b>Accounts.</b> De directie krijgt een uitnodiging, accepteert de verwerkersovereenkomst en nodigt de intern begeleider en leerkrachten uit. Iedereen heeft een eigen account.</li>
<li><b>Normen.</b> Bij Instellingen staan voorbeeldnormen klaar. Pas ze aan naar de normen van je school: de vaardigheidsscore per groep, het percentage op niveau I t/m III (of een andere verdeling) en de doelen voor de referentieniveaus.</li>
<li><b>Cijfers overnemen.</b> Zoek in je leerlingvolgsysteem het groepsoverzicht van de toets op. Neem per groep over: het aantal getoetste leerlingen, het aantal per niveau I t/m V, de gemiddelde vaardigheidsscore en, vanaf groep 6, de aantallen per referentieniveau (nog niet 1F, 1F, 2F/1S).</li>
<li><b>Invullen.</b> Kies op de pagina Invoer het schooljaar, de meting en het vak en vul de tabel in. De controle zegt meteen of de aantallen kloppen. Alles wordt automatisch opgeslagen, met versies die je kunt terugzetten.</li>
<li><b>Bespreken.</b> De analyses staan direct klaar. Download het rapport, de groepsanalyses of de PowerPoint voor de teamvergadering.</li>
</ol>
<img class="shot" src="assets/site/invoer.jpg" loading="lazy" alt="Invoerpagina met per groep het aantal leerlingen, niveau I t/m V, de vaardigheidsscore en een controle" width="700" height="700"></div>
<p class="small dark">Groep 8 maakt alleen de begintoets (B8); die vul je in bij de middenmeting. Je kunt resultaten invoeren vanaf schooljaar 2010-2011, dus ook eerdere jaren voor de trend.</p></section>

<section class="band" id="voorbeeld"><div class="wrap"><h2>Bekijk een voorbeeld</h2>
<p class="intro">Zo ziet het eruit voor een fictieve school, OBS De Demo. Liever zelf rondklikken? <a href="demo.php">Open de demo</a>. Bekijk van elk voorbeeld de eerste pagina, of vraag hieronder de volledige voorbeelden aan. Met je eigen schoollogo en schoolkleuren.</p>
<div class="grid">
<a class="dl" href="assets/site/proef-groepsanalyses.pdf" target="_blank" rel="noopener"><b>Groepsanalyses (PDF)</b><span>Per groep de cijfers en een invulblad voor de groepsbespreking. Om te printen voor de teamvergadering.</span><em>Eerste pagina bekijken</em></a>
<a class="dl" href="assets/site/proef-teambespreking.pdf" target="_blank" rel="noopener"><b>Teambespreking (PowerPoint)</b><span>Van het schoolbeeld naar de verschillen tussen groepen, met bespreekvragen. Zelf aan te passen.</span><em>Eerste dia bekijken</em></a>
<a class="dl" href="assets/site/proef-rapport.pdf" target="_blank" rel="noopener"><b>Volledig rapport (PDF)</b><span>Alle analyses voor één vak op A4: school, groepen, cohorten en referentieniveaus.</span><em>Eerste pagina bekijken</em></a>
</div>
<div class="leadbox"><h3>Ontvang de volledige voorbeelden</h3><p>Vul je gegevens in. Je ziet de voorbeelden meteen en krijgt de link ook per e-mail.</p>
<?php include __DIR__ . '/leadform.php'; ?></div></div></section>

<section class="wrap"><h2>Privacy voorop</h2>
<div class="grid">
<div class="f"><h3>Alleen groepsgegevens</h3><p>Groepskompas bewaart geen namen of gegevens van leerlingen, alleen aantallen en gemiddelden per groep.</p></div>
<div class="f"><h3>Verwerkersovereenkomst</h3><p>Volgens het model 4.0 van het Privacyconvenant Onderwijs. De school blijft eigenaar van alle gegevens.</p></div>
<div class="f"><h3>Veilig in de EU</h3><p>Versleutelde verbinding, hosting in de EU, geen tracking of advertenties. Lees de <a href="privacy.php">privacyverklaring</a>.</p></div>
</div></section>

<section class="wrap prijs" id="prijs"><h2>Wat kost het?</h2>
<div class="pr"><div class="prbig"><b>€ 1</b><span>per leerling in groep 3 t/m 8<br>per schooljaar, excl. btw (€ 1,21 incl. btw)</span></div>
<ul class="prl"><li><b>De eerste meting is gratis.</b> Meld je school aan vóór 1 maart 2027, dan betaal je niets voor de middenmeting van 2027.</li>
<li>Je betaalt alleen voor de leerlingen waarvoor je Groepskompas gebruikt; groep 1 en 2 tellen niet mee.</li>
<li>Voorbeeld: 150 leerlingen in groep 3 t/m 8 = <b>€ 181,50 per schooljaar incl. 21% btw</b> (€ 150 excl. btw).</li>
<li>Eén factuur per schooljaar. Opzeggen kan kosteloos tot 1 mei 2027.</li>
<li>Meerdere scholen in één stichting? Dan maken we een prijs op maat.</li></ul></div>
<p class="cta"><a class="btn or" href="<?= h($mail) ?>">School aanmelden</a> <a class="btn" href="demo.php">Probeer de demo</a></p>
<p class="risk dark">Eerste meting gratis · kosteloos opzeggen tot 1 mei 2027 · geen creditcard nodig</p></section>

<section class="band" id="faq"><div class="wrap narrowish"><h2>Veelgestelde vragen</h2>
<h3 class="faqh">Kosten en aanmelden</h3><div class="faq">
<details><summary>Wat kost Groepskompas?</summary><p><?= h(aanbod_tekst()) ?></p></details>
<details><summary>Hoe tellen we het aantal leerlingen?</summary><p>Je betaalt alleen voor de leerlingen waarvoor je Groepskompas gebruikt: groep 3 tot en met 8. Groep 1 en 2 tellen niet mee. De directie vult het aantal zelf in en kan het later aanpassen bij Instellingen.</p></details>
<details><summary>Hoe betalen we?</summary><p>Je ontvangt één factuur per schooljaar, op naam van de school of het bestuur. Geen creditcard, geen maandbedragen.</p></details>
<details><summary>Wat als we na de gratis meting niet verder willen?</summary><p>Stuur vóór 1 mei 2027 één mail. Je betaalt niets en kunt je gegevens eerst downloaden; daarna verwijderen we ze.</p></details>
<details><summary>Is er een aanbod voor stichtingen?</summary><p>Zeker. Meldt een stichting meerdere scholen aan, dan passen we de prijs daarop aan en krijg je één afspraak en één factuur. Neem contact met ons op voor een aanbod op maat.</p></details>
</div>
<h3 class="faqh">Werken met Groepskompas</h3><div class="faq">
<details><summary>Welke toetsen kan ik gebruiken?</summary><p>De midden- en eindmetingen voor groep 3 t/m 7, en de begintoets (B8) voor groep 8. Standaard Cito (Leerling in beeld / LOVS); werkt je school met IEP of Boom LVS, dan kies je dat bij Instellingen.</p></details>
<details><summary>Hoeveel werk is het invoeren?</summary><p>Je neemt per groep, vak en meting een paar getallen over uit het groepsoverzicht van je leerlingvolgsysteem. De controle laat meteen zien of de aantallen kloppen.</p></details>
<details><summary>Is er een koppeling met ParnasSys of Esis?</summary><p>Nog niet. Je neemt de groepscijfers over; leerlinggegevens heb je niet nodig.</p></details>
<details><summary>Kunnen we eerdere jaren invoeren?</summary><p>Ja, vanaf schooljaar 2010-2011. Zo zie je meteen de trend door de jaren.</p></details>
<details><summary>Wie kan erin werken?</summary><p>De directie, de intern begeleider en leerkrachten, elk met een eigen account. Elke wijziging wordt bewaard en is terug te zetten.</p></details>
</div>
<h3 class="faqh">Privacy</h3><div class="faq">
<details><summary>Komen er leerlinggegevens in?</summary><p>Nee. Groepskompas bewaart alleen aantallen en gemiddelden per groep, geen namen of andere gegevens van leerlingen.</p></details>
<details><summary>Hoe is de privacy geregeld?</summary><p>Met een verwerkersovereenkomst volgens het model van het Privacyconvenant Onderwijs. De school blijft eigenaar van de gegevens. Lees de <a href="privacy.php">privacyverklaring</a>.</p></details>
</div>
<p class="cta"><a class="btn or" href="<?= h($mail) ?>">School aanmelden</a> <a class="btn" href="login.php">Inloggen</a></p></div></section>
<section class="wrap about"><h2>Over ons</h2>
<div class="two start">
<p><?php $ft = $foto('tamara'); ?><?= $ft ? '<img class="av sm" src="' . h($ft) . '" alt="" width="72" height="72">' : '<span class="av sm ini" aria-hidden="true">TM</span>' ?><b>Tamara van Meersbergen</b> is intern begeleider op een basisschool. Ze miste een systeem waarin je alles kunt doen en elke tabel kunt maken die je nodig hebt voor de schoolbespreking en de groepsanalyses. Dus begon ze zelf, met een kleine Excel-tabel. Zij zorgt voor de inhoud.</p>
<p><?php $fj = $foto('jelmer'); ?><?= $fj ? '<img class="av sm" src="' . h($fj) . '" alt="" width="72" height="72">' : '<span class="av sm ini" aria-hidden="true">JB</span>' ?><b>Jelmer van Beek</b> bouwt applicaties. Samen met Tamara maakte hij van die Excel-tabel Groepskompas, en hij zorgt voor de techniek erachter. Ons doel: minder tijd voor cijfers, meer tijd voor goed onderwijs.</p>
</div></section>
<section class="band delen" id="delen"><div class="wrap narrowish"><h2>Tip een collega</h2>
<p>Ken je een intern begeleider of schoolleider op een andere school die hier ook iets aan heeft? Stuur Groepskompas door.</p>
<p class="cta"><a class="btn" href="<?= h($tipMail) ?>">Mail een collega</a> <a class="btn" href="<?= h($tipApp) ?>" target="_blank" rel="noopener">Deel via WhatsApp</a></p>
<label class="copyl">Of kopieer de link<input class="copy" readonly value="<?= h($home) ?>"></label>
</div></section>
</main>
<footer class="wrap foot"><span>Groepskompas is een product van <?= h(defined('COMPANY_NAME') ? COMPANY_NAME : 'NextSeven Enterprises B.V.') ?></span> · <a href="demo.php">Demo</a> · <a href="#faq">Veelgestelde vragen</a> · <a href="privacy.php">Privacyverklaring</a> · <a href="verwerkersovereenkomst.php">Verwerkersovereenkomst</a> · <a href="login.php">Inloggen</a></footer>
</body></html>

<?php
// Openbare productpagina van Groepskompas (voor wie niet is ingelogd).
declare(strict_types=1);
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');
header('X-Frame-Options: DENY');
header("Content-Security-Policy: default-src 'self'; script-src 'none'; style-src 'self'; img-src 'self' data:; font-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'");
if (is_https()) header('Strict-Transport-Security: max-age=31536000');
$contact = defined('CONTACT_EMAIL') ? CONTACT_EMAIL : PRIVACY_CONTACT;
$mail = 'mailto:' . $contact . '?subject=' . rawurlencode('Account aanvragen voor Groepskompas');
?><!DOCTYPE html>
<html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Groepskompas · Groepsresultaten in één oogopslag</title>
<meta name="description" content="Groepskompas: Cito-resultaten van je school op groepsniveau in één oogopslag. Eigen normen, groei door de jaren, teambespreking en groepsanalyses. Nu nog kostenvrij.">
<link rel="icon" href="assets/logo.svg"><link rel="stylesheet" href="assets/site.css?v=<?= h(APP_VERSION) ?>"></head>
<body>
<header class="top"><div class="wrap nav"><span class="brand"><img src="assets/logo.svg" alt="" width="40" height="40"><span><b>Groepskompas</b>Groepsresultaten in één oogopslag</span></span>
<a class="btn light" href="login.php">Inloggen</a></div>
<div class="wrap hero"><div>
<p class="free">Nu nog kostenvrij</p>
<h1>Zie in één oogopslag hoe je groepen ervoor staan</h1>
<p class="lead">Groepskompas zet de Cito-resultaten van je school om in heldere overzichten: per groep, per vak, door de jaren heen en getoetst aan je eigen schoolnormen. Zo gaat het teamgesprek over wat je morgen in de klas anders doet.</p>
<p class="cta"><a class="btn or" href="<?= h($mail) ?>">Account aanvragen</a> <a class="btn light" href="login.php">Inloggen</a></p>
<p class="small">Voor basisscholen · alleen groepsgegevens, geen leerlinggegevens · AVG-proof</p>
</div><img class="shot" src="assets/site/start.jpg" alt="Startscherm van Groepskompas met de resultaten per vak en groep" width="700" height="443"></div>
</header>

<main>
<section class="wrap"><h2>Wat kun je ermee?</h2>
<div class="grid">
<div class="f"><h3>Alles op één plek</h3><p>Gemiddelde vaardigheidsscore, niveau I t/m V en referentieniveaus voor begrijpend lezen, rekenen-wiskunde, spelling en technisch lezen.</p></div>
<div class="f"><h3>Je eigen normen</h3><p>Stel per vak en groep je eigen schoolnormen in. Groen of rood laat meteen zien waar je staat.</p></div>
<div class="f"><h3>Groei door de jaren</h3><p>Midden- en eindmeting naast elkaar, groei per schooljaar en dezelfde leerlingen door de groepen heen (cohort).</p></div>
<div class="f"><h3>Teambespreking in één klik</h3><p>Een kant-en-klare PowerPoint: van het grote schoolbeeld naar de verschillen tussen groepen, met bespreekvragen.</p></div>
<div class="f"><h3>Groepsanalyses</h3><p>Per groep een A4 met de cijfers en een invulblad: wat valt op, hoe verklaren we het, wat doen we in de klas.</p></div>
<div class="f"><h3>Samen werken</h3><p>Eigen accounts voor directie, intern begeleider en leerkrachten. Elke wijziging wordt bewaard en is terug te zetten.</p></div>
</div></section>

<section class="band"><div class="wrap two"><div><h2>Van cijfers naar het gesprek</h2><p>De grafieken laten zien wat er gebeurt: groei van midden naar eind, de normlijn erdoor, en hoe dat zich door de jaren ontwikkelt. Geen spreadsheets meer bijhouden; vul de groepsresultaten in en de analyses staan klaar.</p></div>
<img class="shot" src="assets/site/school.jpg" alt="Grafiek met het schoolgemiddelde van midden- naar eindmeting door de jaren" width="700" height="253"></div></section>

<section class="wrap two rev"><img class="shot" src="assets/site/ppt.jpg" alt="Dia uit de PowerPoint voor de teambespreking" width="600" height="337"><div><h2>Klaar voor de teamvergadering</h2><p>Download met één klik een PowerPoint of PDF-rapport. Begin groot met de school, zoom in op de groepen en sluit af met vragen waar het team zelf de antwoorden op geeft.</p></div></section>

<section class="band"><div class="wrap two"><div><h2>Per groep de diepte in</h2><p>De groepsanalyse zet de kerncijfers op een rij en laat ruimte voor het gesprek: welke leerlingen vragen aandacht, wat doen we tot de volgende meting anders, en wie doet wat.</p></div>
<img class="shot narrow" src="assets/site/groepsanalyse.jpg" alt="Invulblad van de groepsanalyse" width="310" height="438"></div></section>

<section class="wrap"><h2>Privacy voorop</h2>
<div class="grid">
<div class="f"><h3>Alleen groepsgegevens</h3><p>Groepskompas bewaart geen namen of gegevens van leerlingen, alleen aantallen en gemiddelden per groep.</p></div>
<div class="f"><h3>Verwerkersovereenkomst</h3><p>Volgens het model 4.0 van het Privacyconvenant Onderwijs. De school blijft eigenaar van alle gegevens.</p></div>
<div class="f"><h3>Veilig in de EU</h3><p>Versleutelde verbinding, hosting in de EU, geen tracking of advertenties. Lees de <a href="privacy.php">privacyverklaring</a>.</p></div>
</div></section>

<section class="band"><div class="wrap"><h2>Veelgestelde vragen</h2>
<h3>Wat kost het?</h3><p>Groepskompas is nu nog kostenvrij. Verandert dat, dan hoor je het ruim van tevoren en beslis je zelf of je doorgaat. Je gegevens kun je altijd downloaden.</p>
<h3>Welke toetsen?</h3><p>De midden- en eindmetingen van de Cito-toetsen (LOVS) voor groep 3 t/m 7, en de begintoets (B8) voor groep 8.</p>
<h3>Hoe begin ik?</h3><p>Vraag een account aan voor je school. De directie krijgt een uitnodiging, accepteert de verwerkersovereenkomst en nodigt daarna het team uit.</p>
<p class="cta"><a class="btn or" href="<?= h($mail) ?>">Account aanvragen</a> <a class="btn" href="login.php">Inloggen</a></p></div></section>
</main>
<footer class="wrap foot"><span>Groepskompas is een product van <?= h(defined('COMPANY_NAME') ? COMPANY_NAME : 'NextSeven Enterprises B.V.') ?></span> · <a href="privacy.php">Privacyverklaring</a> · <a href="verwerkersovereenkomst.php">Verwerkersovereenkomst</a> · <a href="login.php">Inloggen</a></footer>
</body></html>

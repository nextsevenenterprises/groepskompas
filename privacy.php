<?php
declare(strict_types=1);
require __DIR__ . '/inc/app.php';
require __DIR__ . '/inc/legal.php';
start_session();
page_head('Privacyverklaring');
$co = h(c('COMPANY_NAME', 'NextSeven Enterprises B.V.'));
?>
<div class="prose">
<h1>Privacyverklaring Groepskompas</h1>
<p class="small">Versie <?= h(PRIVACY_VERSION) ?>. Deze verklaring gaat over de webapplicatie Groepskompas voor het analyseren van Cito-resultaten op groepsniveau.</p>

<h2>In het kort</h2>
<ul>
<li>Groepskompas bewaart <b>geen gegevens van individuele leerlingen</b>: alleen aantallen, niveauverdelingen en gemiddelde scores per groep.</li>
<li>Van medewerkers van de school bewaren we alleen wat nodig is om in te loggen en de dienst veilig te houden.</li>
<li>De school is eigenaar van de gegevens. <?= $co ?> verwerkt ze alleen in opdracht van de school.</li>
<li>Alles staat op servers in de Europese Unie. Geen tracking, geen advertenties, geen verkoop van gegevens.</li>
</ul>

<h2>Wie is verantwoordelijk?</h2>
<p>De school (het bevoegd gezag) die Groepskompas gebruikt, is <b>verwerkingsverantwoordelijke</b>: de school bepaalt waarom en hoe de gegevens worden gebruikt. <?= $co ?> is <b>verwerker</b> en levert Groepskompas in opdracht van de school. Daarover sluiten de school en <?= $co ?> een <a href="verwerkersovereenkomst.php">verwerkersovereenkomst</a> volgens het model van het Privacyconvenant Onderwijs.</p>
<p><?= $co ?>, <?= h(c('COMPANY_ADDRESS')) ?>, KvK <?= h(c('COMPANY_KVK')) ?>. Contact over privacy: <?= h(c('PRIVACY_CONTACT', 'via de school')) ?>.</p>

<h2>Welke gegevens en waarvoor?</h2>
<table><thead><tr><th>Gegevens</th><th>Van wie</th><th>Waarvoor</th></tr></thead><tbody>
<tr><td>Naam, e-mailadres en rol</td><td>Medewerkers met een account</td><td>Inloggen, rechten bepalen, uitnodigingen en wachtwoordherstel versturen</td></tr>
<tr><td>Wachtwoord (als hash), inlogmomenten, mislukte pogingen</td><td>Medewerkers</td><td>Beveiliging van accounts en blokkeren van misbruik</td></tr>
<tr><td>Logboek van acties, met versleuteld (gehasht) IP-adres</td><td>Medewerkers</td><td>Kunnen nagaan wie wat heeft gewijzigd; onderzoek bij een beveiligingsincident</td></tr>
<tr><td>Groepsresultaten: aantal leerlingen, verdeling over niveau I t/m V, gemiddelde vaardigheidsscore, aantallen per referentieniveau</td><td>Groepen (geen individuele leerlingen)</td><td>Analyses en rapporten voor de school</td></tr>
<tr><td>Normen en instellingen</td><td>De school</td><td>Resultaten toetsen aan de eigen normen</td></tr>
</tbody></table>
<p>Groepsgegevens zijn in de regel niet tot één leerling te herleiden. Bij een heel kleine groep kan dat wel; daarom vragen we scholen geen resultaten in te voeren van groepen met minder dan 5 leerlingen. Vul in Groepskompas nooit namen of andere gegevens van leerlingen in.</p>
<p>De school bepaalt de grondslag voor het gebruik. Voor scholen is dat in de regel de wettelijke taak om de kwaliteit van het onderwijs te bewaken (artikel 6 lid 1 sub e AVG). Voor de accounts van medewerkers is dat het gerechtvaardigd belang van de school bij een veilige, persoonlijke toegang.</p>

<h2>Wie kan de gegevens zien?</h2>
<p>Alleen medewerkers van de eigen school met een account, en alleen voor zover hun rol dat toelaat. In het beheerscherm ziet <?= $co ?> geen resultaten of normen van een school, maar alleen welke scholen er zijn, hoeveel accounts per rol een school heeft, of de verwerkersovereenkomst is geaccepteerd en tellingen van het gebruik (hoe vaak er is ingelogd, hoeveel downloads, hoeveel regels er zijn ingevuld), zonder namen en zonder de inhoud.</p>
<p>Als beheerder van het platform en de database kan <?= $co ?> technisch wel bij de gegevens van een school. Dat doen we alleen als de school daarom vraagt, of als het nodig is om een storing of beveiligingsincident op te lossen. Nodigt de platformbeheerder een nieuw directieaccount uit voor een school, dan staat dat in het logboek van die school.</p>
<p>We schakelen één subverwerker in: <b>Hostinger International Ltd.</b> voor de webhosting, de database en het versturen van e-mail, in een datacenter in <?= h(c('HOSTING_LOCATION', 'de EU')) ?>. Gegevens gaan niet naar landen buiten de EU.</p>

<h2>Hoe lang bewaren we gegevens?</h2>
<?= bewaartermijnen() ?>

<h2>Beveiliging</h2>
<?= beveiliging() ?>

<h2>Cookies</h2>
<p>Groepskompas gebruikt één functionele cookie (<code>groepskompas</code>) om je ingelogd te houden. Die vervalt als je uitlogt of de browser sluit. Er zijn geen analytische, tracking- of advertentiecookies. Je keuzes in de app (zoals vak en schooljaar) bewaart je browser zelf; ze bevatten geen resultaten.</p>

<h2>Je rechten</h2>
<p>Je hebt recht op inzage, correctie, verwijdering, beperking en bezwaar. Omdat de school verantwoordelijke is, loopt een verzoek via de school. Neem contact op met de directie of de privacy officer van je school. De directie kan alle gegevens van de school downloaden en accounts aanpassen of verwijderen. Krijgt <?= $co ?> een verzoek rechtstreeks, dan sturen we het binnen 5 werkdagen door naar de school.</p>
<p>Ben je het niet eens met hoe er met je gegevens wordt omgegaan, dan kun je een klacht indienen bij de Autoriteit Persoonsgegevens (autoriteitpersoonsgegevens.nl).</p>

<h2>Datalekken</h2>
<p>Ontdekt <?= $co ?> een beveiligingsincident waarbij gegevens mogelijk in verkeerde handen zijn gekomen, dan informeren we de school zonder onnodige vertraging en uiterlijk binnen 24 uur. De school beslist over een melding bij de Autoriteit Persoonsgegevens en aan betrokkenen; wij helpen daarbij.</p>

<h2>Feedback</h2>
<p>Geef je in de app feedback, dan bewaren we je bericht met je school, je rol en de pagina waar je was. Vink je aan dat we contact mogen opnemen, dan zien we ook je naam en e-mailadres. We gebruiken feedback alleen om Groepskompas te verbeteren.</p>

<p>Uploadt de directie een logo van de school, dan bewaren we dat bij de gegevens van de school, alleen om het te tonen in de app en in de rapporten en presentaties van die school. Het wordt verwijderd als de school het logo verwijdert of de school wordt opgeheven.</p>
<p>Raadt iemand Groepskompas aan via de knop "Tip een collega", dan bevat de link alleen een korte code van de school. We tellen hoe vaak die link wordt geopend en of er een aanmelding uit volgt; we zien niet wie de link deelde of opende.</p>
<h2 id="voorbeelden">Voorbeelden of de demo aanvragen via de website</h2>
<p>Vraag je op de website de volledige voorbeelden of de demo aan, dan is <?= $co ?> zelf verantwoordelijk voor die gegevens (dit valt buiten de verwerkersovereenkomst met scholen). We bewaren je e-mailadres, en als je die invult je naam, school en rol, plus het moment van aanvragen en hoe vaak je de voorbeelden downloadde of de demo via je link opende.</p>
<ul><li><b>Waarvoor:</b> om je de voorbeelden of de link naar de demo te sturen en om je af en toe te informeren over Groepskompas, als je daarvoor kiest of de demo aanvraagt.</li>
<li><b>Demo:</b> die is gratis, in ruil voor je toestemming om je af en toe te mailen over Groepskompas. Dat staat bij de knop waarmee je de demo aanvraagt. De toestemming geldt pas als je de link in de mail opent. Je kunt je daarna altijd afmelden.</li>
<li><b>Grondslag:</b> je toestemming. Die kun je altijd intrekken.</li>
<li><b>Bewaartermijn:</b> twee jaar na je aanvraag, of korter als je vraagt om verwijdering.</li>
<li><b>Delen:</b> we delen je gegevens met niemand. Ze staan bij onze hostingpartij in de EU.</li></ul>
<p>Wil je je gegevens inzien of laten verwijderen? Mail naar <?= h(c('PRIVACY_CONTACT', '')) ?>.</p>
<h2 id="codes">Persoonlijke codes in brieven</h2>
<p>Sommige scholen krijgen een brief met een persoonlijke code en QR-code. Gebruik je die code, dan ziet <?= $co ?> per school welke stappen zijn gezet: de code gescand, voorbeelden of demo aangevraagd, de school aangemeld en, na aanmelding, of er gegevens zijn ingevoerd en hoe vaak er is gedownload. Dat gebruiken we alleen om scholen goed op te volgen, bijvoorbeeld om te bellen of een tweede brief te sturen. Het gaat om de school, niet om leerlingen; we zien geen resultaten of namen van leerlingen. De code en de stappen bewaren we zolang de campagne loopt en uiterlijk twee jaar.</p>
<h2 id="aanmelden">Een school aanmelden</h2>
<p>Meld je een school aan, dan bewaren we de schoolnaam, je naam, je e-mailadres, je rol en, als je dat invult, het aantal leerlingen. Dat is nodig om de omgeving van je school aan te maken en later te kunnen factureren.</p>

<h2>Wijzigingen</h2>
<p>Verandert er iets wezenlijks aan deze verklaring, dan krijgt elke gebruiker de nieuwe versie te zien bij het inloggen.</p>
</div>
<?php page_foot();

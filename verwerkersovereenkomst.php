<?php
declare(strict_types=1);
require __DIR__ . '/inc/app.php';
require __DIR__ . '/inc/legal.php';
start_session();
page_head('Verwerkersovereenkomst');
$co = h(c('COMPANY_NAME', 'NextSeven Enterprises B.V.'));
?>
<div class="prose">
<h1>Verwerkersovereenkomst</h1>
<p class="small">Versie <?= h(DPA_VERSION) ?></p>
<p>Groepskompas gebruikt de <b>Model Verwerkersovereenkomst 4.0</b> van het Privacyconvenant Onderwijs, zonder wijzigingen. Die overeenkomst is opgesteld door de PO-Raad, VO-raad, MBO Raad en leveranciers in het onderwijs en wordt door veel scholen gebruikt. De volledige tekst van het model staat op <b>privacyconvenant.nl</b>. Hieronder staan de onderdelen die per dienst worden ingevuld: de privacybijsluiter (bijlage 1) en de beveiligingsbijlage (bijlage 2).</p>
<p>Partijen: de school die Groepskompas gebruikt, vertegenwoordigd door het bevoegd gezag (<b>verwerkingsverantwoordelijke</b>), en <?= $co ?>, <?= h(c('COMPANY_ADDRESS')) ?>, KvK <?= h(c('COMPANY_KVK')) ?>, vertegenwoordigd door <?= h(c('COMPANY_CONTACT_NAME', 'de directeur')) ?> (<b>verwerker</b>). De school accepteert de overeenkomst in Groepskompas; de naam en functie van wie accepteert, het tijdstip en de versie worden vastgelegd. Op verzoek ondertekenen beide partijen ook een papieren of digitaal exemplaar.</p>

<h2>Bijlage 1: Privacybijsluiter</h2>
<table><tbody>
<tr><th>Dienst</th><td>Groepskompas: webapplicatie waarin een basisschool de resultaten van Cito-toetsen (LOVS) op groepsniveau invoert, toetst aan eigen normen en analyseert, en daar rapporten van maakt.</td></tr>
<tr><th>Leverancier</th><td><?= $co ?></td></tr>
<tr><th>Doel van de verwerking</th><td>De school ondersteunen bij het volgen en verbeteren van de onderwijskwaliteit (kwaliteitszorg, opbrengstanalyse) en het veilig toegang geven aan medewerkers.</td></tr>
<tr><th>Betrokkenen</th><td>Medewerkers van de school met een account (directie, intern begeleiders, leerkrachten). Leerlingen alleen indirect, via groepsgegevens.</td></tr>
<tr><th>Persoonsgegevens</th><td>Medewerkers: naam, e-mailadres, rol, wachtwoord (hash), tijdstip van inloggen, logboek van acties met gehasht IP-adres.<br>Groepen: aantal leerlingen, aantallen per niveau I–V, gemiddelde vaardigheidsscore, aantallen per referentieniveau, per groep, vak, meting en schooljaar. Geen namen, geboortedata, leerlingnummers of andere gegevens van individuele leerlingen. Bijzondere persoonsgegevens worden niet verwerkt.</td></tr>
<tr><th>Afspraak kleine groepen</th><td>De school voert geen resultaten in van groepen met minder dan 5 leerlingen, omdat die tot één leerling herleidbaar kunnen zijn.</td></tr>
<tr><th>Bewaartermijnen</th><td><?= bewaartermijnen() ?></td></tr>
<tr><th>Subverwerkers</th><td>Hostinger International Ltd. (Cyprus, EU): webhosting, database, back-ups en e-mailverzending. Datacenter: <?= h(c('HOSTING_LOCATION', 'EU')) ?>. Een nieuwe subverwerker meldt de verwerker vooraf aan de school; de school kan bezwaar maken.</td></tr>
<tr><th>Doorgifte buiten de EU</th><td>Geen.</td></tr>
<tr><th>Rechten van betrokkenen</th><td>Verzoeken lopen via de school. De directie kan zelf alle gegevens exporteren, corrigeren en verwijderen. Rechtstreekse verzoeken stuurt de verwerker binnen 5 werkdagen door.</td></tr>
<tr><th>Einde van de overeenkomst</th><td>De school kan alle gegevens downloaden (JSON) en de schoolomgeving zelf verwijderen. Uiterlijk 8 weken na de verwijdering zijn de gegevens ook uit de back-ups verdwenen.</td></tr>
<tr><th>Contact</th><td><?= h(c('COMPANY_CONTACT_NAME', '')) ?>, <?= h(c('PRIVACY_CONTACT', '')) ?></td></tr>
</tbody></table>

<h2>Bijlage 2: Beveiligingsbijlage</h2>
<h3>Technische en organisatorische maatregelen</h3>
<?= beveiliging() ?>
<h3>Melden van beveiligingsincidenten en datalekken</h3>
<ol>
<li>De verwerker informeert de school zonder onnodige vertraging en uiterlijk binnen 24 uur na ontdekking van een beveiligingsincident met (mogelijke) gevolgen voor persoonsgegevens.</li>
<li>De melding bevat wat er is gebeurd, welke gegevens en welke betrokkenen het betreft, de vermoedelijke gevolgen en de genomen en voorgestelde maatregelen.</li>
<li>De school beoordeelt of melding bij de Autoriteit Persoonsgegevens nodig is (binnen 72 uur) en of betrokkenen moeten worden geïnformeerd. De verwerker helpt daarbij.</li>
<li>De verwerker legt elk incident vast, ook als het niet gemeld hoeft te worden, en neemt maatregelen om herhaling te voorkomen.</li>
</ol>
<h3>Controle</h3>
<p>De school kan de verwerker vragen aan te tonen dat de maatregelen worden nageleefd, bijvoorbeeld met een toelichting, het verwerkingsregister of een rapport van een onafhankelijke deskundige.</p>
</div>
<?php page_foot();

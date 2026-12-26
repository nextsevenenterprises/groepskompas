<?php
// Gedeelde gegevens voor de privacyverklaring en de verwerkersovereenkomst.
declare(strict_types=1);
function c(string $name, string $fallback = '(nog in te vullen)'): string
{
    if (!defined($name)) return $fallback;
    $v = (string)constant($name);
    return str_contains($v, 'VUL_IN') ? $fallback : $v;
}
function bewaartermijnen(): string
{
    $rows = [
        ['Accountgegevens van medewerkers (naam, e-mailadres, rol)', 'Zolang het account bestaat. De school verwijdert accounts van vertrokken medewerkers.'],
        ['Wachtwoord', 'Alleen als onomkeerbare, versleutelde code (hash). Niemand kan het wachtwoord teruglezen.'],
        ['Logboek (inloggen, wijzigingen, met versleuteld IP-adres)', '12 maanden, daarna automatisch gewist.'],
        ['Mislukte inlogpogingen (voor blokkade bij misbruik)', '24 uur.'],
        ['Uitnodigingslinks', '7 dagen geldig, daarna gewist.'],
        ['Links voor een nieuw wachtwoord', '60 minuten geldig (24 uur als de directie de link maakt), daarna gewist.'],
        ['Inlogcodes per e-mail', '10 minuten geldig en één keer te gebruiken; alleen als hash in de tijdelijke inlogsessie. Aanvragen tellen we 24 uur mee om misbruik te blokkeren.'],
        ['Groepsresultaten en normen van de school', 'Zolang de school Groepskompas gebruikt. De school kan ze altijd zelf wissen.'],
        ['Eerdere versies van de groepsresultaten (met wie ze opsloeg)', 'De laatste ' . VERSIONS_KEEP . ' versies per school, zodat een vergissing kan worden hersteld. Oudere versies worden automatisch verwijderd.'],
        ['Na beëindiging of verwijdering van de schoolomgeving', 'Direct verwijderd uit de database; uit back-ups van de hostingpartij binnen 30 dagen.'],
    ];
    return '<table><thead><tr><th>Gegevens</th><th>Bewaartermijn</th></tr></thead><tbody>'
        . implode('', array_map(fn($r) => '<tr><td>' . h($r[0]) . '</td><td>' . h($r[1]) . '</td></tr>', $rows)) . '</tbody></table>';
}
function beveiliging(): string
{
    $m = [
        'Alle verbindingen gaan via https (versleuteld); onversleuteld verkeer wordt omgeleid.',
        'Iedere medewerker heeft een eigen account met een wachtwoord van minstens ' . MIN_PASSWORD . ' tekens. Wachtwoorden worden opgeslagen als hash (bcrypt). Inloggen kan ook met een eenmalige code die naar het e-mailadres van het account gaat.',
        'Rechten per rol: directie, intern begeleider en leerkracht zien en doen alleen wat bij hun rol hoort. Scholen zien nooit elkaars gegevens; dat controleert de server bij elk verzoek.',
        'De beheerder van het platform kan scholen aanmaken en verwijderen, maar kan resultaten en normen van scholen niet inzien.',
        'Blokkade na herhaalde mislukte inlogpogingen; automatisch uitloggen na ' . IDLE_MINUTES . ' minuten zonder activiteit en na uiterlijk ' . MAX_SESSION_HOURS . ' uur.',
        'Beveiligde sessiecookie (Secure, HttpOnly, SameSite), bescherming tegen cross-site request forgery en een strikt Content-Security-Policy.',
        'Invoer wordt aan de serverkant gecontroleerd; database-opdrachten gebruiken vaste parameters (geen SQL-injectie).',
        'Een logboek legt vast wie wanneer inlogt en gegevens wijzigt, zonder de inhoud van resultaten.',
        'Geen externe scripts, lettertypen, analytics of advertenties: de app laadt alleen bestanden van de eigen server.',
        'Hosting in een datacenter in de EU (' . c('HOSTING_LOCATION', 'EU') . '), met dagelijkse back-ups door de hostingpartij.',
    ];
    return '<ul>' . implode('', array_map(fn($x) => '<li>' . h($x) . '</li>', $m)) . '</ul>';
}

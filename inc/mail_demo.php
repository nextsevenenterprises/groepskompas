<?php
// Mail met de link naar de demo: opgemaakt, met een tekstversie voor mailprogramma's zonder opmaak.
// Bewust zonder afbeeldingen van buitenaf: geen volgpixels en minder kans op de spamfolder.
declare(strict_types=1);

/** @return array{0:string,1:string} [tekst, html] */
function demo_mail(string $link, int $days): array
{
    $company = defined('COMPANY_NAME') ? COMPANY_NAME : 'NextSeven Enterprises B.V.';
    $wat = 'Groepskompas zet de toetsresultaten van je school (Cito, IEP of Boom) om in analyses en bespreekvragen. Je vult per groep een paar getallen in en ziet per vak en per groep waar je school staat, ook door de jaren heen.';
    $punten = [
        ['In één oogopslag', 'groen of rood laat zien welke groepen jullie eigen normen halen.'],
        ['Klaar voor de teambespreking', 'download een PowerPoint of PDF met bespreekvragen.'],
        ['Geen leerlingnamen', 'alleen aantallen en gemiddelden per groep.'],
    ];
    $gratis = 'De eerste meting is gratis. Wil je het met je eigen school gebruiken?';
    $klein = "De link werkt $days dagen. Door hem te openen bevestig je dat we je af en toe mogen mailen over Groepskompas. Afmelden kan altijd: antwoord op deze mail.";
    $niet = 'Heb je dit niet aangevraagd? Dan kun je deze mail negeren.';
    $aan = url('aanmelden.php');

    $text = "Hallo,\n\nJe kunt nu zelf rondklikken in de demo van Groepskompas, met de cijfers van een fictieve school:\n\n$link\n\nWat is Groepskompas?\n$wat\n\n"
        . implode("\n", array_map(fn($p) => '- ' . $p[0] . ': ' . $p[1], $punten))
        . "\n\n$gratis Meld je school aan via $aan\n\nMet vriendelijke groet,\nTamara van Meersbergen en Jelmer van Beek\nGroepskompas\n\n$klein\n$niet\n\n$company · " . url('privacy.php') . "\n";

    $li = implode('', array_map(fn($p) => '<tr><td valign="top" style="padding:0 10px 10px 0;color:#007c80;font-weight:bold">&#10003;</td><td style="padding:0 0 10px"><b>' . h($p[0]) . ':</b> ' . h($p[1]) . '</td></tr>', $punten));
    $html = '<!DOCTYPE html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Je link naar de demo</title></head>'
        . '<body style="margin:0;padding:0;background:#eaf6f6">'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eaf6f6"><tr><td align="center" style="padding:24px 12px">'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:12px;font-family:\'Fira Sans\',Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:#12302f">'
        . '<tr><td bgcolor="#007c80" style="background:#007c80;border-radius:12px 12px 0 0;padding:20px 28px;color:#ffffff"><b style="font-size:20px">Groepskompas</b><br><span style="font-size:14px">Groepsresultaten in één oogopslag</span></td></tr>'
        . '<tr><td style="padding:28px">'
        . '<h1 style="margin:0 0 12px;font-size:24px;line-height:1.25">Je demo staat klaar</h1>'
        . '<p style="margin:0 0 20px">Klik zelf rond in Groepskompas, met de cijfers van een fictieve school.</p>'
        . '<table role="presentation" cellpadding="0" cellspacing="0"><tr><td bgcolor="#f28c28" style="background:#f28c28;border-radius:10px"><a href="' . h($link) . '" style="display:inline-block;padding:14px 26px;color:#1d1206;font-weight:bold;text-decoration:none">Open de demo</a></td></tr></table>'
        . '<h2 style="margin:28px 0 8px;font-size:18px">Wat is Groepskompas?</h2>'
        . '<p style="margin:0 0 14px">' . h($wat) . '</p>'
        . '<table role="presentation" cellpadding="0" cellspacing="0" style="font-size:16px;line-height:1.5">' . $li . '</table>'
        . '<p style="margin:10px 0 20px">' . h($gratis) . ' <a href="' . h($aan) . '" style="color:#007c80;font-weight:bold">Meld je school aan</a>.</p>'
        . '<p style="margin:0">Met vriendelijke groet,<br>Tamara van Meersbergen en Jelmer van Beek</p>'
        . '</td></tr>'
        . '<tr><td style="padding:18px 28px 24px;border-top:1px solid #d3e4e3;font-size:13px;color:#4c6867">' . h($klein) . '<br>' . h($niet)
        . '<br><br>' . h($company) . ' · <a href="' . h(url('privacy.php')) . '" style="color:#007c80">Privacyverklaring</a></td></tr>'
        . '</table></td></tr></table></body></html>';
    return [$text, $html];
}

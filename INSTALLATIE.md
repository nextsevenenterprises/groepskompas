# Groepskompas installeren op xseven.nl/groepskompas (Hostinger)

Duur: ongeveer 20 minuten. Je hebt nodig: toegang tot hPanel van Hostinger.

## 1. Database aanmaken
1. hPanel → Websites → xseven.nl → Databases → MySQL-databases.
2. Maak een nieuwe database met een eigen gebruiker en een sterk wachtwoord. Noteer databasenaam, gebruikersnaam en wachtwoord (bijv. `u123_groepskompas`).

## 2. Bestanden uploaden
1. hPanel → Bestandsbeheer → `public_html`.
2. Maak de map `groepskompas` aan en upload de inhoud van de zip daarin. Zorg dat ook de verborgen bestanden `.htaccess` (in `groepskompas/` en in `groepskompas/inc/`) mee komen.

## 3. Instellingen invullen
1. Kopieer in `groepskompas/inc/` het bestand `config.sample.php` naar `config.php`.
2. Vul in `config.php` in:
   - `DB_DSN`: `mysql:host=localhost;dbname=JOUW_DATABASENAAM;charset=utf8mb4`
   - `DB_USER` en `DB_PASS`
   - `COMPANY_ADDRESS` en `COMPANY_KVK` van NextSeven Enterprises B.V.
   - `HOSTING_LOCATION`: het datacenter dat hPanel toont (moet in de EU liggen)
   - `APP_SECRET`: een lange willekeurige tekst van minstens 40 tekens. Typ wat willekeurige tekens of laat een wachtwoordmanager er een maken.
3. Deel `config.php` nooit, ook niet per mail of chat.

## 4. Mail en SSL
1. hPanel → E-mails: maak `noreply@xseven.nl` en `privacy@xseven.nl` aan.
2. hPanel → Beveiliging → SSL: controleer dat SSL actief is voor xseven.nl.

## 5. Installeren
1. Ga naar https://xseven.nl/groepskompas/install.php
2. Vul je naam, e-mailadres en een sterk wachtwoord in. Dit wordt het platformaccount waarmee je scholen aanmaakt.
3. **Verwijder daarna `install.php`** via Bestandsbeheer.
4. Controleer dat https://xseven.nl/groepskompas/inc/config.php een foutmelding (403) geeft.

## 6. Eerste school
1. Log in op https://xseven.nl/groepskompas/ — je komt in Beheer.
2. Maak de school aan met het e-mailadres van de directeur. De uitnodiging wordt gemaild; de link staat ook op het scherm.
3. De directeur maakt een account aan, accepteert de verwerkersovereenkomst en nodigt collega's uit bij Team.

## Goed om te weten
- Het platformaccount ziet geen resultaten van scholen; dat is bewust.
- Mail niet aangekomen? Kijk in de spam, of stuur de link van het scherm zelf door.
- Een update: upload de nieuwe bestanden opnieuw, behalve `inc/config.php`.

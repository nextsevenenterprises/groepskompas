# Groepskompas installeren op mijngroepskompas.nl (Hostinger)

Groepskompas draait alleen op mijngroepskompas.nl.

1. **Database:** hPanel → Websites → Databases → MySQL-databases. Maak een database met een eigen gebruiker en sterk wachtwoord. Verwijder een website in Hostinger nooit voordat je hebt gekeken of deze database eraan gekoppeld is: die gaat dan mee.
2. **Bestanden:** hPanel → Websites → mijngroepskompas.nl → Geavanceerd → GIT. Koppel de GitHub-repository `nextsevenenterprises/groepskompas`, branch `main`, met de hoofdmap van de website als doelmap. Zet Auto deployment aan. Elke wijziging in `main` staat daarna meteen live.
3. **SSL** aan voor mijngroepskompas.nl (hPanel → Beveiliging → SSL).
4. **Installeren:** ga naar https://www.mijngroepskompas.nl.
   - Stap 1: databasenaam, -gebruiker en -wachtwoord, adres en KvK-nummer. De site maakt zelf `inc/config.php` en een geheime sleutel aan.
   - Stap 2: je eigen platformaccount. Daarna is de installatiepagina vergrendeld.
5. **Mail:** maak `noreply@mijngroepskompas.nl` en `privacy@mijngroepskompas.nl` aan (hPanel → E-mails). `privacy@` staat in de privacyverklaring en moet gelezen worden.

`inc/config.php` staat niet in GitHub en wordt bij updates niet overschreven. Deel het met niemand.

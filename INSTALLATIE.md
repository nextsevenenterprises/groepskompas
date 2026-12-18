# Groepskompas installeren op xseven.nl/groepskompas (Hostinger)

1. **Database:** hPanel → Websites → xseven.nl → Databases → MySQL-databases. Maak een database met een eigen gebruiker en sterk wachtwoord.
2. **Bestanden:** hPanel → Geavanceerd → GIT. Repository `git@github.com:nextsevenenterprises/groepskompas.git`, branch `main`, map `groepskompas`. Klik op Deploy. Zet Auto deployment aan en zet de webhook-URL in GitHub (Settings → Webhooks).
3. **SSL** aan voor xseven.nl (hPanel → Beveiliging → SSL).
4. **Installeren:** ga naar https://xseven.nl/groepskompas.
   - Stap 1: databasenaam, -gebruiker en -wachtwoord, adres en KvK-nummer. De site maakt zelf `inc/config.php` en een geheime sleutel aan.
   - Stap 2: je eigen platformaccount. Daarna is de installatiepagina vergrendeld.
5. **Mail:** maak `noreply@xseven.nl` en `privacy@xseven.nl` aan (hPanel → E-mails). `privacy@` staat in de privacyverklaring en moet gelezen worden.

`inc/config.php` staat niet in GitHub en wordt bij updates niet overschreven. Deel het met niemand.

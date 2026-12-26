<?php
// Kopieer dit bestand naar config.php (in dezelfde map) en vul het in.
// config.php bevat geheime gegevens: deel het met niemand en zet het nooit in een mail of chat.

// Database die je in Hostinger aanmaakt (hPanel > Databases > MySQL-databases).
const DB_DSN  = 'mysql:host=localhost;dbname=VUL_IN_databasenaam;charset=utf8mb4';
const DB_USER = 'VUL_IN_databasegebruiker';
const DB_PASS = 'VUL_IN_databasewachtwoord';

// Het adres waarop Groepskompas draait, zonder schuine streep aan het eind.
const APP_URL = 'https://mijngroepskompas.nl';

// Afzender van uitnodigingen, inlogcodes en wachtwoordherstel. Gebruik een adres op je eigen domein.
const MAIL_FROM = 'noreply@mijngroepskompas.nl';

// Contactadres voor privacyvragen en datalekken (staat in de privacyverklaring).
const PRIVACY_CONTACT = 'privacy@mijngroepskompas.nl';
const CONTACT_EMAIL = 'info@mijngroepskompas.nl';      // contactadres op de website
const BILLING_EMAIL = 'facturen@mijngroepskompas.nl';  // facturen en abonnement

// Gegevens van de verwerker (staan in de privacyverklaring en de verwerkersovereenkomst).
const COMPANY_NAME = 'NextSeven Enterprises B.V.';
const COMPANY_ADDRESS = 'VUL_IN straat en huisnummer, postcode en plaats';
const COMPANY_KVK = 'VUL_IN KvK-nummer';
const COMPANY_CONTACT_NAME = 'Jelmer van Beek';
// Datacenter van je hosting (zie hPanel). Kies een datacenter in de EU, bijvoorbeeld Nederland of Litouwen.
const HOSTING_LOCATION = 'Nederland';

// Lange willekeurige tekst. Vul hier 64 willekeurige tekens in (bijvoorbeeld via een wachtwoordgenerator).
const APP_SECRET = 'VUL_IN_64_willekeurige_tekens';

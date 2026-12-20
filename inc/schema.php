<?php
// Databasetabellen. Er staan geen leerlinggegevens in: alleen groepsgemiddelden en accounts van schoolmedewerkers.
declare(strict_types=1);

function schema_sql(string $driver): array
{
    $my = $driver === 'mysql';
    $id = $my ? 'INT UNSIGNED AUTO_INCREMENT PRIMARY KEY' : 'INTEGER PRIMARY KEY AUTOINCREMENT';
    $fk = $my ? 'INT UNSIGNED' : 'INTEGER';
    $tail = $my ? ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci' : '';
    $s = [];
    $s[] = "CREATE TABLE IF NOT EXISTS schools (
        id $id,
        name VARCHAR(120) NOT NULL,
        settings MEDIUMTEXT NULL,
        dpa_accepted_at DATETIME NULL,
        dpa_accepted_by $fk NULL,
        dpa_signatory VARCHAR(200) NULL,
        dpa_version VARCHAR(40) NULL,
        created_at DATETIME NOT NULL,
        deleted_at DATETIME NULL
    )$tail";
    $s[] = "CREATE TABLE IF NOT EXISTS users (
        id $id,
        school_id $fk NULL,
        email VARCHAR(190) NOT NULL UNIQUE,
        name VARCHAR(120) NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        role VARCHAR(20) NOT NULL,
        active TINYINT NOT NULL DEFAULT 1,
        session_gen INT NOT NULL DEFAULT 0,
        failed_logins INT NOT NULL DEFAULT 0,
        locked_until DATETIME NULL,
        privacy_ack VARCHAR(20) NULL,
        created_at DATETIME NOT NULL,
        last_login_at DATETIME NULL,
        FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
    )$tail";
    $s[] = "CREATE TABLE IF NOT EXISTS invites (
        id $id,
        school_id $fk NOT NULL,
        email VARCHAR(190) NOT NULL,
        role VARCHAR(20) NOT NULL,
        token_hash CHAR(64) NOT NULL UNIQUE,
        created_by $fk NULL,
        created_at DATETIME NOT NULL,
        expires_at DATETIME NOT NULL,
        used_at DATETIME NULL,
        FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
    )$tail";
    $s[] = "CREATE TABLE IF NOT EXISTS resets (
        id $id,
        user_id $fk NOT NULL,
        token_hash CHAR(64) NOT NULL UNIQUE,
        created_at DATETIME NOT NULL,
        expires_at DATETIME NOT NULL,
        used_at DATETIME NULL,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )$tail";
    $s[] = "CREATE TABLE IF NOT EXISTS results (
        school_id $fk NOT NULL,
        jaar CHAR(9) NOT NULL,
        meting VARCHAR(6) NOT NULL,
        vak VARCHAR(40) NOT NULL,
        groep TINYINT NOT NULL,
        aantal SMALLINT NULL, n1 SMALLINT NULL, n2 SMALLINT NULL, n3 SMALLINT NULL, n4 SMALLINT NULL, n5 SMALLINT NULL,
        vs DECIMAL(6,1) NULL,
        r0 SMALLINT NULL, r1 SMALLINT NULL, r2 SMALLINT NULL,
        updated_at DATETIME NOT NULL,
        updated_by $fk NULL,
        PRIMARY KEY (school_id, jaar, meting, vak, groep),
        FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
    )$tail";
    // eerdere versies van de groepsresultaten (alleen groepsgegevens), om terug te kunnen zetten
    $s[] = "CREATE TABLE IF NOT EXISTS versions (
        id $id,
        school_id $fk NOT NULL,
        user_id $fk NULL,
        kind VARCHAR(20) NOT NULL,
        note VARCHAR(160) NOT NULL DEFAULT '',
        nrows INT NOT NULL DEFAULT 0,
        data MEDIUMTEXT NOT NULL,
        created_at DATETIME NOT NULL,
        FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
    )$tail";
    // aanvragen van de volledige voorbeelden via de website (voor contact en verkoop; NextSeven is hiervoor zelf verantwoordelijk)
    $s[] = leads_sql($driver);
    $s[] = feedback_sql($driver);
    $s[] = "CREATE TABLE IF NOT EXISTS audit (
        id $id,
        school_id $fk NULL,
        user_id $fk NULL,
        action VARCHAR(60) NOT NULL,
        detail VARCHAR(255) NOT NULL DEFAULT '',
        ip_hash CHAR(16) NOT NULL DEFAULT '',
        created_at DATETIME NOT NULL
    )$tail";
    $s[] = "CREATE TABLE IF NOT EXISTS attempts (
        id $id,
        kind VARCHAR(20) NOT NULL,
        keyhash VARCHAR(64) NOT NULL,
        created_at DATETIME NOT NULL
    )$tail";
    $s[] = 'CREATE INDEX ' . ($my ? '' : 'IF NOT EXISTS ') . 'idx_attempts ON attempts (kind, keyhash, created_at)';
    $s[] = 'CREATE INDEX ' . ($my ? '' : 'IF NOT EXISTS ') . 'idx_audit ON audit (school_id, created_at)';
    $s[] = results_sub_sql($driver);
    $s[] = results_excl_sql($driver);
    $s[] = dl_recent_sql($driver);
    return $s;
}

function leads_sql(string $driver): string
{
    $my = $driver === 'mysql';
    $id = $my ? 'INT UNSIGNED AUTO_INCREMENT PRIMARY KEY' : 'INTEGER PRIMARY KEY AUTOINCREMENT';
    $tail = $my ? ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci' : '';
    return "CREATE TABLE IF NOT EXISTS leads (
        id $id,
        email VARCHAR(190) NOT NULL,
        name VARCHAR(120) NOT NULL DEFAULT '',
        school VARCHAR(160) NOT NULL DEFAULT '',
        role VARCHAR(40) NOT NULL DEFAULT '',
        marketing TINYINT NOT NULL DEFAULT 0,
        token_hash CHAR(64) NOT NULL,
        downloads INT NOT NULL DEFAULT 0,
        created_at DATETIME NOT NULL,
        last_download_at DATETIME NULL
    )$tail";
}

function feedback_sql(string $driver): string
{
    $my = $driver === 'mysql';
    $id = $my ? 'INT UNSIGNED AUTO_INCREMENT PRIMARY KEY' : 'INTEGER PRIMARY KEY AUTOINCREMENT';
    $tail = $my ? ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci' : '';
    return "CREATE TABLE IF NOT EXISTS feedback (
        id $id,
        school_id INT NULL,
        user_id INT NULL,
        kind VARCHAR(20) NOT NULL,
        message TEXT NOT NULL,
        page VARCHAR(40) NOT NULL DEFAULT '',
        contact_ok TINYINT NOT NULL DEFAULT 0,
        done TINYINT NOT NULL DEFAULT 0,
        created_at DATETIME NOT NULL
    )$tail";
}

function campaign_sql(string $driver): array
{
    $my = $driver === 'mysql';
    $id = $my ? 'INT UNSIGNED AUTO_INCREMENT PRIMARY KEY' : 'INTEGER PRIMARY KEY AUTOINCREMENT';
    $tail = $my ? ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci' : '';
    return [
        "CREATE TABLE IF NOT EXISTS campaign_codes (
            id $id,
            code VARCHAR(12) NOT NULL UNIQUE,
            school_label VARCHAR(160) NOT NULL DEFAULT '',
            place VARCHAR(80) NOT NULL DEFAULT '',
            batch VARCHAR(40) NOT NULL DEFAULT '',
            created_at DATETIME NOT NULL,
            scans INT NOT NULL DEFAULT 0,
            scanned_at DATETIME NULL,
            lead_id INT NULL,
            lead_at DATETIME NULL,
            school_id INT NULL,
            registered_at DATETIME NULL,
            followup VARCHAR(20) NOT NULL DEFAULT 'nieuw',
            note VARCHAR(255) NOT NULL DEFAULT ''
        )$tail",
        "CREATE TABLE IF NOT EXISTS subscriptions (
            school_id INT NOT NULL PRIMARY KEY,
            plan VARCHAR(20) NOT NULL DEFAULT 'proef',
            source_code VARCHAR(12) NULL,
            started_at DATETIME NOT NULL,
            free_until DATE NULL,
            cancel_before DATE NULL,
            cancelled_at DATETIME NULL,
            signed_by VARCHAR(160) NOT NULL DEFAULT '',
            pupils INT NULL
        )$tail",
    ];
}

// leerlingen die de toets maakten maar niet worden meegeteld (bv. doublures of korter dan een jaar in Nederland).
// results.aantal / results_sub.aantal = het aantal MEEGETELDE leerlingen; getoetst = aantal + n. sub '' = het hele leerjaar.
function results_excl_sql(string $driver): string
{
    $my = $driver === 'mysql';
    $fk = $my ? 'INT UNSIGNED' : 'INTEGER';
    $tail = $my ? ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci' : '';
    return "CREATE TABLE IF NOT EXISTS results_excl (
        school_id $fk NOT NULL,
        jaar CHAR(9) NOT NULL,
        meting VARCHAR(6) NOT NULL,
        vak VARCHAR(40) NOT NULL,
        groep TINYINT NOT NULL,
        sub CHAR(1) NOT NULL DEFAULT '',
        n SMALLINT NOT NULL,
        PRIMARY KEY (school_id, jaar, meting, vak, groep, sub),
        FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
    )$tail";
}

// resultaten per groep binnen een leerjaar (bv. 4A en 4B); het leerjaartotaal staat in results
function results_sub_sql(string $driver): string
{
    $my = $driver === 'mysql';
    $fk = $my ? 'INT UNSIGNED' : 'INTEGER';
    $tail = $my ? ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci' : '';
    return "CREATE TABLE IF NOT EXISTS results_sub (
        school_id $fk NOT NULL,
        jaar CHAR(9) NOT NULL,
        meting VARCHAR(6) NOT NULL,
        vak VARCHAR(40) NOT NULL,
        groep TINYINT NOT NULL,
        sub CHAR(1) NOT NULL,
        aantal SMALLINT NULL, n1 SMALLINT NULL, n2 SMALLINT NULL, n3 SMALLINT NULL, n4 SMALLINT NULL, n5 SMALLINT NULL,
        vs DECIMAL(6,1) NULL,
        r0 SMALLINT NULL, r1 SMALLINT NULL, r2 SMALLINT NULL,
        updated_at DATETIME NOT NULL,
        updated_by $fk NULL,
        PRIMARY KEY (school_id, jaar, meting, vak, groep, sub),
        FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
    )$tail";
}

// aanbevelingen: bezoeken en aanmeldingen via de verwijslink van een school (alleen tellingen)
function referrals_sql(string $driver): string
{
    $my = $driver === 'mysql';
    $id = $my ? 'INT UNSIGNED AUTO_INCREMENT PRIMARY KEY' : 'INTEGER PRIMARY KEY AUTOINCREMENT';
    $tail = $my ? ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci' : '';
    return "CREATE TABLE IF NOT EXISTS referrals (
        id $id,
        via CHAR(8) NOT NULL,
        kind VARCHAR(12) NOT NULL,
        school_id INT NULL,
        created_at DATETIME NOT NULL
    )$tail";
}

// logo van de school (klein, al verkleind in de browser), als data-URL in de database: niet als bestand op de webserver
function school_logo_sql(string $driver): string
{
    $my = $driver === 'mysql';
    $tail = $my ? ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci' : '';
    $txt = $my ? 'MEDIUMTEXT' : 'TEXT';
    return "CREATE TABLE IF NOT EXISTS school_logo (
        school_id INT NOT NULL PRIMARY KEY,
        mime VARCHAR(20) NOT NULL,
        data $txt NOT NULL,
        updated_at DATETIME NOT NULL,
        updated_by INT NULL
    )$tail";
}

// laatste downloads per school: alleen de instellingen en een korte omschrijving, nooit het document zelf (max. 20 per school)
function dl_recent_sql(string $driver): string
{
    $my = $driver === 'mysql';
    $id = $my ? 'INT UNSIGNED AUTO_INCREMENT PRIMARY KEY' : 'INTEGER PRIMARY KEY AUTOINCREMENT';
    $fk = $my ? 'INT UNSIGNED' : 'INTEGER';
    $tail = $my ? ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci' : '';
    return "CREATE TABLE IF NOT EXISTS dl_recent (
        id $id,
        school_id $fk NOT NULL,
        user_id $fk NULL,
        kind VARCHAR(24) NOT NULL,
        settings TEXT NOT NULL,
        summary VARCHAR(240) NOT NULL,
        created_at DATETIME NOT NULL,
        FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
    )$tail";
}

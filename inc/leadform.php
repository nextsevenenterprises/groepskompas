<?php // Formulier om de volledige voorbeelden aan te vragen (gebruikt op de homepage en op voorbeeld.php). ?>
<form class="lead" method="post" action="voorbeeld.php"><input type="hidden" name="csrf" value="<?= h(csrf()) ?>">
<div class="row"><label>E-mailadres *<input name="email" type="email" required autocomplete="email" value="<?= h($_POST['email'] ?? '') ?>"></label>
<label>Naam<input name="name" autocomplete="name" maxlength="120" value="<?= h($_POST['name'] ?? '') ?>"></label></div>
<div class="row"><label>School<input name="school" autocomplete="organization" maxlength="160" value="<?= h($_POST['school'] ?? '') ?>"></label>
<label>Rol *<select name="role" required><option value="">Kies…</option><?php foreach (['directie' => 'Directie', 'ib' => 'Intern begeleider', 'leerkracht' => 'Leerkracht', 'bestuur' => 'Bestuur', 'anders' => 'Anders'] as $k => $v): ?><option value="<?= $k ?>"<?= ($_POST['role'] ?? '') === $k ? ' selected' : '' ?>><?= $v ?></option><?php endforeach; ?></select></label></div>
<label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
<label class="check"><input type="checkbox" name="ok" value="1" required> Stuur mij de voorbeelden per e-mail. *</label>
<label class="check"><input type="checkbox" name="marketing" value="1"<?= !empty($_POST['marketing']) ? ' checked' : '' ?>> Houd me op de hoogte van Groepskompas (af en toe een mail, altijd af te melden).</label>
<button class="btn or">Voorbeelden ontvangen</button>
<p class="small dark">We gebruiken je gegevens alleen voor Groepskompas en delen ze met niemand. Zie de <a href="privacy.php#voorbeelden">privacyverklaring</a>.</p>
</form>

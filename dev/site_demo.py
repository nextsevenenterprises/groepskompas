# Zet de demo (fictieve school OBS De Demo, zonder account) op de website onder /demo/.
# Gebruik: python3 dev/demo.py && python3 dev/site_demo.py
import pathlib
J = pathlib.Path('/home/claude/online/jetamania')
s = pathlib.Path('/home/claude/online/demo/index.html').read_text()
bar = ('<div style="background:#f28c28;color:#1d1205;padding:8px 14px;font:600 14px/1.4 \'Fira Sans\',sans-serif;text-align:center">'
       'Je kijkt in de demo van Groepskompas, met een fictieve school. Wat je wijzigt, wordt niet bewaard. '
       '<a href="../aanmelden.php" style="color:#1d1205">School aanmelden</a> · <a href="../" style="color:#1d1205">Terug naar de website</a></div>')
assert '<body>' in s and '<head>' in s
s = s.replace('<head>', '<head><meta name="robots" content="noindex">', 1).replace('<body>', '<body>' + bar, 1)
out = J / 'demo' / 'index.html'; out.parent.mkdir(exist_ok=True); out.write_text(s)
print(out, len(s))

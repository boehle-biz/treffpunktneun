# treffpunktneun.de

Website von **Treff.9** in Bevern – Raumvermietung (Saal & Kneipe), Bar, Catering, Technik und Essen auf Rädern.
Reine HTML-Seite, kostenlos über GitHub Pages. Kein CMS, keine Cookies, kein Tracking.

---

## 📸 Fotos austauschen (geht auch am Handy)

**Feste Bilder** liegen in `assets/bilder/`. Einfach eine Datei mit genau diesem Namen hochladen (*Add file → Upload files*), sie ersetzt die alte:

| Datei | Wo sie erscheint |
|---|---|
| `titel.jpg` | großes Bild ganz oben (quer, mind. 1920 px breit) |
| `saal.jpg` | Karte „Der Saal“ (4:3) |
| `kneipe.jpg` | Karte „Die Kneipe“ (4:3) |
| `essen.jpg` | Bereich Essen auf Rädern |

Fehlt ein Bild, zeigt die Seite automatisch eine warme Farbfläche – nichts geht kaputt.

**Galerie**: Bilder in `assets/bilder/galerie/` hochladen und durchnummerieren:
`galerie-01.jpg`, `galerie-02.jpg`, `galerie-03.jpg` …
Die Startseite zeigt die ersten 8, die Galerieseite alle. Bitte keine Nummer auslassen (nach 3 fehlenden Nummern hört die Galerie auf zu suchen).
Tipp: Fotos vorher auf ca. 1600 px Breite verkleinern, dann lädt die Seite schnell.

## ✉️ Anfrageformular

Das Formular schickt nichts über das Internet, sondern öffnet beim Gast das E-Mail-Programm mit einer fertig ausgefüllten Anfrage an `info@treffpunktneun.de`. Dadurch: keine Fremddienste, kein Spam-Problem, datenschutzrechtlich einfach.
Andere Empfängeradresse? In `index.html` bei `data-an="…"` ändern.

---

## ⚙️ Einmalige Einrichtung

**GitHub Pages einschalten**
*Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save.*
Durch die Datei `CNAME` steht unter *Custom domain* bereits `treffpunktneun.de`. Nach der DNS-Umstellung **Enforce HTTPS** anhaken.

**DNS beim Domain-Anbieter**

| Typ   | Name | Wert                 |
|-------|------|----------------------|
| A     | @    | 185.199.108.153      |
| A     | @    | 185.199.109.153      |
| A     | @    | 185.199.110.153      |
| A     | @    | 185.199.111.153      |
| CNAME | www  | boehle-biz.github.io |

Bestehende A-/AAAA-Einträge für `@` (alter WordPress-Server) vorher löschen.
**Achtung E-Mail:** MX-Einträge für `info@treffpunktneun.de` nicht anfassen!

---

## ✅ Vor dem Livegang

- [ ] Impressum: USt-ID ergänzen, sobald vorhanden
- [ ] Datenschutz vom Datenschutzbeauftragten prüfen lassen
- [ ] Liefergebiet Essen auf Rädern bestätigen (gelb markiert)
- [ ] Fotos hochladen (siehe oben) – die alte Galerie hat ca. 45 Bilder
- [ ] Altes WordPress erst abschalten, wenn die neue Seite unter der Domain läuft

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite: Räume, Leistungen, Essen auf Rädern, Galerie, Anfrage, Kontakt |
| `galerie.html` | alle Fotos |
| `impressum.html`, `datenschutz.html` | Rechtstexte |
| `assets/style.css` | Farben und Gestaltung (Gold #B38C44 und Grau aus dem Logo) |
| `assets/logo-treff9*.svg/.png`, `favicon.svg` | Logo für hellen/dunklen Hintergrund, Browser-Symbol |
| `assets/original/Logo_treff9.eps` | Original-Logo (Druckvorlage) |
| `assets/site.js` | Menü, Galerie, Formular (nicht ändern) |

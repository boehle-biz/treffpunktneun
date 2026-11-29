/* Treff.9 – kleine Helfer: Menü, Galerie, Anfrageformular (ohne Fremddienste) */
(function () {
  // Menü auf dem Handy
  var knopf = document.querySelector(".menue-knopf");
  var nav = document.querySelector(".nav");
  if (knopf && nav) {
    knopf.addEventListener("click", function () {
      var auf = nav.classList.toggle("offen-menue");
      knopf.setAttribute("aria-expanded", auf ? "true" : "false");
    });
    nav.addEventListener("click", function (e) { if (e.target.tagName === "A") nav.classList.remove("offen-menue"); });
  }

  // Galerie: lädt assets/bilder/galerie/galerie-01.jpg, -02.jpg, … bis eine Lücke kommt
  var raster = document.querySelector("[data-galerie]");
  if (raster) {
    var max = parseInt(raster.getAttribute("data-galerie"), 10) || 200;
    var bilder = [];
    var box = document.querySelector(".lightbox");
    var gross = box && box.querySelector("img");
    var aktuell = 0;
    var fehlversuche = 0;

    function zeige(i) {
      aktuell = (i + bilder.length) % bilder.length;
      gross.src = bilder[aktuell];
      if (!box.open) box.showModal();
    }
    if (box) {
      box.querySelector("[data-zurueck]").addEventListener("click", function () { zeige(aktuell - 1); });
      box.querySelector("[data-vor]").addEventListener("click", function () { zeige(aktuell + 1); });
      box.querySelector("[data-zu]").addEventListener("click", function () { box.close(); });
      box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
      document.addEventListener("keydown", function (e) {
        if (!box.open) return;
        if (e.key === "ArrowLeft") zeige(aktuell - 1);
        if (e.key === "ArrowRight") zeige(aktuell + 1);
      });
    }

    function lade(n) {
      if (n > max) return fertig();
      var pfad = "assets/bilder/galerie/galerie-" + (n < 10 ? "0" + n : n) + ".jpg";
      var img = new Image();
      img.onload = function () {
        fehlversuche = 0;
        var index = bilder.length;
        bilder.push(pfad);
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", "Bild " + (index + 1) + " vergrößern");
        img.alt = "";
        img.loading = "lazy";
        b.appendChild(img);
        b.addEventListener("click", function () { zeige(index); });
        raster.appendChild(b);
        lade(n + 1);
      };
      img.onerror = function () {
        fehlversuche++;
        if (fehlversuche >= 3) return fertig();
        lade(n + 1);
      };
      img.src = pfad;
    }
    function fertig() {
      if (!bilder.length) {
        var leer = document.querySelector(".galerie-leer");
        if (leer) leer.hidden = false;
      }
    }
    lade(1);
  }

  // Anfrageformular: öffnet das E-Mail-Programm mit fertig ausgefüllter Anfrage
  var form = document.querySelector("#anfrage-formular");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var d = new FormData(form);
      var leist = d.getAll("leistung");
      var zeilen = [
        "Guten Tag,",
        "",
        "ich interessiere mich für eine Veranstaltung im Treff.9:",
        "",
        "Name: " + d.get("name"),
        "Telefon: " + (d.get("telefon") || "-"),
        "E-Mail: " + d.get("email"),
        "",
        "Anlass: " + d.get("anlass"),
        "Wunschtermin: " + (d.get("datum") || "noch offen"),
        "Gäste (ca.): " + (d.get("gaeste") || "-"),
        "Raum: " + d.get("raum"),
        "Gewünschte Leistungen: " + (leist.length ? leist.join(", ") : "-"),
        "",
        "Nachricht:",
        d.get("nachricht") || "-",
        "",
        "Viele Grüße",
        d.get("name")
      ];
      var betreff = "Anfrage " + d.get("anlass") + (d.get("datum") ? " am " + d.get("datum").split("-").reverse().join(".") : "");
      window.location.href = "mailto:" + form.getAttribute("data-an") +
        "?subject=" + encodeURIComponent(betreff) +
        "&body=" + encodeURIComponent(zeilen.join("\n"));
    });
  }
})();

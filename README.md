# meinEinkauf Landingpage

Statische Website für GitHub Pages. HTML, CSS und JavaScript laufen ohne Build-Schritt und ohne externe Skripte oder Schriftdateien.

## Lokal ansehen

Im Projektordner `py -m http.server 8765 --bind 127.0.0.1` ausführen und [die Vorschau](http://127.0.0.1:8765/) öffnen.

## Zum Release

1. In [release.js](release.js) unter `androidUrl` den öffentlich erreichbaren HTTPS-Link zur APK, zum Store oder zur Release-Seite eintragen. Beide Downloadbuttons wechseln automatisch von der Demo auf diesen Link.
2. Optional unter `selfHostingUrl` die öffentliche Installationsanleitung eintragen. Das blendet den Link im Selfhosting-Abschnitt ein.
3. Sobald der App-Quellcode mit einer Open-Source-Lizenz öffentlich zugänglich ist, unter `sourceUrl` den HTTPS-Link eintragen. Der iOS-Abschnitt zeigt dann den Quellcode-Link und den direkten Aufruf zur Mitarbeit.
4. Links in einem abgemeldeten Browser prüfen. In den Einstellungen des Website-Repos unter **Pages** den Branch `main` und das Verzeichnis `/ (root)` auswählen, wenn die Seite öffentlich online gehen soll.

Bis zur jeweiligen Veröffentlichung bleiben die Werte leer. Die Startseite und die interaktive Demo funktionieren in diesem Zustand vollständig. Die Demo speichert und überträgt keine Eingaben.

## Bilder

Das App-Symbol stammt aus dem App-Projekt. Die Wocheneinkaufsliste im Hero stammt aus der Flutter-Web-App mit Beispieldaten. Die beiden Fotos wurden mit dem integrierten OpenAI-Bildmodell erstellt und als WebP eingebunden.

- `assets/hero.webp` – Frontales Smartphone in einer Hand mit rostorangefarbenem Strickärmel, frisches Marktgemüse und dunkelgrüner Hintergrund, fotografisch mit direktem Licht. Die App-Ansicht wurde in das Display eingesetzt.
- `assets/markt.webp` – Draufsicht auf ein grünes Einkaufsnetz mit Zitronen, Tomaten, Blattgemüse und Baguette auf orangefarbener Fläche, mit harten Nachmittagsschatten.
- `assets/entwicklungsteam.webp` – Mit dem integrierten OpenAI-Bildmodell erstelltes Footer-Piktogramm. Der Bildprompt zeigt einen Menschen zwischen zwei freundlichen, handhaltenden Robotern in Dunkelgrün und Rostorange, mit transparentem Hintergrund und ohne Schrift oder Markenlogos.
- `assets/familie-einkauf.webp`, `assets/familie-sofa.webp` und `assets/familie-schreibtisch.webp` – Drei fotografische Alltagsszenen aus dem integrierten OpenAI-Bildmodell. Bildprompts für einen Vater mit Handy am Gemüsestand, eine Mutter mit Smartphone auf einem dunkelgrünen Sofa und ein Kind mit dem Handy neben dem Schulheft. Alle drei Motive nutzen warmes Licht, Waldgrün und Rostorange als Akzente sowie Smartphone-Ansichten ohne lesbare Oberfläche.
  Papas Foto wurde mit demselben Bildmodell überarbeitet. Der Edit-Prompt zeigt ihn mit locker angewinkelten Armen, Handy und Zitronennetz. Moderne Black-and-Grey-Tattoos mit Chopper-, V8- und Oldtimer-Motiven laufen unter beiden hochgekrempelten Ärmeln weiter.
- `assets/familie-grillen.webp` – Ergänzung zur Familienreihe aus dem integrierten OpenAI-Bildmodell. Der Prompt zeigt eine rockig gekleidete Teenagerin mit Smartphone auf der Terrassenstufe, mit warmem Tageslicht, einem Grill im Hintergrund und ohne Schrift oder politische Symbole.
- `assets/familie-opa.webp` und `assets/familie-oma.webp` – Die Bildprompts für das zweite Listenpaar zeigen Opa mit Handy und Bier am Gartentisch und Oma mit Handy und einem Korb Kartoffeln in der Küche, beide in warmem Tageslicht. Erstellt mit dem integrierten OpenAI-Bildmodell.

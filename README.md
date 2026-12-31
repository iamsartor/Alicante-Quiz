# Jahresrückblick-Quiz

Ein Quiz zum Verschicken: Jeder spielt über denselben Link, wann es passt. Nach dem Abgeben erscheinen die Auflösung, die Antworten der anderen und die Rangliste.

Ohne Firebase läuft das Quiz im Demo-Modus mit erfundenen Mitspielern. So lässt sich alles ausprobieren.

## 1. Fragen und Fotos eintragen

- Alle Fragen stehen in `fragen.js`. Oben in der Datei ist erklärt, welche Angaben es gibt.
- Fotos kommen in den Ordner `fotos/` und werden mit `foto: "fotos/name.jpg"` eingebunden. Groß- und Kleinschreibung müssen stimmen. JPG, PNG und WebP funktionieren, HEIC nicht in jedem Browser.
- Titel und Text der Link-Vorschau stehen in `index.html`.
- Fragen mit `entwurf: true` sind sichtbar, zählen aber nicht. Oben auf der Seite steht, wie viele noch offen sind. Vor dem Verschicken sollte keine mehr übrig sein.
- Fehlt etwas in den Fragen, zeigt die Seite an, bei welcher Frage.

**Fotos und Privatsphäre:** Das Repository soll privat sein. Die fertige Seite kann trotzdem jeder öffnen, der den Link kennt, samt Fotos und den Lösungen in `fragen.js`. Suchmaschinen werden gebeten, sie nicht aufzunehmen. Handyfotos enthalten oft den Aufnahmeort: vor dem Hochladen auf etwa 1600 Pixel verkleinern und die Metadaten entfernen.

## 2. Firebase einrichten (Spark, kostenlos)

Alles geht im Handybrowser. Manche Seiten sind mit „Desktopwebsite“ im Browsermenü leichter zu bedienen. Die Menüs heißen je nach Sprache etwas anders.

In der [Firebase-Konsole](https://console.firebase.google.com/):

1. Projekt anlegen. Google Analytics wird nicht gebraucht. Aus der Projekt-ID wird die Adresse des Quiz: `https://PROJEKT-ID.web.app`.
2. **Security > Authentication > Sign-in method**: den Anbieter **Anonymous** einschalten. Die Mitspieler merken davon nichts.
3. **Databases & Storage > Firestore > Create database**: einen Standort in Europa wählen und im **Production mode** starten.
4. In Firestore unter **Rules** den Inhalt von `firestore.rules` einfügen und veröffentlichen.
5. In den Projekteinstellungen unter **Meine Apps** eine Web-App anlegen und das `firebaseConfig`-Objekt in `firebase-config.js` eintragen. Diese Werte sind keine Geheimnisse.

`firestore.rules` regelt den Zugriff:

- Jeder kann genau einmal abgeben und danach nichts ändern.
- Die Ergebnisse der anderen sind erst nach dem eigenen Abgeben lesbar.

## 3. Veröffentlichen

Einmal einrichten:

1. In der Firebase-Konsole unter **Projekteinstellungen > Dienstkonten** auf **Neuen privaten Schlüssel generieren** tippen. Es wird eine JSON-Datei heruntergeladen.
2. Die Datei in einem Texteditor öffnen und den ganzen Inhalt kopieren.
3. In GitHub ein [neues Secret anlegen](https://github.com/iamsartor/Alicante-Quiz/settings/secrets/actions/new): Name `FIREBASE_SERVICE_ACCOUNT`, als Wert den kopierten Inhalt.
4. Die JSON-Datei vom Handy löschen.

**Der Schlüssel ist geheim.** Er gibt vollen Zugriff auf das Firebase-Projekt und gehört nur in dieses Secret, nie in eine Datei im Repository oder in einen Chat.

Danach geht jede Änderung auf `main` nach ein bis zwei Minuten von selbst online. Von Hand starten: **Actions > Quiz veröffentlichen > Run workflow**.

Vor dem Verschicken einmal mit zwei Geräten testen. Danach in `fragen.js` eine neue `id` für das Quiz vergeben, dann beginnt die Rangliste leer.

## Gut zu wissen

- Kostenlos sind bei Firebase Hosting 10 GB Speicher und 10 GB Übertragung im Monat. Für ein Quiz unter Freunden reicht das weit.
- „Einmal abgeben“ gilt pro Browser. Wer ein zweites Gerät nimmt, kann noch einmal spielen.
- Einzelne Ergebnisse lassen sich in der Firestore-Konsole unter `quiz > (id) > ergebnisse` löschen.
- Punkte werden bei jedem Anzeigen aus den Antworten berechnet. Wird eine falsche Lösung in `fragen.js` korrigiert, stimmt die Rangliste sofort wieder.
- `vendor/` enthält das Firebase-SDK 13.5.1, `fonts/` die Schrift Barlow (SIL Open Font License). Es wird nichts von fremden Servern nachgeladen, nur Firebase selbst wird angesprochen.

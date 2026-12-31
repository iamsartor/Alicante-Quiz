// Hier steht der gesamte Inhalt des Quiz. Mehr muss man nicht ändern.
//
// Zwei Fragetypen:
//   typ: "auswahl"    antworten = Liste, richtig = exakt der Text der richtigen Antwort
//   typ: "schaetzen"  richtig = Zahl, spielraum = ab dieser Abweichung gibt es 0 Punkte
//
// Freiwillig bei jeder Frage:
//   monat, foto, fotoText (Bildbeschreibung), punkte (sonst 1),
//   aufloesung (Text nach dem Abgeben), aufloesungFoto
//
// entwurf: true  Die Frage ist schon sichtbar, zählt aber noch nicht. Die Zeile
//                löschen, sobald Frage und Lösung stehen.
//
// Vorlage Auswahl mit Foto:
//   {
//     id: "mai", monat: "Mai", typ: "auswahl",
//     frage: "Wo ist dieses Foto entstanden?",
//     foto: "fotos/beispiel.svg", fotoText: "Kurze Beschreibung des Fotos",
//     antworten: ["Antwort A", "Antwort B", "Antwort C"],
//     richtig: "Antwort B",
//     aufloesung: "Die Geschichte dazu."
//   },
//
// Vorlage Schätzfrage:
//   {
//     id: "juni", monat: "Juni", typ: "schaetzen",
//     frage: "Wie viele Kilometer waren es?",
//     richtig: 100, einheit: "km", spielraum: 50, punkte: 3
//   },
//
// Sobald der Link verschickt ist, Fragen, ids und Antworten nicht mehr ändern.
// Für einen Neustart mit leerer Rangliste eine neue id beim Quiz vergeben.

window.QUIZ = {
  id: "jahresrueckblick-2026",
  titel: "Unser Jahr 2026",
  begruessung: "Zwölf Monate, zwölf Fragen: Wer hat am besten aufgepasst? Spiel, wann du magst. Die Auflösung siehst du, sobald du abgegeben hast.",

  fragen: [
    {
      id: "januar",
      monat: "Januar",
      typ: "schaetzen",
      frage: "Wie hoch lag der Schnee in Hamburg im Januar 2026 höchstens, gemessen am Flughafen?",
      // Schneehöhe an der DWD-Station Hamburg-Fuhlsbüttel, 10.01.2026. Quellen:
      // https://www.wetterkontor.de/de/wetter/deutschland/extremwerte-hamburg.asp?id=20260110
      // https://www.hamburgwasser.de/umwelt/wasserreport2026
      richtig: 53,
      einheit: "cm",
      spielraum: 40,
      punkte: 3,
      aufloesung: "53 cm wurden am 10. Januar in Fuhlsbüttel gemessen. Vermutlich hat der Wind dort kräftig nachgeholfen: In Neuwiedenthal waren es am selben Tag nur 18 cm."
    },
    {
      id: "februar",
      monat: "Februar",
      entwurf: true, // Frage und Antworten fehlen noch
      frage: "Curry Grindel schloss im Februar. Die Frage dazu kommt noch.",
      foto: "fotos/februar.jpg",
      fotoText: "Ladenfront mit dem Schild von Curry Grindel, die Fenster sind mit Papier abgeklebt"
    },
    {
      id: "maerz",
      monat: "März",
      typ: "schaetzen",
      frage: "Der wievielte Geburtstag der Kleinen Pause wurde im März gefeiert?",
      // Feier am 28.03.2026. Quellen:
      // https://hamburg.t-online.de/region/hamburg/id_101189736/hamburg-kult-imbiss-kleine-pause-feiert-geburtstag.html
      // https://fink.hamburg/2026/06/kleine-pause-grosser-trubel/
      richtig: 40,
      einheit: ". Geburtstag",
      spielraum: 20,
      punkte: 3,
      aufloesung: "Der Imbiss auf St. Pauli wurde 40. Gefeiert wurde am 28. März, mit Essen und Getränken gegen Spende."
    },
    { id: "april", monat: "April", entwurf: true, frage: "Die Frage für April kommt noch." },
    {
      id: "mai",
      monat: "Mai",
      typ: "schaetzen",
      frage: "Das Kaifu-Freibad hat den ersten Tag geöffnet. Was kosten die Pommes 2026?",
      richtig: 5.5, // im Code mit Punkt, angezeigt wird 5,50 €
      einheit: "€",
      spielraum: 3,
      punkte: 3
    },
    { id: "juni", monat: "Juni", entwurf: true, frage: "Die Frage für Juni kommt noch." },
    { id: "juli", monat: "Juli", entwurf: true, frage: "Die Frage für Juli kommt noch." },
    { id: "august", monat: "August", entwurf: true, frage: "Die Frage für August kommt noch." },
    { id: "september", monat: "September", entwurf: true, frage: "Die Frage für September kommt noch." },
    { id: "oktober", monat: "Oktober", entwurf: true, frage: "Die Frage für Oktober kommt noch." },
    { id: "november", monat: "November", entwurf: true, frage: "Die Frage für November kommt noch." },
    { id: "dezember", monat: "Dezember", entwurf: true, frage: "Die Frage für Dezember kommt noch." }
  ]
};

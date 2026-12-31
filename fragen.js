// Hier steht der gesamte Inhalt des Quiz. Mehr muss man nicht ändern.
//
// Zwei Fragetypen:
//   typ: "auswahl"    antworten = Liste, richtig = exakt der Text der richtigen Antwort
//   typ: "schaetzen"  richtig = Zahl, spielraum = ab dieser Abweichung gibt es 0 Punkte
//
// Freiwillig bei jeder Frage:
//   jahreszeit, foto, fotoText (Bildbeschreibung), punkte (sonst 1),
//   aufloesung (Text nach dem Abgeben), aufloesungFoto
//
// entwurf: true  Die Frage ist schon sichtbar, zählt aber noch nicht. Die Zeile
//                löschen, sobald Frage und Lösung stehen.
//
// festlegen: true  Für eine Frage, deren Lösung die nächste Frage verrät. Sie muss
//                  beantwortet werden und ist nach „Weiter“ nicht mehr änderbar.
//
// Pro Jahreszeit sind beliebig viele Fragen möglich. Die Reihenfolge hier ist
// die Reihenfolge im Quiz.
//
// Vorlage Auswahl mit Foto:
//   {
//     id: "ausflug", jahreszeit: "Sommer", typ: "auswahl",
//     frage: "Wo ist dieses Foto entstanden?",
//     foto: "fotos/beispiel.svg", fotoText: "Kurze Beschreibung des Fotos",
//     antworten: ["Antwort A", "Antwort B", "Antwort C"],
//     richtig: "Antwort B",
//     aufloesung: "Die Geschichte dazu."
//   },
//
// Vorlage Schätzfrage:
//   {
//     id: "strecke", jahreszeit: "Herbst", typ: "schaetzen",
//     frage: "Wie viele Kilometer waren es?",
//     richtig: 100, einheit: "km", spielraum: 50, punkte: 3
//   },
//
// Sobald der Link verschickt ist, Fragen, ids und Antworten nicht mehr ändern.
// Für einen Neustart mit leerer Rangliste eine neue id beim Quiz vergeben.

window.QUIZ = {
  id: "jahreszeiten-2026",
  titel: "Unser Jahr 2026",
  begruessung: "Winter, Frühling, Sommer, Herbst: Wer hat am besten aufgepasst? Spiel, wann du magst. Die Auflösung siehst du, sobald du abgegeben hast.",

  fragen: [
    {
      id: "schnee",
      jahreszeit: "Winter",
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
      id: "curry-grindel",
      jahreszeit: "Winter",
      entwurf: true, // Frage und Antworten fehlen noch
      frage: "Curry Grindel schloss im Februar. Die Frage dazu kommt noch.",
      foto: "fotos/curry-grindel.jpg",
      fotoText: "Ladenfront mit dem Schild von Curry Grindel, die Fenster sind mit Papier abgeklebt"
    },
    {
      id: "kleine-pause",
      jahreszeit: "Frühling",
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
    {
      id: "kaifu-pommes",
      jahreszeit: "Frühling",
      typ: "schaetzen",
      frage: "Das Kaifu-Freibad hat den ersten Tag geöffnet. Was kosten die Pommes 2026?",
      richtig: 5.5, // im Code mit Punkt, angezeigt wird 5,50 €
      einheit: "€",
      spielraum: 3,
      punkte: 3
    },
    {
      id: "wm-auftakt",
      jahreszeit: "Sommer",
      typ: "auswahl",
      frage: "Fußball-WM im Juni: Wie ging das deutsche Auftaktspiel gegen Curaçao aus?",
      // https://dfb.de/news/71-gegen-curacao-kantersieg-zum-auftakt
      antworten: ["3:0", "4:1", "5:0", "7:1"],
      richtig: "7:1",
      aufloesung: "7:1 am 14. Juni, ein Kantersieg zum Auftakt."
    },
    {
      id: "goebenbruecke",
      jahreszeit: "Sommer",
      entwurf: true, // Frage und Antworten fehlen noch
      frage: "Im August war die Goebenbrücke gesperrt. Die Frage dazu kommt noch.",
      foto: "fotos/goebenbruecke.jpg",
      fotoText: "Umleitungsschilder für Radfahrer und Fußgänger vor den Brücken am Isebekkanal"
    },
    { id: "herbst", jahreszeit: "Herbst", entwurf: true, frage: "Die Fragen für den Herbst kommen noch." }
  ]
};

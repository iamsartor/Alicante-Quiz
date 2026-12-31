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
// Sobald der Link verschickt ist, Fragen, ids und Antworten nicht mehr ändern.
// Für einen Neustart mit leerer Rangliste eine neue id beim Quiz vergeben.

window.QUIZ = {
  id: "rueckblick-2026",
  titel: "Unser Jahr 2026",
  begruessung: "Zwölf Monate, ein paar Fotos und die Frage, wer am besten aufgepasst hat. Spiel, wann du magst. Die Auflösung siehst du, sobald du abgegeben hast.",

  fragen: [
    {
      id: "januar-foto",
      monat: "Januar",
      typ: "auswahl",
      frage: "Beispiel: Wo ist dieses Foto entstanden?",
      foto: "fotos/beispiel.svg",
      fotoText: "Platzhalter für euer Foto",
      antworten: ["In den Bergen", "Am See", "Auf dem Balkon", "Im Stau"],
      richtig: "Am See",
      aufloesung: "Hier erzählt ihr die Geschichte hinter dem Foto."
    },
    {
      id: "april-zitat",
      monat: "April",
      typ: "auswahl",
      frage: "Beispiel: Von wem stammt der Satz „Das dauert höchstens zehn Minuten“?",
      antworten: ["Person A", "Person B", "Person C", "Person D"],
      richtig: "Person C",
      aufloesung: "Es waren dann vier Stunden."
    },
    {
      id: "juli-kilometer",
      monat: "Juli",
      typ: "schaetzen",
      frage: "Beispiel: Wie viele Kilometer sind wir im Sommerurlaub gefahren?",
      richtig: 1240,
      einheit: "km",
      spielraum: 800,
      punkte: 3,
      aufloesung: "Je näher du dran bist, desto mehr Punkte gibt es."
    },
    {
      id: "oktober-gericht",
      monat: "Oktober",
      typ: "auswahl",
      frage: "Beispiel: Was gab es beim Spieleabend zu essen, nachdem der Ofen ausgefallen war?",
      antworten: ["Pizza vom Lieferdienst", "Brot mit allem", "Raclette", "Nur Chips"],
      richtig: "Brot mit allem"
    },
    {
      id: "dezember-fotos",
      monat: "Dezember",
      typ: "schaetzen",
      frage: "Beispiel: Wie viele Fotos wurden dieses Jahr in unserer Gruppe geteilt?",
      richtig: 412,
      einheit: "Fotos",
      spielraum: 300,
      punkte: 3
    }
  ]
};

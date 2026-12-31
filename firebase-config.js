// Solange hier null steht, läuft das Quiz im Demo-Modus:
// Ergebnisse bleiben im eigenen Browser, die Mitspieler sind erfunden.
//
// Zum Einschalten null durch das Objekt aus der Firebase-Konsole ersetzen
// (Projekteinstellungen > Allgemein > Meine Apps > Web-App), zum Beispiel:
//
// window.FIREBASE_CONFIG = {
//   apiKey: "...",
//   authDomain: "mein-quiz.firebaseapp.com",
//   projectId: "mein-quiz",
//   appId: "..."
// };
//
// Diese Werte dürfen öffentlich sein. Den Schutz übernimmt firestore.rules.
window.FIREBASE_CONFIG = null;

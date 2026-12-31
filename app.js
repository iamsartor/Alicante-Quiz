(() => {
  "use strict";
  const quiz = window.QUIZ;
  const app = document.getElementById("app");

  // ---------- kleine Helfer ----------

  // Baut ein Element. Text wird immer als Text eingesetzt, nie als HTML.
  function el(tag, eigenschaften = {}, ...kinder) {
    const knoten = document.createElement(tag);
    for (const [name, wert] of Object.entries(eigenschaften)) {
      if (name.startsWith("on")) knoten.addEventListener(name.slice(2), wert);
      else if (name in knoten) knoten[name] = wert;
      else knoten.setAttribute(name, wert);
    }
    knoten.append(...kinder.flat().filter((k) => k !== null && k !== undefined && k !== false));
    return knoten;
  }

  function zeige(...inhalt) {
    app.replaceChildren(...inhalt.flat());
    window.scrollTo(0, 0);
    app.querySelector("h1")?.focus({ preventScroll: true });
  }

  const titel = (text) => el("h1", { tabIndex: -1 }, text);
  const zahl = (n) => n.toLocaleString("de-DE");
  const punkteText = (n) => (n === 1 ? "1 Punkt" : `${zahl(n)} Punkte`);
  const vonPunkten = (n, max) => `${zahl(n)} von ${zahl(max)} ${max === 1 ? "Punkt" : "Punkten"}`;

  function foto(pfad, text) {
    if (!pfad) return null;
    const bild = el("img", { className: "foto", src: pfad, alt: text || "" });
    bild.addEventListener("error", () =>
      bild.replaceWith(el("p", { className: "foto-fehlt" }, `Foto nicht gefunden: ${pfad}`)));
    return bild;
  }

  // Versteht "1240", "1.240" und "12,5".
  function leseZahl(text) {
    let t = text.trim().replace(/\s/g, "");
    if (t.includes(",")) t = t.replace(/\./g, "").replace(",", ".");
    else if (/^-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, "");
    return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : null;
  }

  // ---------- Punkte ----------

  const maxPunkte = (frage) => frage.punkte ?? 1;
  const gesamtPunkte = () => quiz.fragen.reduce((s, f) => s + maxPunkte(f), 0);

  function punkteFuer(frage, antwort) {
    if (antwort === undefined || antwort === null) return 0;
    if (frage.typ === "auswahl") return antwort === frage.richtig ? maxPunkte(frage) : 0;
    if (typeof antwort !== "number") return 0;
    const naehe = 1 - Math.abs(antwort - frage.richtig) / frage.spielraum;
    return Math.max(0, Math.round(maxPunkte(frage) * naehe));
  }

  const summe = (antworten) =>
    quiz.fragen.reduce((s, f) => s + punkteFuer(f, antworten[f.id]), 0);

  function antwortText(frage, antwort) {
    if (antwort === undefined || antwort === null) return "Keine Antwort";
    if (typeof antwort === "number") return `${zahl(antwort)}${frage.einheit ? " " + frage.einheit : ""}`;
    return String(antwort);
  }

  // ---------- Prüfung von fragen.js ----------

  function pruefeQuiz() {
    if (!quiz || !Array.isArray(quiz.fragen)) {
      return ["fragen.js konnte nicht gelesen werden. Meist fehlt ein Komma oder ein Anführungszeichen."];
    }
    const fehler = [];
    if (!/^[\w-]+$/.test(quiz.id || "")) fehler.push("Die id des Quiz darf nur Buchstaben, Ziffern und Bindestriche enthalten.");
    if (!quiz.fragen.length) fehler.push("Es gibt noch keine Fragen.");
    if (quiz.fragen.length > 100) fehler.push("Es sind höchstens 100 Fragen möglich.");
    const ids = new Set();
    quiz.fragen.forEach((f, i) => {
      const wo = `Frage ${i + 1}: `;
      if (!f.id) fehler.push(wo + "Die id fehlt.");
      else if (ids.has(f.id)) fehler.push(wo + `Die id „${f.id}“ gibt es doppelt.`);
      ids.add(f.id);
      if (!f.frage) fehler.push(wo + "Der Fragetext fehlt.");
      if (f.typ === "auswahl") {
        if (!Array.isArray(f.antworten) || f.antworten.length < 2) fehler.push(wo + "Es braucht mindestens zwei Antworten.");
        else if (!f.antworten.includes(f.richtig)) fehler.push(wo + "„richtig“ stimmt mit keiner Antwort genau überein.");
        else if (new Set(f.antworten).size < f.antworten.length) fehler.push(wo + "Eine Antwort steht doppelt da.");
      } else if (f.typ === "schaetzen") {
        if (typeof f.richtig !== "number") fehler.push(wo + "„richtig“ muss eine Zahl ohne Anführungszeichen sein.");
        if (!(f.spielraum > 0)) fehler.push(wo + "„spielraum“ muss eine Zahl über 0 sein.");
      } else fehler.push(wo + "„typ“ muss \"auswahl\" oder \"schaetzen\" sein.");
    });
    return fehler;
  }

  // ---------- Zwischenstand im Browser ----------

  const schluessel = `quiz:${quiz?.id}`;
  let merker = {};
  function lies(name) {
    try { return JSON.parse(localStorage.getItem(`${schluessel}:${name}`)); }
    catch { return merker[name] ?? null; }
  }
  function merke(name, wert) {
    merker[name] = wert;
    try { localStorage.setItem(`${schluessel}:${name}`, JSON.stringify(wert)); }
    catch { /* privater Modus: Stand gilt nur bis zum Schließen */ }
  }

  // ---------- Speicher: Demo oder Firebase ----------
  // Beide liefern: meins() -> Ergebnis oder null, alle() -> Liste, abgeben(name, antworten)

  function demoSpeicher() {
    const erfunden = ["Alex (erfunden)", "Kim (erfunden)", "Robin (erfunden)"].map((name, n) => ({
      uid: `demo-${n}`,
      name,
      antworten: Object.fromEntries(quiz.fragen.map((f, i) => [
        f.id,
        f.typ === "auswahl"
          ? ((i + n) % 2 ? f.richtig : f.antworten[(i + n) % f.antworten.length])
          : Math.round(f.richtig + f.spielraum * (n - 1.3) * 0.35),
      ])),
    }));
    return {
      meins: async () => lies("demo"),
      alle: async () => [...erfunden, lies("demo")].filter(Boolean),
      abgeben: async (name, antworten) => merke("demo", { uid: "ich", name, antworten }),
    };
  }

  async function firebaseSpeicher(config) {
    const [{ initializeApp }, auth, fs] = await Promise.all([
      import("./vendor/firebase-app.js"),
      import("./vendor/firebase-auth.js"),
      import("./vendor/firebase-firestore-lite.js"),
    ]);
    const fb = initializeApp(config);
    const { user } = await auth.signInAnonymously(auth.getAuth(fb));
    const ergebnisse = fs.collection(fs.getFirestore(fb), "quiz", quiz.id, "ergebnisse");
    const eigenes = fs.doc(ergebnisse, user.uid);
    const lesen = (d) => ({ uid: d.id, name: String(d.data().name), antworten: d.data().antworten });
    return {
      meins: async () => {
        const d = await fs.getDoc(eigenes);
        return d.exists() ? lesen(d) : null;
      },
      alle: async () => (await fs.getDocs(ergebnisse)).docs.map(lesen),
      abgeben: (name, antworten) =>
        fs.setDoc(eigenes, { name, antworten, abgegeben: fs.serverTimestamp() }),
    };
  }

  // ---------- Seiten ----------

  let speicher;
  let stand = { name: "", antworten: {} };
  const sichere = () => merke("stand", stand);

  function startseite() {
    const fehler = el("p", { className: "fehler", role: "alert" });
    const name = el("input", { type: "text", id: "name", maxLength: 40, autocomplete: "given-name", value: stand.name });
    const angefangen = Object.keys(stand.antworten).length > 0;
    zeige(el("form", {
      className: "blatt",
      noValidate: true,
      onsubmit: (e) => {
        e.preventDefault();
        if (!name.value.trim()) {
          fehler.textContent = "Bitte gib deinen Namen ein, damit dich die anderen in der Rangliste erkennen.";
          name.focus();
          return;
        }
        stand.name = name.value.trim();
        sichere();
        const offen = quiz.fragen.findIndex((f) => stand.antworten[f.id] === undefined);
        if (offen === -1) uebersicht(); else frageseite(offen);
      },
    },
      el("div", { className: "kopf" }, "Jahresrückblick", el("small", {}, `${quiz.fragen.length} Fragen`)),
      el("div", { className: "inhalt" },
        el("h1", { tabIndex: -1, className: "gross" }, quiz.titel),
        el("p", {}, quiz.begruessung),
        el("label", { className: "feldname", htmlFor: "name" }, "Dein Name"),
        name, fehler,
        el("div", { className: "knoepfe" },
          el("button", { className: "haupt" }, angefangen ? "Weiterspielen" : "Quiz starten")))));
  }

  function frageseite(i, zurUebersicht = false) {
    const f = quiz.fragen[i];
    const fehler = el("p", { className: "fehler", role: "alert" });
    const weiter = el("button", { className: "haupt" });
    const vorhanden = stand.antworten[f.id];
    const beschrifte = (hat) => { weiter.textContent = zurUebersicht ? "Zur Übersicht" : hat ? "Weiter" : "Überspringen"; };
    beschrifte(vorhanden !== undefined);

    let eingabe;
    if (f.typ === "auswahl") {
      eingabe = f.antworten.map((a) => el("label", { className: "option" },
        el("input", {
          type: "radio", name: "antwort", checked: vorhanden === a,
          onchange: () => { stand.antworten[f.id] = a; sichere(); beschrifte(true); },
        }), a));
    } else {
      const feld = el("input", {
        type: "text", id: "zahl", inputMode: "decimal", autocomplete: "off",
        value: vorhanden === undefined ? "" : String(vorhanden).replace(".", ","),
        oninput: () => { fehler.textContent = ""; beschrifte(feld.value.trim() !== ""); },
      });
      eingabe = [
        el("label", { className: "feldname", htmlFor: "zahl" }, "Deine Schätzung"),
        el("div", { className: "feld" }, feld, f.einheit && el("span", {}, f.einheit)),
      ];
    }

    // Übernimmt eine geschätzte Zahl. Liefert false, wenn die Eingabe keine Zahl ist.
    function uebernehmen() {
      if (f.typ !== "schaetzen") return true;
      const text = app.querySelector("#zahl").value;
      if (!text.trim()) delete stand.antworten[f.id];
      else {
        const n = leseZahl(text);
        if (n === null) {
          fehler.textContent = "Bitte gib nur eine Zahl ein, zum Beispiel 250.";
          return false;
        }
        stand.antworten[f.id] = n;
      }
      sichere();
      return true;
    }

    zeige(el("form", {
      className: "blatt",
      noValidate: true,
      onsubmit: (e) => {
        e.preventDefault();
        if (!uebernehmen()) return;
        if (zurUebersicht || i === quiz.fragen.length - 1) uebersicht(); else frageseite(i + 1);
      },
    },
      el("div", { className: "kopf" }, f.monat || `Frage ${i + 1}`,
        el("small", {}, `Frage ${i + 1} von ${quiz.fragen.length}`)),
      foto(f.foto, f.fotoText),
      el("div", { className: "inhalt" },
        titel(f.frage),
        el("fieldset", { "aria-label": f.frage }, eingabe),
        fehler,
        el("div", { className: "knoepfe" },
          !zurUebersicht && el("button", {
            type: "button",
            onclick: () => { if (uebernehmen()) i ? frageseite(i - 1) : startseite(); },
          }, "Zurück"),
          weiter))));
  }

  function uebersicht() {
    const offen = quiz.fragen.filter((f) => stand.antworten[f.id] === undefined).length;
    const fehler = el("p", { className: "fehler", role: "alert" });
    const knopf = el("button", {
      className: "haupt",
      onclick: async () => {
        knopf.disabled = true;
        knopf.textContent = "Wird abgegeben …";
        fehler.textContent = "";
        try {
          await speicher.abgeben(stand.name, stand.antworten);
        } catch (grund) {
          console.error(grund);
          // Vielleicht wurde schon in einem anderen Tab abgegeben. Dann zählt das.
          const schonDa = await speicher.meins().catch(() => null);
          if (!schonDa) {
            fehler.textContent = "Das Abgeben hat nicht geklappt. Deine Antworten sind noch da. Prüfe die Verbindung und versuche es noch einmal.";
            knopf.disabled = false;
            knopf.textContent = "Jetzt abgeben";
            return;
          }
        }
        ergebnisseite();
      },
    }, "Jetzt abgeben");

    zeige(el("div", { className: "blatt" },
      el("div", { className: "kopf" }, "Fast geschafft"),
      el("div", { className: "inhalt" },
        titel("Alles richtig so?"),
        el("p", {}, offen
          ? `${offen === 1 ? "Eine Frage ist" : offen + " Fragen sind"} noch offen. Tippe auf eine Frage, um sie zu ändern.`
          : "Tippe auf eine Frage, um sie zu ändern. Nach dem Abgeben geht das nicht mehr."),
        quiz.fragen.map((f, i) => el("button", { className: "pruefen", onclick: () => frageseite(i, true) },
          f.frage, el("strong", {}, antwortText(f, stand.antworten[f.id])))),
        fehler,
        el("div", { className: "knoepfe" }, knopf))));
  }

  async function ergebnisseite() {
    zeige(el("p", { className: "laden", role: "status" }, "Ergebnisse werden geladen …"));
    let ich, alle;
    try {
      ich = await speicher.meins();
      alle = await speicher.alle();
    } catch (grund) {
      return stoerung(grund, ergebnisseite);
    }
    const liste = alle
      .map((e) => ({ ...e, punkte: summe(e.antworten) }))
      .sort((a, b) => b.punkte - a.punkte || a.name.localeCompare(b.name, "de"));
    // Gleiche Punktzahl, gleicher Platz.
    liste.forEach((e) => { e.platz = liste.findIndex((x) => x.punkte === e.punkte) + 1; });
    const meinPlatz = liste.find((e) => e.uid === ich.uid);

    zeige(
      el("div", { className: "blatt" },
        el("div", { className: "kopf" }, "Dein Ergebnis", el("small", {}, `Platz ${meinPlatz.platz} von ${liste.length}`)),
        el("div", { className: "inhalt" },
          el("h1", { tabIndex: -1, className: "gross" }, vonPunkten(meinPlatz.punkte, gesamtPunkte())),
          el("p", {}, "Wer später spielt, kommt noch dazu. Öffne den Link einfach wieder, um den neuen Stand zu sehen."),
          el("h2", {}, "Rangliste"),
          el("ol", {}, liste.map((e) => el("li", { className: e.uid === ich.uid ? "rang ich" : "rang" },
            el("span", {}, `${e.platz}.`),
            el("span", {}, e.uid === ich.uid ? `${e.name} (du)` : e.name),
            el("span", {}, punkteText(e.punkte))))),
          el("div", { className: "knoepfe" },
            el("button", { onclick: ergebnisseite }, "Stand aktualisieren")))),
      quiz.fragen.map((f, i) => aufloesung(f, i, ich, liste)));
  }

  function aufloesung(f, i, ich, liste) {
    const meine = ich.antworten[f.id];
    const namen = (passt) => liste.filter((e) => passt(e.antworten[f.id])).map((e) => (e.uid === ich.uid ? "Du" : e.name)).join(", ");
    const kasten = (art, text, marke, wer) => el("li", { className: `antwort ${art}` },
      el("b", {}, text), marke && el("span", { className: "marke" }, ` · ${marke}`), wer && el("span", { className: "wer" }, wer));

    let zeilen;
    if (f.typ === "auswahl") {
      zeilen = f.antworten.map((a) => {
        const richtig = a === f.richtig, meins = a === meine;
        return kasten(richtig ? "richtig" : meins ? "daneben" : "", a,
          richtig ? "Richtig" : meins ? "Deine Antwort" : null, namen((x) => x === a));
      });
      const ohne = namen((x) => x === undefined);
      if (ohne) zeilen.push(kasten("", "Keine Antwort", null, ohne));
    } else {
      zeilen = [kasten("richtig", antwortText(f, f.richtig), "Richtig")].concat(
        liste.filter((e) => typeof e.antworten[f.id] === "number")
          .sort((a, b) => Math.abs(a.antworten[f.id] - f.richtig) - Math.abs(b.antworten[f.id] - f.richtig))
          .map((e) => kasten("", antwortText(f, e.antworten[f.id]), null,
            `${e.uid === ich.uid ? "Du" : e.name}, ${punkteText(punkteFuer(f, e.antworten[f.id]))}`)));
    }

    return el("section", { className: "blatt" },
      el("div", { className: "kopf" }, f.monat || `Frage ${i + 1}`,
        el("small", {}, vonPunkten(punkteFuer(f, meine), maxPunkte(f)))),
      foto(f.aufloesungFoto || f.foto, f.fotoText),
      el("div", { className: "inhalt" },
        el("h3", {}, f.frage),
        el("ul", {}, zeilen),
        f.aufloesung && el("p", { style: "margin:1rem 0 0" }, f.aufloesung)));
  }

  function stoerung(grund, nochmal) {
    console.error(grund);
    zeige(el("div", { className: "blatt" },
      el("div", { className: "kopf" }, "Keine Verbindung"),
      el("div", { className: "inhalt" },
        titel("Das Quiz erreicht den Server gerade nicht."),
        el("p", {}, "Prüfe deine Internetverbindung und versuche es noch einmal."),
        el("p", { className: "leise" }, `Technischer Grund: ${grund?.code || grund?.message || grund}`),
        el("div", { className: "knoepfe" }, el("button", { className: "haupt", onclick: nochmal }, "Noch einmal versuchen")))));
  }

  // ---------- Start ----------

  async function start() {
    const fehler = pruefeQuiz();
    if (fehler.length) {
      return zeige(el("div", { className: "blatt" },
        el("div", { className: "kopf" }, "fragen.js prüfen"),
        el("div", { className: "inhalt" },
          titel("In den Fragen stimmt etwas noch nicht."),
          el("ul", {}, fehler.map((t) => el("li", { className: "zeile" }, t))))));
    }
    document.title = quiz.titel;
    const config = window.FIREBASE_CONFIG;
    zeige(el("p", { className: "laden", role: "status" }, "Quiz wird geladen …"));
    try {
      if (!speicher) speicher = config ? await firebaseSpeicher(config) : demoSpeicher();
      if (!config) {
        const hinweis = document.getElementById("hinweis");
        hinweis.textContent = "Demo-Modus: Ergebnisse bleiben nur in diesem Browser.";
        hinweis.hidden = false;
      }
      const gemerkt = lies("stand");
      if (gemerkt?.antworten) stand = gemerkt;
      if (await speicher.meins()) ergebnisseite(); else startseite();
    } catch (grund) {
      stoerung(grund, start);
    }
  }

  start();
})();

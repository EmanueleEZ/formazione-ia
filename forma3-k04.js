"use strict";
/* Forma nuova della lezione «Leggere la traccia» (chiave 4 del modulo 3). Con ?vecchia nell'indirizzo resta la lezione di prima.
   Il testo completo è quello di causa-b.js: i suoi nodi vengono riusati, non copiati, e lo strumento sulla traccia legge i ventiquattro passaggi e la tabella dalla lezione. I pezzi comuni vengono da forma-a.js.
   I numeri degli studi sono quelli scritti nella lezione. Sono inventati la traccia delle scorte, che è della lezione, e i due agenti della scheda 3: la pagina lo dice. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { s, C, scritta, tela, numero, testata, scatola } = F, { B } = M1, [TITOLO, MINUTI, vecchia] = M3.lezioni[4], AMBRA = "#8a5300", AMBRA_CHIARA = "#fbf0dc";
  const dito = (nodi, fare) => nodi.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => fare(i))));
  const linea = (d, colore = C.verde, spessore = 5, tratto = null) => s("path", { d, fill: "none", stroke: colore, "stroke-width": spessore, "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": tratto });
  const versoSinistra = (x1, y, x2, colore = C.petrolio) => [s("line", { x1, y1: y, x2: x2 + 4, y2: y, stroke: colore, "stroke-width": 3.5, "stroke-linecap": "round" }), linea("M" + (x2 + 9) + " " + (y - 7) + " L" + x2 + " " + y + " L" + (x2 + 9) + " " + (y + 7), colore, 3.5)];
  const segno = (x, y, t, colore) => [s("circle", { cx: x, cy: y, r: 17, fill: colore }), s("text", { x, y: y + 5.5, "text-anchor": "middle", "font-size": 15, "font-weight": 700, fill: "#fff" }, t)];
  const punto = t => /[.?]$/.test(t) ? t : t + ".", scelta = (voci, fare) => { const b = voci.map((t, i) => h("button", { onclick: () => fare(i) }, t)); return { b, segna: k => b.forEach((x, i) => x.setAttribute("aria-pressed", String(i === k))) }; };

  /* ridisegna senza far perdere il punto a chi usa la tastiera */
  const ridisegna = (corpo, nodi) => { const i = [...corpo.querySelectorAll("button")].indexOf(document.activeElement); corpo.replaceChildren(...nodi); if (i < 0) return; const b = [...corpo.querySelectorAll("button")]; (b[i] && !b[i].disabled ? b[i] : corpo.querySelector("button.primo") || b.find(x => !x.disabled))?.focus({ preventScroll: true }); };

  /* infografica concettuale: il caso del file che non si scaricava, come una strada da cui il lavoro esce due volte e rientra una sola */
  function concettuale() {
    const PUNTI = [
      { t: "Passaggio 13", corto: "Il file non si scarica", fuori: 1, x: "L'agente che naviga non riesce a scaricare il file. In una raccolta molto usata questo caso era etichettato così, con il primo inciampo." },
      { t: "Passaggio 17", corto: "Ci riprova e fallisce ancora", fuori: 1, x: "Ci riprova e fallisce ancora." },
      { t: "Il coordinatore rimedia", corto: "Affida il lavoro a un altro agente", fuori: 0, x: "Se ne accorge, lo scrive, e affida il lavoro a un altro agente, che lavora sui file. Fin qui il problema è stato gestito." },
      { t: "Passaggio 33", corto: "Salva il documento in una cartella sbagliata", fuori: 1, x: "Il nuovo agente salva il documento in una cartella sbagliata. Gli autori dello studio più recente indicano questo passaggio: il primo errore da cui il lavoro non si è più ripreso." },
      { t: "Poco dopo", corto: "Non lo trova, e va avanti", fuori: 1, x: "Prova ad aprirlo dove crede che sia, non trova niente, e va avanti lo stesso. Tutto quello che segue poggia su un documento che nessuno ha letto." }];
    const DOMANDE = [["In quale punto compare", "per la prima volta", "la cosa sbagliata?"], ["Più avanti qualcuno", "se n'è accorto", "e ha rimediato?"]], SI = ["non è il punto che", "cerchi, vai al prossimo."], NO = ["guarda che cosa è", "entrato in quel passaggio,", "e ripeti la domanda."];
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca un punto della strada"), " per leggere che cosa è successo.");
    const tasto = (i, x, y, w, hh, ...n) => s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": PUNTI[i].t + ": " + PUNTI[i].corto }, s("rect", { x, y, width: w, height: hh, rx: 12, fill: "transparent" }), n), et = (x, y, r) => scritta(x, y, r, { "font-size": 13.5, "text-anchor": "middle" }, 1.35);
    const pillola = (x, y, w, t, f, c) => [s("rect", { x, y, width: w, height: 26, rx: 13, fill: f }), scritta(x + w / 2, y + 17.5, t, { "font-size": 13, "font-weight": 700, "text-anchor": "middle", fill: c })];
    const punti = [
      tasto(0, 176, 256, 108, 92, segno(230, 282, "13", AMBRA), et(230, 320, ["Il file non", "si scarica"])),
      tasto(1, 292, 256, 116, 92, segno(350, 282, "17", AMBRA), et(350, 320, ["Ci riprova e", "fallisce ancora"])),
      tasto(2, 348, 106, 226, 84, s("circle", { cx: 461, cy: 168, r: 17, fill: C.verde }), linea("M454 168 L459.5 174 L469 162", "#fff", 3), et(461, 126, ["Il coordinatore se ne accorge:", "ci lavora un altro agente"])),
      tasto(3, 536, 256, 156, 92, s("circle", { cx: 614, cy: 282, r: 22, fill: "none", stroke: AMBRA, "stroke-width": 3 }), segno(614, 282, "33", AMBRA), et(614, 324, ["Lo salva in una", "cartella sbagliata"])),
      tasto(4, 702, 256, 118, 92, s("circle", { cx: 761, cy: 282, r: 9, fill: AMBRA }), et(761, 320, ["Non lo trova,", "e va avanti"]))];
    const svg = tela(860, 672, "Un lavoro esce di strada ai passaggi 13 e 17, il coordinatore rimedia, poi al passaggio 33 esce di nuovo e non rientra più. Sotto, le tre domande per trovare quel punto a partire dalla fine.",
      testata("Leggere la traccia", "Il primo errore da cui il lavoro non si è più ripreso"),
      s("line", { x1: 28, y1: 168, x2: 832, y2: 168, stroke: C.spenta, "stroke-width": 1.5, "stroke-dasharray": "3 7" }), scritta(28, 156, "in strada", { "font-size": 13, fill: C.due }), scritta(28, 286, "fuori strada", { "font-size": 13, fill: C.due }),
      linea("M44 168 H140 C190 168 170 282 224 282"), linea("M224 282 H356", AMBRA), linea("M356 282 C410 282 390 168 444 168 H530 C578 168 558 282 608 282"), linea("M614 282 H826", AMBRA, 5, "2 11"),
      pillola(420, 212, 96, "rimediato", C.chiaro, C.testo), pillola(690, 212, 134, "non più ripreso", AMBRA_CHIARA, AMBRA), punti,
      versoSinistra(832, 388, 270), scritta(28, 393, "Si legge a partire dalla fine", { "font-size": 15.5, "font-weight": 700, fill: C.petrolio }),
      DOMANDE.map((r, i) => { const x = 28 + i * 274; return [scatola(x, 412, 242, 150), numero(x + 27, 440, i + 1), scritta(x + 16, 482, r, { "font-size": 15, "font-weight": 700 }, 1.4), F.versoDestra(x + 247, 487, x + 269)]; }),
      scatola(576, 412, 256, 150), numero(603, 440, 3), scritta(592, 474, "Sì:", { "font-size": 14, "font-weight": 700, fill: C.verde }), scritta(622, 474, SI, { "font-size": 13.5 }, 1.3), scritta(592, 512, "No:", { "font-size": 14, "font-weight": 700, fill: AMBRA }), scritta(622, 512, NO, { "font-size": 13.5 }, 1.3),
      scritta(28, 594, "La lettura serve a scegliere il sospettato. La conferma viene da una prova.", { "font-size": 15.5, "font-weight": 700 }), scritta(28, 624, ["È uno schema. Il caso è raccontato in uno studio di Barke e altri, 2026: un gruppo di agenti deve leggere", "un documento in rete e ricavarne un dato."], { "font-size": 13, fill: C.due }, 1.45));
    const bott = PUNTI.map((p, i) => h("button", { class: p.fuori ? i > 2 ? "perso" : "fuori" : "" }, h("b", null, p.t), h("span", null, p.corto), i === 2 ? h("em", null, "rimediato") : i === 3 ? h("em", null, "non più ripreso") : null)), vociStrette = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca un punto"), " per leggere che cosa è successo.");
    const scegli = i => { punti.forEach((g, k) => g.classList.toggle("acceso", k === i)); bott.forEach((b, k) => b.classList.toggle("m3k04-acceso", k === i)); [voce, vociStrette].forEach(v => v.replaceChildren(B(PUNTI[i].t + ". "), PUNTI[i].x)); };
    dito(punti, scegli); bott.forEach((b, i) => b.addEventListener("click", () => scegli(i)));
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Leggere la traccia"), h("b", null, "Il primo errore da cui il lavoro non si è più ripreso")),
      h("p", { class: "piccolo" }, "È uno schema. Il caso è raccontato in uno studio di Barke e altri, 2026: un gruppo di agenti deve leggere un documento in rete e ricavarne un dato."), h("div", { class: "m3k04-strada" }, bott), vociStrette,
      h("p", { class: "m3k04-sotto" }, "Si legge a partire dalla fine"), h("ol", { class: "m3k04-domande" }, DOMANDE.map(r => h("li", null, r.join(" "))), h("li", null, B("Sì: "), SI.join(" ") + " ", B("No: "), NO.join(" "))), h("p", { class: "m3k04-prova" }, "La lettura serve a scegliere il sospettato. La conferma viene da una prova."));
    return F.tavola(svg, stretto, "Leggere la traccia", h("div", { class: "solo-largo" }, voce));
  }

  /* scheda 1: due misure, ognuna con e senza. I numeri sono quelli scritti nella lezione */
  function cento({ capo, voci, fonte }) {
    const celle = Array.from({ length: 100 }, () => h("i")), griglia = h("div", { class: "m3k04-cento", role: "img" }, celle), numero = h("b"), detto = h("p", { "aria-live": "polite" });
    const quale = scelta(voci.map(v => v[0]), i => mostra(i)), mostra = i => { quale.segna(i); const [nome, n, frase] = voci[i]; celle.forEach((c, k) => { c.className = k < n ? "si" : ""; }); griglia.setAttribute("aria-label", nome + ": " + n + " su 100."); numero.textContent = n + " su 100"; detto.textContent = frase; };
    mostra(0); return h("div", null, h("p", { class: "piccolo" }, capo), h("div", { class: "riga" }, quale.b), griglia, h("p", { class: "m3k04-tanti" }, numero), detto, h("p", { class: "piccolo" }, fonte));
  }
  const misure = () => h("div", { class: "banco" }, h("p", null, "Una traccia utile ha, per ogni passaggio:"), h("ul", { class: "chip" }, ["un numero", "che cosa è entrato", "che cosa è uscito", "l'ora"].map(x => h("li", null, x))), h("div", { class: "m3k04-due" },
    cento({ capo: "Quante volte un programma, che sapeva quale fosse la risposta giusta, trovava il passaggio decisivo", voci: [["Sole uscite", 17, "Aveva davanti quello che il sistema ha detto."], ["Traccia completa", 30, "È quasi il doppio. In 70 casi su cento non basta avere tutto davanti."]], fonte: "220 esecuzioni fallite di tre sistemi ad agenti. Chen e altri, 2026." }),
    cento({ capo: "Quante risposte esatte dava un modello che cercava l'errore", voci: [["Senza numeri", 15, "Una risposta su cinque indicava un passaggio che non esisteva."], ["Passaggi numerati", 40, "La stessa ricerca, con un numero davanti a ogni passaggio."]], fonte: "Un altro studio, sulle tracce brevi. Ma e altri, 2026." })));

  /* scheda 2: la regola del primo passaggio debole, e altre due cose dello stesso studio */
  function regola() {
    const fila = h("div", { class: "m3k04-tappe" }), esito = h("div", { "aria-live": "polite" }), quale = scelta(["Rompi la prima", "Rompi la seconda", "Rompi la terza"], i => mostra(i));
    const mostra = k => { quale.segna(k); fila.replaceChildren(...["Prima tappa", "Seconda tappa", "Terza tappa"].map((t, i) => h("div", { class: i === k ? "rotta-qui" : "" }, h("b", null, t), h("span", null, i === k ? "rotta apposta" : "non toccata"), i === 0 ? h("em", null, "la regola indica quasi sempre questa") : null)));
      esito.replaceChildren(h("p", { class: k ? "avviso" : "bene" }, k === 0 ? "Indovinava 91 volte su cento." : "Non indovinava mai: rispondeva «la prima» quasi sempre.")); };
    mostra(0); return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "I ricercatori hanno rotto apposta una tappa di un agente che cerca informazioni. La regola «risali al primo passaggio debole» quale indicava?"), h("div", { class: "riga" }, quale.b), fila, esito,
      h("div", { class: "m3k04-due" }, h("div", null, h("div", { class: "m3k04-pallini", role: "img", "aria-label": "7 su 10" }, Array.from({ length: 10 }, (_, i) => h("i", { class: i < 7 ? "si" : "" }))), h("p", null, B("Un errore iniziale può essere riassorbito. "), "Con un dato alterato in una delle prime due tappe, l'agente arrivava comunque alla risposta giusta sette volte su dieci.")),
        h("div", null, h("div", { class: "m3k04-pallini", role: "img", "aria-label": "1 su 5" }, Array.from({ length: 5 }, (_, i) => h("i", { class: i === 0 ? "si" : "" }))), h("p", null, B("Cinque metodi di diagnosi, quattro risposte diverse. "), "È successo in un caso raccontato per esteso: uno solo ha indicato la tappa giusta."))), h("p", { class: "piccolo" }, "Pothuru e altri, 2026."), h("p", { class: "esito" }, "La lettura serve a scegliere il sospettato. La conferma viene da una prova."));
  }

  /* scheda 3: due risposte uguali, due registrazioni diverse. L'esempio è inventato, e la pagina lo dice */
  function racconto() {
    const AGENTI = [["Primo agente", "Nessuna chiamata allo strumento.", 0], ["Secondo agente", "Chiamata allo strumento dei prezzi. Ha restituito: 9 euro.", 1]], corpo = h("div", { "aria-live": "polite" });
    const mostra = detta => { const aperta = detta >= 0; ridisegna(corpo, [h("div", { class: "m3k04-due" }, AGENTI.map(([n, riga, ok]) => h("div", { class: "m3k04-agente" }, h("small", null, n + " · la risposta"), h("p", { class: "m3k04-frase" }, "«Secondo lo strumento, i guanti costano 9 euro la scatola»"), h("small", null, "La registrazione"), h("p", { class: aperta ? ok ? "m3k04-fatta" : "m3k04-manca" : "m3k04-chiusa" }, aperta ? riga : "chiusa")))),
      h("p", { class: "m3k04-chiedi" }, "Chi ha chiamato davvero lo strumento?"), h("div", { class: "riga" }, ["Il primo", "Il secondo", "Dalle frasi non si capisce"].map((t, i) => h("button", { "aria-pressed": String(i === detta), onclick: () => mostra(i) }, t))),
      aperta && h("p", { class: detta === 2 ? "bene" : "avviso" }, (detta === 2 ? "Sì: le frasi sono uguali. " : detta === 1 ? "È stato il secondo, e dalla frase non potevi saperlo: è uguale all'altra. " : "È stato il secondo. Le frasi sono uguali, quindi da lì non potevi saperlo. ") + "Per il primo l'unica smentita è la chiamata che manca nella registrazione."),
      aperta && h("div", { class: "riga" }, h("button", { onclick: () => mostra(-1) }, "Richiudi le registrazioni"))].filter(Boolean)); };
    mostra(-1); return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Un esempio inventato: due agenti, la stessa domanda, la stessa risposta."), corpo);
  }

  /* scheda 4: i tempi di chi legge, il punto in cui il giudice è cieco, la richiesta da comporre */
  const tempi = () => h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Quanto serviva in media a un esperto, in uno degli studi"), h("div", { class: "barre" }, [[8, 14], [33, 31]].map(([p, m]) => barra("Una registrazione di " + p + " passaggi", m / 31, "", m + " minuti"))), h("p", { class: "piccolo" }, "In e altri, 2026."),
    h("p", { class: "piccolo m3k04-spazio" }, "Dove era cieco il giudice automatico, in un certo tipo di compiti"), h("div", { class: "m3k04-terzi", role: "img", "aria-label": "Un terzo dei casi: la richiesta iniziale non diceva una cosa necessaria. Riconosciuti: nessuno." }, h("span", { class: "cieco" }, "Un terzo dei casi: la richiesta non diceva una cosa necessaria"), h("span", null, "Altre cause")),
    h("p", { class: "esito" }, "Era la causa più frequente, e non l'ha riconosciuta nemmeno una volta."), h("p", { class: "piccolo" }, "Il giudice: Barke e altri, 2026. Ha mancato anche altre categorie."));
  function componi() {
    const VOCI = [["numero", "Il numero del passaggio", "indica il numero del passaggio", "Senza il numero, il passaggio lo devi cercare tu."], ["riga", "La riga copiata", "copia la riga", "Senza la riga copiata non hai una prova da controllare."], ["atteso", "Che cosa ti aspettavi al suo posto", "di' che cosa ti aspettavi al suo posto", "Senza ciò che ti aspettavi, può limitarsi a dire che il passaggio è sbagliato, e non che cosa avrebbe dovuto esserci."], ["prima", "La domanda che lui non si fa", null, "Senza questa domanda, può non dirti che mancava qualcosa in quello che avevi chiesto."]];
    const spunte = VOCI.map(([id, t]) => h("input", { type: "checkbox", id: "s32-f04-" + id, checked: true })), testo = h("p", { class: "m3k04-richiesta" }), manca = h("div", { "aria-live": "polite" });
    const m = () => { const parti = VOCI.flatMap((v, i) => spunte[i].checked && v[2] ? [v[2]] : []), elenco = parti.length > 1 ? parti.slice(0, -1).join(", ") + " e " + parti.at(-1) : parti[0];
      testo.textContent = "Questa è la traccia di un lavoro, con i passaggi numerati. Mi aspettavo: [scrivi che cosa]. Ho ottenuto: [scrivi che cosa]. Indicami i tre passaggi più sospetti." + (parti.length ? " Per ogni sospetto " + elenco + "." : "") + (spunte[3].checked ? " Se la causa è nella richiesta iniziale o in un documento, dillo." : "");
      const via = VOCI.filter((_, i) => !spunte[i].checked); manca.replaceChildren(...via.map(v => h("p", { class: "avviso" }, v[3])), ...(via.length ? [] : [h("p", { class: "bene" }, "Chiede prove. Poi verifichi tu le righe, e sul primo sospetto fai una prova.")])); };
    spunte.forEach(x => x.addEventListener("input", m)); m();
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "La richiesta per farla leggere a un modello. Togli una voce, e guarda che cosa perdi."), VOCI.map(([, t], i) => h("label", { class: "spunta", for: spunte[i].id }, spunte[i], h("span", null, t))), testo, h("div", { class: "riga" }, copiatore("Copia la richiesta", () => testo.textContent)), manca);
  }

  /* scheda 5: i ventiquattro passaggi, letti dalla lezione. Prima si cerca il punto, poi si riguarda il lavoro */
  function traccia(passi, tabella) {
    const CHIAVE = Object.fromEntries([...tabella.querySelectorAll("tbody tr")].map(r => [Number(r.children[0].textContent), r.children[2].textContent])), PUNTO = 17;
    const perche = n => n === PUNTO ? "Qui il lavoro devia: un ordine era già partito, e questo è il secondo." : CHIAVE[n] ? punto(CHIAVE[n])
      : n === 7 || n === 8 ? "La scelta fra nitrile e lattice è stata controllata sull'ultimo ordine." : n === 10 || n === 11 ? "La pagina del toner non rispondeva e poi sì: inciampo rimediato." : n === 9 || n === 12 ? "Il conto torna." : n < 15 ? "Fin qui tutto giusto." : n === 16 ? "L'esito resta sconosciuto: aspettare non dice se l'ordine è partito." : "Viene dopo il punto: il secondo ordine è già partito.";
    const trova = q => { const t = q.trim().toLowerCase(); if (!t) return []; const n = /^\d+$/.test(t); return passi.flatMap((x, i) => (n ? new RegExp("(?<!\\d)" + t + "(?!\\d)").test(x) : x.toLowerCase().includes(t)) ? [i + 1] : []); };
    const corpo = h("div"), cerca = h("input", { type: "text", id: "s32-f04-cerca", autocomplete: "off" }), trovati = h("p", { class: "esito", "aria-live": "polite" }), elenco = h("ol", { class: "m3k04-passi" }); let detti = [];
    const cercato = () => { const t = cerca.value.trim(), q = trova(t); elenco.querySelectorAll("li[data-n]").forEach(l => l.classList.toggle("trovato", q.includes(Number(l.dataset.n))));
      trovati.textContent = !t ? "Il resoconto dice 98 euro, e la merce arrivata ne vale 196. Comincia da questi due numeri." : q.length ? "«" + t + "» compare per la prima volta al passaggio " + q[0] + (q.length === 1 ? ", e solo lì." : ", poi " + (q.length === 2 ? "al " + q[1] : "ai passaggi " + q.slice(1, -1).join(", ") + " e " + q.at(-1)) + ".") + (t === "98" ? " Fin lì 98 è il costo giusto di un ordine. Chiediti da che cosa si ottiene 196." : "") : "«" + t + "» nella traccia non c'è. Può essere calcolato, scritto in un'altra forma o inventato: chiediti da che cosa si ottiene, e con quale passaggio."; };
    const accusa = n => { const l = elenco.querySelector("li[data-n='" + n + "']"); if (!detti.includes(n)) detti.push(n); elenco.querySelector(".m3k04-detto")?.remove(); elenco.querySelectorAll("li[data-n]").forEach(x => x.classList.toggle("scelto", x === l));
      l.after(h("li", { class: "m3k04-detto" }, h("p", { class: n === PUNTO ? "bene" : "avviso", role: "status" }, B(n === PUNTO ? "È questo. " : "Non è questo il punto. "), perche(n)), n === PUNTO && h("div", { class: "riga" }, h("button", { class: "primo", onclick: riguarda }, "Riguarda il lavoro")))); };
    const comincia = () => { detti = []; cerca.value = ""; elenco.replaceChildren(...passi.map((t, i) => h("li", { "data-n": i + 1 }, h("button", { onclick: () => accusa(i + 1) }, h("b", null, String(i + 1)), h("span", null, t)))));
      corpo.replaceChildren(h("label", { class: "m3k04-chiedi", for: cerca.id }, "Cerca un valore nella traccia"), h("div", { class: "riga" }, cerca, ["98", "196"].map(x => h("button", { onclick: () => { cerca.value = x; cercato(); } }, x))), trovati, h("p", { class: "m3k04-chiedi" }, "In quale passaggio il lavoro devia? Toccalo."), elenco); cercato(); };
    const riguarda = () => { const c = F.cursore("s32-f04-passo", "Passaggio", 1, passi.length, PUNTO), riga = h("p", { class: "m3k04-frase" }), numeri = h("div", { class: "numeri" }), detto = h("p", { "aria-live": "polite", class: "m3k04-nota" });
      const m = () => { const n = Number(c.i.value), ordini = n < 15 ? 0 : n < PUNTO ? 1 : 2; c.o.textContent = n + " di " + passi.length; riga.textContent = passi[n - 1]; detto.textContent = perche(n);
        numeri.replaceChildren(h("div", null, h("b", null, String(ordini)), h("span", null, (ordini === 1 ? "ordine partito" : "ordini partiti") + (n >= 15 && n < 19 ? ", come si scopre dopo" : ""))), h("div", null, h("b", null, 98 * ordini + " euro"), h("span", null, "il loro costo")), h("div", null, h("b", null, n < 18 ? "0 euro" : "98 euro"), h("span", null, n < 18 ? "nel registro dell'agente" : "nel registro dell'agente, ordine 4471"))); };
      c.i.addEventListener("input", m); m();
      corpo.replaceChildren(h("p", { class: "bene" }, "Trovato, dopo " + (detti.length === 1 ? "1 passaggio indicato." : detti.length + " passaggi indicati.") + " Sposta il cursore e segui i tre numeri."), h("div", { class: "manopole" }, c.nodo), riga, numeri, detto,
        h("dl", { class: "pannello" }, h("dt", null, "Dove devia"), h("dd", null, "Al 17."), h("dt", null, "Perché"), h("dd", null, "Con ogni probabilità ha preso «nessuna conferma» per «non è partito». La traccia mostra l'azione, non il motivo."), h("dt", null, "Che cosa lo avrebbe fermato"), h("dd", null, "Prima di ripetere un'azione, guardare fra gli ordini di oggi se c'è già.")), h("div", { class: "riga" }, h("button", { onclick: comincia }, "Torna alla traccia"))); };
    cerca.addEventListener("input", cercato); comincia();
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Un esempio inventato. Un agente controlla le scorte di un piccolo laboratorio, ordina ciò che manca e avvisa chi l'ha chiesto."), h("div", { class: "m3k04-due m3k04-confronto" }, h("div", null, h("small", null, "Il resoconto dell'agente"), h("p", null, "«Ordinati 4 scatole di guanti e 1 toner, 98 euro. Tutto confermato»")), h("div", null, h("small", null, "La settimana dopo"), h("p", null, "Arrivano 8 scatole e 2 toner, per 196 euro."))), corpo);
  }

  /* infografica operativa: i cinque consigli della lezione */
  function operativa() {
    const riquadro = (x, y, w, a, n, t) => [scatola(x, y, w, a), numero(x + 25, y + 29, n), scritta(x + 48, y + 35, t, { "font-size": 16, "font-weight": 700 })], nota = (x, y, r, attr = {}) => scritta(x, y, r, { "font-size": 13.5, fill: C.due, ...attr }, 1.4), centro = { "text-anchor": "middle" };
    const cassa = (x, y, w, a, r, f, c, attr = {}) => [s("rect", { x, y, width: w, height: a, rx: 9, fill: f, stroke: c, "stroke-width": 1.5, ...attr }), scritta(x + w / 2, y + a / 2 + 5 - (r.length - 1) * 9, r, { "font-size": 13.5, "font-weight": 700, "text-anchor": "middle" }, 1.33)];
    const svg = tela(860, 616, "Cinque cose da fare: conservare gli ingressi e non solo le risposte; cercare all'indietro il valore sbagliato; ignorare gli inciampi rimediati; dare più peso alle azioni registrate che alle frasi; se la traccia la legge un modello, numerare i passaggi e chiedere le righe esatte.",
      testata("Da portare via", "Come si legge una traccia"),
      riquadro(28, 98, 396, 172, 1, "Conserva gli ingressi, non solo le risposte"), [["documento", 44, 154], ["versione", 158, 154], ["messaggi", 44, 204], ["uscita degli", 158, 204]].map(([t, x, y], i) => cassa(x, y, 106, 42, i === 3 ? [t, "strumenti"] : [t], C.chiaro, C.verde)), F.versoDestra(272, 200, 300), cassa(308, 178, 100, 44, ["risposta"], C.carta, C.campo),
      riquadro(436, 98, 396, 172, 2, "Cerca all'indietro il valore sbagliato"), Array.from({ length: 9 }, (_, i) => { const x = 466 + i * 42, st = [3, 6, 8].includes(i); return [i < 8 ? s("line", { x1: x + 13, y1: 196, x2: x + 29, y2: 196, stroke: C.spenta, "stroke-width": 3 }) : null, s("circle", { cx: x, cy: 196, r: 12, fill: st ? AMBRA : C.spenta })]; }), s("circle", { cx: 592, cy: 196, r: 18, fill: "none", stroke: AMBRA, "stroke-width": 3 }), versoSinistra(802, 162, 604), scritta(592, 238, "la prima comparsa:", { "font-size": 13.5, "font-weight": 700, ...centro }), nota(592, 256, "è il punto da guardare", centro),
      riquadro(28, 282, 396, 172, 3, "Ignora gli inciampi rimediati"), linea("M48 352 H86 C112 352 104 396 126 396"), linea("M126 396 H136", AMBRA), linea("M136 396 C160 396 150 352 176 352 H234 C262 352 252 396 276 396"), linea("M280 396 H404", AMBRA, 5, "2 11"), s("circle", { cx: 131, cy: 396, r: 9, fill: C.spenta, stroke: C.campo, "stroke-width": 2 }), s("circle", { cx: 280, cy: 396, r: 11, fill: AMBRA }), s("circle", { cx: 280, cy: 396, r: 17, fill: "none", stroke: AMBRA, "stroke-width": 3 }), nota(131, 426, "rimediato", centro), scritta(296, 426, ["il primo da cui il lavoro", "non si riprende"], { "font-size": 13.5, "font-weight": 700, ...centro }),
      riquadro(436, 282, 396, 172, 4, "Dai più peso alle azioni registrate"), cassa(454, 336, 196, 98, ["l'azione registrata"], C.chiaro, C.verde, { "stroke-width": 3 }), s("rect", { x: 676, y: 362, width: 138, height: 58, rx: 9, fill: C.carta, stroke: C.campo, "stroke-width": 1.5, "stroke-dasharray": "5 5" }), scritta(745, 386, ["la frase che", "la racconta"], { "font-size": 13.5, fill: C.due, ...centro }, 1.35),
      riquadro(28, 466, 804, 122, 5, "Se la fai leggere a un modello"), [0, 1, 2].map(i => { const y = 518 + i * 21, su = i === 1; return [su ? s("rect", { x: 270, y: y - 11, width: 232, height: 21, rx: 5, fill: C.tinta, stroke: C.petrolio, "stroke-width": 1.5 }) : null, scritta(286, y + 4.5, String(i + 1), { "font-size": 13, "font-weight": 700, ...centro }), s("rect", { x: 302, y: y - 3.5, width: [150, 186, 128][i], height: 7, rx: 3.5, fill: su ? C.petrolio : C.spenta })]; }), scritta(44, 543, "Numera i passaggi", { "font-size": 15, "font-weight": 700 }), F.versoDestra(206, 539, 256), F.versoDestra(516, 539, 566), scritta(580, 543, "Chiedi le righe esatte", { "font-size": 15, "font-weight": 700 }));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Come si legge una traccia")), h("div", { class: "specchio-griglia" },
      h("div", null, h("b", null, "1. Conserva gli ingressi, non solo le risposte"), h("ul", { class: "chip" }, ["documento", "versione", "messaggi", "uscita degli strumenti"].map(x => h("li", null, x)))),
      h("div", null, h("b", null, "2. Cerca all'indietro il valore sbagliato"), h("div", { class: "m3k04-fila", "aria-hidden": "true" }, Array.from({ length: 9 }, (_, i) => h("i", { class: i === 3 ? "primo-qui" : [6, 8].includes(i) ? "male" : "" }))), h("p", null, "La prima comparsa è il punto da guardare.")),
      h("div", null, h("b", null, "3. Ignora gli inciampi rimediati"), h("p", null, "Cerca il primo errore da cui il lavoro non si è più ripreso.")),
      h("div", null, h("b", null, "4. Dai più peso alle azioni registrate"), h("p", null, "Le frasi con cui vengono raccontate valgono meno.")),
      h("div", null, h("b", null, "5. Se la fai leggere a un modello"), h("p", null, "Numera i passaggi e chiedi le righe esatte."))));
    return F.tavola(svg, stretto, "Come si legge una traccia");
  }

  /* il caso, dalla prima domanda di controllo della lezione e dalla sua risposta */
  const PASSI = [
    ["Un agente prepara un preventivo in sei passaggi e il totale è sbagliato. Al 2 non trova il listino e lo dice; al 3 lo trova in un'altra cartella; al 5 somma due volte la stessa riga; al 6 scrive «ho verificato il totale». Qual è il punto da correggere?", [
      ["Il passaggio 2, il primo in cui qualcosa va storto", false, "Al 3 il listino lo trova: è un inciampo rimediato. Chi si ferma lì corregge un problema già superato."],
      ["Il passaggio 6, che doveva accorgersene", false, "Il 6 non ha creato l'errore: ha tolto l'ultima possibilità di fermarlo. L'errore era già nel totale."],
      ["Il passaggio 5, dove la stessa riga entra due volte", true, "È il primo errore che arriva fino in fondo."]]],
    ["Prima di scartare il passaggio 2 c'è una cosa sola da controllare. Quale?", [
      ["Che il listino trovato al 3 sia quello giusto", true, "Un file con lo stesso nome in un'altra cartella può essere vecchio. Se è quello giusto, l'inciampo è rimediato."],
      ["Che al 2 l'agente abbia detto di non averlo trovato", false, "Lo ha detto, e la traccia lo riporta. Questo non dice se il listino che ha usato dopo è quello giusto."],
      ["Niente: dal 3 in poi il listino c'è", false, "C'è un listino. L'inciampo è rimediato purché sia quello giusto, e questo ancora non lo sai."]]],
    ["Resta il passaggio 6, «ho verificato il totale». Che cosa ne fai?", [
      ["Lo lascio com'è: l'agente ha verificato", false, "È un controllo raccontato e non fatto, o fatto male: il totale era sbagliato, e la frase dice il contrario."],
      ["Faccio rifare la somma a un programma, con il risultato scritto accanto al totale", true, "Così il controllo diventa qualcosa che si può vedere."],
      ["Gli chiedo di verificare con più attenzione", false, "Avresti un'altra frase al posto di questa. Serve qualcosa che si possa vedere, come una somma rifatta accanto al totale."]]]];

  M3.lezioni[4] = [TITOLO, MINUTI + 10, () => {
    const v = vecchia().map(x => typeof x === "function" ? x() : x), passi = [...v[23].querySelectorAll("li")].map(l => l.textContent);
    return [v[0], F.rotta([["Guarda il caso", "s32-f04-guarda"], ["Che cosa vale", "s32-f04-prova"], ["Leggi una traccia", "s32-f04-leggi"], ["Porta via", "s32-f04-sintesi"], ["Mettiti alla prova", "s32-f04-verifica"]]),
      F.blocco("s32-f04-guarda", concettuale()),
      F.blocco("s32-f04-prova",
        F.scheda(1, "Che cosa deve contenere", "Di solito si conserva quello che il sistema ha detto: serve anche quello che aveva davanti. Tocca i pulsanti, e guarda quanto cambia.", misure(), [...v.slice(1, 5), v[28], v[29]]),
        M3.aggiunte?.registrazione(2), /* aggiunta del 30 dicembre 2026, in causa-h.js */
        F.scheda(3, "Il primo errore non è sempre la causa", "La regola «risali al primo passaggio debole» è buona, e da sola inganna. Scegli quale tappa è stata rotta, e guarda che cosa rispondeva la regola.", regola(), v.slice(5, 13)),
        F.scheda(4, "Il racconto e i fatti", "Nella traccia convivono le azioni e le frasi con cui il modello le racconta, e valgono in modo diverso. Prova a dire chi ha usato lo strumento, poi apri le registrazioni.", racconto(), v.slice(13, 16))),
      F.blocco("s32-f04-leggi",
        F.scheda(5, "Quando la traccia è lunga", "Puoi cercare il valore sbagliato, confrontare con una traccia riuscita, o farla leggere a un modello. In questo caso conviene sapere dove è cieco, e chiedere prove e non opinioni.", [tempi(), componi()], v.slice(16, 21)),
        F.scheda(6, "Una traccia letta per intero", "Ventiquattro passaggi, e un resoconto che non torna. Trova il punto in cui il lavoro devia: puoi cercare un valore, o toccare il passaggio che sospetti.", traccia(passi, v[25]), v.slice(21, 28))),
      F.blocco("s32-f04-sintesi", operativa()),
      F.blocco("s32-f04-verifica", F.scheda(7, "Mettiti alla prova: il preventivo sbagliato", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "Restano due lavori: capire perché al 5 la riga entra due volte, forse perché compare in due file, e trasformare il 6 in qualcosa che si possa vedere.")), v[31][0], v[31][1][1])];
  }];
}

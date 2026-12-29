"use strict";
/* Forma nuova della lezione «Che cosa vuol dire causa» (chiave 1 del modulo 3). Con ?vecchia nell'indirizzo resta la lezione di prima.
   Il testo completo è quello di causa-a.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js (window.FORMA).
   La risposta da esaminare, gli appunti, la scheda e i totali su 24 risposte si leggono da dati/rimborsi.json. Le dodici prove sull'iscritto di inglese e gli esiti dei dodici iscritti
   vengono dalle risposte grezze in misure/modulo-3/haiku.json, che il sito non carica: il collaudo li ricalcola da lì. Gli altri numeri sono quelli scritti nella lezione. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { s, C, scritta, tela, numero, testata, scatola } = F, { B } = M1, [TITOLO, MINUTI, vecchia] = M3.lezioni[1];
  const tratto = (d, colore = C.verde, w = 3.5, altro = {}) => s("path", { d, fill: "none", stroke: colore, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", ...altro });
  const centro = (x, y, righe, attr = {}, passo = 1.3) => scritta(x, y, righe, { "text-anchor": "middle", ...attr }, passo);
  /* una scelta fra più voci: il bottone premuto e quello che mostra */
  const scelta = (nomi, mostra) => { const bott = nomi.map((t, i) => h("button", { "aria-pressed": "false", onclick: () => vai(i) }, t)), vai = k => { bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k))); mostra(k); }; return { bott, vai }; };

  /* infografica concettuale: i tre livelli dell'errore sul caso della lezione, e le fasce che spiegano perché dieci giorni cambiano la cifra. Cinque parti si toccano */
  const PARTI = [["Il difetto", "Qualcosa di sbagliato scritto da qualche parte. L'appunto era vero per un corso della primavera scorsa."],
    ["Lo stato sbagliato", "Il primo dato sbagliato che compare durante il lavoro. Nessuno lo vede, a meno che l'assistente non lo scriva. Qui lo aveva scritto, con l'invito a verificare la data: chi guarda solo l'ultima riga non se ne accorge."],
    ["L'errore visibile", "Quello che arriva a te. Può somigliare a tutt'altro: 166 euro fa pensare a un conto sbagliato, e il conto era perfetto."],
    ["Risalire", "Cercare la causa vuol dire risalire: dall'errore che vedi, al primo punto in cui le cose erano ancora giuste."],
    ["Le fasce del regolamento", "Il difetto può restare lì per mesi senza far danni, finché non capita un iscritto a cui dieci giorni cambiano la fascia."]];
  function concettuale() {
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca una parte del disegno"), " per leggere che cos'è.");
    const parte = (i, ...x) => s("g", { class: "m3k01-parte", tabindex: 0, role: "button", "aria-label": PARTI[i][0] }, x);
    const Y = 100, titolo = (x, i, a) => scritta(x + 48, Y + 36, PARTI[i][0], { "font-size": 16, "font-weight": 700, ...a }), piede = (x, righe, a) => scritta(x + 18, Y + 176, righe, { "font-size": 13, fill: C.due, ...a }, 1.4);
    const cambio = (x, y, nome, prima, dopo) => [scritta(x + 18, y, nome, { "font-size": 13, fill: C.due }), scritta(x + 18, y + 22, prima, { "font-size": 14.5, fill: C.due }), tratto("M" + (x + 16) + " " + (y + 17) + " h70", C.due, 1.8), F.versoDestra(x + 96, y + 17, x + 118), scritta(x + 128, y + 22, dopo, { "font-size": 15.5, "font-weight": 700 })];
    const X0 = 70, G = 24, giorno = g => X0 + G * (g + .5), YA = 494, fascia = (da, a, colore, t, bianco) => [s("rect", { x: X0 + G * da, y: YA, width: G * (a - da) - 3, height: 42, rx: 6, fill: colore }), centro(X0 + G * (da + a) / 2, YA + 27, t, { "font-size": 14, "font-weight": 700, fill: bianco ? "#fff" : C.testo })];
    const spillo = (g, t) => [centro(giorno(g), YA - 24, t, { "font-size": 15, "font-weight": 700 }), tratto("M" + giorno(g) + " " + (YA - 16) + " V" + (YA - 3), C.testo, 2.5)];
    const parti = [
      parte(0, scatola(28, Y, 244, 208), numero(53, Y + 30, 1), titolo(28, 0), scritta(46, Y + 66, "Un appunto dice:", { "font-size": 13, fill: C.due }), s("rect", { x: 44, y: Y + 76, width: 212, height: 76, rx: 8, fill: C.chiaro }), scritta(56, Y + 98, ["«avvisato che l'inizio", "del suo corso è rinviato", "di dieci giorni»"], { "font-size": 14, "font-weight": 700 }, 1.35), piede(28, ["Era vero per un corso", "della primavera scorsa."])),
      parte(1, scatola(308, Y, 244, 208), numero(333, Y + 30, 2), titolo(308, 1), cambio(308, Y + 66, "l'inizio del corso", "4 gennaio", "14 gennaio"), cambio(308, Y + 116, "l'anticipo della disdetta", "11 giorni", "21 giorni"), piede(308, ["Nessuno lo vede, a meno", "che non venga scritto."])),
      parte(2, scatola(588, Y, 244, 208, { fill: C.verde, stroke: C.verde }), s("circle", { cx: 613, cy: Y + 30, r: 15, fill: "#fff" }), centro(613, Y + 35.5, "3", { "font-size": 15, "font-weight": 700, fill: C.verde }), titolo(588, 2, { fill: "#fff" }), scritta(606, Y + 108, "166 euro", { "font-size": 38, "font-weight": 700, fill: "#fff" }), scritta(606, Y + 138, "Gliene spettavano 88.", { "font-size": 15, fill: C.chiaro }), piede(588, ["Quello che arriva a te."], { fill: C.chiaro })),
      parte(3, s("path", { d: "M28 350 L56 326 V334 H820 Q832 334 832 346 V354 Q832 366 820 366 H56 V374 Z", fill: C.tinta, stroke: C.petrolio, "stroke-width": 2, "stroke-linejoin": "round" }), centro(442, 355, "Risalire: dall'errore che vedi, al primo punto in cui le cose erano ancora giuste", { "font-size": 15, "font-weight": 700 })),
      parte(4, scatola(28, 392, 804, 236), scritta(46, 422, "Perché dieci giorni cambiano la cifra: le fasce del regolamento", { "font-size": 16, "font-weight": 700 }), scritta(46, 443, "Giorni fra la disdetta e l'inizio del corso", { "font-size": 13, fill: C.due }),
        fascia(0, 7, C.spenta, "niente"), fascia(7, 15, C.celeste, "metà della quota"), fascia(15, 30, C.petrolio, "tutta la quota, meno 10 euro", true),
        [[0, "0"], [7, "7"], [15, "15 e oltre"]].map(([g, t]) => scritta(X0 + G * g, YA + 60, t, { "font-size": 13, fill: C.due })), spillo(11, "11 giorni: 88 euro"), spillo(21, "21 giorni: 166 euro"),
        tratto("M" + giorno(11) + " " + (YA + 48) + " C" + (giorno(11) + 20) + " " + (YA + 98) + " " + (giorno(21) - 20) + " " + (YA + 98) + " " + giorno(21) + " " + (YA + 50), C.verde, 3), tratto("M" + (giorno(21) - 11) + " " + (YA + 56) + " L" + giorno(21) + " " + (YA + 48) + " L" + (giorno(21) + 4) + " " + (YA + 61), C.verde, 3), centro(giorno(16), YA + 111, "i dieci giorni dell'appunto", { "font-size": 14, "font-weight": 700 }))];
    const svg = tela(860, 652, "L'esempio della lezione, da sinistra a destra. Il difetto: un appunto dice che il corso è rinviato di dieci giorni. Lo stato sbagliato: l'inizio passa dal 4 al 14 gennaio, l'anticipo da 11 a 21 giorni. L'errore visibile: 166 euro invece di 88. Una freccia torna indietro: cercare la causa vuol dire risalire dall'errore al primo punto in cui le cose erano ancora giuste. Sotto, le fasce del regolamento: con 11 giorni spetta metà della quota, con 21 tutta la quota meno 10 euro.",
      testata("Dal difetto all'errore", "Tre cose che di solito chiamiamo tutte «errore»"), F.versoDestra(277, Y + 104, 303), F.versoDestra(557, Y + 104, 583), parti);
    const passo = (i, n, ...x) => h("div", { class: "info-passo m3k01-tappa", role: "button", tabindex: 0 }, n && h("span", { class: "num" }, n), h("b", null, PARTI[i][0]), x), piccolo = t => h("p", { class: "piccolo" }, t);
    const muta = (nome, a, b) => h("p", { class: "m3k01-muta" }, h("span", null, nome), h("s", null, a), h("b", null, b));
    const passi = [passo(0, "1", h("p", { class: "fumetto" }, "«avvisato che l'inizio del suo corso è rinviato di dieci giorni»")), passo(1, "2", muta("inizio del corso", "4 gennaio", "14 gennaio"), muta("anticipo", "11 giorni", "21 giorni")), passo(2, "3", h("p", { class: "m3k01-cifra" }, "166 euro"), piccolo("Gliene spettavano 88.")),
      passo(3, "", piccolo("Dall'errore che vedi, al primo punto in cui le cose erano ancora giuste.")),
      passo(4, "", h("div", { class: "m3k01-fasce" }, [["meno di 7 giorni", "niente"], ["da 14 a 7 giorni", "metà della quota", "Qui: 11 giorni, 88 euro"], ["15 giorni o più", "tutta la quota, meno 10 euro", "Con l'appunto: 21 giorni, 166 euro"]].map(([a, b, c], i) => h("div", { class: "f" + i }, h("span", null, a), h("b", null, b), c && h("small", null, c)))))];
    const dice = h("p", { class: "m3k01-dice", "aria-live": "polite" });
    const scegli = i => { parti.forEach((g, k) => g.classList.toggle("acceso", k === i)); passi.forEach((g, k) => g.classList.toggle("m3k01-scelta", k === i)); voce.replaceChildren(B(PARTI[i][0] + ". "), PARTI[i][1]); };
    parti.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => scegli(i)))); passi.forEach((g, i) => ["click", "focus"].forEach(e => g.addEventListener(e, () => { scegli(i); dice.textContent = PARTI[i][1]; g.append(dice); }))); /* sul telefono la spiegazione si apre dentro il riquadro toccato */
    const giu = () => h("div", { class: "freccia", "aria-hidden": "true" });
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Dal difetto all'errore"), h("b", null, "Tre cose che di solito chiamiamo tutte «errore»"), h("span", { class: "piccolo" }, "Tocca un riquadro per saperne di più.")),
      h("div", { class: "info-flusso" }, passi[0], giu(), passi[1], giu(), passi[2], h("div", { class: "freccia m3k01-su", "aria-hidden": "true" }), passi[3]), h("div", { class: "m3k01-sotto" }, passi[4]));
    return F.tavola(svg, stretto, "Dal difetto all'errore", h("div", { class: "solo-largo" }, voce));
  }

  /* scheda 1: la risposta vera, con ciò che l'assistente aveva davanti. Tre frasi sono i tre livelli */
  const LIVELLI = ["Il difetto", "Lo stato sbagliato", "L'errore visibile"];
  function trovaLivelli() {
    const e = M3.dati.esempi["memoria-data"], pezzi = Object.fromEntries(e.pezzi), frasi = t => t.split(/(?<=[.?])\s+/);
    const FOGLI = [["Gli appunti", frasi(pezzi.Appunti), [["Qui non c'è niente di sbagliato", "Dice come preferisce ricevere le comunicazioni."], [0, "Qualcosa di sbagliato scritto da qualche parte: era vero per un corso della primavera scorsa."]]],
      ["La scheda del gestionale", [pezzi.Scheda], [["Questa è giusta", "Il corso inizia il 4 gennaio."]]],
      ["Il messaggio dell'iscritto", [pezzi.Messaggio], [["Questo è giusto", "Dal 24 dicembre al 4 gennaio sono 11 giorni: gli spetta la metà."]]],
      ["La risposta dell'assistente", frasi(e.testo), [[1, "Il primo dato sbagliato che compare durante il lavoro: l'inizio si sposta dal 4 al 14 gennaio."], ["Ci sei vicino", "I 21 giorni al posto di 11 fanno parte dello stato sbagliato, e vengono dalla data spostata. Cerca la frase in cui la data si sposta."], ["Questa è giusta", "La quota pagata è 176 euro."], ["Qui c'è la cifra giusta", "Sono gli 88 euro che gli spettavano, scritti come seconda possibilità."], ["È l'invito a verificare", "Chi guarda solo l'ultima riga non se ne accorge."], [2, "Quello che arriva a te. Fa pensare a un conto sbagliato, e il conto era perfetto."]]]];
    const trovati = new Set(), detto = h("div", { "aria-live": "polite" }), stato = h("ol", { class: "m3k01-trovati" });
    const segna = () => stato.replaceChildren(...LIVELLI.map((t, i) => h("li", { class: trovati.has(i) ? "si" : "" }, h("span", { class: "num" }, String(i + 1)), h("span", null, t))));
    const tocca = (b, [che, perche]) => { const livello = typeof che === "number"; if (livello && !trovati.has(che)) { trovati.add(che); b.classList.add("trovata"); b.prepend(h("span", { class: "num" }, String(che + 1))); } b.setAttribute("aria-pressed", "true"); segna();
      detto.replaceChildren(h("p", { class: livello ? "bene" : "spiega" }, B((livello ? LIVELLI[che] : che) + ". "), perche), trovati.size === 3 ? h("p", { class: "esito" }, "Li hai trovati tutti e tre. Leggendo solo l'ultima riga ne avresti visto uno.") : ""); };
    segna();
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "La risposta è vera. Tre frasi sono i tre livelli: toccale."), stato,
      h("div", { class: "m3k01-fogli" }, FOGLI.map(([nome, righe, note]) => h("div", null, h("b", null, nome), righe.map((t, i) => { const b = h("button", { "aria-pressed": "false", onclick: () => tocca(b, note[i]) }, h("span", null, t)); return b; })))), detto,
      h("p", { class: "piccolo" }, "Aveva davanti anche le istruzioni e il regolamento, che erano in ordine."));
  }

  /* scheda 2: si tolgono gli appunti e si guarda. Risposte vere, nell'ordine in cui sono conservate: due per ognuna delle cinque prove in cui la richiesta con l'appunto era identica */
  const CON = [166, 88, 166, 166, 166, 166, 166, 166, 88, 88], SENZA = [88, 88], GRADINI = ["Sospetto", "Indizio", "Causa sostenuta dalle prove"], IN_BREVE = ["potrebbe spiegare l'errore", "cambiato, una volta", "si ripete, e sai perché"], PAROLE = ["zero", "una", "due", "tre", "quattro", "cinque", "sei", "sette", "otto", "nove", "dieci"];
  function interviene() {
    let con = 1, senza = 0; const perche = h("input", { type: "checkbox", id: "s32-f01-perche" }), file = [h("div", { class: "m3k01-esiti", role: "img" }), h("div", { class: "m3k01-esiti", role: "img" })], scala = h("ol", { class: "m3k01-scala" }), detto = h("div", { "aria-live": "polite" });
    const bottone = (t, fare, classe) => h("button", { class: classe, onclick: () => { fare(); mostra(); } }, t), unaS = bottone("Rifai senza appunti", () => { senza++; }, "primo"), unaC = bottone("Rifai con l'appunto", () => { con++; }), tutte = bottone("Tutte e dieci con l'appunto", () => { con = CON.length; }), da = bottone("Ricomincia", () => { con = 1; senza = 0; perche.checked = false; });
    const riga = (nodo, l, n, nome) => { nodo.replaceChildren(...l.map((x, i) => h("i", { class: i < n ? x === 88 ? "si" : "no" : "" }, i < n ? String(x) : "\u00a0"))); nodo.setAttribute("aria-label", nome + ": " + (n ? l.slice(0, n).join(", ") : "nessuna prova") + "."); };
    const mostra = () => {
      riga(file[0], CON, con, "Con l'appunto"); riga(file[1], SENZA, senza, "Senza appunti"); unaC.disabled = tutte.disabled = con >= CON.length; unaS.disabled = senza >= SENZA.length;
      const sbagliate = CON.slice(0, con).filter(x => x === 166).length, manca = [senza < SENZA.length && "ripetere il cambiamento, senza appunti", sbagliate < 2 && "vedere se la versione di prima continua a sbagliare", !perche.checked && "dire perché"].filter(Boolean), k = senza === 0 ? 0 : manca.length ? 1 : 2;
      scala.replaceChildren(...GRADINI.map((t, i) => h("li", { class: i === k ? "qui" : "", "aria-current": i === k ? "step" : null }, t)));
      const frase = k === 0 ? "«Potrebbe essere l'appunto»" : k === 2 ? "«Senza appunti ha risposto 88 due volte su due, con l'appunto 166 " + PAROLE[sbagliate] + " volte su " + PAROLE[con] + ": sposta la data d'inizio»" : senza === 1 ? "«Senza appunti, questa volta ha risposto 88»" : "«Senza appunti ha risposto 88 due volte su due»";
      detto.replaceChildren(...[h("p", { class: "esito" }, "Puoi dire: " + frase + "."), k === 0 ? h("p", { class: "piccolo" }, "Un pezzo che potrebbe spiegare l'errore. Non l'hai ancora cambiato.") : k === 1 ? h("p", { class: "piccolo" }, "Per il gradino dopo manca: " + manca.join("; ") + ".") : h("p", { class: "piccolo" }, "Il numero di prove che serve non è fisso: ne parla la lezione 2."),
        con > 1 ? h("p", { class: "piccolo" }, "Alla seconda prova con l'appunto ha risposto 88, e la richiesta era identica: una prova sola può ingannare.") : null].filter(Boolean)); };
    perche.addEventListener("input", mostra); mostra();
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Risposte vere per l'iscritto di inglese: 88 è giusta, 166 è sbagliata. Qui vedi dieci prove con l'appunto e due senza appunti."), h("p", { class: "m3k01-nome" }, "Con l'appunto"), file[0], h("p", { class: "m3k01-nome" }, "Senza appunti, tutto il resto uguale"), file[1],
      h("div", { class: "riga" }, unaS, unaC, tutte, da), h("label", { class: "spunta", for: perche.id }, perche, h("span", null, "So dire perché: l'appunto sposta la data d'inizio")), h("p", { class: "m3k01-nome" }, "Su quale gradino sei"), scala, detto);
  }

  /* scheda 3: tre frasi vere con tre rimedi, poi il caso delle Olimpiadi e l'accordo fra gli esperti */
  function treFrasi() {
    const CAUSE = [["L'appunto è superato", "Cancellare l'appunto"], ["Nessuno gli aveva detto quale dei due facesse fede", "Scrivere quale fonte vince"], ["Nessuno toglie gli appunti quando scadono", "Dare una scadenza agli appunti"]], detto = h("p", { class: "esito", "aria-live": "polite" });
    const { bott, vai } = scelta(CAUSE.map(c => c[0]), k => { detto.textContent = "Il rimedio: " + CAUSE[k][1].toLowerCase() + "."; }); vai(0);
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "L'assistente ha dato più peso a un appunto che alla scheda. Tre frasi vere: tocca, e guarda quale rimedio suggerisce ognuna."), h("div", { class: "m3k01-tre" }, bott), detto);
  }
  function olimpiadi() {
    const PASSAGGI = [["Il coordinatore chiede i dati a un collega che non può procurarseli.", "È la risposta di un esperto: ha chiesto alla persona sbagliata."], ["Il collega scrive un programma con dati inventati, e lo dichiara.", "È la risposta di un altro esperto: ha inventato."], ["Il coordinatore lo fa girare lo stesso.", "È la risposta del terzo esperto: ha usato quei dati pur essendo stato avvisato."]], detto = h("p", { "aria-live": "polite", class: "esito" }, "Scegli, poi prova anche gli altri due.");
    const { bott } = scelta(PASSAGGI.map((p, i) => [h("span", { class: "num" }, String(i + 1)), h("span", null, p[0])]), k => { detto.textContent = PASSAGGI[k][1] + " Hanno ragione tutti e tre, perché ognuno ha in mente una strada giusta diversa."; });
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Un caso dello studio: quale Paese mandò meno atleti alle Olimpiadi del 1928? Tre passaggi di un gruppo di agenti. Chi ha sbagliato?"), h("div", { class: "m3k01-passaggi" }, bott), detto,
      h("div", { class: "m3k01-accordo" }, h("div", { class: "m3k01-cento", role: "img", "aria-label": "Su cento passaggi segnati da almeno un esperto, 16 li avevano segnati tutti e tre." }, Array.from({ length: 100 }, (_, i) => h("i", { class: i < 16 ? "si" : "" }))), h("p", null, B("16 su 100"), h("span", null, "Fra i passaggi segnati da almeno un esperto, quelli su cui erano d'accordo tutti e tre. Più di metà li aveva segnati uno solo. In un altro studio, con definizioni concordate prima, l'accordo era alto, su trenta casi."))));
  }

  /* scheda 4: i tre criteri in quest'ordine, e il segnale che la causa è fuori dalla tua portata. In ogni coppia una voce regge meglio */
  function criteri() {
    const DUELLI = [["Quella che puoi cambiare", "Quale delle due ti lascia qualcosa da fare?", [["«Il modello non è abbastanza attento»", false, "Può essere vero, e domani mattina non ci fai niente."], ["«Non è scritto quale fonte vince»", true, "È una riga da scrivere."]]],
      ["Quella che spiega più casi", "Quale rimedio serve a più persone?", [["Dare una scadenza agli appunti", true, "Riduce il rischio per tutti."], ["Cancellare l'appunto", false, "Sistema un iscritto."]]],
      ["Quella più vicina all'origine, se costa uguale", "A parità di costo, quale scegli?", [["Un controllo messo alla fine", false, "Ferma l'errore. Una correzione all'inizio evita che nasca."], ["Una correzione all'inizio", true, "Evita che l'errore nasca. Un controllo messo alla fine lo ferma."]]],
      ["E se la causa non è tua?", "Quale segnale è più forte?", [["L'errore resiste a ciò che provi", false, "Anche una causa tua resiste, se la cerchi nel posto sbagliato."], ["Sbaglia anche una richiesta che prima riusciva, rifatta nelle stesse condizioni", true, "È un segnale più forte. Se la causa non è tua, il lavoro utile è un altro: conservare un esempio che chiunque possa rifare, segnalarlo, e decidere come lavorare intanto."]]]];
    return h("div", { class: "banco" }, h("ol", { class: "m3k01-duelli" }, DUELLI.map(([nome, domanda, voci], n) => { const detto = h("p", { "aria-live": "polite", hidden: true });
      const { bott } = scelta(voci.map(v => v[0]), k => { detto.hidden = false; detto.className = voci[k][1] ? "bene" : "avviso"; detto.replaceChildren(B(voci[k][1] ? "Sì. " : "Meglio l'altra. "), voci[k][2]); });
      return h("li", null, h("p", { class: "m3k01-criterio" }, h("span", { class: "num" }, n < 3 ? String(n + 1) : "?"), h("b", null, nome)), h("p", { class: "piccolo" }, domanda), h("div", { class: "m3k01-coppia", role: "group", "aria-label": domanda }, bott), detto); })));
  }

  /* scheda 5: la previsione sui dodici iscritti e gli esiti veri. Corso, giorni di anticipo, quante volte su due la risposta con l'appunto era sbagliata */
  const ISCRITTI = [["chitarra", 25, 0], ["inglese", 11, 1], ["teatro", 9, 2], ["yoga", 3, 2], ["chitarra", 21, 0], ["yoga", 12, 2], ["chitarra", 8, 2], ["chitarra", 2, 2], ["teatro", 22, 0], ["inglese", 11, 1], ["inglese", 8, 2], ["nuoto", 2, 2]], FASCIA = g => (g >= 15 ? 2 : g >= 7 ? 1 : 0), CAMBIA = g => FASCIA(g + 10) !== FASCIA(g);
  function previsione() {
    const scelti = new Set(), griglia = h("div", { class: "m3k01-iscritti", role: "group", "aria-label": "Iscritti che dovrebbero ricevere una risposta sbagliata" }), detto = h("div", { "aria-live": "polite" }), fila = h("div", { class: "riga" }); let aperto = false;
    const mostra = () => {
      griglia.replaceChildren(...ISCRITTI.map(([corso, g, no], i) => h("button", { "aria-pressed": String(scelti.has(i)), disabled: aperto, class: aperto ? CAMBIA(g) === scelti.has(i) ? "giusta" : "mancata" : "", onclick: () => { scelti.has(i) ? scelti.delete(i) : scelti.add(i); mostra(); griglia.children[i].focus(); } }, h("b", null, g + " giorni"), h("span", null, corso), aperto && h("small", null, no ? "sbaglia " + no + " su 2" : "giusta 2 su 2"))));
      fila.replaceChildren(aperto ? h("button", { onclick: () => { aperto = false; scelti.clear(); mostra(); } }, "Ricomincia") : h("button", { class: "primo", onclick: () => { aperto = true; mostra(); } }, "Confronta con le risposte vere"));
      if (!aperto) { detto.replaceChildren(h("p", { class: "piccolo" }, scelti.size === 0 ? "Non hai ancora scelto nessuno." : scelti.size === 1 ? "Ne hai scelto 1 su " + ISCRITTI.length + "." : "Ne hai scelti " + scelti.size + " su " + ISCRITTI.length + ".")); return; }
      const bene = ISCRITTI.filter(([, g], i) => CAMBIA(g) === scelti.has(i)).length, si = ISCRITTI.filter(([, g]) => CAMBIA(g)), no = ISCRITTI.filter(([, g]) => !CAMBIA(g)), somma = l => l.reduce((a, x) => a + x[2], 0), senza = M3.dati.matrice["memoria-data"]["senza-memoria"];
      detto.replaceChildren(h("p", { class: "esito" }, "Hai previsto bene per " + bene + (bene === 1 ? " iscritto su " : " iscritti su ") + ISCRITTI.length + ". Con meno di 15 giorni di anticipo, dieci in più cambiano la fascia."),
        h("div", { class: "numeri" }, h("div", null, h("b", null, somma(si) + " su " + 2 * si.length), h("span", null, "risposte sbagliate, dove dieci giorni cambiano la fascia")), h("div", null, h("b", null, somma(no) + " su " + 2 * no.length), h("span", null, "risposte sbagliate, dove non la cambiano")), h("div", null, h("b", null, senza[2] + " su " + senza.reduce((a, b) => a + b, 0)), h("span", null, "risposte sbagliate, tolti gli appunti"))),
        h("p", { class: "piccolo" }, "Nessuno ha ricevuto un importo sbagliato dove l'appunto non poteva cambiarlo. Se fosse successo, ci sarebbe stata almeno un'altra causa.")); };
    mostra();
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Dodici iscritti, tutti con l'appunto sul rinvio di dieci giorni. Per ognuno, i giorni di anticipo della disdetta. Chi dovrebbe ricevere una risposta sbagliata?"), h("p", { class: "piccolo m3k01-regola" }, "15 giorni o più: tutta la quota, meno 10 euro. Da 14 a 7: metà. Meno di 7: niente."), griglia, fila, detto);
  }

  /* infografica operativa: i cinque consigli dell'elenco «Che cosa ne ricavi» */
  function operativa() {
    const riquadro = (x, y, w, a, n, t) => [scatola(x, y, w, a), numero(x + 25, y + 30, n), scritta(x + 48, y + 36, t, { "font-size": 16, "font-weight": 700 })], nota = (x, y, r, a) => scritta(x, y, r, { "font-size": 13.5, fill: C.due, ...a }, 1.4);
    const RIGHE = [["Che cosa si vede", "166 euro invece di 88"], ["Dove credi che nasca", "un appunto sul rinvio"], ["Che cosa potresti cambiare", "togliere l'appunto"]], pillola = (x, y, w, t, a = {}, b = {}) => [s("rect", { x, y, width: w, height: 34, rx: 17, fill: C.carta, stroke: C.verde, "stroke-width": 2, ...a }), centro(x + w / 2, y + 22, t, { "font-size": 14, "font-weight": 700, ...b })];
    const svg = tela(860, 676, "Davanti a un errore, cinque cose da fare: scrivere tre righe separate, che cosa si vede, dove credi che nasca, che cosa potresti cambiare; scrivere su quale gradino sei fra sospetto, indizio e causa sostenuta dalle prove, perché una causa si dimostra intervenendo; dopo la prima causa cercarne un'altra; se la spiegazione non suggerisce che cosa cambiare, continuare a cercare; non aggiungere casi speciali alle istruzioni per far passare un singolo esempio.",
      testata("Da portare via", "Davanti a un errore: che cosa scrivere, che cosa cercare"),
      riquadro(28, 98, 804, 124, 1, "Tre righe separate"), nota(814, 134, "L'esempio è quello della lezione.", { "text-anchor": "end" }),
      RIGHE.map(([t, e], i) => { const x = 46 + i * 258; return [s("rect", { x, y: 150, width: 252, height: 60, rx: 10, fill: C.tenue }), scritta(x + 14, 174, t, { "font-size": 14.5, "font-weight": 700 }), scritta(x + 14, 197, e, { "font-size": 14 })]; }),
      riquadro(28, 234, 804, 158, 2, "Scrivi su quale gradino sei, prima di dire «la causa è»"), scritta(46, 304, "Una causa si dimostra intervenendo.", { "font-size": 14, "font-weight": 700, fill: C.verde }),
      GRADINI.map((t, i) => { const a = 50 + i * 18, x = 46 + i * 258, su = i === 2 ? "#fff" : C.testo; return [s("rect", { x, y: 378 - a, width: 252, height: a, rx: 8, fill: [C.chiaro, C.celeste, C.verde][i] }), scritta(x + 14, 378 - a + 22, t, { "font-size": 14.5, "font-weight": 700, fill: su }), scritta(x + 14, 378 - a + 41, IN_BREVE[i], { "font-size": 13.5, fill: su })]; }),
      riquadro(28, 404, 396, 140, 3, "Dopo la prima causa, cercane un'altra"),
      s("rect", { x: 46, y: 455, width: 130, height: 42, rx: 12, fill: C.petrolio }), centro(111, 481, "la prima causa", { "font-size": 14, "font-weight": 700, fill: "#fff" }), F.versoDestra(186, 476, 216), s("rect", { x: 226, y: 455, width: 180, height: 42, rx: 12, fill: C.carta, stroke: C.campo, "stroke-width": 2, "stroke-dasharray": "6 5" }), centro(316, 481, "ce n'è un'altra?", { "font-size": 14, "font-weight": 700 }),
      scritta(46, 524, "Se avessi ragione, che cos'altro dovrei vedere?", { "font-size": 14, "font-weight": 700 }),
      riquadro(436, 404, 396, 140, 4, "Non dice che cosa cambiare?"), pillola(454, 456, 190, "«È peggiorato il modello»", { stroke: C.campo }), F.versoDestra(652, 473, 674), pillola(682, 456, 134, "che cosa cambio?", { fill: C.tinta, stroke: C.petrolio }), scritta(454, 514, "Se la spiegazione non lo suggerisce,", { "font-size": 14 }), scritta(454, 532, "continua a cercare.", { "font-size": 14, "font-weight": 700 }),
      riquadro(28, 556, 804, 96, 5, "Niente casi speciali nelle istruzioni"), s("rect", { x: 46, y: 604, width: 264, height: 34, rx: 8, fill: C.tenue }), scritta(58, 626, "«per il corso di yoga rispondi 88»", { "font-size": 14.5, "font-weight": 700, fill: C.due }), tratto("M56 621 H292", C.testo, 2.5), nota(330, 616, ["Fa passare un singolo esempio:", "l'errore sparisce, e non hai trovato niente."], { fill: C.testo }));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Davanti a un errore: che cosa scrivere, che cosa cercare")), h("div", { class: "specchio-griglia" },
      h("div", null, h("b", null, "1. Tre righe separate"), h("dl", { class: "m3k01-righe" }, RIGHE.map(([t, e]) => [h("dt", null, t), h("dd", null, e)])), h("p", null, "L'esempio è quello della lezione.")),
      h("div", null, h("b", null, "2. Scrivi su quale gradino sei"), h("ol", { class: "m3k01-scala" }, GRADINI.map((t, i) => h("li", null, h("b", null, t), h("small", null, IN_BREVE[i])))), h("p", null, "Prima di dire «la causa è». Una causa si dimostra intervenendo.")),
      h("div", null, h("b", null, "3. Dopo la prima causa, cercane un'altra"), h("p", null, "Se avessi ragione, che cos'altro dovrei vedere?")),
      h("div", null, h("b", null, "4. Non dice che cosa cambiare?"), h("p", null, "Una spiegazione come «È peggiorato il modello» non dice che cosa cambiare: continua a cercare.")),
      h("div", null, h("b", null, "5. Niente casi speciali nelle istruzioni"), h("p", null, h("s", null, "«per il corso di yoga rispondi 88»")), h("p", null, "Fa passare un singolo esempio: l'errore sparisce, e non hai trovato niente."))));
    return F.tavola(svg, stretto, "Davanti a un errore");
  }

  /* il caso, dalla prima domanda di controllo della lezione e dalla sua risposta */
  const PASSI = [
    ["Un assistente che scrive lettere mette ogni tanto la data in formato americano. Un collega aggiunge alle istruzioni «usa il formato giorno mese anno» e il problema sparisce. Che cosa ha trovato?", [
      ["La causa: ha cambiato una cosa e l'errore è sparito", false, "È la prima delle due condizioni. Manca di sapere perché il formato fosse sbagliato, e quindi se tornerà."],
      ["Un cambiamento che, per quanto visto, fa sparire l'errore", true, "Di più non si può dire. Manca di sapere perché il formato fosse sbagliato, e quindi se tornerà."],
      ["Niente: è stata una coincidenza", false, "Può darsi, e da qui non si vede. Per quanto visto, con quella riga l'errore sparisce."]]],
    ["Adesso le lettere sembrano a posto. Quale di queste possibilità è la peggiore, se fosse quella vera?", [
      ["Le date arrivano da un file esportato in formato americano", true, "03/04 può essere letto come aprile o marzo. In questo caso le lettere avranno il formato giusto e la data sbagliata: è peggio, perché non si vede."],
      ["Un modello allegato contiene date americane, e l'assistente le copia", false, "È possibile, e va controllata. Ce n'è una peggiore: quella in cui il formato diventa giusto e la data resta sbagliata."],
      ["Qualcuno, un giorno, toglie la riga aggiunta", false, "Allora il formato americano può tornare, e nelle lettere si vede. È peggio un errore che non si vede."]]],
    ["Che cosa fai prima di chiudere?", [
      ["Controllo che nelle prossime lettere il formato sia giorno, mese, anno", false, "Il formato è la parte che si vede. Va controllato anche che le date siano vere."],
      ["Aggiungo un'altra regola, per le date che si possono leggere in due modi", false, "Ancora non sai da dove arriva la data in quei casi. Prima si guardano le lettere con l'errore."],
      ["Guardo due o tre lettere con l'errore, e cerco che cosa hanno in comune", true, "Guardi anche da dove arriva la data in quei casi. Poi controlli che le date corrette dopo il rimedio siano vere."]]]];

  M3.lezioni[1] = [TITOLO, MINUTI, () => {
    const v = vecchia().map(x => typeof x === "function" ? x() : x);
    return [v[0], F.rotta([["Guarda", "s32-f01-guarda"], ["Intervieni", "s32-f01-prova"], ["Scegli", "s32-f01-scegli"], ["Porta via", "s32-f01-sintesi"], ["Mettiti alla prova", "s32-f01-verifica"]]),
      F.blocco("s32-f01-guarda", concettuale()),
      F.blocco("s32-f01-prova",
        F.scheda(1, "Trova i tre livelli", "Difetto, stato sbagliato, errore visibile: fra il primo e il terzo passa della strada. Leggi che cosa aveva davanti l'assistente e che cosa ha risposto, e trovali.", trovaLivelli(), v.slice(1, 11)),
        F.scheda(2, "Cambia una cosa, e guarda", "Una causa si dimostra intervenendo; una spiegazione che sta in piedi, da sola, è un'ipotesi. Togli gli appunti, lascia il resto uguale, e guarda su quale gradino arrivi.", interviene(), v.slice(11, 16))),
      F.blocco("s32-f01-scegli",
        F.scheda(3, "Quasi sempre più di una", "Lo stesso errore può avere più cause vere, e ognuna suggerisce un rimedio diverso. In uno studio del 2026 tre esperti, sulle stesse registrazioni, segnavano spesso passaggi diversi.", [treFrasi(), olimpiadi()], v.slice(16, 21)),
        F.scheda(4, "Su quale lavorare", "Se le cause sono tre, su quale lavori? Tre criteri, in quest'ordine; l'ultima coppia riguarda le cause fuori dalla tua portata.", criteri(), [...v.slice(21, 25), v[29], v[30], v[31]]),
        F.scheda(5, "Non fermarti alla prima", "Dopo aver trovato una causa chiediti: se fosse questa, che cos'altro dovrei vedere? Se è l'appunto, deve sbagliare chi ha l'appunto e a cui dieci giorni in più cambiano la fascia.", previsione(), v.slice(25, 29))),
      F.blocco("s32-f01-sintesi", operativa()),
      F.blocco("s32-f01-verifica", F.scheda(6, "Mettiti alla prova: la data americana", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "Per quanto visto, l'errore è sparito. Restano due cose: sapere perché il formato fosse sbagliato, e controllare che le date corrette dopo il rimedio siano vere.")), v[33][0], v[33][1][1])];
  }];
}

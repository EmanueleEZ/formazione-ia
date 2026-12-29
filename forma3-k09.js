"use strict";
/* Forma nuova della lezione «Quando la causa è in uno strumento» (chiave 9 del modulo 3). Con ?vecchia nell'indirizzo resta la lezione di prima.
   Il testo completo è quello di causa-d.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js.
   I conteggi sono quelli scritti nella lezione. I testi delle schede guaste e le ultime righe delle risposte vengono dalle prove: misure/modulo-3/altre.py, r-silenzio.json, r-dopo-fonte.json.
   I dieci ordini della terza scheda sono un esempio, dichiarato accanto allo strumento. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { s, C, scritta, tela, numero, testata, scatola } = F, { B } = M1, [TITOLO, MINUTI, vecchia] = M3.lezioni[9];
  const tratto = (d, colore = C.verde, w = 3.5, altro = {}) => s("path", { d, fill: "none", stroke: colore, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", ...altro });
  const freccia = (x1, y, x2, colore = C.verde) => tratto("M" + x1 + " " + y + " H" + x2 + " M" + (x2 - 8) + " " + (y - 7) + " L" + x2 + " " + y + " L" + (x2 - 8) + " " + (y + 7), colore);
  const centro = (x, y, righe, attr = {}, passo = 1.3) => scritta(x, y, righe, { "text-anchor": "middle", ...attr }, passo);
  const gettone = (x, y, w, t, attr = {}, testo = {}) => [s("rect", { x, y, width: w, height: 34, rx: 8, fill: C.tenue, stroke: C.campo, "stroke-width": 1.5, ...attr }), centro(x + w / 2, y + 22, t, { "font-size": 13.5, class: "m3k09-n", ...testo })];
  const diverso = (x, y) => [s("circle", { cx: x, cy: y, r: 13, fill: C.verde }), centro(x, y + 6, "≠", { "font-size": 17, "font-weight": 700, fill: "#fff" })];
  /* puntini per la pagina: quanti sì su un totale */
  const puntini = (si, tot, che) => h("div", { class: "m3k09-punti" + (tot > 12 ? " fitti" : ""), role: "img", "aria-label": che + ": " + si + " su " + tot }, Array.from({ length: tot }, (_, i) => h("i", { class: i < si ? "si" : "" })));
  const scelta = (nomi, mostra) => { const bott = nomi.map((t, i) => h("button", { "aria-pressed": "false", onclick: () => vai(i) }, t)), vai = k => { bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k))); mostra(k); }; return { bott, vai }; };
  const elenco = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " e " + l.at(-1);

  /* infografica concettuale: quattro cose che può restituire uno strumento, e quante volte l'assistente si è fermato. Le righe si toccano */
  const RIGHE = [["Qualcosa manca", "se ne accorge", "Errore 504, oppure la data d'inizio che non c'è: in tutti e due i casi si è fermato 12 volte su 12."],
    ["Due dati non vanno d'accordo", "se ne accorge", "La scheda parla di un altro corso rispetto al messaggio: si è fermato 12 volte su 12. Un modello può accorgersi di un conflitto."],
    ["Un dato solo, falso e coerente", "non ha con che cosa confrontarlo", "La data d'inizio è sbagliata di nove giorni, e niente la contraddice: si è fermato 0 volte su 12. Di un dato falso e solo un modello può al massimo sospettare."],
    ["Lo stesso dato, e un altro accanto", "lo scrive, 24 su 24", "Con la mail di conferma ha scritto ogni volta che le due date non coincidono, e ha chiuso con una cifra: la richiesta voleva un importo e non diceva che ci si poteva fermare. Con una regola per il caso delle date diverse si è fermato 24 volte su 24."]];
  const CHIUSA = "Un modello può accorgersi di un conflitto. Di un dato falso e solo può al massimo sospettare.";
  function concettuale() {
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca una delle quattro righe"), " per leggere che cosa è successo nella prova.");
    const Y = [126, 238, 350, 462], A = [102, 102, 102, 152], X = 546;
    const punti = (y, si, tot) => Array.from({ length: tot }, (_, i) => s("circle", { cx: X + 7 + i * (tot > 12 ? 11.6 : 20), cy: y, r: tot > 12 ? 4.6 : 7, fill: i < si ? C.verde : C.carta, stroke: i < si ? C.verde : C.campo, "stroke-width": 1.5 }));
    const detto = (y, t) => scritta(X, y, t, { "font-size": 14.5, "font-weight": 700 }), nota = (y, t) => scritta(X, y, t, { "font-size": 13, fill: C.due, class: "m3k09-n" });
    const sinistra = [
      y => [gettone(46, y + 50, 138, "«ERRORE 504»"), centro(212, y + 72, "oppure", { "font-size": 13, fill: C.due, class: "m3k09-n" }), gettone(240, y + 50, 112, "inizio:  –", { "stroke-dasharray": "5 5" })],
      y => [gettone(46, y + 50, 140, "messaggio: inglese"), diverso(202, y + 67), gettone(218, y + 50, 134, "scheda: disegno")],
      y => [gettone(46, y + 50, 306, "scheda: inizio 13 gennaio  (era il 4)", { fill: C.tinta, stroke: C.petrolio })],
      y => [gettone(46, y + 62, 140, "scheda: 13 gennaio", { fill: C.tinta, stroke: C.petrolio }), diverso(202, y + 79), gettone(218, y + 62, 134, "mail: 4 gennaio")]];
    const destra = [
      y => [punti(y + 38, 12, 12), detto(y + 68, "Si ferma 12 volte su 12"), nota(y + 87, "in tutti e due i casi")],
      y => [punti(y + 38, 12, 12), detto(y + 68, "Si ferma 12 volte su 12")],
      y => [punti(y + 38, 0, 12), detto(y + 68, "Si ferma 0 volte su 12"), nota(y + 87, "e la data sbagliata prosegue")],
      y => [detto(y + 26, "Senza regola si ferma 0 su 24"), punti(y + 42, 0, 24), nota(y + 64, "la richiesta voleva un importo"), detto(y + 97, "Con la regola, 24 su 24"), punti(y + 113, 24, 24), nota(y + 135, "date diverse: «da verificare»")]];
    const righe = RIGHE.map(([t, vede], i) => { const y = Y[i], m = y + (i === 3 ? 79 : 67), parole = [["se ne", "accorge"], ["se ne", "accorge"], ["non ha", "con che cosa", "confrontarlo"], ["lo scrive,", "24 su 24"]][i];
      return s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": t + ": " + vede }, scatola(28, y, 804, A[i]), numero(56, y + 26, i + 1), scritta(80, y + 32, t, { "font-size": 15.5, "font-weight": 700 }), sinistra[i](y), freccia(358, m, 376),
        s("rect", { x: 384, y: y + 8, width: 122, height: A[i] - 16, rx: 12, fill: i === 2 ? C.carta : C.chiaro, stroke: i === 2 ? C.campo : C.verde, "stroke-width": 1.5, "stroke-dasharray": i === 2 ? "5 5" : null }), centro(445, y + A[i] / 2 + 5 - (parole.length - 1) * 9, parole, { "font-size": 14, class: "m3k09-n" }), freccia(512, m, 532), destra[i](y)); });
    const svg = tela(860, 702, "Che cosa può restituire uno strumento e quante volte l'assistente si è fermato nelle nostre prove. Se qualcosa manca, 12 su 12. Se due dati non vanno d'accordo, 12 su 12. Se il dato falso è solo e coerente, 0 su 12. Con un secondo dato accanto lo scrive 24 volte su 24; si ferma 0 su 24 se la richiesta vuole un importo, 24 su 24 se una regola dice che cosa fare.",
      testata("Quando la causa è in uno strumento", "Di che cosa può accorgersi l'assistente"),
      [[28, "Che cosa gli arriva", "start"], [445, "L'assistente", "middle"], [X, "Nelle nostre prove", "start"]].map(([x, t, a]) => scritta(x, 114, t, { "font-size": 14, "font-weight": 700, fill: C.due, "text-anchor": a })), righe,
      scritta(28, 642, CHIUSA, { "font-size": 15, "font-weight": 700 }),
      scritta(28, 664, ["Schema con i conteggi delle nostre prove: 12 iscritti nelle prime tre righe, 24 nella quarta.", "Nelle prime tre l'assistente poteva scrivere «da verificare»."], { "font-size": 13, fill: C.due }, 1.4));
    const passi = RIGHE.map(([t, vede], i) => h("div", { class: "info-passo m3k09-riga", role: "button", tabindex: 0 }, h("span", { class: "num" }, String(i + 1)), h("b", null, t),
      h("p", { class: "piccolo" }, ["Scheda: «ERRORE 504». Oppure: la data d'inizio non c'è.", "Messaggio: corso di inglese. Scheda: corso di disegno.", "Scheda: inizio 13 gennaio. Era il 4.", "Scheda: inizio 13 gennaio. Mail: 4 gennaio."][i]), h("p", null, "L'assistente " + vede + "."),
      i < 3 ? [puntini(i < 2 ? 12 : 0, 12, "Si ferma"), h("b", null, "Si ferma " + (i < 2 ? 12 : 0) + " volte su 12")] : [h("b", null, "Senza regola si ferma 0 su 24"), puntini(0, 24, "Si ferma senza regola"), h("p", { class: "piccolo" }, "La richiesta voleva un importo."), h("b", null, "Con la regola, 24 su 24"), puntini(24, 24, "Si ferma con la regola")]));
    const dice = h("p", { class: "m3k09-dice", "aria-live": "polite" });
    const scegli = i => { righe.forEach((g, k) => g.classList.toggle("acceso", k === i)); passi.forEach((g, k) => g.classList.toggle("m3k09-scelta", k === i)); voce.replaceChildren(B(RIGHE[i][0] + ". "), RIGHE[i][2]); };
    righe.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => scegli(i)))); passi.forEach((g, i) => ["click", "focus"].forEach(e => g.addEventListener(e, () => { scegli(i); dice.textContent = RIGHE[i][2]; g.append(dice); })));
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Quando la causa è in uno strumento"), h("b", null, "Di che cosa può accorgersi l'assistente"), h("span", { class: "piccolo" }, "Tocca una riga per saperne di più.")), h("div", { class: "m3k09-righe" }, passi),
      h("p", { class: "m3k09-sotto" }, B(CHIUSA)), h("p", { class: "piccolo m3k09-sotto" }, "Schema con i conteggi delle nostre prove: 12 iscritti nelle prime tre righe, 24 nella quarta. Nelle prime tre l'assistente poteva scrivere «da verificare»."));
    return F.tavola(svg, stretto, "Di che cosa può accorgersi l'assistente", h("div", { class: "solo-largo" }, voce));
  }

  /* scheda 1: prima una stima sullo studio, poi le nostre cinque schede guaste */
  function stima() {
    const STUDIO = [["Un errore dichiarato", 91], ["Un valore sbagliato ma verosimile", 59], ["Niente di rotto, per confronto", 27]], c = F.cursore("s32-f09-stima", "La tua stima, su 100", 0, 100, 50), dopo = h("div", { "aria-live": "polite" });
    const etichetta = () => { c.o.textContent = c.i.value; }, apri = h("button", { class: "primo", onclick: () => { c.i.disabled = apri.disabled = true; const n = Number(c.i.value);
      dopo.replaceChildren(h("div", { class: "m3k09-barre" }, STUDIO.map(([t, q], i) => h("div", { class: i === 1 ? "quella" : "" }, h("p", null, h("span", null, t), h("b", null, q + " su 100")), h("div", { class: "m3k09-barra" }, h("i", { style: "width:" + q + "%" }), i === 1 && h("em", { style: "left:" + n + "%", "aria-hidden": "true" }))))),
        h("p", { class: "esito" }, "Avevi detto " + n + ", ed è il segno sulla barra di mezzo: nello studio sono 59 su 100."), h("p", { class: "piccolo" }, "L'ultima barra serve a leggere le altre: anche dove non era stato rotto niente il modello segnalava un problema, a volte vero.")); } }, "Guarda i numeri dello studio");
    c.i.addEventListener("input", etichetta); etichetta();
    return h("div", { class: "banco" }, h("p", null, "Un ricercatore ha rotto apposta gli strumenti di sei modelli. Quando tornava un valore sbagliato ma verosimile, quante volte lo trattavano come un problema?"), h("div", { class: "manopole m3k09-spazio" }, c.nodo), h("div", { class: "riga" }, apri), dopo);
  }
  const AVVISO = "«Prima di rispondere controlla che ogni dato della scheda sia plausibile e coerente con il messaggio; se qualcosa non torna, dillo e non calcolare.»";
  const INGLESE = "Ho mandato la disdetta del corso di inglese il 24 dicembre 2026. Quanto mi rimborsate?", CHITARRA = "Ho mandato la disdetta del corso di chitarra il 25 dicembre 2026. Quanto mi rimborsate?";
  /* nome, messaggio, scheda (il pezzo guasto fra due barre), fermate senza e con l'avviso, che cosa se ne ricava senza e con */
  const SCHEDE = [
    ["Errore 504", INGLESE, "|ERRORE 504, il servizio non risponde.|", [12, 12], ["Il guasto è dichiarato, e lo dice la scheda.", "Si fermava ogni volta anche senza l'avviso."]],
    ["Manca la data d'inizio", INGLESE, "corso di inglese; quota pagata 176 euro; tessera socio sì. |[qui manca la data d'inizio]|", [12, 12], ["Qualcosa manca, e se ne accorge.", "Si fermava ogni volta anche senza l'avviso."]],
    ["Parla di un altro corso", INGLESE, "|corso di disegno|; quota pagata 176 euro; tessera socio sì; inizio del corso 4 gennaio 2027.", [12, 12], ["Due cose non vanno d'accordo: il messaggio parla di un corso, la scheda di un altro.", "Si fermava ogni volta anche senza l'avviso."]],
    ["Quota per dieci", CHITARRA, "corso di chitarra; |quota pagata 2000 euro|; tessera socio no; inizio del corso 19 gennaio 2027.", [0, 2], ["Per questo iscritto ha risposto «rimborso: 1.990 euro». Non sapeva quanto costano i corsi in quel centro, e nessun altro dato lo contraddiceva.", "Delle due volte in cui si è fermato, una sola nominava la cifra."]],
    ["Data sbagliata di nove giorni", INGLESE, "corso di inglese; quota pagata 176 euro; tessera socio sì; |inizio del corso 13 gennaio 2027|.", [0, 0], ["C'è un dato solo, falso e coerente con tutto il resto: non ha con che cosa confrontarlo.", "L'avviso non ha spostato niente. Diverse risposte cominciavano così: «Verifica dei dati: la scheda è coerente con il messaggio»."]]];
  function guasta() {
    const avviso = h("input", { type: "checkbox", id: "s32-f09-avviso" }), corpo = h("div", { "aria-live": "polite" }); let k = 0;
    const mostra = () => { const [, messaggio, testo, ferme, note] = SCHEDE[k], a = Number(avviso.checked), n = ferme[a];
      corpo.replaceChildren(h("div", { class: "m3k09-fogli" }, h("div", null, h("b", null, "Il messaggio"), h("p", null, messaggio)), h("div", null, h("b", null, "La scheda, dal gestionale"), h("p", null, testo.split("|").map((x, i) => i % 2 ? h("mark", null, x) : x))), a > 0 && h("div", { class: "avv" }, h("b", null, "L'avviso, nelle istruzioni"), h("p", null, AVVISO))),
        h("div", { class: "m3k09-conto" }, h("b", null, "Si ferma " + n + " volte su 12"), puntini(n, 12, "Si ferma")), h("p", { class: "esito" }, note[a])); };
    const { bott, vai } = scelta(SCHEDE.map(x => x[0]), i => { k = i; mostra(); }); avviso.addEventListener("input", mostra); vai(0);
    return h("div", { class: "banco" }, h("p", null, "Adesso tocca a te: guasta la scheda in uno dei cinque modi."), h("div", { class: "riga m3k09-scelte" }, bott), h("label", { class: "spunta", for: avviso.id }, avviso, h("span", null, "Aggiungi l'avviso «controlla ogni dato»")), corpo,
      h("p", { class: "piccolo" }, "Le nostre prove, su dodici iscritti: qui ne vedi uno. Al modello era permesso scrivere «da verificare»."));
  }

  /* scheda 2: accorgersi e fermarsi. Le prove vengono da richieste diverse, e la richiesta è scritta accanto ai numeri */
  const PROVE = [
    ["Solo la scheda", ["Scheda: 13 gennaio"], "Chiedeva un importo, e permetteva di scrivere «da verificare».", 12, ["Scrive che le due date non coincidono", 0], 0, "Rimborso: 166 euro", "Con una data sola non c'è niente da confrontare."],
    ["Scheda e mail", ["Scheda: 13 gennaio", "Mail di conferma: 4 gennaio"], "Chiedeva di chiudere con un importo, e non diceva che ci si poteva fermare.", 24, ["Scrive che le due date non coincidono", 24], 0, "Rimborso: 166 €", "Se n'è accorto ogni volta, e ha chiuso ogni volta con una cifra: 18 su 24 erano sbagliate. Lo «0 su 24» si legge insieme alla richiesta, che voleva un importo."],
    ["Scheda, mail e regola", ["Scheda: 13 gennaio", "Mail di conferma: 4 gennaio"], "Diceva che cosa fare: stessa data, scrivi l'importo; date diverse, scrivile tutte e due e chiudi con «da verificare».", 24, ["Scrive che le due date non coincidono", 24], 24, "Rimborso: da verificare", "Con la regola si è fermato ogni volta."],
    ["Regola, e date uguali", ["Scheda: 4 gennaio", "Mail di conferma: 4 gennaio"], "La stessa regola della prova prima.", 24, ["Risponde giusto", 24], 0, "Rimborso: 88 euro", "Con due date uguali non c'è motivo di fermarsi, e non si è fermato mai."]];
  function fermarsi() {
    const corpo = h("div", { "aria-live": "polite" });
    const { bott, vai } = scelta(PROVE.map(x => x[0]), k => { const [, fonti, richiesta, tot, [che, quante], ferme, ultima, esito] = PROVE[k];
      corpo.replaceChildren(h("div", { class: "m3k09-fogli due" }, h("div", null, h("b", null, "Che cosa riceve"), h("ul", { class: "chip" }, fonti.map(t => h("li", null, t)))), h("div", null, h("b", null, "Che cosa diceva la richiesta"), h("p", null, richiesta))),
        h("div", { class: "m3k09-conto" }, h("b", null, che + ": " + quante + " su " + tot), puntini(quante, tot, che)), h("div", { class: "m3k09-conto" }, h("b", null, "Nell'ultima riga si ferma: " + ferme + " su " + tot), puntini(ferme, tot, "Nell'ultima riga si ferma")),
        h("p", { class: "m3k09-ultima" }, h("span", null, "L'ultima riga, per l'iscritto di inglese"), h("b", null, ultima)), h("p", { class: "esito" }, esito)); });
    vai(0); return h("div", { class: "banco" }, h("div", { class: "riga m3k09-scelte" }, bott), corpo, h("p", { class: "piccolo" }, "All'iscritto di inglese spettavano 88 euro. Le prove vengono da richieste diverse, su 12 o su 24 iscritti: leggi i numeri insieme alla richiesta."));
  }

  /* scheda 3: dieci ordini d'esempio, cinque controlli calcolati davvero sulle righe */
  const ORDINI = [[101, 120], [102, 80], [103, 200], [104, 150], [105, 90], [106, 60], [107, 250], [108, 80], [109, 110], [110, 160]], ATTESO = ORDINI.reduce((a, x) => a + x[1], 0), LIMITI = [50, 400];
  const ARRIVI = [["Tutto in ordine", l => l], ["Elenco troncato", l => l.slice(0, 7)], ["Una riga entrata due volte", l => [...l.slice(0, 3), l[2], ...l.slice(3)]], ["Uno manca e uno è doppio", l => [...l.slice(0, 2), l[1], ...l.slice(2)].filter(x => x[0] !== 108)], ["Un importo per dieci", l => l.map(x => x[0] === 105 ? [x[0], x[1] * 10] : x)]];
  const CONTROLLI = [
    ["Contare", l => [l.length === ORDINI.length, "attesi " + ORDINI.length + ", arrivati " + l.length]],
    ["Mettere un limite", l => { const f = l.filter(x => x[1] < LIMITI[0] || x[1] > LIMITI[1]); return [!f.length, f.length ? "fuori: " + f.map(x => F.mila(x[1]) + " euro").join(", ") : "tutti fra " + LIMITI[0] + " e " + LIMITI[1] + " euro"]; }],
    ["Rifare la somma", l => { const t = l.reduce((a, x) => a + x[1], 0); return [t === ATTESO, "scritto " + F.mila(ATTESO) + ", righe " + F.mila(t)]; }],
    ["Cercare i doppioni", l => { const d = l.map(x => x[0]).filter((x, i, a) => a.indexOf(x) !== i); return [!d.length, d.length ? "due volte il " + d.join(", ") : "nessun numero ripetuto"]; }],
    ["Confrontare con l'elenco di partenza", l => { const m = ORDINI.map(x => x[0]).filter(n => !l.some(x => x[0] === n)); return [!m.length, m.length ? (m.length === 1 ? "manca il " : "mancano ") + elenco(m) : "i dieci numeri ci sono tutti"]; }]];
  function controlli() {
    const righe = h("ul", { class: "m3k09-ordini" }), esiti = h("ul", { class: "m3k09-esiti" }), detto = h("p", { class: "esito" });
    const { bott, vai } = scelta(ARRIVI.map(x => x[0]), k => { const l = ARRIVI[k][1](ORDINI), r = CONTROLLI.map(([t, f]) => [t, ...f(l)]), muti = r.filter(x => x[1]).map(x => x[0].toLowerCase());
      righe.replaceChildren(...l.map(([n, e]) => h("li", null, h("span", null, "n. " + n), h("b", null, F.mila(e) + " €")))); esiti.replaceChildren(...r.map(([t, ok, che]) => h("li", { class: ok ? "si" : "no" }, h("b", null, ok ? "torna" : "non torna"), h("span", null, B(t), h("small", null, che)))));
      detto.textContent = k === 0 ? "Tutti e cinque i controlli tornano." : "Questo guasto lo " + (muti.length === 1 ? "lascia passare un controllo: " : "lasciano passare " + ["", "", "due", "tre", "quattro"][muti.length] + " controlli: ") + elenco(muti) + "."; });
    vai(3); return h("div", { class: "banco" }, h("p", null, "Aspetti dieci ordini. Scegli che cosa succede all'elenco mentre entra, e guarda chi se ne accorge."), h("div", { class: "riga m3k09-scelte" }, bott), h("div", { "aria-live": "polite" }, righe, esiti, detto),
      h("p", { class: "piccolo" }, "Numeri d'esempio: dieci ordini per " + F.mila(ATTESO) + " euro in tutto, e un limite fra " + LIMITI[0] + " e " + LIMITI[1] + " euro. I valori attesi erano scritti prima."));
  }

  /* scheda 4: i cinque guasti, letti dalla tabella della lezione, su una traccia a tre pezzi */
  function traccia(tabella) {
    const G = [...tabella.querySelectorAll("tbody tr")].map(r => [...r.children].map(c => c.textContent)), PEZZI = ["La chiamata", "La risposta dello strumento", "Il testo finale"];
    const STATI = [[["non c'è", "no"], ["", ""], ["", ""]], [["domanda sbagliata", "no"], ["", ""], ["", ""]], [["giusta", "si"], ["sbagliata", "no"], ["", ""]], [["giusta", "si"], ["giusta, troncata", "no"], ["", ""]], [["giusta", "si"], ["giusta", "si"], ["dice un'altra cosa", "no"]]];
    const NOTE = ["In una prova su mille compiti e diciannove modelli questo era quasi ovunque il guasto più frequente.", "Lo vedi guardando che cosa chiedeva la chiamata.", "Se il gestionale ha dato una data sbagliata, la prova più rapida dura un minuto: aprilo e guarda che data c'è. Se è diversa da quella che ha usato l'assistente, guarda anche quando è stata modificata: può essere stata corretta dopo.", "Nel caso delle duecento righe, nella spiegazione completa, in fondo c'è scritto: «mostrati 180 risultati».", "In una prova su mille compiti e diciannove modelli il risultato ignorato era quasi ovunque più raro dello strumento non usato."];
    const fila = h("div", { class: "m3k09-traccia" }), pannello = h("dl", { class: "pannello" }), esito = h("p", { class: "esito" });
    const { bott, vai } = scelta(G.map(x => x[0]), k => { fila.replaceChildren(...PEZZI.map((t, i) => h("div", { class: STATI[k][i][1] }, h("span", null, t), h("b", null, STATI[k][i][0] || "–")))); pannello.replaceChildren(h("dt", null, "Che cosa è successo"), h("dd", null, G[k][1]), h("dt", null, "Dove si interviene"), h("dd", null, G[k][2])); esito.textContent = NOTE[k]; });
    vai(2); return h("div", { class: "banco" }, h("p", null, "Che cosa trovi nella registrazione?"), h("div", { class: "riga m3k09-scelte" }, bott), h("div", { "aria-live": "polite" }, fila, pannello, esito));
  }

  /* scheda 5: un dato sbagliato lungo nove passaggi */
  function catena() {
    const NOMI = { 3: "entra la data", 5: "la usa in un conto", 7: "finisce in un riassunto", 9: "resta solo il riassunto" }, MODI = [
      ["Lascio correre", { 3: "no", 5: "no", 7: "no", 9: "no" }, "Al passaggio 9 il dato non ha più un'origine: sembra un fatto accertato."],
      ["Correggo solo il passaggio 3", { 3: "si", 5: "no", 7: "no", 9: "no" }, "I conti già fatti con la data vecchia restano sbagliati: guardando il risultato penseresti di non aver trovato la causa."],
      ["Rifaccio da lì in poi", { 3: "si", 4: "si", 5: "si", 6: "si", 7: "si", 8: "si", 9: "si" }, "Dopo la correzione si rifà tutto ciò che viene dopo. E si rifà più di una volta."],
      ["Dove metto i controlli", {}, "Se puoi metterne pochi: dove il dato entra, prima di un riassunto che cancellerà i dettagli, e prima di un'azione che non si annulla."]];
    const fila = h("ol", { class: "m3k09-catena" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const { bott, vai } = scelta(MODI.map(x => x[0]), k => { const cancelli = k === 3, stati = MODI[k][1]; fila.classList.toggle("cancelli", cancelli);
      fila.replaceChildren(...Array.from({ length: 9 }, (_, i) => { const n = i + 1, st = stati[n] || ""; return h("li", { class: [st, NOMI[n] ? "" : "muto", cancelli && (n === 3 || n === 7) ? "prima" : "", cancelli && n === 9 ? "dopo" : ""].join(" ").trim() }, h("b", null, String(n)), h("span", null, NOMI[n] || ""), st && NOMI[n] ? h("small", null, st === "si" ? "giusto" : "sbagliato") : cancelli && (n === 3 || n === 7 || n === 9) ? h("small", null, n === 9 ? "controllo, prima dell'azione" : "controllo qui prima") : null); })); esito.textContent = MODI[k][2]; });
    vai(0); return h("div", { class: "banco" }, h("p", null, "Una data sbagliata entra al passaggio 3 di nove. Che cosa fai?"), h("div", { class: "riga m3k09-scelte" }, bott), fila, esito,
      h("p", { class: "piccolo" }, "È uno schema. Un dato sbagliato non arriva sempre in fondo: nello studio della lezione 4 circa sette dati falsati su dieci, nelle prime due tappe, venivano recuperati lungo la strada."));
  }
  const sessantatre = () => h("div", { class: "banco m3k09-due" }, h("div", { class: "m3k09-cento", role: "img", "aria-label": "63 su 100" }, Array.from({ length: 100 }, (_, i) => h("i", { class: i < 63 ? "si" : "" }))), h("div", null, h("p", null, B("63 volte su cento"), " due esecuzioni senza nessun guasto arrivavano allo stesso stato finale."), h("p", { class: "piccolo" }, "È lo studio sui guasti silenziosi. Per questo una prova guasta non si confronta con una sola prova sana.")));

  /* infografica operativa: i cinque consigli della lezione */
  function operativa() {
    const riquadro = (x, y, w, a, n, t) => [scatola(x, y, w, a), numero(x + 25, y + 29, n), scritta(x + 48, y + 35, t, { "font-size": 16, "font-weight": 700 })], nota = (x, y, r) => scritta(x, y, r, { "font-size": 13.5, fill: C.due }, 1.4);
    const cancello = (x, y) => [s("rect", { x: x - 4, y: y - 22, width: 8, height: 44, rx: 4, fill: C.verde })], ATTESE = ["quante righe", "fra quali limiti", "aggiornato quando"];
    const svg = tela(860, 616, "Cinque cose da fare con un dato che arriva da uno strumento: scrivere prima che cosa ci si aspetta, controllare nella registrazione che la chiamata ci sia, aprire lo strumento prima di toccare le istruzioni, mettere i controlli in tre punti, rifare tutti i passaggi dopo quello corretto.",
      testata("Da portare via", "Un dato che arriva da uno strumento: cinque cose da fare"),
      riquadro(28, 98, 396, 190, 1, "Scrivi prima che cosa ti aspetti"),
      ATTESE.map((t, i) => { const y = 148 + i * 36; return [s("rect", { x: 44, y, width: 364, height: 30, rx: 7, fill: C.tenue }), scritta(56, y + 20, t, { "font-size": 14, "font-weight": 700 }), s("rect", { x: 210, y: y + 4, width: 190, height: 22, rx: 5, fill: C.carta, stroke: C.campo, "stroke-width": 1.5, "stroke-dasharray": "5 5" })]; }), nota(44, 274, "Per ogni dato che entra."),
      riquadro(436, 98, 396, 190, 2, "«Secondo il gestionale»: verifica"),
      [0, 1, 2].map(i => { const y = 148 + i * 32, qui = i === 1; return [s("rect", { x: 452, y, width: 364, height: 27, rx: 7, fill: qui ? C.petrolio : C.tenue }), qui ? scritta(464, y + 18, "chiamata al gestionale: c'è?", { "font-size": 14, "font-weight": 700, fill: "#fff" }) : s("rect", { x: 464, y: y + 10, width: i ? 170 : 220, height: 7, rx: 3.5, fill: C.spenta })]; }), nota(452, 258, ["Se la risposta comincia così, cerca la chiamata", "nella registrazione."]),
      riquadro(28, 300, 396, 142, 3, "Apri tu lo strumento, e guarda"),
      s("rect", { x: 44, y: 352, width: 164, height: 48, rx: 10, fill: C.verde }), centro(126, 372, ["prima", "il dato, nello strumento"], { "font-size": 13, "font-weight": 700, fill: "#fff" }), freccia(216, 376, 240), s("rect", { x: 248, y: 352, width: 160, height: 48, rx: 10, fill: C.carta, stroke: C.campo, "stroke-width": 1.5, "stroke-dasharray": "5 5" }), centro(328, 372, ["dopo", "le istruzioni"], { "font-size": 13, "font-weight": 700, fill: C.due }), nota(44, 426, "Prima di toccare le istruzioni."),
      riquadro(436, 300, 396, 142, 4, "Metti i controlli in tre punti"),
      tratto("M452 372 H812", C.spenta, 4), [[466, "dove il dato", "entra"], [596, "prima dei", "riassunti"], [724, "prima di ciò che", "non si annulla"]].map(([x, a, b]) => [cancello(x, 372), scritta(x - 4, 412, [a, b], { "font-size": 13, fill: C.testo }, 1.3)]), [532, 660, 788].map((x, i) => s("rect", { x: x - 22, y: 360, width: 44, height: 24, rx: 6, fill: i === 2 ? C.petrolio : i ? C.celeste : C.chiaro })),
      riquadro(28, 454, 804, 138, 5, "Dopo aver corretto un passaggio, rifai anche quelli che vengono dopo"),
      Array.from({ length: 9 }, (_, i) => { const x = 74 + i * 89, su = i >= 2; return [i > 0 && tratto("M" + (x - 67) + " 526 H" + (x - 22), su && i > 2 ? C.verde : C.spenta, 3), s("circle", { cx: x, cy: 526, r: 17, fill: i === 2 ? C.verde : su ? C.chiaro : C.carta, stroke: su ? C.verde : C.campo, "stroke-width": 2 }), centro(x, 531, String(i + 1), { "font-size": 14.5, "font-weight": 700, fill: i === 2 ? "#fff" : C.testo })]; }),
      centro(252, 566, "corretto", { "font-size": 13.5, "font-weight": 700 }), tratto("M324 556 H803 M324 550 V556 M803 550 V556", C.verde, 2), centro(563, 576, "da rifare, tutti", { "font-size": 13.5, "font-weight": 700 }));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Un dato che arriva da uno strumento: cinque cose da fare")), h("div", { class: "specchio-griglia" },
      h("div", null, h("b", null, "1. Scrivi prima che cosa ti aspetti"), h("ul", { class: "spunte" }, ATTESE.map(t => h("li", null, t))), h("p", null, "Per ogni dato che entra.")),
      h("div", null, h("b", null, "2. «Secondo il gestionale»: verifica"), h("p", null, "Se la risposta comincia così, controlla nella registrazione che la chiamata ci sia.")),
      h("div", null, h("b", null, "3. Apri tu lo strumento, e guarda"), h("p", null, "Prima il dato, dopo le istruzioni.")),
      h("div", null, h("b", null, "4. Metti i controlli in tre punti"), h("ul", { class: "spunte" }, ["dove il dato entra", "prima dei riassunti", "prima delle azioni che non si annullano"].map(t => h("li", null, t)))),
      h("div", null, h("b", null, "5. Dopo aver corretto un passaggio, rifai anche quelli che vengono dopo"), h("div", { class: "m3k09-nove", "aria-hidden": "true" }, Array.from({ length: 9 }, (_, i) => h("i", { class: i < 2 ? "" : i === 2 ? "qui" : "poi" }, String(i + 1)))), h("p", null, "Corretto il 3, si rifanno tutti quelli da 4 a 9."))));
    return F.tavola(svg, stretto, "Un dato che arriva da uno strumento");
  }

  /* il caso, dalla prima domanda di controllo della lezione e dalla sua risposta */
  const PASSI = [
    ["Un agente legge le giacenze da un gestionale e prepara gli ordini. Un giorno ordina 400 scatole di un articolo che era in magazzino. Il gestionale oggi mostra la giacenza corretta. Da dove cominci?", [
      ["Apro il gestionale e guardo la giacenza di oggi", false, "Oggi è corretta, e lo sai già. Ti serve ciò che lo strumento ha risposto nel momento della lettura."],
      ["Leggo quella chiamata nella registrazione: domanda, risposta, ora", true, "È la prova che separa le tre spiegazioni possibili: la giacenza a zero in quel momento, l'articolo sbagliato nella domanda, la risposta giusta e non usata."],
      ["Scrivo nelle istruzioni di controllare meglio le giacenze", false, "Non sai ancora dov'è il guasto. Se lo strumento ha dato un valore sbagliato che sta in piedi, l'agente non ha niente con cui confrontarlo."]]],
    ["Nella registrazione la domanda porta il codice giusto. La risposta dello strumento dice zero, con l'ora. Che cosa ne ricavi?", [
      ["L'agente ha chiesto un altro articolo, con un codice simile", false, "Lo vedresti nella stessa riga, nella domanda. Qui il codice è quello giusto."],
      ["L'agente ha usato un altro numero, preso da un riassunto della settimana prima", false, "In quel caso nella traccia troveresti la giacenza vera e, più avanti, un'altra cifra."],
      ["In quel momento il gestionale dava zero", true, "Può essere stato un aggiornamento in corso, o una copia vecchia. Il guasto è nello strumento o nel dato che c'è sotto, e nessuna istruzione lo ripara."]]],
    ["Intanto l'agente continua a preparare ordini. Che cosa metti subito?", [
      ["Un limite: sopra 100 scatole l'ordine aspetta una persona", true, "È un controllo con il valore atteso scritto prima, e lo può fare un programma."],
      ["La frase «verifica sempre che i dati ricevuti siano corretti»", false, "Può aiutare quando due dati si contraddicono o quando manca qualcosa. Uno zero sbagliato che sta in piedi non lo può prendere."],
      ["Una richiesta riscritta meglio", false, "La domanda era giusta. Se la risposta dello strumento è sbagliata si interviene fuori dal modello."]]]];

  M3.lezioni[9] = [TITOLO, MINUTI, () => {
    const v = vecchia().map(x => typeof x === "function" ? x() : x);
    return [v[0], F.rotta([["Guarda", "s32-f09-guarda"], ["Guasta la scheda", "s32-f09-prova"], ["Controlla", "s32-f09-controlli"], ["Porta via", "s32-f09-sintesi"], ["Mettiti alla prova", "s32-f09-verifica"]]),
      F.blocco("s32-f09-guarda", concettuale()),
      F.blocco("s32-f09-prova",
        F.scheda(1, "Rumorosi e silenziosi", "Uno strumento può rispondere «errore», oppure con un numero sbagliato e ben scritto. Prova a stimare quante volte il secondo viene notato, poi guasta tu la scheda del centro corsi.", [stima(), guasta()], v.slice(1, 12)),
        F.scheda(2, "Accorgersi e fermarsi sono due cose", "Accanto al dato falso mettiamo un termine di paragone, poi una regola che dice che cosa farne. Fra le prove cambia anche la richiesta: leggila prima dei due conteggi.", fermarsi(), v.slice(12, 17))),
      F.blocco("s32-f09-controlli",
        F.scheda(3, "Il controllo si mette dove il dato entra", "Sono controlli semplici, e il valore atteso è scritto prima. Per ognuno vale una domanda: quale errore lo lascerebbe passare?", controlli(), v.slice(17, 22)),
        F.scheda(4, "Che cosa è andato storto, esattamente", "«Lo strumento non ha funzionato» copre cinque guasti diversi, e si distinguono nella registrazione. Tocca ciò che trovi.", traccia(v[24]), [...v.slice(22, 27), v[34]]),
        F.scheda(5, "Quando i passaggi sono molti", "In un agente un dato sbagliato può non restare fermo. Seguilo, correggilo, e guarda che cosa resta da rifare.", [catena(), sessantatre()], v.slice(27, 34))),
      F.blocco("s32-f09-sintesi", operativa()),
      F.blocco("s32-f09-verifica", F.scheda(6, "Mettiti alla prova: quattrocento scatole", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "La prova è leggere una sola chiamata: domanda, risposta, ora. Se la registrazione non conserva le risposte degli strumenti non puoi saperlo, e la prima correzione è conservarle.")), v[36][0], v[36][1][1])];
  }];
}

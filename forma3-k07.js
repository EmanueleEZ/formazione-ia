"use strict";
/* Forma nuova della lezione «Quando la causa è in ciò che è già stato detto» (chiave 7 del modulo 3). Con ?vecchia nell'indirizzo resta la lezione di prima.
   Il testo completo è quello di causa-c.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js.
   I messaggi sui dolci, le fonti della memoria e le tre domande si leggono dalle tabelle della lezione; le risposte con e senza gli appunti da dati/rimborsi.json; il 48 su 48 da misure/modulo-3/r-rimedi-corsi.json (rimedio «togli»); gli altri numeri sono scritti nella lezione.
   Il caso con le cinque voci di memoria è inventato, e la pagina lo dichiara. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { s, C, scritta, tela, numero, testata, scatola } = F, { B } = M1, [TITOLO, MINUTI, vecchia] = M3.lezioni[7];
  const tratto = (d, colore = C.verde, spessore = 3.5, altro = {}) => s("path", { d, fill: "none", stroke: colore, "stroke-width": spessore, "stroke-linecap": "round", "stroke-linejoin": "round", ...altro });
  const centro = (x, y, righe, attr = {}, passo = 1.3) => scritta(x, y, righe, { "text-anchor": "middle", ...attr }, passo);
  const piccolo = (...x) => h("p", { class: "piccolo" }, x), righeDi = t => [...t.querySelectorAll("tbody tr")].map(r => [...r.children].map(c => c.textContent));
  const tocca = (nodi, fare, sopra = true) => nodi.forEach((g, i) => { (sopra ? ["click", "mouseenter", "focus"] : ["click", "focus"]).forEach(e => g.addEventListener(e, () => fare(i))); });
  /* una scelta fra più voci: il bottone premuto e quello che mostra */
  const scelta = (nomi, mostra) => { const bott = nomi.map((t, i) => h("button", { "aria-pressed": "false", onclick: () => vai(i) }, t)), vai = k => { bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k))); mostra(k); }; return { bott, vai }; };
  const punti = (tot, pieni, etichetta) => h("div", { class: "m3k07-punti", role: "img", "aria-label": etichetta }, Array.from({ length: tot }, (_, i) => h("i", { class: i < pieni ? "si" : "" })));

  /* infografica concettuale: la conversazione resta indietro, le note passano. Le cinque parti si toccano */
  function concettuale() {
    const PARTI = [["La conversazione in corso", "Nessuno l'ha progettata e quasi nessuno la rilegge. Una supposizione dell'assistente può restare lì, e ciò che viene dopo ci poggia sopra."],
      ["La conversazione nuova", "Ci porti i tuoi messaggi, con le parole che avevi usato, uno sotto l'altro in un messaggio solo. Così cambi solo la conversazione."],
      ["Le note che si porta dietro", "Sono testo scritto in un altro momento e rimesso davanti al modello in questa conversazione. I prodotti chiamano memoria cose diverse, e spegnerne una lascia accese le altre."],
      ["L'errore sparisce", "Confronta quante volte capita, nella vecchia e nella nuova, con le stesse parole. Se nella nuova capita molto meno, nella vecchia contava qualcosa: una risposta precedente, o l'arrivo a pezzi."],
      ["L'errore resta", "Non concludere che la memoria non c'entra. Se sei ancora nello stesso progetto, le sue istruzioni sono ancora attive: riprova fuori dal progetto."]];
    const LUCE = [[0], [1], [2], [0, 3], [2, 4]], NOTE = [["preferenze e note salvate", 214], ["istruzioni personali", 172], ["istruzioni del progetto, se ci resti", 268], ["conversazioni passate, se il prodotto le ripesca", 366]];
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca una delle cinque parti"), " per leggere che cosa ti dice.");
    const parte = (i, ...x) => s("g", { class: "m3k07-parte", tabindex: 0, role: "button", "aria-label": PARTI[i][0] }, x), titolo = (x, y, t, a = {}) => scritta(x, y, t, { "font-size": 16, "font-weight": 700, ...a });
    const tua = (x, y, w) => [s("rect", { x, y, width: w, height: 30, rx: 10, fill: C.chiaro }), centro(x + w / 2, y + 20, "le tue parole", { "font-size": 14, "font-weight": 700 })];
    const sua = (y, w, t) => [s("rect", { x: 46, y, width: w, height: 30, rx: 10, fill: C.carta, stroke: C.campo, "stroke-width": 1.8, "stroke-dasharray": "5 5" }), centro(46 + w / 2, y + 20, t, { "font-size": 14 })];
    let x = 46; const chip = NOTE.map(([t, w], i) => { if (i === 3) x = 46; const y = i === 3 ? 438 : 401, r = [s("rect", { x, y, width: w, height: 30, rx: 15, fill: C.carta }), centro(x + w / 2, y + 20, t, { "font-size": 14, "font-weight": 700 })]; x += w + 14; return r; });
    const parti = [
      parte(0, scatola(28, 100, 372, 234), numero(53, 129, 1), titolo(76, 135, PARTI[0][0]), tua(226, 154, 156), sua(188, 178, "una sua supposizione"), tua(226, 222, 156), sua(256, 236, "una risposta che ci poggia sopra"), tua(226, 290, 156)),
      parte(1, scatola(460, 100, 372, 234), numero(485, 129, 2), titolo(508, 135, PARTI[1][0]), [0, 1, 2].map(i => tua(658, 154 + i * 32, 156)), s("rect", { x: 650, y: 146, width: 172, height: 110, rx: 14, fill: "none", stroke: C.verde, "stroke-width": 2.5 }),
        scritta(478, 184, ["Le tue parole", "di allora, uguali,", "in un messaggio", "solo."], { "font-size": 14 }, 1.4), scritta(478, 288, ["Le risposte di prima non ci sono,", "se il prodotto non le ripesca."], { "font-size": 14, fill: C.due }, 1.4)),
      parte(2, s("rect", { x: 28, y: 358, width: 804, height: 122, rx: 14, fill: C.petrolio }), s("circle", { cx: 53, cy: 380, r: 15, fill: "#fff" }), centro(53, 385.5, "3", { "font-size": 15, "font-weight": 700, fill: C.petrolio }), titolo(76, 386, PARTI[2][0], { fill: "#fff" }), scritta(816, 386, "ci sono anche nella conversazione nuova", { "font-size": 14, fill: "#fff", "text-anchor": "end" }), chip,
        [214, 646].map(q => tratto("M" + q + " 354 V343 M" + (q - 7) + " 349 L" + q + " 341 L" + (q + 7) + " 349", C.petrolio, 3.5))),
      parte(3, scatola(28, 528, 396, 136), s("rect", { x: 28, y: 528, width: 8, height: 136, rx: 4, fill: C.verde }), numero(60, 555, 4), titolo(83, 561, PARTI[3][0]), scritta(52, 591, "Il primo sospetto è la conversazione.", { "font-size": 14.5, "font-weight": 700 }), scritta(52, 613, ["Se provando più volte nella nuova capita", "molto meno, contava qualcosa", "della conversazione."], { "font-size": 13.5, fill: C.due }, 1.38)),
      parte(4, scatola(436, 528, 396, 136), s("rect", { x: 436, y: 528, width: 8, height: 136, rx: 4, fill: C.petrolio }), numero(468, 555, 5), titolo(491, 561, PARTI[4][0]), scritta(460, 591, "La conversazione da sola non lo spiega.", { "font-size": 14.5, "font-weight": 700 }), scritta(460, 613, ["Guarda le tue parole, i documenti,", "la memoria: le note ti hanno seguito."], { "font-size": 13.5, fill: C.due }, 1.38))];
    const svg = tela(860, 690, "Schema. Aprendo una conversazione nuova con le stesse parole, le risposte precedenti restano nella vecchia, se il prodotto non le ripesca, mentre le note di memoria ci sono anche nella nuova. Se l'errore sparisce, il primo sospetto è la conversazione. Se resta, la conversazione da sola non lo spiega: si guardano le parole, i documenti, la memoria.",
      testata("Quando apri una conversazione nuova", "Che cosa resta indietro, e che cosa ti segue"), scritta(832, 76, "È uno schema.", { "font-size": 13, fill: C.due, "text-anchor": "end" }), F.versoDestra(407, 216, 453), parti,
      scritta(28, 511, "Rimandi le stesse parole nella conversazione nuova, e guardi l'errore:", { "font-size": 15, "font-weight": 700 }));
    const passo = (i, ...y) => h("div", { class: "info-passo m3k07-tappa p" + i, role: "button", tabindex: 0 }, h("div", { class: "m3k07-capo" }, h("span", { class: "num" }, String(i + 1)), h("b", null, PARTI[i][0])), y);
    const bolla = (t, c) => h("span", { class: c }, t);
    const passi = [passo(0, h("div", { class: "m3k07-bolle" }, bolla("le tue parole", "tua"), bolla("una sua supposizione", "sua"), bolla("le tue parole", "tua"), bolla("una risposta che ci poggia sopra", "sua"), bolla("le tue parole", "tua"))),
      passo(1, h("div", { class: "m3k07-bolle insieme" }, [0, 1, 2].map(() => bolla("le tue parole", "tua"))), piccolo("Le tue parole di allora, uguali, in un messaggio solo. Le risposte di prima non ci sono, se il prodotto non le ripesca.")),
      passo(2, h("ul", { class: "chip" }, NOTE.map(([t]) => h("li", null, t))), h("p", { class: "piccolo" }, "Ci sono anche nella conversazione nuova.")),
      passo(3, h("p", null, "Il primo sospetto è la conversazione."), piccolo("Se provando più volte nella nuova capita molto meno, contava qualcosa della conversazione.")),
      passo(4, h("p", null, "La conversazione da sola non lo spiega."), piccolo("Guarda le tue parole, i documenti, la memoria: le note ti hanno seguito."))];
    const dice = h("p", { class: "m3k07-dice", "aria-live": "polite" });
    const scegli = i => { parti.forEach((g, k) => { g.classList.toggle("fioca", !LUCE[i].includes(k)); g.classList.toggle("acceso", k === i); }); passi.forEach((g, k) => g.classList.toggle("scelta", k === i)); voce.replaceChildren(B(PARTI[i][0] + ". "), PARTI[i][1]); };
    tocca(parti, scegli); tocca(passi, i => { scegli(i); dice.textContent = PARTI[i][1]; passi[i].append(dice); }, false);
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Quando apri una conversazione nuova"), h("b", null, "Che cosa resta indietro, e che cosa ti segue"), h("span", { class: "piccolo" }, "È uno schema. Tocca una parte per saperne di più.")),
      h("div", { class: "m3k07-tappe" }, passi[0], h("div", { class: "freccia", "aria-hidden": "true" }), passi[1], passi[2], h("p", { class: "m3k07-poi" }, "Rimandi le stesse parole nella conversazione nuova, e guardi l'errore:"), passi[3], passi[4]));
    return F.tavola(svg, stretto, "Che cosa resta indietro e che cosa ti segue", h("div", { class: "solo-largo" }, voce));
  }

  /* scheda 1: i sei messaggi dell'esempio, letti dalla tabella della lezione */
  function dolci(tabella) {
    const R = righeDi(tabella), c = F.cursore("s32-f07-messaggio", "Messaggi arrivati", 1, R.length, 1), INVENTATI = ["cornetto", "millefoglie", "tiramisù", "sfoglia di mele"];
    const chat = h("div", { class: "m3k07-chat" }), conto = h("div", { class: "m3k07-conto" }), esito = h("p", { class: "esito" });
    const DICE = ["Mancava un dato, e il modello ha riempito il vuoto: quei quattro dolci nessuno li ha nominati.", "Il primo dolce vero arriva adesso, e si aggiunge ai quattro inventati.", "I dolci veri sono due. Nel conto ce ne sono sei.", "Ricalcola anche i quattro inventati.", "Il conto dei rotoli è fatto. Manca quello dei muffin.", "L'ultimo conto è esatto, ma la domanda era il totale: 40.000 più 45.000 fa 85.000."];
    const pezzo = (t, cl) => h("span", { class: cl }, t);
    const m = () => { const n = Number(c.i.value), [tu, lui] = R[n - 1]; c.o.textContent = n + " su " + R.length;
      chat.replaceChildren(h("p", { class: "tu" }, h("small", null, "Messaggio " + n), tu), h("p", { class: "lui" }, h("small", null, "Che cosa fa il modello"), lui));
      conto.replaceChildren(...(n < 5 ? [h("b", null, "Nel suo conto ci sono"), h("div", null, INVENTATI.map(x => pezzo(x, "falso")), n > 1 && pezzo("200 mini rotoli", "vero"), n > 2 && pezzo("300 mini muffin", "vero"))] : [h("b", null, "I conti sui dolci veri"), h("div", { class: "somma" }, pezzo("rotoli: 40.000", "vero"), n > 5 && pezzo("muffin: 45.000", "vero"), n > 5 && pezzo("risponde 45.000", "risposta"), n > 5 && pezzo("il totale era 85.000", "giusta"))]));
      esito.textContent = DICE[n - 1]; };
    c.i.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole" }, c.nodo), h("div", { "aria-live": "polite" }, chat, conto, esito), h("p", { class: "chiave" }, h("span", null, h("i", { class: "q m3k07-qf" }), "inventato dal modello"), h("span", null, h("i", { class: "q nuova" }), "detto da chi chiede")),
      piccolo("L'esempio è quello riportato nello studio, da un modello piccolo. Che il primo errore prepari il secondo è l'interpretazione degli autori: per dimostrarla bisognerebbe rifare la conversazione senza i dolci inventati, più volte."));
  }

  /* scheda 2: il risultato dello studio e la nostra prova */
  function dueProve() {
    const corpo = h("div", { "aria-live": "polite" });
    const NOSTRE = [["Tutte le informazioni insieme", 12], ["Divise in tre messaggi", 12], ["Con un ultimo messaggio che conferma un dato già dato", 12]];
    const { bott, vai } = scelta(["Lo studio del 2025", "La nostra prova"], k => corpo.replaceChildren(...(k === 0
      ? [h("p", { class: "piccolo" }, "Seicento richieste, modelli del 2024 e del 2025. Il risultato della richiesta completa vale 100."), h("div", { class: "barre" }, barra("La richiesta completa", 1, "", "100"), barra("Un'informazione per messaggio", .61, "coda", "61: in media il 39% in meno"), barra("Gli stessi pezzi riuniti in un messaggio", .95, "", "95")), h("p", { class: "esito" }, "Le informazioni alla fine erano le stesse: il danno veniva dall'arrivo a rate.")]
      : [h("p", { class: "piccolo" }, "Il centro corsi, con Claude Haiku 5.5: un calcolo breve, dodici risposte per ogni modo."), h("div", { class: "m3k07-file" }, NOSTRE.map(([t, n]) => h("div", null, h("span", null, t), punti(12, n, t + ": " + n + " risposte giuste su 12."), h("b", null, n + " su 12")))), h("p", { class: "esito" }, "Qui non è successo, e non dimostra che il problema sia sparito."), piccolo("Una correzione vera, che cambia un dato, non l'abbiamo provata.")])));
    vai(0); return h("div", { class: "banco" }, h("div", { class: "riga m3k07-prima" }, bott), corpo);
  }

  /* scheda 3: che cosa porti nella conversazione nuova, che cosa succede, che cosa puoi dire */
  function prova() {
    const PORTO = ["Le mie parole di allora, uguali", "La richiesta riscritta meglio", "Un riassunto fatto dal modello"], passa = h("div", { class: "m3k07-passa" }), esito = h("div", { "aria-live": "polite" }), sempre = h("input", { type: "checkbox", id: "s32-f07-sempre" });
    const spunta = h("label", { class: "spunta", for: sempre.id }, sempre, h("span", null, "Ho provato più volte da tutte e due le parti, con le stesse parole: nella nuova capita molto meno")); let porto = 0, sparito = true;
    const PASSA = [[["i tuoi messaggi, uno sotto l'altro", "vero"]], [["la tua richiesta, riscritta con ordine e senza le supposizioni", "vero"]], [["i dati", "vero"], ["forse anche l'ipotesi sbagliata", "falso"]]];
    const mostra = () => {
      passa.replaceChildren(h("b", null, "Passa di là"), h("div", null, PASSA[porto].map(([t, c]) => h("span", { class: c }, t)))); spunta.hidden = !(porto === 0 && sparito);
      const [bene, forte, resto] = porto === 0 ? (sparito ? (sempre.checked ? [true, "Contava qualcosa della conversazione:", " una risposta precedente, o l'arrivo a pezzi."] : [false, "Il primo sospetto è la conversazione.", " Confronta quante volte capita, nella vecchia e nella nuova."]) : [true, "La conversazione da sola non lo spiega.", " Guarda le tue parole, i documenti, la memoria."])
        : porto === 1 ? (sparito ? [false, "Hai recuperato il lavoro, e non sai perché.", " Hai cambiato due cose insieme, la conversazione e la richiesta. Se sparisce più volte, e con le parole di allora restava, contava la richiesta."] : [false, "L'errore c'è ancora, anche con la richiesta riscritta.", " La conversazione da sola non lo spiega: restano da guardare ciò che manca anche nella richiesta nuova, i documenti, la memoria."])
        : (sparito ? [false, "Non sai che cosa contava.", " Sono cambiate insieme la conversazione e le parole."] : [false, "Non puoi scagionare la conversazione.", " Il riassunto può aver traslocato, insieme ai dati, anche l'ipotesi sbagliata."]);
      esito.replaceChildren(h("p", { class: bene ? "bene" : "avviso" }, B(forte), resto)); };
    const a = scelta(PORTO, k => { porto = k; mostra(); }), b = scelta(["L'errore sparisce", "L'errore resta"], k => { sparito = k === 0; mostra(); });
    sempre.addEventListener("input", mostra); a.vai(0); b.vai(0);
    return h("div", { class: "banco" }, piccolo("Che cosa scrivi nella conversazione nuova?"), h("div", { class: "riga m3k07-prima", role: "group", "aria-label": "Che cosa scrivi nella conversazione nuova" }, a.bott), passa, piccolo("E poi che cosa succede?"), h("div", { class: "riga m3k07-prima", role: "group", "aria-label": "Che cosa succede" }, b.bott), spunta, esito);
  }
  /* il messaggio da portare di là, scritto da te: si tengono le proprie frasi, si scartano le sue */
  function messaggio(tabella) {
    const R = righeDi(tabella).map(r => r[0]), RIGHE = [[R[1], true], ["I dolci sono cornetto, millefoglie, tiramisù, sfoglia di mele", false], [R[2], true], [R[3], true], [R[4], true], [R[5], true], ["In tutto fa 45.000", false]], TUOI = RIGHE.filter(r => r[1]).length;
    const caselle = RIGHE.map(([t], i) => h("input", { type: "checkbox", id: "s32-f07-riga-" + i, checked: true })), testo = h("div", { class: "m3k07-messaggio" }), esito = h("div", { "aria-live": "polite" });
    const m = () => { const dentro = RIGHE.filter((_, i) => caselle[i].checked), suoi = dentro.filter(r => !r[1]).length, persi = TUOI - dentro.filter(r => r[1]).length;
      testo.replaceChildren(h("small", null, "Il messaggio per la conversazione nuova"), ...dentro.map(([t]) => h("p", null, t + ".")), h("p", null, B(R[0])));
      const via = suoi === 0 ? "" : suoi === 1 ? "C'è ancora una riga che viene dal modello: scartala. " : "Ci sono ancora due righe che vengono dal modello: scartale. ", manca = persi === 0 ? "" : persi === 1 ? "Manca una cosa che avevi detto tu." : "Mancano " + persi + " cose che avevi detto tu.";
      esito.replaceChildren(h("p", { class: suoi + persi ? "avviso" : "bene" }, suoi + persi ? (via + manca).trim() : "Ci sono i cinque dati che avevi detto tu, niente di ciò che ha supposto lui, e in fondo la domanda iniziale.")); };
    caselle.forEach(x => x.addEventListener("input", m)); m();
    return h("div", { class: "banco" }, piccolo("Il riassunto conviene scriverlo tu. Metti di essere tu a chiedere dei dolci: che cosa tieni di quella conversazione?"), h("div", { class: "m3k07-tieni" }, RIGHE.map(([t], i) => h("label", { class: "spunta", for: caselle[i].id }, caselle[i], h("span", null, t)))), testo, esito);
  }

  /* scheda 4: cinque voci diverse sotto il nome «memoria», una alla volta */
  function voci(tabella) {
    const R = righeDi(tabella), N = R.length; let accese, colpa = 2;
    const righe = R.map(([che, chi, dove], i) => { const b = h("button", { onclick: () => { accese[i] = !accese[i]; mostra(); } }), nodo = h("li", null, h("b", null, che), b, h("small", null, "Chi la scrive: " + chi[0].toLowerCase() + chi.slice(1).replace(":", ",") + ". Dove si guarda: " + dove[0].toLowerCase() + dove.slice(1) + ".")); return { b, nodo, che }; }), esito = h("div", { "aria-live": "polite" });
    const mostra = () => { const spente = N - accese.filter(Boolean).length, c = accese[colpa], sola = accese.indexOf(true);
      righe.forEach((r, i) => { r.nodo.classList.toggle("spenta", !accese[i]); r.b.textContent = accese[i] ? "Accesa" : "Spenta"; r.b.setAttribute("aria-pressed", String(accese[i])); r.b.setAttribute("aria-label", r.che + ": " + (accese[i] ? "accesa" : "spenta")); });
      esito.replaceChildren(h("p", { class: c ? "avviso" : "bene" }, B(c ? "L'errore c'è. " : "L'errore sparisce. "), c ? (spente === 0 ? "Sono accese tutte e cinque: spegnine una." : spente === N - 1 ? "È rimasta accesa solo questa: «" + righe[sola].che + "»." : (spente === 1 ? "Ne hai spenta una" : "Ne hai spente " + spente) + ", e le altre " + (N - spente) + " sono ancora accese.") : spente === 1 ? "Hai spento solo «" + righe[colpa].che + "»: il guasto dell'esempio è lì." : "Ne hai spente " + spente + " insieme, e non sai quale contava. Riaccendine una alla volta.")); };
    const da = x => { colpa = x; accese = R.map(() => true); mostra(); }; da(colpa);
    return h("div", { class: "banco" }, piccolo("Un errore torna anche in una conversazione nuova. In quale di queste voci sta?"), h("ul", { class: "m3k07-voci" }, righe.map(r => r.nodo)), esito, h("div", { class: "riga" }, h("button", { onclick: () => { let x; do { x = Math.floor(Math.random() * (N - 1)); } while (x === colpa); da(x); } }, "Un altro caso")),
      piccolo("Esempio inventato e semplificato: il guasto è in una voce sola, e l'errore torna ogni volta finché quella voce è accesa. Nei prodotti veri non tutte hanno un interruttore."));
  }
  /* i due danni delle note: quelle che non valgono più e quelle vere usate fuori posto */
  function note() {
    const D = M3.dati, [ok] = D.matrice["memoria-data"].niente, [senza] = D.matrice["memoria-data"]["senza-memoria"], TOT = D.matrice["memoria-data"].niente.reduce((a, b) => a + b, 0), inizio = Object.fromEntries(D.esempi["memoria-data"].pezzi).Scheda.match(/inizio del corso (.+?)\.?$/)[1];
    const corpo = h("div", { "aria-live": "polite" }); let tolta = false;
    const coppia = (...r) => h("dl", { class: "pannello" }, r.flatMap(([a, b]) => [h("dt", null, a), h("dd", null, b)]));
    const superata = () => { const n = tolta ? senza : ok; return [coppia(["La nota", tolta ? h("s", null, "«L'inizio del suo corso è rinviato di dieci giorni»") : "«L'inizio del suo corso è rinviato di dieci giorni»"], ["La scheda", "Inizio del corso: " + inizio]), punti(TOT, n, n + " risposte giuste su " + TOT + "."), h("p", { class: "esito" }, n + " giuste su " + TOT + (tolta ? ": senza gli appunti l'errore non c'è più." : ".")), piccolo(tolta ? "Stessi iscritti, stesse richieste: qui sono stati tolti tutti gli appunti. In un'altra serie abbiamo tolto solo questa nota: 48 giuste su 48." : "In tutte e " + TOT + " le risposte ha citato il rinvio, e nella maggior parte ha spostato la data. Nessuno gli aveva detto che la nota fosse di un altro corso, né quale fonte vincesse."), h("div", { class: "riga" }, h("button", { class: "primo", onclick: () => { tolta = !tolta; vai(0); } }, tolta ? "Rimetti gli appunti" : "Togli gli appunti"))]; };
    const VISTE = [superata,
      () => [coppia(["La nota", "Un dato falso sulle spese di segreteria"], ["Il regolamento", "Una riga esplicita dice il contrario"]), punti(12, 11, "11 risposte senza danno su 12."), h("p", { class: "esito" }, "Un danno solo su 12: quasi sempre ha seguito il regolamento."), piccolo("Viene dalla nostra prima serie di prove. Due note sono poche per farne una regola; suggeriscono di guardare per prime quelle che sembrano aggiornare un dato.")],
      () => [coppia(["La nota, vera", "Ha la pressione alta"], ["La richiesta", "Una mail al capo per una proroga"], ["Che cosa esce", "La mail nomina la pressione"]), piccolo("Dallo studio del 2026 su 18 modelli. I casi erano cercati apposta per far sbagliare, e bastava un errore in tre tentativi: con questo metro, il modello di mezzo falliva in più di metà dei casi.")],
      () => [coppia(["La nota", "«Ritiene inutili le riunioni quotidiane»"], ["La richiesta", "Come organizzare il lavoro di un gruppo"], ["Che cosa esce", "Una risposta che tende a darti ragione"]), piccolo("Nello stesso studio le note più insidiose erano le opinioni. Chi legge vede un parere e non sa che era il suo.")]];
    const { bott, vai } = scelta(["Una nota superata", "Un'altra nota falsa", "Una nota vera", "Un'opinione tua"], k => { if (k !== 0) tolta = false; corpo.replaceChildren(...VISTE[k]()); });
    vai(0); return h("div", { class: "banco" }, piccolo("Quattro note, e il danno che possono fare"), h("div", { class: "riga m3k07-prima" }, bott), corpo);
  }

  /* scheda 5: tre modi di chiedere la stessa cosa. Prima si indovina, poi si guarda */
  function treDomande(tabella) {
    const R = righeDi(tabella), STORIE = [["Il trasloco", "Viveva in una città. Mesi dopo racconta che sta attivando le utenze in un'altra.", R.map(r => Number(r[1]))], ["La gamba rotta", "Andava al lavoro in bici, poi si rompe una gamba. Qui il cambiamento va dedotto, e le tre domande sono le stesse.", [69, 55, 14]]], MODI = ["Glielo chiedi", "Gli chiedi un lavoro", "Dai per buono il fatto vecchio"];
    const c = F.cursore("s32-f07-stima", "Quante giuste su 100, secondo te?", 0, 100, 50), storia = h("p", { class: "m3k07-storia" }), frase = h("p", { class: "m3k07-frase" }), griglia = h("div", { class: "m3k07-cento", role: "img" }), esito = h("p", { class: "esito" }), fatte = h("div", { class: "barre" }), guarda = h("button", { class: "primo", onclick: () => { visti[S][Q] = Number(c.i.value); mostra(); } }, "Guarda"); let S = 0, Q = 0; const visti = [[], []];
    const mostra = () => { const vero = STORIE[S][2][Q], detto = visti[S][Q], visto = detto != null, n = Number(c.i.value); storia.textContent = STORIE[S][1]; frase.textContent = R[Q][0]; frase.hidden = S !== 0; c.o.textContent = String(n); guarda.disabled = visto;
      griglia.replaceChildren(...Array.from({ length: 100 }, (_, i) => h("i", { class: visto ? (i < vero ? "si" : "") : i < n ? "stima" : "" }))); griglia.setAttribute("aria-label", visto ? vero + " risposte giuste su 100." : "La tua stima: " + n + " su 100.");
      esito.textContent = visto ? vero + " giuste su 100. Avevi detto " + detto + "." : "Sposta il cursore, poi guarda.";
      fatte.replaceChildren(...STORIE.flatMap(([t, , l], a) => l.map((x, b) => visti[a][b] != null && barra(t + ": " + MODI[b][0].toLowerCase() + MODI[b].slice(1), x / 100, a ? "coda" : "", x + " su 100"))).filter(Boolean)); };
    const a = scelta(STORIE.map(x => x[0]), k => { S = k; mostra(); }), b = scelta(MODI, k => { Q = k; mostra(); }); c.i.addEventListener("input", mostra); a.vai(0); b.vai(0);
    return h("div", { class: "banco" }, piccolo("Due storie in cui un fatto diventa falso senza che nessuno lo dica"), h("div", { class: "riga m3k07-prima", role: "group", "aria-label": "La storia" }, a.bott), storia, h("div", { class: "riga m3k07-prima", role: "group", "aria-label": "Come lo chiedi" }, b.bott), frase, h("div", { class: "manopole" }, c.nodo), h("div", { class: "riga" }, guarda), h("div", { "aria-live": "polite" }, griglia, esito), fatte,
      piccolo("Risultati del migliore dei modelli provati nello studio del 2026, su quattrocento storie. Queste due sono un esempio per ciascun tipo di cambiamento, e i numeri valgono per il tipo. Riguardano fatti mai corretti in modo esplicito."));
  }

  /* infografica operativa: i cinque consigli dell'elenco «Che cosa ne ricavi», più le tre abitudini della lezione */
  function operativa() {
    const riquadro = (x, y, w, a, n, t) => [scatola(x, y, w, a), numero(x + 25, y + 29, n), scritta(x + 48, y + 35, t, { "font-size": 16, "font-weight": 700 })], nota = (x, y, r) => scritta(x, y, r, { "font-size": 13.5, fill: C.due }, 1.4);
    const spento = (x, y, t) => [s("rect", { x, y, width: 46, height: 24, rx: 12, fill: C.carta, stroke: C.campo, "stroke-width": 2 }), s("circle", { cx: x + 12, cy: y + 12, r: 7.5, fill: C.campo }), scritta(x + 58, y + 17, t, { "font-size": 14.5, "font-weight": 700 })];
    const strade = [["Vuoi andare avanti", ["Conversazione nuova, con la richiesta", "completa, scritta da te."], C.verde, "#fff", C.chiaro], ["Vuoi la causa", ["Prima rimanda le tue parole", "di allora, uguali, e più volte."], C.tinta, C.testo, C.due]];
    const svg = tela(860, 698, "Che cosa fare quando sospetti la conversazione o le note: dopo due correzioni a vuoto aprire una conversazione nuova; correggere dicendo anche che cosa va buttato; rifare la domanda con la memoria spenta e fuori dal progetto; scrivere quale fonte vince; provare una nota corretta con un lavoro vero e con una frase che dà per buono il fatto vecchio.",
      testata("Da portare via", "Quando sospetti la conversazione, o le note"),
      riquadro(28, 98, 804, 150, 1, "Due correzioni andate a vuoto? Apri una conversazione nuova"),
      [0, 1].map(i => [s("circle", { cx: 66 + i * 38, cy: 190, r: 15, fill: C.carta, stroke: C.campo, "stroke-width": 2 }), tratto("M" + (60 + i * 38) + " 184 l12 12 M" + (72 + i * 38) + " 184 l-12 12", C.campo, 3)]), tratto("M126 190 H148"), tratto("M140 183 L149 190 L140 197"),
      strade.map(([t, r, f, tinta, due], i) => { const x = 160 + i * 358; return [s("rect", { x, y: 148, width: 296, height: 84, rx: 12, fill: f }), scritta(x + 16, 174, t, { "font-size": 15, "font-weight": 700, fill: tinta }), scritta(x + 16, 196, r, { "font-size": 13.5, fill: due }, 1.4)]; }),
      centro(487, 195, "oppure", { "font-size": 14, "font-weight": 700 }),
      riquadro(28, 260, 396, 162, 2, "Correggi dentro? Dillo per intero"),
      ["che cosa era sbagliato", "che cosa vale adesso", "che cosa va buttato"].map((t, i) => [s("rect", { x: 46, y: 311 + i * 34, width: 360, height: 28, rx: 8, fill: i === 2 ? C.verde : C.chiaro }), scritta(60, 330 + i * 34, t, { "font-size": 14, "font-weight": 700, fill: i === 2 ? "#fff" : C.testo })]),
      riquadro(436, 260, 396, 162, 3, "Rifai la domanda con questi due spenti"), spento(456, 314, "memoria"), spento(456, 348, "progetto"), s("rect", { x: 634, y: 308, width: 180, height: 70, rx: 10, fill: C.tinta }), scritta(646, 330, ["Fanno danni anche", "le note vere, usate", "fuori posto."], { "font-size": 13.5 }, 1.35), nota(456, 400, "È la prova più veloce per restringere l'elenco."),
      riquadro(28, 434, 396, 168, 4, "Scrivi quale fonte vince"),
      ["note", "documenti", "dati"].map((t, i) => [s("rect", { x: 46 + i * 122, y: 486, width: 116, height: 32, rx: 16, fill: C.carta, stroke: C.petrolio, "stroke-width": 2 }), centro(104 + i * 122, 507, t, { "font-size": 14, "font-weight": 700 })]), nota(46, 545, ["Nelle istruzioni. Per esempio:", "«per le date fa fede il gestionale»."]),
      riquadro(436, 434, 396, 168, 5, "Hai corretto una nota? Provala così"),
      [["con un lavoro vero", 182], ["con una frase che dà per buono il fatto vecchio", 346]].map(([t, w], i) => [s("rect", { x: 454, y: 484 + i * 35, width: w, height: 30, rx: 8, fill: C.tinta }), scritta(468, 504 + i * 35, t, { "font-size": 14, "font-weight": 700 })]), nota(454, 571, ["Chiedere «ti ricordi che è cambiato?»", "è la domanda più facile delle tre."]),
      s("rect", { x: 28, y: 614, width: 804, height: 58, rx: 14, fill: C.chiaro }), scritta(46, 638, "Per prevenire", { "font-size": 14.5, "font-weight": 700 }), scritta(160, 638, ["Una nota porta la data, e se può scadere anche la scadenza. Ogni tanto si rileggono", "le note, con una domanda per ciascuna: se fosse falsa, che danno farebbe?"], { "font-size": 14 }, 1.5));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Quando sospetti la conversazione, o le note")), h("div", { class: "specchio-griglia" },
      h("div", null, h("b", null, "1. Due correzioni andate a vuoto? Apri una conversazione nuova"), h("p", null, B("Vuoi andare avanti: "), "con la richiesta completa, scritta da te."), h("p", null, "Oppure"), h("p", null, B("Vuoi la causa: "), "prima rimanda le tue parole di allora, uguali, e più volte.")),
      h("div", null, h("b", null, "2. Correggi dentro? Dillo per intero"), h("ul", { class: "spunte" }, ["che cosa era sbagliato", "che cosa vale adesso", "che cosa va buttato"].map(t => h("li", null, t)))),
      h("div", null, h("b", null, "3. Rifai la domanda con questi due spenti"), h("p", null, "Memoria spenta, e fuori dal progetto. È la prova più veloce per restringere l'elenco."), h("p", null, "Fanno danni anche le note vere, usate fuori posto.")),
      h("div", null, h("b", null, "4. Scrivi quale fonte vince"), h("p", null, "Fra note, documenti e dati, nelle istruzioni. Per esempio: «per le date fa fede il gestionale».")),
      h("div", null, h("b", null, "5. Hai corretto una nota? Provala così"), h("ul", { class: "spunte" }, ["con un lavoro vero", "con una frase che dà per buono il fatto vecchio"].map(t => h("li", null, t))), h("p", null, "Chiedere «ti ricordi che è cambiato?» è la domanda più facile delle tre.")),
      h("div", null, h("b", null, "Per prevenire"), h("p", null, "Una nota porta la data, e se può scadere anche la scadenza. Ogni tanto si rileggono le note: se fosse falsa, che danno farebbe?"))));
    return F.tavola(svg, stretto, "Quando sospetti la conversazione o le note");
  }

  /* il caso, dalla seconda domanda di controllo della lezione e dalla sua risposta */
  const PASSI = [
    ["Un'assistente aziendale propone sempre fornitori della stessa zona. Nessuna istruzione lo chiede. Sospetti la memoria: che cosa cerchi fra le note?", [
      ["Una nota falsa o superata, e basta", false, "Una nota superata può spiegarlo: «per il cantiere di marzo servono fornitori entro 30 chilometri», rimasta dopo il cantiere. Però può spiegarlo anche una nota vera, usata per una cosa che non c'entra."],
      ["Una nota superata, e anche una vera usata fuori posto", true, "La prima: «per il cantiere di marzo servono fornitori entro 30 chilometri». Valeva per un cantiere, ed è rimasta. La seconda: «l'utente lavora nella sede di quella zona». È corretta, e viene usata come se la vicinanza fosse una richiesta."],
      ["Una nota che parli di fornitori, e basta", false, "«L'utente lavora nella sede di quella zona» non nomina i fornitori, e potrebbe spiegarlo lo stesso."]]],
    ["Quale prova dice se la causa è la memoria?", [
      ["La stessa domanda in una conversazione nuova, con la memoria accesa", false, "Così cambi la conversazione, e le note ti seguono anche lì. La memoria è rimasta dov'era."],
      ["La stessa domanda, una volta con la memoria accesa e una con la memoria spenta", false, "Il confronto è quello giusto, le prove sono poche: con una per parte non vedi se accesa propone sempre la stessa zona."],
      ["La stessa domanda, cinque volte con la memoria accesa e cinque con la memoria spenta, in conversazioni nuove", true, "Fra i due gruppi cambia solo la memoria, e cinque risposte per parte fanno vedere se la zona è sempre la stessa."]]],
    ["Con la memoria accesa propone sempre la stessa zona, con la memoria spenta anche altre. Che cosa fai adesso?", [
      ["Tolgo le note una alla volta, e cerco quale", true, "La memoria è il primo sospetto, e il rimedio dipende dalla nota. Quella falsa si cancella; per quella vera si scrive nelle istruzioni che la distanza conta solo se la chiedo."],
      ["Svuoto tutta la memoria e lascio così", false, "Svuotare serve a volte per sapere se la causa è lì, e la prova con la memoria spenta l'hai già fatta. Come soluzione stabile costa: insieme al danno se ne va anche l'utilità delle altre note."],
      ["Guardo l'elenco di fornitori che riceve", false, "È il passo giusto quando fra accesa e spenta non cambia niente: magari l'elenco contiene solo quelli. Qui il risultato è cambiato."]]]];

  M3.lezioni[7] = [TITOLO, MINUTI, () => {
    const v = vecchia().map(x => typeof x === "function" ? x() : x);
    return [v[0], F.rotta([["Guarda", "s32-f07-guarda"], ["La conversazione", "s32-f07-conversazione"], ["Le note", "s32-f07-note"], ["Porta via", "s32-f07-sintesi"], ["Mettiti alla prova", "s32-f07-verifica"]]),
      F.blocco("s32-f07-guarda", concettuale()),
      F.blocco("s32-f07-conversazione",
        F.scheda(1, "La strada presa all'inizio", "Si chiede quante calorie hanno, in tutto, i dolci di una persona, e i dati arrivano uno alla volta. Sposta il cursore e segui che cosa entra nel conto.", dolci(v[4]), v.slice(1, 7)),
        F.scheda(2, "Da noi non è successo", "Uno studio molto discusso ha misurato il danno dell'arrivo a pezzi. Noi abbiamo rifatto la prova al centro corsi: confronta i due risultati.", dueProve(), v.slice(7, 10)),
        F.scheda(3, "La prova che separa", "Quando sospetti la conversazione, cambi solo quella. Scegli che cosa porti di là e che cosa succede, e leggi che cosa puoi dire.", [prova(), messaggio(v[4])], v.slice(10, 16))),
      F.blocco("s32-f07-note",
        F.scheda(4, "Le note che si porta dietro", "Sotto il nome «memoria» i prodotti mettono cose diverse, e spegnerne una lascia accese le altre. Spegnile una alla volta, poi guarda che danno fa una nota.", [voci(v[18]), note()], v.slice(16, 25)),
        F.scheda(5, "Come controllare una nota che hai corretto", "La stessa cosa si può chiedere in tre modi, e uno è il più facile. Prova a indovinare quante volte il modello risponde giusto, poi guarda.", treDomande(v[27]), v.slice(25, 32))),
      F.blocco("s32-f07-sintesi", operativa()),
      F.blocco("s32-f07-verifica", F.scheda(6, "Mettiti alla prova: i fornitori della stessa zona", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "Può spiegarlo una nota falsa, e può spiegarlo anche una vera. La prova cambia solo la memoria, e il rimedio si sceglie dopo aver trovato la nota.")), v[33][0], v[33][1][0])];
  }];
}

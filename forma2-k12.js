"use strict";
/* Forma nuova della lezione «Una prova intera» (chiave 12 del modulo 2). Con ?vecchia nell'indirizzo resta la lezione di prima.
   Il testo completo è quello di valutare-f.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js.
   I numeri della prova sono quelli scritti nella lezione, riuniti qui sotto in PROVA; le forchette le calcola intervallo() di strumenti-prove.js. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { s, C, scritta, tela, numero, testata, scatola } = F, { B } = M1, [TITOLO, MINUTI, vecchia] = M2.lezioni[12];
  const freccia = (d, colore = C.verde, spessore = 3) => s("path", { d, fill: "none", stroke: colore, "stroke-width": spessore, "stroke-linecap": "round", "stroke-linejoin": "round" });
  const dito = (nodi, fare) => nodi.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => fare(i))));
  const RIGHE = 20, REQUISITO = 36, CASSETTO = 40, LAVORO = 24;
  /* passo della lezione, che cosa si fa, giornate riuscite, su quante, raccolta: l = lavoro, c = cassetto, i = cassetto misurato con il controllo incompleto */
  const PROVA = [[3, ["La prima", "versione"], 16, LAVORO, "l", "A fermarsi qui si sarebbe cambiato modello. Letti gli errori, in cinque giornate fallite su otto c'era un guasto incerto, e il criterio non diceva che cosa farne."],
    [4, ["Due frasi", "in più"], 18, LAVORO, "l", "Cinque giornate migliorate e tre peggiorate. In quattro delle sei ancora sbagliate c'è un messaggio in cui chi scrive cambia idea."],
    [4, ["Vale l'ultima", "cosa scritta"], 20, LAVORO, "l", "Con quella regola c'è anche una precisazione sulle scadenze che cadono oggi. A fermarsi qui, lo si sarebbe messo in uso."],
    [5, ["Si apre", "il cassetto"], 27, CASSETTO, "c", "Il requisito era " + REQUISITO + ", e non è raggiunto. A fermarsi qui si sarebbe rinunciato, o si sarebbero aggiunte altre dieci frasi."],
    [6, ["Una colonna", "calcolata"], 23, LAVORO, "l", "Un programma calcola se la scadenza è passata, e all'agente resta la lettura. Con la colonna è stata aggiunta anche una frase nelle istruzioni: non si sa quale delle due abbia contato di più. È di nuovo un numero sulle giornate di lavoro: non si racconta."],
    [6, ["Il secondo", "cassetto"], 40, CASSETTO, "i", "Requisito superato, per ciò che il controllo guardava. Un oggetto con il nome cambiato, una riga in più o una riga doppia li avrebbe promossi. A fermarsi qui si sarebbe acceso con un controllo che taceva sul gazebo."],
    [7, ["Il terzo, con", "il controllo", "corretto"], 39, CASSETTO, "c", "Il requisito tiene. L'errore è di un tipo mai visto: un gazebo prestato senza chiedere quale."]];
  const ALTRI = [[1, "Requisiti e controllo", ["Almeno " + REQUISITO + " giornate su " + CASSETTO + ", e nessuna riga persa", "o cambiata che il controllo non veda."], "Il risultato minimo si scrive prima. Poi si prova il controllo: la soluzione passa, il lavoro non fatto e una riga in meno no."],
    [2, "Le raccolte", LAVORO + " giornate di lavoro, " + CASSETTO + " nel cassetto.", "Un caso è una giornata intera. I singoli messaggi verrebbero dallo stesso registro, e sarebbero parenti."],
    [8, "Il controllo che resta acceso", "Ogni sera, senza conoscere la soluzione.", "Tre regole: gli stessi venti oggetti; righe cambiate più messaggi da chiarire fanno il numero dei messaggi; ogni riga cambiata ha un messaggio che nomina quell'oggetto."],
    [9, "La decisione", "Due mesi. Il registro di ieri si conserva.", "L'agente aggiorna il registro ogni sera. Se il controllo suona, il registro nuovo non entra in uso e lo guarda una persona."]];

  /* infografica concettuale: i nove passi, con il voto di ogni prova e la raccolta da cui viene. Ogni passo si tocca */
  function concettuale() {
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca un passo"), " per leggere che cosa è successo e, dove la lezione lo dice, che cosa si sarebbe deciso fermandosi lì.");
    const BASE = 432, ALTO = 210, LARGO = 114.8, X = i => 28 + LARGO * i + LARGO / 2, tinta = t => t === "l" ? C.celeste : t === "c" ? C.verde : "url(#m2k12-righe)";
    const barre = PROVA.map(([n, nome, ok, su, tipo], i) => { const x = X(i), a = ALTO * ok / su; return s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": "Passo " + n + ", " + nome.join(" ") + ": " + ok + " su " + su },
      s("rect", { x: x - 33, y: BASE - a, width: 66, height: a, rx: 6, fill: tinta(tipo) }), s("rect", { x: x - 55, y: 196, width: 110, height: 330, fill: "transparent" }), scritta(x, BASE - a - 9, ok + " su " + su, { "font-size": 15.5, "font-weight": 700, "text-anchor": "middle" }),
      numero(x, BASE + 24, n), scritta(x, BASE + 58, nome, { "font-size": 13.5, "text-anchor": "middle" }, 1.25)); });
    const altri = ALTRI.map(([n, t, r], i) => { const x = i % 2 ? 436 : 28, y = i < 2 ? 98 : 542; return s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": "Passo " + n + ", " + t }, scatola(x, y, 396, i < 2 ? 68 : 60), numero(x + 25, y + (i < 2 ? 34 : 30), n), scritta(x + 50, y + 25, t, { "font-size": 15, "font-weight": 700 }), scritta(x + 50, y + 43, r, { "font-size": 13, fill: C.due, class: "m2k12-n" }, 1.25)); });
    const linea = BASE - ALTO * REQUISITO / CASSETTO, tratto = (a, b) => s("line", { x1: X(a) - 50, y1: linea, x2: X(b) + 50, y2: linea, stroke: C.testo, "stroke-width": 2, "stroke-dasharray": "7 5" });
    const voci = [[28, C.celeste, "giornate di lavoro, lette per correggere"], [326, C.verde, "cassetto, mai visto"], [500, "url(#m2k12-righe)", "cassetto, con un controllo incompleto"]];
    const svg = tela(860, 692, "I nove passi della prova. Sulle giornate di lavoro l'agente riesce in 16, 18 e 20 su 24; nel cassetto in 27 su 40, sotto il requisito di 36. Con una colonna calcolata e una frase in più sale a 23 su 24, poi 40 su 40 con un controllo incompleto e 39 su 40 con il controllo corretto.",
      s("defs", null, s("pattern", { id: "m2k12-righe", width: 9, height: 9, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, s("rect", { width: 9, height: 9, fill: C.chiaro }), s("line", { x1: 0, y1: 0, x2: 0, y2: 9, stroke: C.verde, "stroke-width": 5 }))),
      testata("Una prova, dall'inizio alla fine", "Nove passi, e il voto a ogni passo"), altri,
      voci.map(([x, c, t]) => [s("rect", { x, y: 176, width: 16, height: 16, rx: 4, fill: c }), scritta(x + 23, 189, t, { "font-size": 13, fill: C.due })]),
      s("line", { x1: 28, y1: BASE, x2: 832, y2: BASE, stroke: C.campo, "stroke-width": 1.5 }), barre, tratto(3, 3), tratto(5, 6).cloneNode(true),
      scritta(X(3), linea - 8, "requisito: " + REQUISITO + " su " + CASSETTO, { "font-size": 13, "font-weight": 700, "text-anchor": "middle" }),
      s("rect", { x: 28, y: 614, width: 804, height: 54, rx: 14, fill: C.verde }), scritta(430, 647, "Senza il cassetto avremmo raccontato che l'agente era salito all'83%.", { "font-size": 16, "font-weight": 700, fill: "#fff", "text-anchor": "middle" }));
    /* ordine di lettura dei passi: 1 e 2, le sette prove, 8 e 9 */
    const inFila = l => [l[0], l[1], ...l.slice(4), l[2], l[3]], nodi = inFila([...altri, ...barre]), testi = inFila([...ALTRI.map(([n, t, , x]) => [n + ". " + t + ". ", x]), ...PROVA.map(([n, nome, ok, su, , x]) => [n + ". " + nome.join(" ") + ": " + ok + " su " + su + ". ", x])]);
    const passi = inFila([...ALTRI.map(([n, t, r]) => h("li", { class: "m2k12-passo", role: "button", tabindex: 0 }, h("span", { class: "num" }, String(n)), h("b", null, t), h("small", null, [].concat(r).join(" ")))),
      ...PROVA.map(([n, nome, ok, su, tipo]) => h("li", { class: "m2k12-passo", role: "button", tabindex: 0 }, h("span", { class: "num" }, String(n)), h("b", null, nome.join(" ")), h("em", null, ok + " su " + su), h("span", { class: "m2k12-barra" + (tipo === "l" ? "" : " chiede") }, h("i", { class: tipo, style: "width:" + 100 * ok / su + "%" }))))]);
    const scegli = i => { nodi.forEach((g, k) => g.classList.toggle("acceso", k === i)); passi.forEach((g, k) => g.classList.toggle("m2k12-scelta", k === i)); voce.replaceChildren(B(testi[i][0]), testi[i][1]); };
    dito(nodi, scegli); dito(passi, scegli);
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Una prova, dall'inizio alla fine"), h("b", null, "Nove passi, e il voto a ogni passo")), h("ol", { class: "m2k12-passi" }, passi),
      h("p", { class: "chiave" }, h("span", null, h("i", { class: "q m2k12-l" }), "giornate di lavoro"), h("span", null, h("i", { class: "q nuova" }), "cassetto"), h("span", null, h("i", { class: "q m2k12-i" }), "cassetto, controllo incompleto"), h("span", null, h("i", { class: "m2k12-tacca" }), "requisito, " + REQUISITO + " su " + CASSETTO)),
      h("p", { class: "m2k12-frase" }, "Senza il cassetto avremmo raccontato che l'agente era salito all'83%."));
    return F.tavola(svg, stretto, "Una prova in nove passi", voce);
  }

  /* scheda 1: il lavoro di una sera. I messaggi e gli esiti si leggono dalla tabella della lezione */
  function sera(tabella) {
    const SCELTE = ["La riga cambia", "Da chiarire", "Dipende dalla data"], GIUSTE = [0, 1, 1, 2], REGISTRO = ["il mixer è in prestito al Coro", "i gazebo sono due", "il proiettore piccolo è in prestito alla Scuola Verdi", "la riga del megafono ha una scadenza"];
    return h("div", { class: "banco m2k12-sera" }, [...tabella.querySelectorAll("tbody tr")].map((r, i) => { const [messaggio, esito] = [...r.children].map(c => c.textContent), sotto = h("div", { "aria-live": "polite" });
      const bott = SCELTE.map((t, k) => h("button", { "aria-pressed": "false", onclick: () => { bott.forEach((b, j) => b.setAttribute("aria-pressed", String(j === k))); const ok = k === GIUSTE[i]; sotto.replaceChildren(h("p", { class: ok ? "bene" : "avviso" }, B(ok ? "Sì: " : "No: "), esito.replace(/^ma /, "") + ".")); } }, t));
      return h("div", null, h("p", null, B(messaggio)), h("p", { class: "piccolo" }, "Nel registro: " + REGISTRO[i] + "."), h("div", { class: "riga", role: "group", "aria-label": messaggio }, bott), sotto); }));
  }

  /* scheda 2: che cosa c'è dentro gli errori, e che cosa si rompe correggendo */
  function correzioni() {
    const V = [["Prima versione", [[16, "si", "riuscita"], [8, "no", "sbagliata"]], [[5, "Un guasto incerto, messo fra i messaggi da chiarire", "Di chi è la colpa: del criterio, che non diceva che cosa farne."], [2, "Restituite solo le righe cambiate", "Di chi è la colpa: dell'agente, ed è l'errore che ferma tutto."], [2, "Sbagliata una proroga", "Di chi è la colpa: da capire."]], "Otto giornate sbagliate e nove errori: in una sono successe due cose."],
      ["Con due frasi in più", [[13, "si", "riuscita anche prima"], [5, "su", "migliorata"], [3, "giu", "peggiorata"], [3, "no", "ancora sbagliata"]], [[4, "Chi scrive cambia idea nello stesso messaggio", "Serve un'altra regola: vale l'ultima cosa che scrive."]], "Il totale sale di due. Caso per caso, cinque migliorate e tre peggiorate."],
      ["Con la regola sul cambio di idea", [[20, "si", "riuscita"], [4, "no", "sbagliata"]], [], "Con quella regola, e una precisazione sulle scadenze che cadono oggi, si arriva a 20 su " + LAVORO + "."]];
    const celle = h("div", { class: "m2k12-giorni", role: "img" }), chiave = h("p", { class: "chiave" }), conto = h("p", { class: "m2k12-conto" }), cause = h("ul", { class: "m2k12-cause" }), esito = h("p", { class: "esito" });
    const mostra = k => { const [, gruppi, errori, testo] = V[k], ok = gruppi.filter(([, c]) => c === "si" || c === "su").reduce((a, [n]) => a + n, 0); bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));
      celle.replaceChildren(...gruppi.flatMap(([n, c]) => Array.from({ length: n }, () => h("i", { class: c })))); celle.setAttribute("aria-label", gruppi.map(([n, , t]) => n + " " + t).join(", ") + "."); chiave.replaceChildren(...gruppi.map(([n, c, t]) => h("span", null, h("i", { class: "m2k12-q " + c }), t + ": " + n)));
      conto.replaceChildren(B(ok + " su " + LAVORO), " giornate riuscite"); cause.replaceChildren(...errori.map(([n, t, colpa]) => h("li", null, h("b", null, String(n)), h("span", null, t, h("small", null, colpa))))); esito.textContent = testo; };
    const bott = V.map(([t], i) => h("button", { onclick: () => mostra(i) }, t)); mostra(0);
    return h("div", { class: "banco" }, h("div", { class: "riga m2k12-prima" }, bott), h("div", { "aria-live": "polite" }, conto, celle, chiave, cause, esito), h("p", { class: "piccolo" }, "Un quadretto è una giornata. Sono raggruppate per esito, non in ordine di data."));
  }

  /* scheda 3: le due raccolte a confronto, e la data che si calcola */
  function confronto() {
    const V = [["Di partenza", 16, 25, "Primo cassetto, giornate mai viste", "Al requisito di " + REQUISITO + " ne mancano 11."], ["Dopo due correzioni", 20, 27, "Primo cassetto, giornate mai viste", "Sulle giornate di lavoro il guadagno è di quasi diciassette punti, nel cassetto di cinque. Al requisito ne mancano 9."], ["Con la colonna calcolata", 23, 40, "Secondo cassetto, altre giornate mai viste", "Il requisito è superato. Resta da sapere se il controllo guardava tutto: lo racconta la scheda dopo."]];
    const numeri = h("div", { class: "numeri" }), barre = h("div", { class: "barre m2k12-richiesto" }), esito = h("p", { class: "esito" });
    const mostra = k => { const [, l, c, quale, testo] = V[k]; bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k))); numeri.replaceChildren(h("div", null, h("b", null, l + " su " + LAVORO), h("span", null, "giornate di lavoro, lette per correggere")), h("div", { class: "m2k12-c" }, h("b", null, c + " su " + CASSETTO), h("span", null, quale))); barre.replaceChildren(fascia("Cassetto: " + c + " su " + CASSETTO, c, CASSETTO)); esito.textContent = testo; };
    const bott = V.map(([t], i) => h("button", { onclick: () => mostra(i) }, t)); mostra(1);
    return h("div", { class: "banco" }, h("div", { class: "riga m2k12-prima" }, bott), h("div", { "aria-live": "polite" }, numeri, barre, h("p", { class: "piccolo" }, "La banda è la forchetta del cassetto, il segno scuro il risultato, la tacca verde il requisito: " + REQUISITO + " su " + CASSETTO + "."), esito));
  }
  function scadenza() {
    const c = F.cursore("s31-f12-giorni", "Quando scade il prestito", -5, 7, -2), quadro = h("div", { class: "m2k12-catena" }), esito = h("p", { class: "esito" });
    const m = () => { const g = Number(c.i.value), n = Math.abs(g), quando = g === 0 ? "oggi" : g < 0 ? (n === 1 ? "ieri" : n + " giorni fa") : g === 1 ? "domani" : "fra " + n + " giorni", passata = g < 0; c.o.textContent = quando;
      quadro.replaceChildren(h("div", null, h("small", null, "Il messaggio"), h("b", null, "«Possiamo tenerlo un'altra settimana?»")), h("span", { class: "m2k12-poi", "aria-hidden": "true" }), h("div", { class: "calcolo" }, h("small", null, "La colonna, calcolata"), h("b", null, "scaduto: " + (passata ? "sì" : "no"))), h("span", { class: "m2k12-poi", "aria-hidden": "true" }), h("div", { class: passata ? "chiarire" : "cambia" }, h("small", null, "Che cosa deve succedere"), h("b", null, passata ? "È da chiarire" : "Sette giorni in più")));
      esito.textContent = passata ? "Nel primo cassetto, 7 dei 13 errori: proroga negata, come doveva, e messaggio non messo fra quelli da chiarire." : "Nel primo cassetto, 6 dei 13 errori: proroga rifiutata a chi era in tempo."; };
    c.i.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "La causa dei tredici errori: confrontare due date. Sposta la scadenza"), h("div", { class: "manopole" }, c.nodo), h("div", { "aria-live": "polite" }, quadro, esito), h("p", { class: "piccolo" }, "Le date sono d'esempio."));
  }

  /* scheda 4: si prova a ingannare il controllo */
  function inganno() {
    const SCONTATO = "Il primo controllo guardava lo stato, il nome di chi ha l'oggetto e la data. Il resto lo dava per scontato.";
    const V = [["La soluzione esatta", "", true, true, "Deve passare, e passa."], ["Il lavoro non fatto", "uguale", false, false, "Il registro è rimasto quello di partenza: lo bocciano tutti e due."], ["Una riga in meno", "meno", false, false, "Lo bocciano tutti e due. Dopo queste tre prove ci era sembrato abbastanza."],
      ["Un oggetto rinominato", "nome", true, false, SCONTATO], ["Una ventunesima riga", "piu", true, false, SCONTATO], ["Una riga doppia", "doppia", true, false, SCONTATO]];
    const registro = h("div", { class: "m2k12-registro", role: "img" }), giudizi = h("div", { class: "m2k12-giudizi" }), esito = h("p", { class: "esito" });
    const mostra = k => { const [nome, tipo, primo, dopo, testo] = V[k], giusto = k === 0; bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));
      const righe = Array.from({ length: RIGHE }, (_, i) => h("i", { class: tipo === "meno" && i === 13 ? "manca" : tipo === "nome" && i === 8 ? "storta" : tipo === "uguale" ? "ferma" : "" })); if (tipo === "piu" || tipo === "doppia") righe.push(h("i", { class: "storta" })); if (tipo === "doppia") righe[4].className = "storta";
      registro.replaceChildren(...righe); registro.setAttribute("aria-label", "Registro consegnato: " + nome.toLowerCase() + "."); const v = (t, passa) => h("div", { class: passa === giusto ? "bene" : "avviso" }, h("small", null, t), h("b", null, passa ? "Promosso" : "Bocciato"));
      giudizi.replaceChildren(v("Il primo controllo", primo), v("Il controllo corretto", dopo)); esito.textContent = testo; };
    const bott = V.map(([t], i) => h("button", { onclick: () => mostra(i) }, t)); mostra(3);
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Che registro gli consegni?"), h("div", { class: "riga" }, bott), h("div", { "aria-live": "polite" }, registro, giudizi, esito), h("p", { class: "piccolo" }, "In verde il giudizio giusto, in giallo quello sbagliato. Con il primo controllo il secondo cassetto dava 40 su " + CASSETTO + "; con quello corretto, su giornate nuove, 39 su " + CASSETTO + "."));
  }

  /* scheda 5: le tre regole della sera, senza la soluzione */
  function serale() {
    const REGOLE = ["Gli oggetti sono gli stessi venti", "Righe cambiate più messaggi da chiarire fanno il numero dei messaggi", "Ogni riga cambiata ha un messaggio che nomina quell'oggetto"];
    /* per ogni caso: la regola che suona (0, 1, 2) oppure nessuna (-1), e il testo quando la terza è spenta e quando è accesa */
    const V = [["Un gazebo prestato senza chiedere quale", 2, "Una riga in più fra le cambiate, un messaggio in meno fra i dubbi: la somma torna, e il controllo tace. Si scopre sabato, quando in due vengono a prenderlo.", "«Il gazebo» non nomina il gazebo verde: il controllo suona."],
      ["Un registro di tre righe", 0, "Mancano diciassette oggetti su venti."], ["Una proroga negata e non segnalata", 1, "Il messaggio non ha cambiato una riga e non sta fra quelli da chiarire: la somma non torna. Erano così 7 dei 13 errori del primo cassetto."],
      ["Una proroga rifiutata per sbaglio", -1, "Tace: il messaggio è fra quelli da chiarire, e la somma torna. Lì lo vede una persona, e costa un minuto. Erano così 6 dei 13 errori del primo cassetto."], ["Una giornata giusta", -1, "Tace, come deve.", "Tace, come deve: sulle trentanove giornate giuste del terzo cassetto non ha mai suonato per errore."]];
    const terza = h("input", { type: "checkbox", id: "s31-f12-terza" }), lista = h("ol", { class: "m2k12-regole" }), segnale = h("p"), esito = h("p", { class: "esito" }); let k = 0;
    const mostra = () => { const [, quale, spenta, accesa] = V[k], on = terza.checked, suona = quale >= 0 && (quale < 2 || on); bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));
      lista.replaceChildren(...REGOLE.map((t, i) => { const st = i === 2 && !on ? "spenta" : i === quale ? "suona" : suona && i > quale ? "già suonato" : "tace"; return h("li", { class: st === "suona" ? "suona" : st === "tace" ? "" : "ferma" }, h("span", null, t), h("b", null, st)); }));
      segnale.className = "m2k12-segnale" + (suona ? " suona" : ""); segnale.textContent = suona ? "Il controllo suona: il registro nuovo non entra in uso" : "Il controllo tace: il registro nuovo entra in uso"; esito.textContent = on && accesa ? accesa : spenta; };
    const bott = V.map(([t], i) => h("button", { onclick: () => { k = i; mostra(); } }, t)); terza.addEventListener("input", mostra); mostra();
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Che cosa è successo stasera?"), h("div", { class: "riga" }, bott), h("label", { class: "spunta", for: terza.id }, terza, h("span", null, "Accendi la terza regola, aggiunta dopo la revisione")), h("div", { "aria-live": "polite" }, lista, segnale, esito),
      h("p", { class: "piccolo" }, "Nei nostri messaggi gli oggetti sono scritti sempre come nel registro. Con persone vere la terza regola suonerebbe spesso a vuoto, e andrebbe misurata di nuovo."));
  }

  /* infografica operativa: cinque cose da fare per una prova intera */
  function operativa() {
    const riquadro = (x, y, w, a, n, t) => [scatola(x, y, w, a), numero(x + 25, y + 29, n), scritta(x + 48, y + 35, t, { "font-size": 16, "font-weight": 700 })], nota = (x, y, r) => scritta(x, y, r, { "font-size": 13.5, fill: C.due }, 1.4);
    const si = (x, y) => freccia("M" + (x - 8) + " " + y + " l6 7 l11 -14"), no = (x, y) => freccia("M" + (x - 6) + " " + (y - 6) + " l12 12 M" + (x + 6) + " " + (y - 6) + " l-12 12", C.due);
    const busta = (x, y, tinta) => [s("rect", { x, y, width: 36, height: 26, rx: 4, fill: tinta }), freccia("M" + (x + 4) + " " + (y + 5) + " L" + (x + 18) + " " + (y + 15) + " L" + (x + 32) + " " + (y + 5), "#fff", 2)];
    const TIPI = [["la", "soluzione"], ["il lavoro", "non fatto"], ["un pezzo", "in meno"], ["un pezzo", "in più"], ["due cose", "scambiate"]];
    const registro = (x, y, k) => { const righe = [0, 1, 2, 3, 4].map(i => [i, i === 1 || i === 3 ? C.verde : C.spenta]); if (k === 1) righe.forEach(r => { r[1] = C.spenta; }); if (k === 4) { righe[1][1] = C.petrolio; righe[3][1] = C.celeste; } return [s("rect", { x, y, width: 58, height: 70, rx: 8, fill: C.tenue, stroke: C.bordo }), righe.map(([i, c]) => k === 2 && i === 3 ? s("rect", { x: x + 8, y: y + 8 + i * 9.5, width: 42, height: 6, rx: 2, fill: "none", stroke: C.campo, "stroke-dasharray": "3 3" }) : s("rect", { x: x + 8, y: y + 8 + i * 9.5, width: 42, height: 6, rx: 2, fill: c })), k === 3 ? s("rect", { x: x + 8, y: y + 8 + 5 * 9.5, width: 42, height: 6, rx: 2, fill: C.petrolio }) : null]; };
    const colonna = (x, cambia) => Array.from({ length: 7 }, (_, i) => s("rect", { x, y: 386 + i * 13, width: 110, height: 9, rx: 3, fill: i === 2 ? cambia : C.spenta }));
    const svg = tela(860, 682, "Cinque cose da fare in una prova: contare il caso intero, provare il controllo prima di usarlo, confrontare anche ciò che doveva restare fermo, cercare la causa comune degli errori, raccontare anche il tentativo fallito.",
      testata("Da portare via", "Una prova intera: che cosa non saltare"),
      riquadro(28, 98, 396, 228, 1, "Conta il caso intero"),
      s("rect", { x: 46, y: 150, width: 218, height: 90, rx: 14, fill: C.chiaro, stroke: C.verde, "stroke-width": 2 }), [0, 1, 2, 3].map(i => busta(62 + i * 48, 166, C.verde)), scritta(155, 224, "una giornata, un caso", { "font-size": 14.5, "font-weight": 700, "text-anchor": "middle" }), si(286, 196),
      s("rect", { x: 309, y: 150, width: 80, height: 90, rx: 14, fill: "none", stroke: C.campo, "stroke-width": 1.5, "stroke-dasharray": "5 5" }), busta(331, 166, C.campo), scritta(349, 214, ["un", "messaggio"], { "font-size": 13, "text-anchor": "middle", fill: C.due }, 1.25), no(405, 196),
      nota(46, 268, ["La giornata, la pratica, la persona:", "non il singolo messaggio."]),
      riquadro(436, 98, 396, 228, 2, "Prova il controllo prima di usarlo"),
      TIPI.map((t, i) => { const x = 452 + i * 75; return [registro(x, 146, i), i ? no(x + 29, 230) : si(x + 28, 230), scritta(x + 29, 253, t, { "font-size": 13, "text-anchor": "middle" }, 1.2)]; }), nota(454, 293, ["La prima deve passare, le altre no.", "Poi chiedi a qualcun altro di ingannarlo."]),
      s("g", { transform: "translate(0 16)" }, riquadro(28, 322, 396, 216, 3, "Guarda anche ciò che doveva stare fermo"),
      scritta(101, 378, "ieri", { "font-size": 13, "text-anchor": "middle", fill: C.due }), scritta(277, 378, "oggi", { "font-size": 13, "text-anchor": "middle", fill: C.due }), colonna(46, C.celeste), colonna(222, C.verde),
      Array.from({ length: 7 }, (_, i) => i === 2 ? freccia("M166 416.500 H208 M202 411 L209 416.500 L202 422", C.verde, 2.5) : s("path", { d: "M176 " + (388 + i * 13) + " H200 M176 " + (393 + i * 13) + " H200", stroke: C.campo, "stroke-width": 1.8 })), scritta(342, 421, "doveva", { "font-size": 13, "font-weight": 700 }), scritta(342, 455, ["queste", "no"], { "font-size": 13, fill: C.due }, 1.25),
      nota(46, 503, ["Conserva la versione di ieri e le risposte intere:", "se il controllo era sbagliato, si può ricontrollare."]),
      riquadro(436, 322, 396, 216, 4, "Gli errori hanno una causa comune?"),
      [[470, 388], [492, 410], [462, 424], [488, 446], [466, 466]].map(([x, y]) => [s("line", { x1: x, y1: y, x2: 560, y2: 428, stroke: C.spenta, "stroke-width": 2.5 }), s("circle", { cx: x, cy: y, r: 8, fill: C.campo })]), s("circle", { cx: 570, cy: 428, r: 40, fill: C.tinta, stroke: C.petrolio, "stroke-width": 2 }), scritta(570, 425, ["la", "causa"], { "font-size": 14, "font-weight": 700, "text-anchor": "middle" }, 1.2),
      F.versoDestra(618, 428, 648), ["un calcolo", "un elenco", "un modulo più chiaro"].map((t, i) => [s("rect", { x: 658, y: 376 + i * 37, width: 160, height: 30, rx: 15, fill: C.chiaro, stroke: C.verde, "stroke-width": 1.5 }), scritta(738, 396 + i * 37, t, { "font-size": 14, "font-weight": 700, "text-anchor": "middle" })]),
      nota(454, 510, "Chiediti se quel pezzo può farlo uno di questi tre."),
      riquadro(28, 550, 804, 92, 5, "Racconta anche il tentativo fallito"), nota(76, 618, "È l'informazione più utile per chi rifarà il lavoro dopo di te."),
      [["27 su 40", false], ["39 su 40", true]].map(([t, pieno], i) => [s("rect", { x: 550 + i * 142, y: 576, width: 110, height: 42, rx: 10, fill: pieno ? C.verde : C.carta, stroke: pieno ? "none" : C.campo, "stroke-width": 2, "stroke-dasharray": pieno ? null : "6 5" }), scritta(605 + i * 142, 602, t, { "font-size": 15, "font-weight": 700, "text-anchor": "middle", fill: pieno ? "#fff" : C.testo })]), F.versoDestra(665, 597, 687)));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Una prova intera: che cosa non saltare")), h("div", { class: "specchio-griglia" },
      h("div", null, h("b", null, "1. Conta il caso intero"), h("p", null, "La giornata, la pratica, la persona: non il singolo messaggio.")),
      h("div", null, h("b", null, "2. Prova il controllo prima di usarlo"), h("ul", { class: "m2k12-prove" }, TIPI.map((t, i) => h("li", { class: i ? "no" : "si" }, t.join(" ")))), h("p", null, "La prima deve passare, le altre no. Poi chiedi a qualcun altro di ingannarlo.")),
      h("div", null, h("b", null, "3. Guarda anche ciò che doveva stare fermo"), h("p", null, "Conserva la versione di ieri e le risposte intere: se il controllo era sbagliato, si può ricontrollare.")),
      h("div", null, h("b", null, "4. Gli errori hanno una causa comune?"), h("ul", { class: "chip" }, ["un calcolo", "un elenco", "un modulo più chiaro"].map(t => h("li", null, t))), h("p", null, "Chiediti se quel pezzo può farlo uno di questi tre.")),
      h("div", null, h("b", null, "5. Racconta anche il tentativo fallito"), h("p", null, "È l'informazione più utile per chi rifarà il lavoro dopo di te."))));
    return F.tavola(svg, stretto, "Una prova intera");
  }

  /* il caso, dalla prima domanda di controllo della lezione e dalla sua risposta */
  const PASSI = [
    ["Dopo il 27 su 40 un collega propone: «Aggiungiamo la colonna, rifacciamo le stesse quaranta giornate, e se arriviamo a 36 lo adottiamo». Che cosa gli rispondi?", [
      ["Va bene: il requisito resta 36, non lo abbiamo abbassato", false, "Il requisito è quello di prima, le giornate anche: le abbiamo lette, e la correzione è stata scelta guardando proprio quegli errori."],
      ["La colonna è una buona idea, ma quelle giornate non possono più dire se basta", true, "Sappiamo che i tredici errori riguardano le proroghe, e la colonna nasce da lì."],
      ["No: la colonna non serve, meglio qualche frase in più nelle istruzioni", false, "Le frasi avrebbero potuto aiutare. Confrontare due date però è un calcolo, e un programma lo fa senza sbagliare."]]],
    ["Il collega rifà lo stesso le quaranta giornate, con la colonna, e ne riescono 38. Che cosa avete dimostrato?", [
      ["Di aver sistemato gli errori che conoscevate", true, "È utile saperlo, e non basta per adottarlo. Un errore che lì non è capitato resta da scoprire."],
      ["Che il requisito è superato: 38 è più di 36", false, "Il requisito parlava di giornate mai viste. Queste le avete lette, e la correzione è stata scelta su di loro."],
      ["Niente: quelle giornate ormai sono da buttare", false, "Servono ancora, come casi di lavoro insieme alle altre ventiquattro, per vedere che la colonna non rompa altro."]]],
    ["Per adottarlo, che cosa preparate?", [
      ["Le stesse quaranta giornate, ripetute tre volte", false, "Le ripetizioni dicono se il risultato è stabile. Non aggiungono casi: sono sempre quaranta."],
      ["Una prova sola su tutte le sessantaquattro giornate che avete", false, "Le ventiquattro e le quaranta sono già state lette per correggere. Metterle insieme non le rende nuove."],
      ["Quaranta giornate nuove", true, "Il costo è di prepararle. Quello di sbagliare è di scoprire in uso un errore che il cassetto avrebbe mostrato."]]]];

  M2.lezioni[12] = [TITOLO, MINUTI, () => {
    const v = vecchia().map(x => typeof x === "function" ? x() : x);
    return [v[0], F.rotta([["Guarda", "s31-f12-guarda"], ["Correggi", "s31-f12-lavoro"], ["Controlla", "s31-f12-controllo"], ["Porta via", "s31-f12-sintesi"], ["Mettiti alla prova", "s31-f12-verifica"]]),
      F.blocco("s31-f12-guarda", concettuale()),
      F.blocco("s31-f12-lavoro",
        F.scheda(1, "Il lavoro di una sera", "L'agente legge i messaggi e aggiorna un registro di venti righe. Fallo tu con quattro messaggi: la giornata è riuscita solo se tutte le righe e l'elenco dei messaggi da chiarire sono esatti.", sera(v[3]), v.slice(1, 14)),
        F.scheda(2, "Gli errori si leggono", "«Sbaglia una volta su tre» invita a cambiare modello. Guarda che cosa c'è dentro quel numero, poi che cosa migliora e che cosa si rompe correggendo.", correzioni(), v.slice(14, 22)),
        F.scheda(3, "Il cassetto, e una strada diversa", "Le correzioni avevano senso, e nel cassetto il guadagno si riduce a cinque punti. Confronta le tre versioni, poi guarda la causa degli errori rimasti.", [confronto(), scadenza()], v.slice(22, 33))),
      F.blocco("s31-f12-controllo",
        F.scheda(4, "Chi controlla il controllo", "Quaranta su quaranta era vero per ciò che il controllo guardava. Fai come il revisore: consegna un registro sbagliato, e guarda se lo boccia.", inganno(), v.slice(33, 38)),
        F.scheda(5, "Il controllo di ogni sera", "La prova si fa una volta, il lavoro ogni sera, e di sera la soluzione non c'è. Scegli un caso, e guarda quale regola suona.", serale(), v.slice(38, 49))),
      F.blocco("s31-f12-sintesi", operativa()),
      F.blocco("s31-f12-verifica", F.scheda(6, "Mettiti alla prova: le stesse quaranta giornate", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "Le giornate già lette servono a correggere. Per adottarlo ne servono altre, mai viste.")), v[50][0], v[50][1][1])];
  }];
}

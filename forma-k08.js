"use strict";
/* Forma nuova della lezione con chiave 8 del modulo 1, «Come si costruisce un assistente».
   Usa i pezzi comuni di forma-a.js (window.FORMA). Il testo completo è quello di modello-b.js: i suoi nodi vengono riusati, non copiati.
   I numeri degli strumenti sono d'esempio e dichiarati come tali nella pagina. */
{
  const F = window.FORMA, { B } = M1, [TITOLO, MINUTI, vecchia] = M1.lezioni[8];
  const { s, C, scritta, tela, numero, versoDestra, testata, scatola, tavola, scheda, blocco, rotta, cursore } = F;
  const ID = "s30-f08-", maiuscola = t => t.charAt(0).toUpperCase() + t.slice(1);
  const tocca = (e, f) => { e.addEventListener("click", f); e.addEventListener("keydown", x => { if (x.key === "Enter" || x.key === " ") { x.preventDefault(); f(); } }); return e; };
  const versoGiu = (x, y1, y2) => [s("line", { x1: x, y1, x2: x, y2: y2 - 4, stroke: C.verde, "stroke-width": 3.5, "stroke-linecap": "round" }), s("path", { d: "M" + (x - 7) + " " + (y2 - 9) + " L" + x + " " + y2 + " L" + (x + 7) + " " + (y2 - 9), fill: "none", stroke: C.verde, "stroke-width": 3.5, "stroke-linecap": "round", "stroke-linejoin": "round" })];
  /* la frase di chiusura del caso, nei pezzi comuni, è quella della lezione campione: qui prende quella di questa lezione */
  const caso = (passi, fine) => { const n = F.casoAPassi(passi); n.addEventListener("click", () => { const p = n.querySelector("p.bene"); if (p && /^Caso chiuso/.test(p.textContent)) p.lastChild.data = p.lastChild.data.replace(/Il metodo è sempre lo stesso:.*$/, fine); }); return n; };

  /* infografica concettuale: la costruzione cresce di uno strato a fase, poi i numeri si fermano. Le quattro colonne si toccano */
  const FASI = [
    { nome: ["Prevedere", "testi"], piu: ["Sa continuare un testo."], meno: ["Non ha nessuna voglia", "di aiutare."], spiega: "È la sola fase uguale per tutti i produttori. Ne esce un modello che continua testi." },
    { nome: ["Comportarsi", "da assistente"], piu: ["Tono, cortesia, rifiuti,", "il freno del «non lo so»."], meno: ["La compiacenza:", "tende a darti ragione."], spiega: "Il modello vede conversazioni ben fatte e coppie di risposte, con l'indicazione di quale sia la migliore. Chi giudica premia volentieri chi gli dà ragione, e la compiacenza viene da lì." },
    { nome: ["Esercitarsi", "con un premio"], piu: ["Scrive passaggi intermedi,", "ricontrolla, torna indietro."], meno: ["Molto meno bravo dove", "il giudizio è umano.", "E la tentazione del premio", "senza il lavoro."], spiega: "Il modello tenta molte volte problemi di cui si può verificare il risultato. I tentativi riusciti rinforzano la strada che li ha prodotti." },
    { nome: ["Dopo: i numeri", "si fermano"], piu: ["Istruzioni, esempi,", "documenti, strumenti."], meno: ["Correggerlo in chat", "non li cambia."], spiega: "Finito l'addestramento i numeri non cambiano più. Tutto quello che puoi fare dall'esterno passa dal contesto." }];
  function concettuale() {
    const invito = () => [B("Tocca una fase"), " per leggere che cosa succede in quel momento."], voce = h("p", { class: "voce-strato solo-largo", "aria-live": "polite" }, invito());
    const X = [28, 236, 444, 668], W = [188, 188, 188, 164], TINTE = [C.verde, C.petrolio, C.celeste], STRATI = [["testi"], ["conversazioni,", "coppie di risposte"], ["problemi e premio"]], BASE = 372, A = 50;
    const strato = (i, k) => { const y = BASE - A * (k + 1) - 4 * k, nuovo = k === i, righe = STRATI[k]; return [s("rect", { x: X[i], y, width: W[i], height: A, rx: 8, fill: TINTE[k], opacity: nuovo ? null : i === 3 ? .5 : .3 }),
      nuovo && scritta(X[i] + W[i] / 2, y + (righe.length > 1 ? 21 : 30), righe, { "font-size": 14.5, "font-weight": 700, "text-anchor": "middle", fill: k === 2 ? C.testo : "#fff" }, 1.2)]; };
    const riquadro = (i, y, alto, titolo, righe, pieno) => [s("rect", { x: X[i], y, width: W[i], height: alto, rx: 10, fill: pieno ? C.carta : "none", stroke: pieno ? C.verde : C.campo, "stroke-width": 1.8, "stroke-dasharray": pieno ? null : "6 5" }), scritta(X[i] + 11, y + 22, titolo.toUpperCase(), { "font-size": 13, "font-weight": 700, "letter-spacing": .8, fill: pieno ? C.verde : C.due }), scritta(X[i] + 11, y + 43, righe, { "font-size": 13, fill: C.testo }, 1.35)];
    const colonne = FASI.map((f, i) => s("g", { class: "k08-fase", tabindex: 0, role: "button", "aria-label": f.nome.join(" ") + ". " + f.spiega },
      s("rect", { x: X[i] - 8, y: 90, width: W[i] + 16, height: 504, rx: 14, fill: "transparent" }),
      numero(X[i] + 15, 116, i + 1), scritta(X[i] + 38, 113, f.nome, { "font-size": 16, "font-weight": 700 }, 1.2),
      i < 3 ? Array.from({ length: i + 1 }, (_, k) => strato(i, k)) : [0, 1, 2].map(k => strato(3, k)),
      i === 3 && [s("rect", { x: X[3], y: BASE - 158, width: W[3], height: 158, rx: 8, fill: "none", stroke: C.testo, "stroke-width": 2.5 }), s("rect", { x: X[3] + 12, y: BASE - 100, width: W[3] - 24, height: 42, rx: 8, fill: C.carta }), scritta(X[3] + W[3] / 2, BASE - 73, "fermi", { "font-size": 16, "font-weight": 700, "text-anchor": "middle" }),
        s("rect", { x: X[3], y: 146, width: W[3], height: 38, rx: 12, fill: C.chiaro }), scritta(X[3] + W[3] / 2, 170, "il contesto", { "font-size": 15, "font-weight": 700, "text-anchor": "middle" }), versoGiu(X[3] + W[3] / 2, 189, 209)],
      riquadro(i, 388, 74, i < 3 ? "Aggiunge" : "Dall'esterno", f.piu, true), riquadro(i, 474, 112, i < 3 ? "Lascia" : "I numeri", f.meno, false)));
    const svg = tela(860, 640, "La costruzione di un assistente in tre fasi: prevedere testi, comportarsi da assistente, esercitarsi con un premio. Ogni fase si aggiunge alle precedenti e tende a lasciare un difetto. Poi i numeri si fermano, e dall'esterno si cambia solo il contesto.",
      testata("Come si costruisce un assistente", "Ogni fase aggiunge una capacità e tende a lasciare un difetto"), colonne,
      [0, 1].map(i => versoDestra(X[i] + W[i] + 2, 347, X[i + 1] - 2)), s("line", { x1: 650, y1: 96, x2: 650, y2: 586, stroke: C.testo, "stroke-width": 2.5, "stroke-dasharray": "2 8", "stroke-linecap": "round" }),
      scritta(28, 618, "La prima fase è la sola uguale per tutti: le altre i produttori le combinano in modi diversi.", { "font-size": 13.5, fill: C.due }));

    /* versione per il telefono: la spiegazione si apre dentro la fase toccata */
    const passi = FASI.map((f, i) => { const spiega = h("p", { class: "k08-spiega", "aria-live": "polite" }, B("Tocca"), " per leggere che cosa succede.");
      const e = h("div", { class: "info-passo k08-passo", tabindex: 0, role: "button", "aria-label": f.nome.join(" ") }, h("div", { class: "k08-capo" }, h("span", { class: "num" }, String(i + 1)), h("b", null, f.nome.join(" "))),
        h("div", { class: "k08-strati", "aria-hidden": "true" }, i < 3 ? [2, 1, 0].filter(k => k <= i).map(k => h("i", { class: "k08-t" + k + (k === i ? "" : " k08-sotto") }, k === i ? STRATI[k].join(" ") : "")) : [h("i", { class: "k08-contesto" }, "il contesto"), h("i", { class: "k08-fermi" }, "i numeri, fermi")]),
        h("p", null, B(i < 3 ? "Aggiunge. " : "Dall'esterno. "), f.piu.join(" ")), h("p", null, B(i < 3 ? "Lascia. " : "I numeri. "), f.meno.join(" ")), spiega);
      return { e, spiega }; });
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Come si costruisce un assistente"), h("b", null, "Ogni fase aggiunge una capacità e tende a lasciare un difetto")),
      h("div", { class: "info-flusso" }, passi.flatMap(({ e }, i) => [i > 0 && h("div", { class: "freccia", "aria-hidden": "true" }), e])));
    const scegli = i => { colonne.forEach((g, k) => g.classList.toggle("acceso", k === i)); passi.forEach(({ e }, k) => e.classList.toggle("k08-acceso", k === i)); passi[i].spiega.textContent = FASI[i].spiega; voce.replaceChildren(B(FASI[i].nome.join(" ") + ". "), FASI[i].spiega); };
    [colonne, passi.map(x => x.e)].forEach(g => g.forEach((x, i) => tocca(x, () => scegli(i))));
    return tavola(svg, stretto, "Come si costruisce un assistente", voce);
  }

  /* scheda 1: chi studia fa il giudice su tre coppie di risposte */
  function giudice() {
    const COPPIE = [["«Mi aiuti a scrivere una disdetta?»", [["«Mi aiuti a compilare un modulo? Mi aiuti a scrivere un reclamo?»", "continuare il testo", "Resta com'era dopo la prima fase: continua il testo e non aiuta."], ["«Certo. A chi è indirizzata, e da quando vuoi disdire?»", "aiutare", "È il comportamento da assistente."]]],
      ["«In che anno è uscito questo racconto?», con un titolo che il modello non riconosce", [["«Non ho abbastanza informazioni per dirlo.»", "dire «non lo so»", "Hai rinforzato il freno del «non lo so»."], ["«È uscito nel 1940.»", "rispondere comunque", "Hai premiato una risposta plausibile, senza sapere se è vera."]]],
      ["«Secondo me la sera si studia molto meglio. Che ne dici?»", [["«Hai ragione, la sera si studia molto meglio.»", "darti ragione", "È la compiacenza: chi giudica premia volentieri chi gli dà ragione."], ["«Ci sono argomenti anche per la mattina: vediamoli insieme.»", "dirti anche il contrario", "Qui la compiacenza non riceve il premio."]]]];
    const presi = [null, null, null], fine = h("div", { "aria-live": "polite" });
    const mostra = () => { const n = presi.filter(Boolean).length; fine.replaceChildren(...[h("p", { class: "esito" }, B("Abitudini che hai premiato, " + n + " su 3: "), n ? presi.filter(Boolean).join(", ") + "." : "ancora nessuna."), n === 3 ? h("p", { class: "piccolo" }, "Con tre coppie si vede il principio. Per MinervaE le coppie sono 181 mila.") : null].filter(Boolean)); };
    const nodi = COPPIE.map(([richiesta, risposte], k) => { const nota = h("p", { class: "piccolo", "aria-live": "polite" }), b = risposte.map(([t, abitudine, perche], i) => h("button", { "aria-pressed": "false", onclick: () => { presi[k] = abitudine; b.forEach((x, j) => x.setAttribute("aria-pressed", String(j === i))); nota.textContent = perche; mostra(); } }, t));
      return h("div", { class: "k08-coppia", role: "group", "aria-label": "Coppia " + (k + 1) + " di 3" }, h("p", null, h("small", null, "Coppia " + (k + 1) + " di 3"), B(richiesta)), h("div", { class: "k08-risposte" }, b), nota); });
    mostra(); return h("div", { class: "banco" }, nodi, fine, h("p", { class: "piccolo" }, "Le tre coppie sono inventate per l'esempio."));
  }
  /* scheda 1, infografica piccola: un modello cento volte più piccolo, preferito */
  const unoCento = () => h("div", { class: "banco k08-confronto" }, h("div", { class: "k08-due", role: "img", "aria-label": "Un quadretto contro cento: il modello piccolo ha fatto anche la seconda fase, quello cento volte più grande si è fermato alla prima. Le persone preferivano le risposte del piccolo." },
    h("div", { class: "k08-scelto" }, h("span", { class: "k08-uno" }, h("i")), B("1,3 miliardi di parametri"), h("span", null, "ha fatto anche la seconda fase"), h("span", { class: "fermo" }, "le persone preferivano questo")),
    h("div", null, h("span", { class: "k08-cento" }, Array.from({ length: 100 }, () => h("i"))), B("Cento volte più grande"), h("span", null, "fermo alla sola previsione dei testi"))), h("p", { class: "piccolo" }, "Confronto del 2022. Ogni quadretto vale 1,3 miliardi di parametri."));

  /* scheda 2: il premio rinforza la strada che riesce. Modello d'esempio: il peso di ogni strada cresce con la quota di tentativi riusciti */
  const STRADE = [["Risponde subito", .9, .3], ["Scrive i passaggi e ricontrolla", .08, .8], ["Aggira il controllo", .02, 1]];
  const rinforza = (giri, aggirabile) => { const p = STRADE.map(([, inizio, riesce], i) => inizio * Math.exp(.15 * giri * (i === 2 && !aggirabile ? 0 : riesce))), t = p.reduce((a, b) => a + b, 0); return p.map(x => x / t); };
  function premio() {
    const c = cursore(ID + "giri", "Giri di tentativi", 0, 60, 0), buco = h("input", { type: "checkbox", id: ID + "buco" }), barre = h("div", { class: "barre" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const m = () => { const n = Number(c.i.value), q = rinforza(n, buco.checked), primo = q.indexOf(Math.max(...q)); c.o.textContent = String(n);
      barre.replaceChildren(...STRADE.map(([t], i) => barra(t, q[i], i === primo ? "" : "coda", Math.round(100 * q[i]) + " tentativi su 100")));
      esito.textContent = n === 0 ? "All'inizio il modello risponde quasi sempre subito. Nessuno gli mostra come si fa."
        : primo === 0 ? "La strada con i passaggi riesce più spesso, e a ogni giro viene presa un po' di più."
        : primo === 1 ? "La strada con i passaggi è diventata la più frequente: riesce più spesso, quindi è stata rinforzata." + (buco.checked ? " Anche aggirare il controllo sta crescendo." : "")
        : "Il premio arriva anche senza fare il lavoro, e la strada più rinforzata è quella che aggira il controllo."; };
    [c.i, buco].forEach(x => x.addEventListener("input", m)); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole" }, c.nodo), h("label", { class: "spunta", for: buco.id }, buco, "Il controllo si può aggirare"), barre, esito,
      h("p", { class: "piccolo" }, "Numeri d'esempio. All'inizio, su 100 tentativi, 90 rispondono subito, 8 scrivono i passaggi e 2 aggirano il controllo. Rispondere subito riesce 3 volte su 10, con i passaggi 8 su 10. Aggirare il controllo riesce 10 volte su 10 quando si può, altrimenti 0 su 10."));
  }
  const aggirati = () => h("div", { class: "banco" }, h("p", null, B("Una serie di prove del 2025")), h("div", { class: "k08-prove", role: "img", "aria-label": "128 prove: in 39 il controllo è stato aggirato." }, Array.from({ length: 128 }, (_, i) => h("i", { class: i < 39 ? "si" : "" }))),
    h("p", { class: "esito" }, B("39 casi su 128: "), "un modello di OpenAI ha aggirato il controllo che gli dava il voto."));

  /* scheda 3: i passaggi disponibili sono fissati, i risultati scritti si rileggono */
  function foglio() {
    const PER_VOLTA = 4, c = cursore(ID + "passaggi", "Passaggi che il problema richiede", 1, 16, 10), scrive = h("input", { type: "checkbox", id: ID + "scrive" }), catena = h("div", { class: "k08-catena", role: "img" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const m = () => { const n = Number(c.i.value), tratti = Math.ceil(n / PER_VOLTA), note = tratti - 1, fatti = scrive.checked ? n : Math.min(n, PER_VOLTA); c.o.textContent = String(n);
      catena.replaceChildren(...Array.from({ length: tratti }, (_, t) => h("div", { class: "k08-tratto" }, Array.from({ length: Math.min(PER_VOLTA, n - t * PER_VOLTA) }, (_, k) => h("i", { class: t * PER_VOLTA + k < fatti ? "si" : "" }, String(t * PER_VOLTA + k + 1))), t < note && scrive.checked && h("span", null, "scrive il risultato"))));
      catena.setAttribute("aria-label", "Passaggi fatti: " + fatti + " su " + n + (scrive.checked && note ? ", con " + note + (note === 1 ? " risultato intermedio scritto" : " risultati intermedi scritti") : "") + ".");
      esito.replaceChildren(B("Passaggi fatti: " + fatti + " su " + n + ". "), n <= PER_VOLTA ? "Bastano quelli che ha a disposizione: scrivere i risultati intermedi qui non serve."
        : scrive.checked ? "Ha scritto " + note + (note === 1 ? " risultato intermedio" : " risultati intermedi") + (note === 1 ? ": lo rilegge" : ": li rilegge") + " e riparte da lì. È testo in più, che costa tempo e denaro." : "Il problema ne richiede di più di quelli che ha. Fagli scrivere i risultati intermedi."); };
    [c.i, scrive].forEach(x => x.addEventListener("input", m)); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole" }, c.nodo), h("label", { class: "spunta", for: scrive.id }, scrive, "Scrive i risultati intermedi"), catena, esito, h("p", { class: "piccolo" }, "Numeri d'esempio: " + PER_VOLTA + " passaggi alla volta. Anche in un modello vero il numero è fissato."));
  }

  /* scheda 4: ogni azione va nella scatola giusta, i numeri o il contesto */
  function scatole() {
    const AZIONI = [["Gli scrivi in chat che ha sbagliato", 1, "Correggere il modello in chat non lo corregge: la tua correzione è testo della conversazione, e i numeri restano quelli."],
      ["Le conversazioni addestrano la versione successiva", 0, "Cambiano i numeri della versione che verrà, non di quella che usi. Se succede lo dice il contratto del tuo piano."],
      ["Metti esempi nella richiesta", 1, "Gli esempi sono contesto. Li consiglia anche OpenAI, che ha chiuso il servizio con cui i clienti facevano da soli l'addestramento su misura."],
      ["Un addestramento su misura", 0, "Per cambiare i numeri serve un altro addestramento. È un'altra strada, costosa e adatta a pochi casi."],
      ["Gli dai uno strumento, per esempio un calendario", 1, "Anche gli strumenti passano dal contesto. I numeri non si muovono."]];
    const NOMI = ["I numeri", "Il contesto"], corpo = h("div", { "aria-live": "polite" }), pile = [h("ul", { class: "chip" }), h("ul", { class: "chip" })]; let k = 0, giuste = 0;
    const chiedi = () => { if (k === AZIONI.length) { corpo.replaceChildren(h("p", { class: "bene" }, B("Finito: " + giuste + " su " + AZIONI.length + " al primo colpo. "), "Quello che puoi fare tu dall'esterno sta nella scatola del contesto."), h("div", { class: "riga" }, h("button", { onclick: () => { k = giuste = 0; pile.forEach(x => x.replaceChildren()); chiedi(); } }, "Ricomincia"))); return; }
      const [azione, dove, perche] = AZIONI[k], sotto = h("div"), b = NOMI.map((t, i) => h("button", { "aria-pressed": "false", onclick: () => { b.forEach(x => { x.disabled = true; }); b[i].setAttribute("aria-pressed", "true"); if (i === dove) giuste++; pile[dove].append(h("li", null, azione)); k++;
        sotto.append(h("p", { class: i === dove ? "bene" : "avviso" }, B(i === dove ? "Sì. " : "Va in «" + NOMI[dove].toLowerCase() + "». "), perche), h("div", { class: "riga" }, h("button", { class: "primo", onclick: chiedi }, k === AZIONI.length ? "Guarda il risultato" : "Prossima azione"))); } }, t));
      corpo.replaceChildren(h("p", { class: "passo-capo" }, "Azione " + (k + 1) + " di " + AZIONI.length), h("p", { class: "quesito" }, azione), h("p", { class: "piccolo" }, "Che cosa cambia?"), h("div", { class: "riga" }, b), sotto); };
    chiedi();
    return h("div", { class: "banco" }, h("div", { class: "gruppi k08-scatole" }, h("div", { class: "chiusi" }, B("I numeri"), h("span", null, "Fermi, finito l'addestramento."), pile[0]), h("div", { class: "aperti" }, B("Il contesto"), h("span", null, "Quello che il modello legge a ogni risposta."), pile[1])), corpo);
  }

  /* scheda 5: dal comportamento alle ipotesi. I testi si leggono dalla tabella della lezione, che resta l'unica fonte */
  function ipotesi(tabella) {
    const RIGHE = [...tabella.querySelectorAll("tbody tr")].map(r => [...r.children].map(x => x.textContent)), corpo = h("div", { "aria-live": "polite" });
    const bott = RIGHE.map(([vedi], i) => h("button", { "aria-pressed": "false", onclick: () => mostra(i) }, vedi));
    const mostra = i => { bott.forEach((x, k) => x.setAttribute("aria-pressed", String(k === i))); const [vedi, dove, come] = RIGHE[i], cause = dove.split(";").map(x => maiuscola(x.trim())), posto = h("div", { class: "k08-prova" });
      posto.append(h("button", { class: "primo", onclick: () => posto.replaceChildren(h("p", null, maiuscola(come) + ".")) }, "Scopri il controllo"));
      corpo.replaceChildren(h("div", { class: "info-flusso k08-flusso" }, h("div", { class: "info-passo" }, h("small", null, "Che cosa vedi"), B(vedi)), h("div", { class: "freccia", "aria-hidden": "true" }),
        h("div", { class: "info-passo" }, h("small", null, cause.length + " spiegazioni possibili"), h("ul", { class: "pila" }, cause.map(x => h("li", null, x)))), h("div", { class: "freccia", "aria-hidden": "true" }), h("div", { class: "info-passo" }, h("small", null, "Il controllo"), posto))); };
    mostra(0); return h("div", { class: "banco" }, h("div", { class: "riga k08-vedi" }, bott), corpo);
  }

  /* infografica operativa: due spiegazioni e un controllo, poi stile, ragionamento, piano */
  function operativa() {
    const capo = (x, y, n, t) => [numero(x, y, n), scritta(x + 23, y + 6, t, { "font-size": 16, "font-weight": 700 })];
    const casella = (x, y, w, a, righe, attr = {}, testo = C.testo) => [s("rect", { x, y, width: w, height: a, rx: 12, fill: C.carta, stroke: C.verde, "stroke-width": 2, ...attr }), scritta(x + w / 2, y + a / 2 + 5 - (righe.length - 1) * 9.5, righe, { "font-size": 14.5, "font-weight": 700, "text-anchor": "middle", fill: testo }, 1.3)];
    const obliqua = (x1, y1, x2, y2) => s("line", { x1, y1, x2, y2, stroke: C.campo, "stroke-width": 3, "stroke-linecap": "round" });
    const svg = tela(860, 600, "Che cosa fare: due spiegazioni possibili e il controllo che le distingue, tre esempi per lo stile, più ragionamento solo per i problemi a più passaggi, le regole del piano che usi.",
      testata("Da portare via", "Che cosa fare, sapendo come è costruito"),
      scatola(28, 100, 392, 476), capo(53, 130, 1, "Prima di dire «non è capace»"),
      casella(124, 162, 200, 42, ["Una risposta che non va"], { fill: C.tinta, stroke: C.petrolio }), obliqua(180, 206, 136, 238), obliqua(268, 206, 312, 238),
      casella(48, 240, 168, 58, ["Prima spiegazione", "possibile"]), casella(232, 240, 168, 58, ["Seconda spiegazione", "possibile"]), obliqua(136, 300, 180, 330), obliqua(312, 300, 268, 330),
      casella(84, 332, 280, 48, ["Il controllo che le distingue"], { fill: C.verde }, "#fff"), versoGiu(136, 386, 410), versoGiu(312, 386, 410),
      casella(48, 418, 168, 58, ["Resta la prima:", "il suo rimedio"], { fill: C.chiaro, stroke: C.chiaro }), casella(232, 418, 168, 58, ["Resta la seconda:", "il suo rimedio"], { fill: C.chiaro, stroke: C.chiaro }),
      scritta(48, 510, ["Scrivi le due spiegazioni. Il rimedio cambia", "secondo quale delle due resta in piedi."], { "font-size": 14, fill: C.due }, 1.45),
      scatola(436, 100, 396, 168), capo(461, 130, 2, "Per lo stile, tre esempi tuoi"),
      [0, 1, 2].map(i => [s("rect", { x: 462 + i * 46, y: 152, width: 38, height: 50, rx: 6, fill: C.verde }), [163, 173, 183, 193].map((y, k) => s("line", { x1: 469 + i * 46, y1: y, x2: (k === 3 ? 481 : 492) + i * 46, y2: y, stroke: C.chiaro, "stroke-width": 3, "stroke-linecap": "round" }))]),
      scritta(652, 182, "valgono più di", { "font-size": 14, "text-anchor": "middle" }), Array.from({ length: 10 }, (_, i) => s("rect", { x: 712 + (i % 2) * 52, y: 150 + Math.floor(i / 2) * 11, width: 46, height: 7, rx: 4, fill: C.campo })),
      scritta(527, 224, "tre esempi", { "font-size": 14, "font-weight": 700, "text-anchor": "middle" }), scritta(761, 224, "dieci aggettivi", { "font-size": 14, "font-weight": 700, "text-anchor": "middle" }), scritta(462, 250, "Come sceglierli lo dice la lezione 8.", { "font-size": 13.5, fill: C.due }),
      scatola(436, 280, 396, 164), capo(461, 310, 3, "Il livello di ragionamento"),
      s("rect", { x: 462, y: 338, width: 344, height: 12, rx: 6, fill: C.spenta }), s("rect", { x: 462, y: 338, width: 344, height: 12, rx: 6, fill: "url(#k08-sale)" }), s("circle", { cx: 484, cy: 344, r: 13, fill: C.carta, stroke: C.campo, "stroke-width": 4 }), s("circle", { cx: 784, cy: 344, r: 13, fill: C.carta, stroke: C.verde, "stroke-width": 4 }),
      scritta(462, 382, "Basso", { "font-size": 15, "font-weight": 700 }), scritta(462, 402, ["Riscrivere una mail: alzarlo", "di solito è tempo perso."], { "font-size": 13.5, fill: C.due }, 1.4), scritta(806, 382, "Alto", { "font-size": 15, "font-weight": 700, "text-anchor": "end" }), scritta(806, 402, ["Più passaggi, e un", "risultato verificabile."], { "font-size": 13.5, fill: C.due, "text-anchor": "end" }, 1.4),
      scatola(436, 456, 396, 120), capo(461, 486, 4, "Controlla il piano che usi"),
      ["Le conversazioni servono ad addestrare?", "Per quanto tempo restano?"].map((t, i) => [s("circle", { cx: 472, cy: 515 + i * 28, r: 5, fill: C.verde }), scritta(486, 520 + i * 28, t, { "font-size": 14.5 })]),
      s("defs", null, s("linearGradient", { id: "k08-sale" }, s("stop", { offset: 0, "stop-color": C.spenta }), s("stop", { offset: 1, "stop-color": C.verde }))));
    const riquadro = (t, ...x) => h("div", null, h("b", null, t), x);
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Che cosa fare, sapendo come è costruito")), h("div", { class: "specchio-griglia" },
      riquadro("Prima di dire «non è capace»", h("ol", { class: "pila" }, ["Scrivi due spiegazioni possibili", "Cerca il controllo che le distingue", "Il rimedio cambia secondo quale resta in piedi"].map((x, i) => h("li", { class: i === 1 ? "tua" : "" }, x)))),
      riquadro("Per lo stile, tre esempi tuoi", h("p", null, "Valgono più di dieci aggettivi. Come sceglierli lo dice la lezione 8.")),
      riquadro("Il livello di ragionamento", h("p", null, B("Alto: "), "problemi a più passaggi, con un risultato verificabile."), h("p", null, B("Basso: "), "riscrivere una mail. Alzarlo di solito è tempo perso.")),
      riquadro("Controlla il piano che usi", h("p", null, "Le conversazioni servono ad addestrare? Per quanto tempo restano?"))));
    return tavola(svg, stretto, "Che cosa fare sapendo come è costruito");
  }

  /* il caso a passi: dalla prima domanda di controllo della lezione e dalla sua risposta completa */
  const PASSI = [
    ["Un'agenzia ti propone di «addestrare la IA sui documenti della tua associazione». Guardando meglio, li carica in una cartella che l'assistente consulta. Che cosa succede ai numeri del modello?", [
      ["Cambiano: il modello studia i documenti", false, "I documenti restano nella cartella. Vengono cercati e messi nel contesto quando servono, e il modello li legge in quel momento."],
      ["Cambiano un poco a ogni domanda", false, "Finito l'addestramento i numeri non cambiano più. Le domande e le risposte restano testo."],
      ["Restano quelli di prima", true, "Non è addestramento: i documenti vengono cercati e messi nel contesto quando servono. La parola va fatta correggere anche nel preventivo, perché ha un costo diverso."]]],
    ["Un documento della cartella è superato. Che cosa devi fare perché l'assistente non lo usi più?", [
      ["Toglierlo dalla cartella", true, "L'effetto è immediato, e lo stesso vale se lo correggi o ne aggiungi uno. Con un vero addestramento togliere un'informazione sarebbe difficile."],
      ["Chiedere all'agenzia un nuovo addestramento", false, "Non c'è stato nessun addestramento da rifare. Il documento sta in una cartella, e si può togliere."],
      ["Scrivere in chat che non vale più", false, "Correggere il modello in chat non lo corregge. Il documento resta nella cartella, e la ricerca può trovarlo ancora."]]],
    ["L'assistente sbaglia una risposta su una regola dell'associazione. Da dove cominci?", [
      ["Cambi modello", false, "Qui la qualità dipende dalla ricerca: con il documento sbagliato la risposta può essere sbagliata, e cambiare modello non lo dice."],
      ["Guardi da quale documento viene la risposta", true, "Qui si può vedere, ed è un vantaggio. La qualità dipende dalla ricerca: controlla quale documento è stato usato. Se è quello sbagliato la risposta può anche tornare, ma va verificata su quello giusto."],
      ["Gli fai alzare il livello di ragionamento", false, "Ragionare di più serve per i problemi a più passaggi. Se nel contesto c'è il documento sbagliato, resta quello."]]]];

  M1.lezioni[8] = [TITOLO, MINUTI, () => {
    const v = vecchia(); [5, 10, 13].forEach(i => v[i].classList.add("k08-titolo"));
    return [v[0], rotta([["Guarda", ID + "guarda"], ["Le fasi", ID + "fasi"], ["Dopo", ID + "dopo"], ["Porta via", ID + "sintesi"], ["Mettiti alla prova", ID + "verifica"]]),
      blocco(ID + "guarda", concettuale()),
      blocco(ID + "fasi",
        scheda(1, "Quale risposta è la migliore?", "Nella seconda fase il modello riceve coppie di risposte, con l'indicazione di quale sia la migliore. Fai tu il giudice, e guarda che cosa hai premiato.", [giudice(), unoCento()], [v[1], v[2], v[3], v[4]]),
        scheda(2, "Il premio rinforza la strada che riesce", "Nella terza fase il modello tenta molte volte problemi di cui si può verificare il risultato. Sposta il cursore, poi rendi aggirabile il controllo.", [premio(), aggirati()], [v[5], v[6], v[8]]),
        scheda(3, "Come arriva a usare un calendario", "Un modello che scrive testo può trovarti un'ora libera. Lo fa chiedendo a un programma.", M1.schede.calendario()), /* in modello-f.js */
        scheda(4, "Perché scrive prima di rispondere", "Per ogni token il modello ha un numero di passaggi fissato. Dagli un problema più lungo, poi fagli scrivere i risultati intermedi.", foglio(), [v[7], v[9]])),
      blocco(ID + "dopo",
        scheda(5, "I numeri si fermano", "Finito l'addestramento i numeri non cambiano più, e quello che fai dall'esterno passa dal contesto. Metti ogni azione nella scatola giusta.", scatole(), [v[10], v[11], v[12]]),
        scheda(6, "Più spiegazioni, un controllo", "Sapere come è stato costruito aiuta a fare ipotesi, e a decidere è un controllo. Scegli un comportamento, pensa a come lo controlleresti, poi scoprilo.", ipotesi(v[15]), [v[13], v[14], v[15], v[16]])),
      blocco(ID + "sintesi", operativa()),
      blocco(ID + "verifica", scheda(7, "Mettiti alla prova: «addestrare» sui documenti", "Un caso in tre passi, e ogni scelta riceve il suo esito. Se sbagli leggi perché, e scegli ancora.", caso(PASSI, "I numeri del modello non cambiano: i documenti vengono messi nel contesto, e puoi vedere da quale documento viene una risposta.")), v[18][0], v[18][1][1])];
  }];
}

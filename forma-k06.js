"use strict";
/* Bozza, non caricata da index.html: forma nuova della lezione «Strato dopo strato» (chiave 6).
   Il testo completo è quello di modello-c.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js (window.FORMA).
   I numeri della lente e delle lingue vengono da dati/dentro-qwen.json e dati/misure-modello.json; quelli dello strumento sui passaggi sono d'esempio, e la pagina lo dice. */
{
  const F = window.FORMA, { B } = M1, { s, C, scritta, numero, versoDestra, scatola } = F, [TITOLO, MINUTI, vecchia] = M1.lezioni[6];
  const STRATI = 28, centro = (x, y, righe, attr, passo) => scritta(x, y, righe, { "text-anchor": "middle", ...attr }, passo);
  const chiudi = (passi, frase) => { const n = F.casoAPassi(passi); /* casoAPassi chiude con una frase scritta per la lezione 1: qui si mette quella di questo caso */
    n.addEventListener("click", () => { const p = n.querySelector(".bene"); if (p?.textContent.startsWith("Caso chiuso.")) p.lastChild.textContent = p.lastChild.textContent.replace(/ Il metodo è sempre lo stesso.*$/, " " + frase); }); return n; };

  /* il foglio: la parola di partenza in alto, poi una riga per ogni strato già passato */
  const TAPPE = [0, 5, 10, 23, 28], TINTE = [C.campo, C.celeste, C.petrolio, C.verde], tinta = strato => TINTE[TAPPE.findIndex(t => strato <= t) - 1];
  const righe = (x, y, w, quante, passo, dopo = 0) => [s("rect", { x, y, width: w * .55, height: 7, rx: 3, fill: C.testo }), Array.from({ length: quante }, (_, i) => s("rect", { x, y: y + 13 + (i + dopo) * passo, width: w * [.92, .7, 1, .8, .6][i % 5], height: Math.min(3.2, passo * .68), rx: 1.4, fill: tinta(i + 1) || C.verde }))];
  const NOMI = ["All'ingresso", ...TAPPE.slice(1).map(t => "Dopo " + t + " strati")];
  const LETTURE = [["«è»", "", ["la parola", "appena arrivata"]], ["«otope»", "41%", ["un frammento", "senza senso"]], ["«Cities»", "38%", ["luoghi", "e città"]], ["«Paris»", "99,95%", ["la risposta,", "in inglese"]], ["«una»", "14%", ["parole italiane", "per continuare"]]];
  const SPIEGA = ["Qui si legge «è», la parola appena arrivata. Nessuno strato ha ancora aggiunto la sua nota.",
    "In cima c'è «otope», un frammento senza senso. Il modello sta lavorando: ciò che scrive non è ancora in una forma che questa lente sa leggere.",
    "Emergono luoghi e città. Il foglio ha dieci note in più, e la parola di partenza c'è ancora.",
    "In cima c'è «Paris», in inglese, al 99,95%. È la lettura di una lente su un foglio non finito, non la sicurezza del modello.",
    "L'inglese è sparito dalla cima e compaiono parole italiane che possono continuare la frase: «una» con il 14%, l'inizio di «Parigi» con il 12%, «la» con il 12%."];

  /* infografica concettuale: il foglio attraversa gli strati, e ciò che il modello scrive torna all'ingresso. Le cinque altezze si toccano */
  function concettuale() {
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca un foglio"), " per leggere che cosa si vede a quel punto.");
    const attiva = (elementi, evento, dici) => elementi.forEach((g, i) => { const scegli = () => { elementi.forEach((x, k) => x.classList.toggle("acceso", k === i)); dici(g, i); }; evento.forEach(e => g.addEventListener(e, scegli)); });
    const cx = i => 123 + i * 159.5, L = 104;
    const fogli = TAPPE.map((t, i) => s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": NOMI[i] },
      s("rect", { x: cx(i) - L / 2, y: 166, width: L, height: 158, rx: 8, fill: C.carta, stroke: C.campo, "stroke-width": 1.5 }), righe(cx(i) - L / 2 + 12, 178, L - 24, t, 4.5),
      s("rect", { x: cx(i) - 71, y: 408, width: 142, height: 104, rx: 12, fill: i === 3 ? C.tinta : i === 4 ? C.chiaro : C.carta, stroke: C.bordo, "stroke-width": 1.5 }),
      centro(cx(i), 347, NOMI[i], { "font-size": 14.5 }),
      centro(cx(i), 436, LETTURE[i][0], { "font-size": 17, "font-weight": 700 }), LETTURE[i][1] && centro(cx(i), 457, LETTURE[i][1], { "font-size": 14.5, fill: C.petrolio, "font-weight": 700 }),
      centro(cx(i), LETTURE[i][1] ? 479 : 466, LETTURE[i][2], { "font-size": 13, fill: C.due }), s("rect", { x: cx(i) - 71, y: 160, width: 142, height: 352, fill: "transparent" })));
    attiva(fogli, ["click", "mouseenter", "focus"], (_, i) => voce.replaceChildren(B(NOMI[i] + ". "), SPIEGA[i]));
    const inMezzo = TAPPE.slice(1).map((t, i) => { const n = t - TAPPE[i], x = (cx(i) + cx(i + 1)) / 2; return [Array.from({ length: n }, (_, k) => s("rect", { x: x - 16, y: 176 + k * 6.4, width: 32, height: 4.4, rx: 2, fill: TINTE[i] })), versoDestra(x - 19, 280, x + 19), centro(x, 304, "+" + n, { "font-size": 14.5, "font-weight": 700 })]; });
    const linea = { fill: "none", stroke: C.verde, "stroke-width": 3.5, "stroke-linecap": "round", "stroke-linejoin": "round" };
    const svg = F.tela(860, 664, "Il foglio attraversa 28 strati e ogni strato aggiunge una nota senza togliere le precedenti. A ogni altezza la lente legge una parola diversa: «è» all'ingresso, un frammento dopo 5 strati, «Cities» dopo 10, «Paris» dopo 23, parole italiane dopo 28. Ciò che il modello scrive diventa testo e torna all'ingresso.",
      F.testata("Strato dopo strato", "Il foglio che passa di mano, e che cosa ci si legge"), scritta(28, 101, "La frase è «La capitale della Francia è…», il modello ha 28 strati.", { "font-size": 14.5, fill: C.due }),
      numero(67, 137, 1), scritta(90, 143, "Ogni strato aggiunge una nota, e quelle di prima restano", { "font-size": 17, "font-weight": 700 }), inMezzo,
      numero(67, 382, 2), scritta(90, 388, "Se si fermasse lì, in cima alla classifica ci sarebbe", { "font-size": 17, "font-weight": 700 }), fogli,
      s("path", { d: "M" + cx(4) + " 520 V540 Q" + cx(4) + " 556 " + (cx(4) - 16) + " 556 H46 Q30 556 30 540 V261 Q30 245 46 245 H62", ...linea }), s("path", { d: "M56 238 L65 245 L56 252", ...linea }),
      s("rect", { x: 300, y: 537, width: 260, height: 38, rx: 19, fill: C.verde }), centro(430, 561, "ciò che scrive diventa testo", { "font-size": 15, "font-weight": 700, fill: "#fff" }),
      numero(67, 604, 3), scritta(90, 610, "Un risultato intermedio scritto fa ripartire il giro", { "font-size": 17, "font-weight": 700 }),
      scritta(90, 634, "Per ogni token il numero di strati è fissato: il giro dopo riparte da lì, con tutti gli strati di nuovo a disposizione.", { "font-size": 13.5, fill: C.due }));
    const voci = TAPPE.map((t, i) => h("li", { tabindex: 0, role: "button" }, s("svg", { viewBox: "0 0 54 78", width: 54, height: 78, "aria-hidden": "true" }, s("rect", { x: 1, y: 1, width: 52, height: 76, rx: 5, fill: C.carta, stroke: C.campo }), s("g", { transform: "translate(7 7) scale(.5 .47)" }, righe(0, 0, 80, t, 4.5))),
      h("span", null, h("b", null, NOMI[i]), h("span", null, LETTURE[i][0] + (LETTURE[i][1] && " · " + LETTURE[i][1])), h("small", null, LETTURE[i][2].join(" ")))));
    const dice = h("p", { class: "k06-dice", "aria-live": "polite" }); attiva(voci, ["click", "focus"], (li, i) => { dice.textContent = SPIEGA[i]; li.append(dice); }); /* sul telefono la spiegazione si apre dentro la riga toccata */
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Strato dopo strato"), h("b", null, "Il foglio che passa di mano, e che cosa ci si legge"), h("span", { class: "piccolo" }, "La frase è «La capitale della Francia è…», il modello ha 28 strati.")),
      h("div", { class: "info-flusso" }, h("div", { class: "info-passo" }, h("span", { class: "num" }, "1"), h("b", null, "Ogni strato aggiunge una nota, e quelle di prima restano"), h("p", { class: "piccolo" }, "Accanto a ogni foglio, la parola che sarebbe in cima alla classifica se il modello si fermasse lì. Tocca un foglio per saperne di più."), h("ol", { class: "pila k06-pila" }, voci)),
        h("div", { class: "freccia", "aria-hidden": "true" }), h("div", { class: "info-passo" }, h("span", { class: "num" }, "2"), h("b", null, "Ciò che scrive diventa testo"), h("p", { class: "piccolo" }, "Per ogni token il numero di strati è fissato. Se scrive un risultato intermedio, il giro dopo riparte da lì, con tutti gli strati di nuovo a disposizione."))));
    return F.tavola(svg, stretto, "Strato dopo strato", h("div", { class: "solo-largo" }, voce));
  }

  /* scheda 1: aggiungere contro riscrivere */
  function dueFogli() {
    const c = F.cursore("s30-f06-passaggi", "Passaggi fatti", 0, 40, 12), a = h("div", { class: "k06-foglio" }), r = h("div", { class: "k06-foglio" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const foglio = (n, somma) => s("svg", { viewBox: "0 0 160 206", role: "img", "aria-label": somma ? "Foglio con la parola di partenza e " + n + " note" : n ? "Foglio con la sola nota numero " + n : "Foglio con la sola parola di partenza" }, s("rect", { x: 1, y: 1, width: 158, height: 204, rx: 8, fill: C.carta, stroke: C.campo, "stroke-width": 1.5 }),
      somma || !n ? s("rect", { x: 14, y: 14, width: 76, height: 8, rx: 3, fill: C.verde }) : null, Array.from({ length: n }, (_, i) => !somma && i < n - 1 ? null : s("rect", { x: 14, y: 28 + i * 4.3, width: 132 * [.92, .7, 1, .8, .6][i % 5], height: 3, rx: 1.4, fill: C.petrolio })));
    const m = () => { const n = Number(c.i.value); c.o.textContent = String(n);
      a.replaceChildren(h("b", null, "Ogni strato aggiunge"), foglio(n, true), h("span", null, "Sul foglio: " + (n ? n + 1 + " righe" : "1 riga") + " su " + (n + 1)));
      r.replaceChildren(h("b", null, "Se ogni strato riscrivesse"), foglio(n, false), h("span", null, "Sul foglio: 1 riga su " + (n + 1)));
      esito.textContent = n ? "A sinistra la parola di partenza c'è ancora. A destra di ciò che stava scritto all'inizio non resta niente." : "All'inizio i due fogli sono uguali: c'è la parola di partenza. Sposta il cursore."; };
    c.i.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole" }, c.nodo), h("div", { class: "k06-due" }, a, r),
      h("p", { class: "chiave" }, h("span", null, h("i", { class: "q nuova" }), "la parola di partenza"), h("span", null, h("i", { class: "q" }), "una nota, cioè uno strato")), esito,
      h("p", { class: "piccolo" }, "È uno schema: una riga per strato. Nel modello la nota è un calcolo che si somma al vettore."));
  }

  /* scheda 3: la parola italiana e quella inglese, strato per strato, con e senza le parole spezzate */
  function dueLingue() {
    const GRUPPI = [["Tutte le 90 domande", M1.dati.mis.lingua], ["Le 39 con la parola italiana intera", M1.dati.mis.lingua_token_unico]]; let g = 0;
    const c = F.cursore("s30-f06-strato-lingue", "Strati fatti", 18, STRATI, 24), barre = h("div", { class: "barre" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const bott = GRUPPI.map(([nome], i) => h("button", { "aria-pressed": "false", onclick: () => { g = i; m(); } }, nome));
    const m = () => { const k = Number(c.i.value), [ita, ing] = GRUPPI[g][1][k]; c.o.textContent = k + " su " + STRATI; bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === g)));
      barre.replaceChildren(barra("La parola italiana, o il suo primo pezzo", ita), barra("La parola inglese", ing, "coda"));
      esito.textContent = "Dopo " + k + " strati, in media, " + (ing > ita ? "la parola inglese è più probabile di quella italiana." : "la parola italiana è davanti a quella inglese."); };
    c.i.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("div", { class: "riga k06-gruppi" }, bott), h("div", { class: "manopole" }, c.nodo), barre, esito,
      h("p", { class: "piccolo" }, "La lente legge un token alla volta, e una parola italiana spezzata non può comparire intera. Nel secondo gruppo anche la parola italiana è un token unico: una parte del vantaggio dell'inglese se ne va, il resto rimane. Anche questo controllo ha un limite, che trovi nella spiegazione completa."));
  }

  /* scheda 4: le dodici lingue dello studio, e il termine che scivola */
  function inItaliano() {
    const cento = (nome, quota, forte) => h("div", { class: "k06-quota" }, h("b", null, F.dec(quota, 1) + "%"), h("span", null, nome), h("div", { class: "k06-cento", role: "img", "aria-label": F.dec(quota, 1) + " fatti su 100" }, Array.from({ length: 100 }, (_, i) => { const p = Math.max(0, Math.min(1, quota - i)); return h("i", { style: p ? "background:linear-gradient(90deg,var(" + forte + ") " + Math.round(p * 100) + "%,var(--spenta) 0)" : null }); })));
    return [h("div", { class: "banco" }, h("p", null, B("Fatti con la risposta giusta in tutte e 12 le lingue")), h("div", { class: "k06-due" }, cento("un modello multilingue da 7 miliardi", 5.3, "--verde"), cento("un modello cresciuto soprattutto in inglese", 1.7, "--petrolio")),
        h("p", { class: "piccolo" }, "Ogni quadretto vale un fatto su 100. Sono modelli piccoli, e l'italiano non era fra le lingue provate: vale come direzione, non come misura dei modelli che usi.")),
      h("div", { class: "banco" }, h("p", null, B("Dove un termine può scivolare")), h("div", { class: "k06-scivolo" }, h("div", null, h("small", null, "il termine italiano"), h("b", null, "«Trattamento di fine rapporto»")), h("div", { class: "freccia", "aria-hidden": "true" }), h("div", null, h("small", null, "il concetto inglese più vicino"), h("b", null, "«severance pay»")), h("div", { class: "freccia", "aria-hidden": "true" }), h("div", { class: "male" }, h("small", null, "il rischio"), h("b", null, "regole che non sono le nostre"))),
        h("p", { class: "piccolo" }, "È una nostra deduzione dal meccanismo, non un risultato pubblicato."))];
  }

  /* scheda 5: quanti passaggi stanno in un giro di strati */
  function passaggi() {
    const GIRO = 4, c = F.cursore("s30-f06-fila", "Passaggi in fila che il problema richiede", 1, 12, 10), secca = h("div", { class: "k06-fila" }), scritti = h("div", { class: "k06-fila" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const cella = (i, fatto) => h("i", { class: fatto ? "fatto" : "" }, fatto ? String(i + 1) : "?");
    const m = () => { const n = Number(c.i.value), giri = Math.ceil(n / GIRO), fatti = Math.min(n, GIRO); c.o.textContent = String(n);
      secca.replaceChildren(...Array.from({ length: n }, (_, i) => cella(i, i < GIRO)), h("span", { class: n > GIRO ? "male" : "bene" }, n > GIRO ? "indovina" : "risponde")); secca.setAttribute("aria-label", fatti + " passaggi fatti su " + n);
      scritti.replaceChildren(...Array.from({ length: n }, (_, i) => [cella(i, true), i % GIRO === GIRO - 1 && i < n - 1 ? h("span", null, "scrive") : null]).flat().filter(Boolean), h("span", { class: "bene" }, "risponde")); scritti.setAttribute("aria-label", n + " passaggi fatti su " + n + ", in " + giri + (giri === 1 ? " giro" : " giri"));
      esito.textContent = n <= GIRO ? "Un giro basta: anche con una parola sola il modello arriva in fondo." : "Con una parola sola fa " + GIRO + " passaggi su " + n + " e deve indovinare la fine. Se scrive i risultati intermedi li fa tutti, in " + giri + " giri."; };
    c.i.addEventListener("input", m); secca.setAttribute("role", "img"); scritti.setAttribute("role", "img"); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole" }, c.nodo), h("p", { class: "k06-capo" }, "Risponde con una parola sola"), secca, h("p", { class: "k06-capo" }, "Scrive i risultati intermedi"), scritti, esito,
      h("p", { class: "piccolo" }, "Il numero è d'esempio: qui in un giro di strati stanno " + GIRO + " passaggi."));
  }

  /* infografica operativa: come fare la richiesta */
  function operativa() {
    const casella = (x, y, w, hh, testo, attr = {}, colore = C.testo) => [s("rect", { x, y, width: w, height: hh, rx: 10, fill: C.tinta, ...attr }), centro(x + w / 2, y + hh / 2 + 5, testo, { "font-size": 14.5, "font-weight": 700, fill: colore })];
    const titolo = (x, y, n, t) => [numero(x, y, n), scritta(x + 23, y + 6, t, { "font-size": 16, "font-weight": 700 })], tratto = { stroke: C.campo, "stroke-width": 1.5, "stroke-dasharray": "6 5" };
    const svg = F.tela(860, 644, "Come fare la richiesta: chiedi i risultati intermedi prima della conclusione; prima l'analisi, poi il sì o il no; per norme e istituti italiani allega il testo e scrivi il termine esatto; su un fatto importante fai la stessa domanda in italiano e in inglese.",
      F.testata("Da portare via", "Come fare la richiesta"), scatola(28, 98, 804, 300),
      titolo(55, 130, 1, "Un problema a più passaggi: prima i risultati, poi la conclusione"),
      casella(48, 156, 120, 48, "la domanda"), versoDestra(174, 180, 196), [0, 1, 2].map(i => [casella(202 + i * 148, 156, 116, 48, "risultato " + (i + 1), { fill: C.carta, stroke: C.petrolio, "stroke-width": 2 }), versoDestra(324 + i * 148, 180, 346 + i * 148)]), casella(646, 156, 166, 48, "la conclusione", { fill: C.verde }, "#fff"),
      scritta(48, 230, "Usa un modello che ragiona, o chiedi di scrivere i risultati intermedi.", { "font-size": 14, fill: C.due }), s("line", { x1: 48, y1: 248, x2: 812, y2: 248, stroke: C.bordo, "stroke-width": 1.5 }),
      titolo(55, 276, 2, "«Rispondi solo sì o no» gli toglie lo spazio in cui lavora"),
      casella(48, 302, 120, 48, "la domanda"), s("line", { x1: 178, y1: 326, x2: 634, y2: 326, ...tratto, "stroke-width": 2.5 }), s("rect", { x: 316, y: 312, width: 180, height: 28, fill: C.carta }), centro(406, 331, "nessun passaggio scritto", { "font-size": 14, fill: C.due }), casella(646, 302, 166, 48, "sì o no", { fill: C.carta, ...tratto }, C.due),
      scritta(48, 378, "Chiedi prima l'analisi, poi il sì o il no.", { "font-size": 14, fill: C.due }),
      scatola(28, 412, 396, 206), titolo(55, 444, 3, "Norme e istituti italiani"),
      s("rect", { x: 48, y: 472, width: 78, height: 88, rx: 6, fill: C.carta, stroke: C.petrolio, "stroke-width": 2 }), [0, 1, 2, 3, 4, 5].map(i => s("rect", { x: 59, y: 484 + i * 11.5, width: [56, 48, 56, 40, 56, 30][i], height: 4, rx: 2, fill: i === 2 ? C.verde : C.celeste })),
      s("rect", { x: 140, y: 472, width: 268, height: 36, rx: 18, fill: C.chiaro, stroke: C.verde, "stroke-width": 2 }), centro(274, 495, "«trattamento di fine rapporto»", { "font-size": 14.5, "font-weight": 700 }),
      scritta(140, 530, ["Allega il testo e scrivi", "il termine esatto."], { "font-size": 14, fill: C.testo }, 1.4), scritta(48, 584, ["Diffida delle spiegazioni che suonano", "come una traduzione."], { "font-size": 14, fill: C.due }, 1.35),
      scatola(436, 412, 396, 206), titolo(463, 444, 4, "Un fatto importante"),
      s("rect", { x: 450, y: 500, width: 94, height: 48, rx: 10, fill: C.tinta }), centro(497, 520, ["la stessa", "domanda"], { "font-size": 14.5, "font-weight": 700 }, 1.2),
      s("path", { d: "M549 516 L575 496 M549 532 L575 552", stroke: C.verde, "stroke-width": 3.5, "stroke-linecap": "round", fill: "none" }), casella(581, 472, 96, 40, "in italiano", { fill: C.carta, stroke: C.petrolio, "stroke-width": 2 }), casella(581, 536, 96, 40, "in inglese", { fill: C.carta, stroke: C.petrolio, "stroke-width": 2 }),
      s("path", { d: "M682 492 L704 512 M682 556 L704 536", stroke: C.verde, "stroke-width": 3.5, "stroke-linecap": "round", fill: "none" }), s("rect", { x: 709, y: 496, width: 112, height: 56, rx: 10, fill: C.chiaro }), centro(765, 520, "coincidono?", { "font-size": 14.5, "font-weight": 700 }), centro(765, 540, "confronta", { "font-size": 13, fill: C.due }),
      scritta(456, 602, "Se non coincidono, almeno una è sbagliata.", { "font-size": 14, fill: C.due }));
    const riga = (...x) => h("ul", { class: "chip" }, x.map(t => h("li", null, t)));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Come fare la richiesta")), h("div", { class: "specchio-griglia" },
      h("div", null, h("b", null, "Un problema a più passaggi: prima i risultati, poi la conclusione"), riga("la domanda", "risultato 1", "risultato 2", "risultato 3", "la conclusione"), h("p", null, "Usa un modello che ragiona, o chiedi di scrivere i risultati intermedi.")),
      h("div", null, h("b", null, "«Rispondi solo sì o no» gli toglie lo spazio in cui lavora"), h("p", null, "Chiedi prima l'analisi, poi il sì o il no.")),
      h("div", null, h("b", null, "Norme e istituti italiani"), riga("«trattamento di fine rapporto»"), h("p", null, "Allega il testo e scrivi il termine esatto. Diffida delle spiegazioni che suonano come una traduzione.")),
      h("div", null, h("b", null, "Un fatto importante"), riga("in italiano", "in inglese"), h("p", null, "Fai la stessa domanda nelle due lingue e confronta. Se le risposte non coincidono, almeno una è sbagliata."))));
    return F.tavola(svg, stretto, "Come fare la richiesta");
  }

  /* il caso: dalla seconda domanda di controllo della lezione e dalla sua risposta completa */
  const PASSI = [
    ["Dopo ventitré strati la lente mostra «Paris» al 99,95%. Un giornale scrive: «Il modello è sicuro al 99,95%, e pensa in inglese». Che cos'è quel 99,95%?", [
      ["La probabilità che la risposta finale sia «Parigi»", false, "Alla fine «Parigi» ha circa il 12%, perché la frase può continuare in molti modi. Il 99,95% si legge cinque strati prima, su un foglio non finito."],
      ["La sicurezza del modello, misurata in anticipo", false, "È l'errore del giornale. La lente dice quale parola sarebbe in cima se il modello si fermasse lì, e il modello non si ferma lì."],
      ["La lettura di una lente su un vettore non finito", true, "Dice a quale parola il vettore somiglia di più in quel punto. Non è la sicurezza del modello: alla fine «Parigi» ha circa il 12%."]]],
    ["Uno strato prima la stessa lente leggeva « a» al 52%, due strati prima un segnaposto vuoto al 75%: di Parigi nessuna traccia. Che cosa ne concludi?", [
      ["L'informazione poteva esserci già, in un'altra forma", true, "La lente mostra solo ciò che è già in una forma che sa leggere. Se non legge la risposta, non puoi dire che non ci sia."],
      ["Il modello ha trovato la risposta al ventitreesimo strato", false, "In quel punto la risposta diventa leggibile con questa lente. Poteva esserci già prima, in un'altra forma."],
      ["Fino a quel punto il modello non stava lavorando", false, "I frammenti senza senso dicono che ciò che scrive non è ancora leggibile con questa lente, e ogni strato parte da ciò che hanno scritto i precedenti."]]],
    ["Resta «pensa in inglese». Con quale frase la sostituisci?", [
      ["«Il modello ragiona in inglese e alla fine traduce»", false, "Una parola letta in uno strato intermedio è un indizio, e non stabilisce in che lingua il modello ragiona. Gli studi non concordano su che cosa significhi."],
      ["«In questo modello, per molte risposte, la parola inglese è leggibile prima di quella italiana»", true, "Dice che cosa si è visto e in quale modello. Le parole inglesi hanno il vantaggio di essere intere; con i controlli giusti una parte dell'effetto resta, e gli studi non concordano su che cosa significhi."],
      ["«L'inglese è un effetto della lente, nel modello non c'è»", false, "Una parte del vantaggio era dello strumento. Nelle 39 domande in cui anche la parola italiana è un token unico, l'inglese arriva ancora al 51%."]]]];

  M1.lezioni[6] = [TITOLO, MINUTI, () => { const v = vecchia(); return [
    v[0], F.rotta([["Guarda", "s30-f06-guarda"], ["Metti la lente", "s30-f06-lente"], ["Le lingue", "s30-f06-lingue"], ["Scrivi i passaggi", "s30-f06-scrivi"], ["Mettiti alla prova", "s30-f06-verifica"]]),
    F.blocco("s30-f06-guarda", concettuale()),
    F.blocco("s30-f06-lente",
      F.scheda(1, "Ogni strato aggiunge una nota", "Ogni strato somma la sua nota a ciò che c'era. Sposta il cursore e confronta con un modello che riscrivesse tutto ogni volta.", dueFogli(), [v[1], v[2], v[3]]),
      F.scheda(2, "Fermalo a metà", "Alla fine il vettore diventa una classifica di parole, e niente vieta di leggerla prima. Muovi il cursore e guarda la risposta prendere forma.", v[6], [v[4], v[5], v[7]])),
    F.blocco("s30-f06-lingue",
      F.scheda(3, "Due lingue sulla stessa risposta", "In 90 domande italiane, a metà strada si legge per prima la parola inglese. Cerca lo strato in cui l'italiana passa davanti, poi cambia gruppo di domande.", [v[10], dueLingue()], [v[8], v[9], v[11], v[12], v[13], v[14]]),
      F.scheda(4, "Che cosa cambia in italiano", "La stessa domanda, posta in lingue diverse, può ricevere risposte diverse. Il rischio maggiore riguarda ciò che in inglese non ha un equivalente preciso.", inItaliano(), [v[15], v[16], v[17]])),
    F.blocco("s30-f06-scrivi",
      F.scheda(5, "Scrivere i passaggi", "Per ogni token il numero di strati è fissato. Aumenta i passaggi che il problema richiede e guarda le due strade.", passaggi(), [v[18], v[19], v[20]]), operativa()),
    F.blocco("s30-f06-verifica", F.scheda(6, "Mettiti alla prova: il titolo di giornale", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", chiudi(PASSI, "Di un numero letto dentro un modello chiedi con quale strumento è stato letto, in quale punto e in quale modello.")), v[22][0], v[22][1][0])];
  }];
}

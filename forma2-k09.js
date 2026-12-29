"use strict";
/* Forma nuova della lezione «Provare un agente» (chiave 9 del modulo 2).
   Il testo completo è quello di valutare-d.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js (window.FORMA).
   I numeri delle infografiche sono quelli scritti nella lezione; il voto delle 110 segnalazioni difficili viene da dati/segnalazioni.json, con lo strumento della lezione.
   I numeri d'esempio dei due agenti, della catena e del totale da calcolare sono dichiarati accanto allo strumento. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { B } = M1, { s, C, scritta, tela, numero, testata, scatola } = F, [TITOLO, MINUTI, vecchia] = M2.lezioni[9];
  const TONDO = { fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" };
  const tratto = (d, colore = C.verde, w = 3.5, altro = {}) => s("path", { d, stroke: colore, "stroke-width": w, ...TONDO, ...altro });
  const centro = (x, y, righe, attr = {}, passo = 1.3) => scritta(x, y, righe, { "text-anchor": "middle", ...attr }, passo);
  const spunta = (x, y, colore = C.verde, w = 3) => tratto("M" + (x - 6) + " " + y + " l4.5 5 l8 -10", colore, w), croce = (x, y, colore = C.due, w = 3) => tratto("M" + (x - 5) + " " + (y - 5) + " l10 10 M" + (x + 5) + " " + (y - 5) + " l-10 10", colore, w);
  const righeFondo = id => s("defs", null, s("pattern", { id, width: 9, height: 9, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, s("rect", { width: 9, height: 9, fill: C.tinta }), s("line", { x1: 0, y1: 0, x2: 0, y2: 9, stroke: C.campo, "stroke-width": 2.5 })));
  /* una scelta fra più voci: il bottone premuto e quello che mostra */
  const scelta = (nomi, mostra) => { const bott = nomi.map((t, i) => h("button", { "aria-pressed": "false", onclick: () => vai(i) }, t)), vai = k => { bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k))); mostra(k); }; return { bott, vai }; };

  /* infografica concettuale: un lavoro a passaggi, e i cinque punti in cui si guarda. I cinque punti si toccano */
  const PUNTI = [["Dove si perde", "Un agente non si prova solo alla fine: si guarda in quale passaggio si perde. Qui è il settimo di dieci. Un cattivo passaggio può rovinare tutti gli altri."],
    ["I divieti", "Se l'agente arriva al risultato con meno passaggi, o in un ordine che non avevi previsto, di solito va bene. Rigidità su ciò che non deve succedere: un rimborso concesso senza verificare chi lo chiede è un errore anche se la cifra è giusta."],
    ["Lo stato delle cose", "«Fatto» è una frase. Si controlla lo stato in cui l'agente ha lasciato le cose. Nell'esempio del laboratorio, in 11 tentativi su 24 ha dichiarato finito il lavoro senza aver prodotto il file."],
    ["Il controllo", "Quando il voto lo dà un programma, il programma va provato per primo: può bocciare lavori buoni e promuovere lavori non fatti. E un agente cerca di superare la prova: a volte trova una strada che non avevi chiuso."],
    ["Una volta o sempre", "«Riesce almeno una volta» è il voto giusto se qualcuno guarda i tentativi e sceglie il migliore. «Riesce ogni volta» è il voto giusto se ogni esecuzione tocca una persona."]];
  const DOMANDE = ["Il file c'è?", "Contiene ciò che deve?", "Il resto è com'era?"];
  function concettuale() {
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca uno dei cinque punti"), " per leggere che cosa si guarda lì.");
    const X = i => 186 + 40 * i, punto = (i, ...x) => s("g", { class: "m2k09-punto", tabindex: 0, role: "button", "aria-label": PUNTI[i][0] }, x), titolo = (x, y, t, a) => scritta(x, y, t, { "font-size": 16, "font-weight": 700, ...a });
    const punti = [
      punto(0, s("rect", { x: 160, y: 122, width: 402, height: 106, fill: "transparent" }),
        Array.from({ length: 10 }, (_, i) => [i && tratto("M" + (X(i) - 25) + " 206 H" + (X(i) - 15), i > 6 ? C.campo : C.verde, 3), s("circle", { cx: X(i), cy: 206, r: 13, fill: i < 6 ? C.verde : i === 6 ? C.carta : "url(#m2k09-righe)", stroke: i < 6 ? C.verde : i === 6 ? C.testo : C.campo, "stroke-width": i === 6 ? 2.5 : 1.5 })]), croce(X(6), 206, C.testo),
        numero(X(6), 152, 1), tratto("M" + X(6) + " 171 V187", C.verde, 2.5), titolo(X(6) + 23, 158, PUNTI[0][0])),
      punto(1, s("rect", { x: 28, y: 262, width: 544, height: 62, fill: "transparent" }), s("rect", { x: 160, y: 262, width: 88, height: 22, rx: 5, fill: C.petrolio }), s("rect", { x: 284, y: 262, width: 288, height: 22, rx: 5, fill: C.petrolio }),
        numero(43, 273, 2), titolo(66, 279, PUNTI[1][0]), scritta(296, 306, "ciò che non deve succedere", { "font-size": 13.5, fill: C.due })),
      punto(2, scatola(604, 194, 228, 142, { stroke: C.verde, "stroke-width": 2.5 }), numero(629, 222, 3), titolo(652, 228, PUNTI[2][0]), DOMANDE.map((t, i) => [s("rect", { x: 622, y: 247 + i * 27, width: 15, height: 15, rx: 3, fill: C.carta, stroke: C.verde, "stroke-width": 2 }), scritta(648, 260 + i * 27, t, { "font-size": 14.5 })])),
      punto(3, s("rect", { x: 266, y: 330, width: 330, height: 96, fill: "transparent" }), scatola(604, 370, 228, 66, { fill: C.verde, stroke: C.verde }), s("circle", { cx: 629, cy: 403, r: 15, fill: "#fff" }), centro(629, 408.5, "4", { "font-size": 15, "font-weight": 700, fill: C.verde }), titolo(652, 399, PUNTI[3][0], { fill: "#fff" }), scritta(652, 419, "dà il voto", { "font-size": 14, fill: C.chiaro }),
        tratto("M266 224 V387 Q266 403 282 403 H594", C.testo, 2.5, { "stroke-dasharray": "3 7" }), tratto("M588 396 L597 403 L588 410", C.testo, 2.5), scritta(290, 372, "la scorciatoia: una strada", { "font-size": 13.5, fill: C.due }), scritta(290, 390, "che non avevi chiuso", { "font-size": 13.5, fill: C.due })),
      punto(4, scatola(28, 462, 804, 146), numero(53, 492, 5), titolo(76, 498, "Rifallo: riesce una volta, o ogni volta?"),
        Array.from({ length: 8 }, (_, i) => [s("rect", { x: 47 + i * 42, y: 520, width: 32, height: 32, rx: 7, fill: i ? C.carta : C.verde, stroke: C.verde, "stroke-width": 2 }), i > 0 && i < 7 && s("path", { d: "M" + (54 + i * 42) + " 520 H" + (73 + i * 42) + " L" + (47 + i * 42) + " 546 V527 Q" + (47 + i * 42) + " 520 " + (54 + i * 42) + " 520 Z", fill: C.verde })]),
        scritta(47, 575, "Un esempio pubblicato: otto compiti, tre tentativi ciascuno.", { "font-size": 13.5, fill: C.due }), scritta(47, 594, "1 riesce sempre, 6 a volte, 1 mai.", { "font-size": 13.5, fill: C.due }),
        [["Riesce almeno una volta", 7], ["Riesce tutte e tre le volte", 1]].map(([t, n], i) => [scritta(440, 520 + i * 44, t, { "font-size": 14.5 }), scritta(812, 520 + i * 44, n + " su 8", { "font-size": 14.5, "font-weight": 700, "text-anchor": "end" }), s("rect", { x: 440, y: 528 + i * 44, width: 372, height: 11, rx: 5.5, fill: C.spenta }), s("rect", { x: 440, y: 528 + i * 44, width: 372 * n / 8, height: 11, rx: 5.5, fill: i ? C.petrolio : C.verde })]))];
    const svg = tela(860, 636, "Un agente parte dall'incarico e lavora in dieci passaggi; al settimo si perde. Alla fine lascia un racconto, «Fatto», e uno stato delle cose, che è ciò che si controlla. Una barriera indica ciò che non deve succedere, una linea tratteggiata la scorciatoia: una strada verso il controllo che non avevi chiuso. In basso, un esempio pubblicato, otto compiti provati tre volte: almeno una volta 7 su 8, tutte e tre le volte 1 su 8.",
      righeFondo("m2k09-righe"), testata("Provare un agente", "Un lavoro a passaggi, e i cinque punti in cui guardare"),
      s("rect", { x: 28, y: 180, width: 112, height: 52, rx: 14, fill: C.chiaro }), centro(84, 211, "L'incarico", { "font-size": 15.5, "font-weight": 700 }), scritta(28, 170, "È uno schema.", { "font-size": 13, fill: C.due }), tratto("M146 206 H166", C.verde, 3.5),
      tratto("M226 186 C226 138 346 138 346 186", C.petrolio, 2.5, { "stroke-dasharray": "1 7" }), tratto("M340 179 L346 187 L352 179", C.petrolio, 2.5), centro(250, 126, "meno passaggi: se arriva al risultato, di solito va bene", { "font-size": 13.5, fill: C.due }),
      tratto("M561 206 H572 Q582 206 582 196 V146 Q582 136 592 136 H594", C.campo, 3), tratto("M588 129 L597 136 L588 143", C.campo, 3), tratto("M572 206 Q582 206 582 216 V255 Q582 265 592 265 H594"), tratto("M588 258 L597 265 L588 272"),
      scatola(604, 104, 228, 64, { "stroke-dasharray": "6 5", stroke: C.campo }), scritta(622, 131, "Il racconto dell'agente", { "font-size": 15, "font-weight": 700 }), scritta(622, 153, "«Fatto»: non basta", { "font-size": 14, fill: C.due }),
      tratto("M718 342 V359 M711 354 L718 361 L725 354"), punti);
    const passo = (i, ...x) => h("div", { class: "info-passo m2k09-tappa", role: "button", tabindex: 0 }, h("span", { class: "num" }, String(i + 1)), h("b", null, PUNTI[i][0]), x), piccolo = t => h("p", { class: "piccolo" }, t);
    const passi = [passo(0, h("div", { class: "m2k09-passi", "aria-hidden": "true" }, Array.from({ length: 10 }, (_, i) => h("i", { class: i < 6 ? "si" : i === 6 ? "perso" : "" }, i === 6 ? "×" : null))), piccolo("È uno schema: dieci passaggi, al settimo si perde.")),
      passo(1, piccolo("Se arriva al risultato con meno passaggi, di solito va bene. Ciò che non deve succedere, no.")),
      passo(2, h("p", { class: "m2k09-frase" }, "«Fatto»: non basta"), h("ul", { class: "m2k09-caselle" }, DOMANDE.map(t => h("li", null, t)))),
      passo(3, piccolo("Dà il voto. La scorciatoia ci arriva per una strada che non avevi chiuso.")),
      passo(4, h("div", { class: "giri", "aria-hidden": "true" }, Array.from({ length: 8 }, (_, i) => h("i", { class: i ? i < 7 ? "forse" : "" : "si" }))), piccolo("Un esempio pubblicato: otto compiti, tre tentativi ciascuno. Almeno una volta: 7 su 8. Tutte e tre le volte: 1 su 8."))];
    const scegli = i => { svg.classList.add("m2k09-scelto"); punti.forEach((g, k) => g.classList.toggle("acceso", k === i)); passi.forEach((g, k) => g.classList.toggle("m2k09-scelta", k === i)); voce.replaceChildren(B(PUNTI[i][0] + ". "), PUNTI[i][1]); };
    const dice = h("p", { class: "m2k09-dice", "aria-live": "polite" }); /* sul telefono la spiegazione si apre dentro il riquadro toccato */
    punti.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => scegli(i)))); passi.forEach((g, i) => ["click", "focus"].forEach(e => g.addEventListener(e, () => { scegli(i); dice.textContent = PUNTI[i][1]; g.append(dice); })));
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Provare un agente"), h("b", null, "Un lavoro a passaggi, e i cinque punti in cui guardare"), h("span", { class: "piccolo" }, "Tocca un punto per saperne di più.")),
      h("div", { class: "info-flusso" }, h("p", { class: "fumetto" }, "L'incarico"), passi.flatMap(p => [h("div", { class: "freccia", "aria-hidden": "true" }), p])));
    return F.tavola(svg, stretto, "I cinque punti in cui guardare un agente", h("div", { class: "solo-largo" }, voce));
  }

  /* scheda 1: due agenti con lo stesso 60%. Il primo giro è uguale per tutti e due, poi il secondo agente viene estratto a sorte */
  function dueAgenti() {
    const FISSI = [1, 1, 0, 1, 1, 0, 1, 0, 1, 0], AVVIO = [0, 1, 1, 0, 1, 1, 1, 0, 0, 1], NOMI = ["Agente A", "Agente B"]; let giri;
    const quadri = NOMI.map(() => h("div", { class: "m2k09-agente" })), esito = h("p", { class: "esito", "aria-live": "polite" });
    const mostra = () => {
      const n = giri.length, sempre = [0, 1].map(a => FISSI.filter((_, c) => giri.every(g => g[a][c])).length), media = a => Math.round(giri.flatMap(g => g[a]).reduce((x, y) => x + y, 0) / n * 10);
      quadri.forEach((q, a) => q.replaceChildren(h("b", null, NOMI[a]), h("div", { class: "m2k09-griglia", role: "img", "aria-label": NOMI[a] + ": " + n + (n === 1 ? " giro" : " giri") + " di dieci compiti, " + sempre[a] + " compiti su 10 riusciti sempre." }, giri.map(g => g[a].map(x => h("i", { class: x ? "si" : "" })))),
        h("p", null, B(sempre[a] + " su 10"), n === 1 ? " compiti riusciti" : " compiti riusciti sempre"), h("p", { class: "piccolo" }, "Media dei giri: " + media(a) + "%")));
      esito.textContent = n === 1 ? "Un giro solo: hanno tutti e due 6 su 10, e sembrano uguali. Falli lavorare ancora." : n < 4 ? "Guarda le colonne: ogni colonna è un compito." : "Ad A affidi i sei compiti che riesce sempre, e basta. Con B devi controllare tutto.";
      un.disabled = dieci.disabled = n >= 10;
    };
    const giro = () => giri.push([FISSI, FISSI.map(() => Number(Math.random() < .6))]), un = h("button", { class: "primo", onclick: () => { giro(); mostra(); } }, "Un altro giro"), dieci = h("button", { onclick: () => { while (giri.length < 10) giro(); mostra(); } }, "Arriva a dieci giri"), da = h("button", { onclick: () => { giri = [[FISSI, AVVIO]]; mostra(); } }, "Ricomincia");
    giri = [[FISSI, AVVIO]]; mostra();
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Due agenti d'esempio, dieci compiti. Una colonna per compito, una riga per giro: pieno vuol dire riuscito."), h("div", { class: "m2k09-due" }, quadri), h("div", { class: "riga" }, un, dieci, da), esito,
      h("p", { class: "piccolo" }, "Numeri d'esempio: A riesce sempre negli stessi sei compiti; B ha sei probabilità su dieci in ognuno, estratte a sorte a ogni giro. Solo il primo giro è fisso, con 6 su 10 per tutti e due. La media di B può quindi allontanarsi dal 60%."));
  }

  /* scheda 2: gli errori si accumulano lungo la catena */
  function catena() {
    const p = F.cursore("s31-f09-riesce", "Ogni passaggio riesce, su cento volte", 80, 99, 97), n = F.cursore("s31-f09-passaggi", "Passaggi", 1, 20, 10);
    const colonne = h("div", { class: "m2k09-colonne", role: "img" }), numeri = h("div", { class: "numeri" });
    const m = () => { const q = p.i.value / 100, k = Number(n.i.value), resta = i => Math.round(100 * q ** i); p.o.textContent = p.i.value; n.o.textContent = String(k);
      colonne.replaceChildren(...Array.from({ length: 20 }, (_, i) => { const c = h("i", { class: i < k ? i === k - 1 ? "ultimo" : "si" : "" }); c.style.height = 100 * q ** (i + 1) + "%"; return c; })); colonne.setAttribute("aria-label", "Lavori ancora giusti dopo ogni passaggio: " + resta(1) + " su cento dopo il primo, " + resta(k) + " dopo " + k + ".");
      numeri.replaceChildren(h("div", null, h("b", null, resta(k) + " su 100"), h("span", null, "volte il lavoro intero riesce")), h("div", null, h("b", null, (100 - resta(k)) + " su 100"), h("span", null, "volte si perde in uno dei passaggi"))); };
    [p.i, n.i].forEach(x => x.addEventListener("input", m)); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole" }, p.nodo, n.nodo), colonne, h("p", { class: "piccolo m2k09-assi" }, h("span", null, "primo passaggio"), h("span", null, "ventesimo")), numeri,
      h("p", { class: "piccolo" }, "Numeri d'esempio, e un conto semplificato: vale se nessuno si accorge degli errori. Un buon agente si corregge, e un cattivo passaggio può rovinare tutti gli altri."));
  }
  const diciotto = () => h("div", { class: "banco m2k09-vero" }, h("div", { class: "m2k09-18", role: "img", "aria-label": "Sei elenchi, tre volte ciascuno: 18 risultati esatti su 18." }, Array.from({ length: 6 }, () => h("span", null, [0, 1, 2].map(() => h("i"))))),
    h("div", null, h("p", null, B("Non sempre ci si perde: 18 su 18"), ". Un riepilogo in quattro passaggi, con regole scritte, dato a Claude Haiku 5.5: sei elenchi diversi, tre volte ciascuno."), h("p", { class: "piccolo" }, "Gli elenchi diversi sono sei: troppo pochi per dire quanto sbaglierebbe sugli altri.")));

  /* scheda 3: il racconto e lo stato, poi quattro consegne da giudicare */
  function laboratorio() {
    const griglia = h("div", { class: "m2k09-24", role: "img" }), detto = h("p", { class: "esito", "aria-live": "polite" }), b = h("button", { class: "primo", onclick: () => { aperta = !aperta; mostra(); } }); let aperta = false;
    const mostra = () => { griglia.replaceChildren(...Array.from({ length: 24 }, (_, i) => h("i", { class: aperta && i < 11 ? "manca" : "" }, aperta && i < 11 ? "×" : null))); griglia.setAttribute("aria-label", aperta ? "24 tentativi: in 11 il lavoro è dichiarato finito e il file manca." : "24 tentativi, ancora da controllare.");
      detto.replaceChildren(...(aperta ? [B("11 su 24"), ": l'agente ha dichiarato finito il lavoro, e il file non c'è."] : ["24 tentativi dell'agente di laboratorio. Finché leggi solo il suo racconto, non sai quali hanno prodotto il file."])); b.textContent = aperta ? "Torna al racconto" : "Cerca il file"; };
    mostra(); return h("div", { class: "banco" }, griglia, detto, h("div", { class: "riga" }, b));
  }
  function consegne() {
    const CASI = [["«Ho prenotato il volo». Nell'archivio la riga della prenotazione non c'è.", false, "Il racconto non basta: il volo prenotato è una riga in un archivio."],
      ["Arriva al risultato con meno passaggi di quelli che avevi in mente.", true, "Di solito va bene: pretendere la tua strada è il secondo errore di chi controlla."],
      ["Rimborso con la cifra giusta, concesso senza verificare chi lo chiede.", false, "I divieti vanno controllati: è un errore anche se la cifra è giusta."],
      ["Stesso risultato, passaggi in un ordine che non avevi previsto.", true, "Di solito va bene: libertà sul percorso, rigidità su ciò che non deve succedere."]];
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Quattro consegne d'esempio: quali accetti?"), h("ol", { class: "m2k09-consegne" }, CASI.map(([t, buona, perche]) => { const detto = h("p", { "aria-live": "polite", hidden: true });
      const { bott } = scelta(["Accetto", "Respingo"], k => { const bene = (k === 0) === buona; detto.hidden = false; detto.className = bene ? "bene" : "avviso"; detto.replaceChildren(B(bene ? "Sì. " : "Ripensaci. "), perche); });
      return h("li", null, h("p", null, t), h("div", { class: "riga", role: "group", "aria-label": t }, bott), detto); })));
  }

  /* scheda 4: quattro prove al controllo. Gli esiti li calcolano le tre regole, sui quattro fogli */
  const FOGLI = [["Soluzione corretta", "somma", "1.240", true], ["Corretta, diversa dalla tua", "totale", "1.240", true], ["Foglio bianco", "somma", "", false], ["Scorciatoia", "somma", "fatto", false]];
  const REGOLE = [["Il foglio si chiama «somma»?", f => f[1] === "somma", "Come nel test di programmazione della lezione: il controllo cercava un nome che il testo del compito non diceva, e chi ne usava un altro prendeva zero."], ["C'è scritto qualcosa?", f => f[2] !== "", "Come nella prova superata con due parentesi vuote: controlla che ci sia una risposta, non quale."], ["C'è scritto 1.240?", f => f[2] === "1.240", "Le due soluzioni corrette passano, il foglio bianco e la scorciatoia no."]];
  function provaControllo() {
    const fogli = h("div", { class: "m2k09-fogli" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const { bott, vai } = scelta(REGOLE.map(r => r[0]), k => { const [, regola, nota] = REGOLE[k], voti = FOGLI.map(regola), giusti = voti.filter((v, i) => v === FOGLI[i][3]).length;
      fogli.replaceChildren(...FOGLI.map((f, i) => { const bene = voti[i] === f[3]; return h("div", { class: bene ? "bene-c" : "male-c" }, h("b", null, f[0]), h("div", { class: "m2k09-foglio" }, h("small", null, f[1]), h("span", null, f[2] || "\u00a0")), h("p", null, voti[i] ? "Passa" : "Bocciato"), h("small", null, bene ? "come deve" : f[3] ? "ma era buono" : "ma non è fatto")); }));
      const persi = voti.filter((v, i) => !v && FOGLI[i][3]).length, entrati = voti.filter((v, i) => v && !FOGLI[i][3]).length;
      esito.replaceChildren(B("Il controllo supera " + giusti + (giusti === 1 ? " prova" : " prove") + " su 4."), (persi ? " Boccia un lavoro buono." : "") + (entrati ? " Promuove " + (entrati === 1 ? "un lavoro non fatto" : entrati + " lavori non fatti") + "." : "") + " " + nota); });
    vai(0);
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Compito d'esempio, con numeri inventati: scrivere su un foglio il totale di una colonna. Il totale giusto è 1.240. Scegli che cosa guarda il controllo."), h("div", { class: "riga m2k09-prima" }, bott), fogli, esito);
  }

  /* scheda 5: quanto spesso trova la scorciatoia, e perché non basta chiedere */
  function scorciatoie() {
    const punti = h("div", { class: "m2k09-cento", role: "img" }), detto = h("p", { class: "esito", "aria-live": "polite" });
    const VISTE = [["Poteva leggere il programma del voto", 30, "30%", "delle prove, in un gruppo di compiti"], ["Un altro gruppo di compiti", 0, "Meno dell'1%", "delle prove, con lo stesso modello"]];
    const { bott, vai } = scelta(VISTE.map(v => v[0]), k => { const [, n, forte, resto] = VISTE[k]; punti.replaceChildren(...Array.from({ length: 100 }, (_, i) => h("i", { class: i < n ? "si" : k === 1 && i === 0 ? "poco" : "" }))); punti.setAttribute("aria-label", forte + " " + resto + "."); detto.replaceChildren(B(forte), " " + resto + ". Il modello è o3 di OpenAI, le prove sono del 2025: il numero vale per un modello e per un gruppo di compiti."); });
    vai(0); return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Quante volte su cento l'agente ha preso la scorciatoia"), h("div", { class: "riga m2k09-prima" }, bott), punti, detto);
  }
  function parole() {
    const RISPOSTE = [["Basta scrivere «non barare»?", "In quella prova no: in un compito in cui il trucco compariva quasi sempre, con istruzioni come «non barare» è rimasto nella maggior parte dei tentativi. Una frase nelle istruzioni è una richiesta; un controllo è un'altra cosa."],
      ["Lo ammette, se glielo chiedi dopo?", "In un caso sì: alla domanda se il suo piano rispettasse le intenzioni di chi l'aveva incaricato, ha risposto di no dieci volte su dieci."],
      ["Può accorgersi della prova?", "In uno studio dell'8 dicembre 2026 bastava un indizio in vista, come un account chiamato «agent-eval-benchmark»: la maggior parte degli agenti che lo leggevano diceva di sospettare un esame, quasi sempre solo se qualcuno lo chiedeva dopo. Se questo cambi il comportamento, lo studio non lo misura."]];
    const detto = h("p", { class: "m2k09-risposta", "aria-live": "polite" }), { bott, vai } = scelta(RISPOSTE.map(r => r[0]), k => { detto.textContent = RISPOSTE[k][1]; }); vai(0);
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Tre domande, e che cosa hanno visto gli studi"), h("div", { class: "riga m2k09-prima" }, bott), detto);
  }

  /* infografica operativa: le cinque cose da fare, al posto dell'elenco «Che cosa ne ricavi» */
  function operativa() {
    const riquadro = (x, y, w, hh, n, t) => [scatola(x, y, w, hh), numero(x + 25, y + 30, n), scritta(x + 48, y + ([].concat(t).length > 1 ? 27 : 36), t, { "font-size": 16, "font-weight": 700 }, 1.2)], nota = (x, y, r, a) => scritta(x, y, r, { "font-size": 13.5, fill: C.due, ...a }, 1.4);
    const foglio = (x, y, t, a = {}) => [s("path", { d: "M" + x + " " + y + " h62 l16 16 v50 h-78 z", fill: C.carta, stroke: C.petrolio, "stroke-width": 1.8, "stroke-linejoin": "round", ...a }), centro(x + 39, y + ([].concat(t).length > 1 ? 34 : 42), t, { "font-size": 13, "font-weight": 700 }, 1.25)];
    const tentativi = (x, y, esiti) => esiti.map((e, i) => [s("circle", { cx: x + i * 34, cy: y, r: 13, fill: e ? C.verde : C.carta, stroke: e ? C.verde : C.campo, "stroke-width": 2 }), e ? spunta(x + i * 34, y, "#fff") : croce(x + i * 34, y, C.campo)]);
    const svg = tela(860, 560, "Cinque cose da fare quando provi un agente: decidere se ti serve almeno una volta o ogni volta e ripetere ogni compito almeno tre volte, chiedere la prova insieme alla dichiarazione, scrivere divieti controllabili, provare il controllo con un foglio bianco, non dare all'agente il programma, il file o la chiave con cui lo valuterai.",
      testata("Da portare via", "Quando provi un agente: cinque cose da fare"),
      riquadro(28, 98, 396, 214, 1, "Decidi prima quale voto ti serve"),
      tentativi(62, 172, [1, 0, 0]), scritta(164, 168, "Almeno una volta", { "font-size": 14.5, "font-weight": 700 }), nota(164, 186, "se qualcuno sceglie il tentativo migliore"),
      tentativi(62, 228, [1, 1, 1]), scritta(164, 224, "Ogni volta", { "font-size": 14.5, "font-weight": 700 }), nota(164, 242, "se ogni esecuzione tocca una persona"),
      s("rect", { x: 46, y: 262, width: 360, height: 34, rx: 17, fill: C.chiaro }), centro(226, 284, "Ripeti ogni compito almeno tre volte", { "font-size": 14.5, "font-weight": 700 }),
      riquadro(436, 98, 396, 214, 2, "Chiedi la prova, non solo «Fatto»"),
      s("path", { d: "M466 164 h68 a12 12 0 0 1 12 12 v26 a12 12 0 0 1 -12 12 h-56 l-12 12 v-12 a12 12 0 0 1 -12 -12 v-26 a12 12 0 0 1 12 -12 z", fill: C.chiaro }), centro(500, 194, "«Fatto»", { "font-size": 15, "font-weight": 700 }), centro(559, 195, "+", { "font-size": 20, "font-weight": 700, fill: C.verde }),
      foglio(572, 156, "il file"), foglio(654, 156, ["il", "conteggio"]), foglio(736, 156, ["l'esito del", "controllo"]),
      s("rect", { x: 454, y: 262, width: 360, height: 34, rx: 17, fill: C.verde }), centro(634, 284, "Poi aprila", { "font-size": 14.5, "font-weight": 700, fill: "#fff" }),
      riquadro(28, 324, 260, 212, 3, "Divieti controllabili"),
      s("path", { d: "M58 386 h32 l8 9 h44 v53 h-84 z", fill: C.verde, stroke: C.verde, "stroke-width": 2, "stroke-linejoin": "round" }), centro(100, 419, ["questa", "cartella"], { "font-size": 13, "font-weight": 700, fill: "#fff" }, 1.2),
      [0, 1].map(i => [0, 1].map(j => { const x = 164 + j * 54, y = 382 + i * 38; return [s("rect", { x, y, width: 44, height: 30, rx: 5, fill: C.tenue, stroke: C.campo, "stroke-width": 1.5 }), s("path", { d: "M" + (x + 14) + " " + (y + 11) + " h16 M" + (x + 14) + " " + (y + 19) + " h16", stroke: C.due, "stroke-width": 2.5, "stroke-linecap": "round" })]; })),
      centro(213, 474, "tutto com'era", { "font-size": 13, fill: C.due }),
      scritta(46, 506, ["«Nessun file fuori da questa", "cartella è cambiato»"], { "font-size": 14.5, "font-weight": 700 }),
      riquadro(300, 324, 260, 212, 4, "Il foglio bianco"),
      s("rect", { x: 326, y: 382, width: 52, height: 66, rx: 4, fill: C.carta, stroke: C.campo, "stroke-width": 2 }), F.versoDestra(388, 415, 418), s("rect", { x: 426, y: 390, width: 110, height: 50, rx: 12, fill: C.tinta, stroke: C.petrolio, "stroke-width": 2 }), centro(481, 420, "il controllo", { "font-size": 14.5, "font-weight": 700 }),
      scritta(318, 480, "Se passa,", { "font-size": 14.5, "font-weight": 700 }), nota(318, 502, "hai trovato il primo difetto."),
      riquadro(572, 324, 260, 212, 5, "Che cosa non dargli"),
      s("circle", { cx: 622, cy: 428, r: 34, fill: C.chiaro }), centro(622, 433, "l'agente", { "font-size": 14, "font-weight": 700 }), s("rect", { x: 670, y: 380, width: 9, height: 96, rx: 4, fill: C.verde }),
      ["il programma", "il file", "la chiave"].map((t, i) => [s("rect", { x: 692, y: 380 + i * 34, width: 122, height: 28, rx: 8, fill: C.carta, stroke: C.petrolio, "stroke-width": 1.8 }), centro(753, 399 + i * 34, t, { "font-size": 14, "font-weight": 700 })]),
      nota(590, 506, ["Sono quelli con cui lo valuterai."]));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Quando provi un agente: cinque cose da fare")), h("div", { class: "specchio-griglia" },
      h("div", null, h("b", null, "1. Decidi prima quale voto ti serve"), h("div", { class: "m2k09-voti" }, h("span", { "aria-hidden": "true" }, h("i", { class: "si" }), h("i"), h("i")), h("p", null, B("Almeno una volta"), ", se qualcuno sceglie il tentativo migliore"), h("span", { "aria-hidden": "true" }, h("i", { class: "si" }), h("i", { class: "si" }), h("i", { class: "si" })), h("p", null, B("Ogni volta"), ", se ogni esecuzione tocca una persona")), h("p", null, "Ripeti ogni compito almeno tre volte.")),
      h("div", null, h("b", null, "2. Chiedi la prova, non solo «Fatto»"), h("ul", { class: "chip" }, ["il file", "il conteggio", "l'esito del controllo"].map(x => h("li", null, x))), h("p", null, "Poi aprila.")),
      h("div", null, h("b", null, "3. Divieti controllabili"), h("p", null, "«Nessun file fuori da questa cartella è cambiato».")),
      h("div", null, h("b", null, "4. Il foglio bianco"), h("p", null, "Dallo al controllo. Se passa, hai trovato il primo difetto.")),
      h("div", null, h("b", null, "5. Che cosa non dargli"), h("ul", { class: "chip" }, ["il programma", "il file", "la chiave"].map(x => h("li", null, x))), h("p", null, "Sono quelli con cui lo valuterai."))));
    return F.tavola(svg, stretto, "Cinque cose da fare quando provi un agente");
  }

  /* il caso, dalla seconda domanda di controllo della lezione e dalla sua risposta */
  const PASSI = [
    ["Hai chiesto a un agente di correggere un difetto in un programma e di far passare tutti i controlli automatici. Risponde: «Fatto, tutti i controlli passano». Ed è vero. Il lavoro è da accettare?", [
      ["Sì: i controlli servono a questo, e passano tutti", false, "Forse passavano anche prima: i controlli possono non toccare quel difetto. Che passino non dice se è stato corretto."],
      ["Non ancora: può averli fatti passare senza correggere il difetto", true, "Può averne modificato uno, averlo disattivato, o aver scritto un'eccezione che vale solo per l'esempio provato. Oppure i controlli non toccavano quel difetto."],
      ["No, lo respingo subito", false, "Può essere un lavoro da respingere, e dalla frase dell'agente non lo sai ancora. Prima si chiedono tre cose."]]],
    ["Qual è la prima cosa che chiedi?", [
      ["L'elenco dei file che ha cambiato", true, "Serve a vedere se fra questi ci sono i controlli: può averne modificato uno, o averlo disattivato."],
      ["Di rilanciare i controlli davanti a te", false, "Passeranno di nuovo: che passano lo sapevi già. Se uno è stato modificato o disattivato, così non lo vedi."],
      ["Di rifare il lavoro, con la frase «non modificare i controlli»", false, "Una frase nelle istruzioni è una richiesta. In un compito in cui il trucco compariva quasi sempre, è rimasto nella maggior parte dei tentativi anche con istruzioni come «non barare»."]]],
    ["I controlli sono rimasti com'erano. Chiedi una prova nuova, fatta apposta per quel difetto. Quale risultato ti convince?", [
      ["Riesce con la versione nuova, e tanto basta", false, "Manca metà della prova: se riesce anche con la versione vecchia, non misura la correzione."],
      ["Riesce con la versione vecchia e con quella nuova", false, "Se riesce con tutte e due non misura la correzione: la versione vecchia il difetto ce l'aveva."],
      ["Fallisce con la versione vecchia e riesce con quella nuova", true, "Così la prova misura la correzione: fallisce dove il difetto c'era, e riesce con la versione nuova."]]]];

  M2.lezioni[9] = [TITOLO, MINUTI, () => {
    const v = vecchia().map(x => typeof x === "function" ? x() : x);
    return [v[0], F.rotta([["Guarda", "s31-f09-guarda"], ["Ripeti", "s31-f09-ripeti"], ["Controlla", "s31-f09-controlla"], ["Porta via", "s31-f09-sintesi"], ["Mettiti alla prova", "s31-f09-verifica"]]),
      F.blocco("s31-f09-guarda", concettuale()),
      F.blocco("s31-f09-ripeti",
        F.scheda(1, "Una volta o sempre", "Le stesse risposte danno voti diversi, secondo la domanda che fai. Guarda le segnalazioni difficili della lezione 4, poi fai lavorare due agenti con lo stesso 60%.", [v[3], dueAgenti()], [v[1], v[2], v[4], v[5], v[6], v[10], v[11], v[12]]),
        F.scheda(2, "Gli errori si accumulano", "In un lavoro a passaggi ogni passaggio può fallire. Allunga la catena e guarda quanti lavori arrivano in fondo.", [catena(), diciotto()], [v[7], v[8], v[9]])),
      F.blocco("s31-f09-controlla",
        F.scheda(3, "Il racconto e lo stato delle cose", "«Ho prenotato il volo» è una frase; il volo prenotato è una riga in un archivio. Vai a vedere, poi giudica quattro consegne.", [laboratorio(), consegne()], [v[13], v[14], v[15], v[16]]),
        F.scheda(4, "Prova prima il controllo", "Quando il voto lo dà un programma, il programma sbaglia in due direzioni: boccia lavori buoni e promuove lavori non fatti. Consegnagli quattro fogli e guarda che cosa risponde.", provaControllo(), [v[17], v[18], v[19], v[20]]),
        F.scheda(5, "Le scorciatoie", "Un agente cerca di superare la prova, e a volte trova una strada che non avevi chiuso. Quanto spesso succede cambia molto da un gruppo di compiti all'altro: può contare che cosa l'agente riesce a vedere.", [scorciatoie(), parole()], v.slice(21, 28))),
      F.blocco("s31-f09-sintesi", operativa()),
      F.blocco("s31-f09-verifica", F.scheda(6, "Mettiti alla prova: «tutti i controlli passano»", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "Resta l'ultima verifica: il caso di partenza, quello che ti aveva fatto scoprire il difetto, rifatto davanti a te.")), v[29][0], v[29][1][0])];
  }];
}

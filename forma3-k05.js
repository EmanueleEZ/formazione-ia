"use strict";
/* Forma nuova della lezione «Cambiare una cosa alla volta» (chiave 5 del modulo 3). Con ?vecchia nell'indirizzo resta la lezione di prima.
   Il testo completo è quello di causa-b.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js.
   I conteggi del centro corsi (sei guasti, otto prove, 24 risposte per prova) si leggono da dati/rimborsi.json. I quattro giri sulle sedici regole sono quelli scritti nella lezione.
   Rimettere il pezzo giusto dove era già giusto lascia la richiesta uguale, parola per parola: quelle prove sono la stessa richiesta rilanciata, e qui si usano così. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { s, C, scritta, tela, numero, versoDestra, testata, scatola } = F, { B } = M1, [TITOLO, MINUTI, vecchia] = M3.lezioni[5];
  const tratto = (d, colore = C.verde, w = 3, altro = {}) => s("path", { d, fill: "none", stroke: colore, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", ...altro });
  const centro = (x, y, righe, attr = {}, passo = 1.3) => scritta(x, y, righe, { "text-anchor": "middle", ...attr }, passo);
  const M = (g, k) => M3.dati.matrice[g][k], giuste = (g, k) => M(g, k)[0], sbagliate = (g, k) => M(g, k)[2];
  const righe = id => s("defs", null, s("pattern", { id, width: 8, height: 8, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, s("rect", { width: 8, height: 8, fill: C.carta }), s("line", { x1: 0, y1: 0, x2: 0, y2: 8, stroke: C.petrolio, "stroke-width": 6 })));
  /* 24 risposte in fila: giuste, si ferma e chiede, sbagliate */
  const fila = (g, c, sb, nome) => h("div", { class: "m3k05-fila", role: "img", "aria-label": nome + ": " + g + " giuste" + (c ? ", " + c + " volte si ferma e chiede" : "") + ", " + sb + (sb === 1 ? " sbagliata" : " sbagliate") + " su " + (g + c + sb) + "." }, Array.from({ length: g + c + sb }, (_, i) => h("i", { class: i < g ? "si" : i < g + c ? "chiede" : "no" })));
  const chiave = (...voci) => h("p", { class: "chiave m3k05-chiave" }, voci.map(([c, t]) => h("span", null, h("i", { class: "q " + c }), t)));
  const premuto = (bott, k) => bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));

  /* infografica concettuale: un guasto, cinque pezzi, un pezzo cambiato per prova. Le prove si toccano */
  const PEZZI = ["Istruzioni", "Appunti", "Regolamento", "Scheda", "Messaggio"], GUASTO = "memoria-data";
  const PROVE = [["niente", ["Niente:", "la richiesta com'era"], -1], ["istruzioni-minime", ["Lascio solo", "l'istruzione principale"], 0], ["senza-memoria", ["Tolgo gli appunti"], 1], ["documento-giusto", ["Allego il regolamento", "in vigore"], 2], ["scheda-verificata", ["Metto i dati riletti", "nel gestionale"], 3], ["richiesta-completa", ["Riscrivo la domanda", "completa"], 4]];
  const SANO = ["Le istruzioni erano già in ordine", "", "Il regolamento era già quello in vigore", "I dati della scheda erano già giusti", "Il messaggio era già completo"];
  function concettuale() {
    const base = giuste(GUASTO, "niente"), n = PROVE.map(([k]) => giuste(GUASTO, k));
    const scarto = d => d === 0 ? "come la richiesta di partenza" : (Math.abs(d) === 1 ? "una" : Math.abs(d) === 2 ? "due" : String(Math.abs(d))) + (d > 0 ? " in più" : " in meno") + " della richiesta di partenza";
    const DICE = PROVE.map(([, , p], i) => p < 0 ? "Giuste: " + n[i] + " su 24. È la prova di confronto: ogni volta che provi una modifica, fai girare anche la versione di partenza, lo stesso numero di volte."
      : p === 1 ? "Giuste: " + n[i] + " su 24. È l'aspetto che ha una causa trovata: una modifica precisa sposta tutto, e le altre quasi niente."
      : "Giuste: " + n[i] + " su 24, " + scarto(n[i] - base) + ". " + SANO[p] + ", quindi la richiesta non è cambiata: " + (n[i] === base ? "è stata rilanciata." : "la differenza è quanto balla quando la rilanci."));
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca una prova"), " per leggere che cosa dice il suo risultato.");
    const X = i => 206 + i * 68;
    const prove = PROVE.map(([, nome, p], i) => { const y = 150 + i * 58; return s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": nome.join(" ") + ": " + n[i] + " giuste su 24" },
      scatola(28, y, 804, 52, p === 1 ? { fill: C.chiaro, stroke: C.verde, "stroke-width": 2 } : {}),
      scritta(42, nome.length > 1 ? y + 22 : y + 31, nome, { "font-size": 14, "font-weight": 700, class: "m3k05-n" }, 1.25),
      PEZZI.map((_, k) => k === p ? (k === 1 ? [s("rect", { x: X(k), y: y + 10, width: 60, height: 32, rx: 7, fill: C.carta, stroke: C.verde, "stroke-width": 2, "stroke-dasharray": "5 4" }), centro(X(k) + 30, y + 31, "tolti", { "font-size": 13, class: "m3k05-t" })] : s("rect", { x: X(k), y: y + 10, width: 60, height: 32, rx: 7, fill: C.verde }))
        : s("rect", { x: X(k), y: y + 10, width: 60, height: 32, rx: 7, fill: k === 1 ? "url(#m3k05-righe)" : C.spenta, stroke: k === 1 ? C.petrolio : "none", "stroke-width": 1.5 })),
      versoDestra(546, y + 26, 566),
      Array.from({ length: 24 }, (_, k) => s("circle", { cx: 586 + (k % 12) * 15, cy: y + 18 + Math.floor(k / 12) * 16, r: 5.8, fill: k < n[i] ? C.verde : C.carta, stroke: k < n[i] ? C.verde : C.campo, "stroke-width": 1.5 })),
      scritta(820, y + 33, String(n[i]), { "font-size": 21, "font-weight": 700, "text-anchor": "end" })); });
    const idee = [["Togliere o sostituire", ["Gli appunti si tolgono.", "Il regolamento si sostituisce", "con quello preso alla fonte."]], ["Una prova di confronto", ["La richiesta com'era si rilancia", "lo stesso numero di volte:", "il risultato balla da solo."]], ["Può essere una coppia", ["Se più di un pezzo, tolto,", "riduce molto l'errore, si provano", "insieme a due a due."]]];
    const svg = tela(860, 650, "Un guasto negli appunti del centro corsi e cinque prove, un pezzo cambiato per volta, 24 risposte per prova. Com'era: " + n[0] + " giuste. Tolti gli appunti: " + n[2] + ". Rimettendo uno degli altri quattro pezzi, che era già giusto: da " + Math.min(n[1], n[3], n[4], n[5]) + " a " + Math.max(n[1], n[3], n[4], n[5]) + ".",
      righe("m3k05-righe"), testata("Cambiare una cosa alla volta", "Un guasto, cinque prove: una sola sposta tutto"),
      scritta(28, 106, "Centro corsi: l'appunto superato, gli altri pezzi già giusti. 24 risposte per prova.", { "font-size": 13.5, fill: C.due }),
      s("rect", { x: 566, y: 32, width: 22, height: 14, rx: 4, fill: "url(#m3k05-righe)", stroke: C.petrolio, "stroke-width": 1.5 }), scritta(595, 44, "pezzo guasto", { "font-size": 13, fill: C.due }), s("rect", { x: 696, y: 32, width: 22, height: 14, rx: 4, fill: C.verde }), scritta(725, 44, "pezzo toccato", { "font-size": 13, fill: C.due }),
      scritta(42, 140, "Che cosa cambio", { "font-size": 13, "font-weight": 700, fill: C.due }), PEZZI.map((t, i) => centro(X(i) + (t === "Appunti" ? 24 : 30), 140, t, { "font-size": 13, fill: C.due })), scritta(580, 140, "Risposte giuste, su 24", { "font-size": 13, "font-weight": 700, fill: C.due }), prove,
      idee.map(([t, r], i) => { const x = 28 + i * 272; return [scatola(x, 514, 260, 112, { stroke: "none" }), s("rect", { x, y: 514, width: 260, height: 5, fill: C.verde }), scritta(x + 14, 544, t, { "font-size": 15.5, "font-weight": 700 }), scritta(x + 14, 568, r, { "font-size": 13, fill: C.due }, 1.45)]; }));
    const passi = PROVE.map(([, nome, p], i) => h("div", { class: "info-passo m3k05-prova" + (p === 1 ? " trovata" : ""), role: "button", tabindex: 0 }, h("div", { class: "m3k05-capo" }, h("b", null, nome.join(" ")), h("strong", null, String(n[i]))),
      h("div", { class: "m3k05-pezzi", "aria-hidden": "true" }, PEZZI.map((_, k) => h("i", { class: k === p ? (k === 1 ? "tolto" : "cambiato") : k === 1 ? "guasto" : "" }))), fila(n[i], 0, 24 - n[i], nome.join(" "))));
    const dice = h("p", { class: "m3k05-dice", "aria-live": "polite" }); /* sul telefono la spiegazione si apre dentro la prova toccata */
    const scegli = i => { prove.forEach((g, k) => g.classList.toggle("acceso", k === i)); passi.forEach((g, k) => g.classList.toggle("m3k05-scelta", k === i)); voce.replaceChildren(B(PROVE[i][1].join(" ").replace(/:.*/, "") + ". "), DICE[i]); };
    prove.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => scegli(i))));
    passi.forEach((g, i) => ["click", "focus"].forEach(e => g.addEventListener(e, () => { scegli(i); dice.textContent = DICE[i]; g.append(dice); })));
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Cambiare una cosa alla volta"), h("b", null, "Un guasto, cinque prove: una sola sposta tutto"), h("span", { class: "piccolo" }, "Centro corsi: l'appunto superato, gli altri pezzi già giusti. Il numero è quante risposte sono giuste, su 24. Tocca una prova per saperne di più.")),
      h("p", { class: "piccolo" }, "I cinque pezzi, in ordine: istruzioni, appunti, regolamento, scheda, messaggio."), h("p", { class: "chiave m3k05-chiave" }, h("span", null, h("i", { class: "q guasto" }), "guasto"), h("span", null, h("i", { class: "q nuova" }), "toccato")),
      h("div", { class: "m3k05-prove" }, passi), h("div", { class: "info-idee" }, idee.map(([t, r]) => h("div", null, h("b", null, t), h("span", null, r.join(" "))))));
    return F.tavola(svg, stretto, "Una modifica alla volta", h("div", { class: "solo-largo" }, voce));
  }

  /* scheda 1: quanti sospetti restano, secondo quanti pezzi si cambiano insieme */
  function sospetti() {
    const COSE = [["Istruzioni", "le istruzioni"], ["Appunti", "gli appunti"], ["Regolamento", "il regolamento"], ["Scheda", "la scheda"], ["Messaggio", "il messaggio"]], scelti = new Set([1, 2, 3]), esito = h("p", { class: "esito", "aria-live": "polite" }), conto = h("b"), detto = h("span");
    const bott = COSE.map(([t], i) => h("button", { onclick: () => { if (scelti.has(i)) scelti.delete(i); else scelti.add(i); mostra(); } }, t));
    const mostra = () => { const k = scelti.size; bott.forEach((b, i) => b.setAttribute("aria-pressed", String(scelti.has(i)))); conto.textContent = String(k); detto.textContent = k === 1 ? "sospetto" : "sospetti";
      esito.textContent = k === 0 ? "Non hai cambiato niente. Con un sistema che varia, rilanciare la richiesta a volte basta a far sparire l'errore."
        : k === 1 ? "L'elenco dei sospetti ha un nome solo: " + COSE[[...scelti][0]][1] + "."
        : "È probabile che almeno " + (k === 2 ? "una delle due modifiche" : "una delle " + ["tre", "quattro", "cinque"][k - 3] + " modifiche") + " contasse. Non sai quale, e non sai se " + (k === 2 ? "l'altra" : "una delle altre") + " ha fatto un danno che vedrai fra un mese."; };
    mostra();
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Immagina di cambiare insieme i pezzi accesi, e che l'errore sparisca. Accendi e spegni."), h("div", { class: "riga m3k05-scelte" }, bott), h("p", { class: "m3k05-conto" }, conto, " ", detto), esito);
  }
  /* i sei guasti e le otto prove, dai dati */
  const NOMI = { niente: "Com'è", controlla: "Aggiungo «controlla bene e non fare errori»", modello: "Passo a un modello più capace", "richiesta-completa": "Riscrivo la domanda completa", "istruzioni-minime": "Lascio solo l'istruzione principale", "senza-memoria": "Tolgo gli appunti", "documento-giusto": "Allego il regolamento in vigore", "scheda-verificata": "Metto i dati riletti nel gestionale" };
  const CORTI = { richiesta: "Richiesta", "istruzioni-giorni": "Istruzioni", "memoria-data": "Appunti", documento: "Regolamento", strumento: "Gestionale", coppia: "Due pezzi" };
  function matrice() {
    const elenco = h("div", { class: "m3k05-matrice" }), quale = h("p", { class: "piccolo" }), esito = h("p", { class: "esito", "aria-live": "polite" }), chiavi = M3.GUASTI.map(([k]) => k);
    const mostra = i => { const g = chiavi[i], P = Object.keys(NOMI), tutte = P.filter(k => giuste(g, k) === 24), chiede = M(g, "modello")[1], aParte = k => tutte.includes(k) || (chiede && k === "modello") || (g === "coppia" && k === "documento-giusto"), altre = P.filter(k => !aParte(k)).map(k => giuste(g, k)), da = Math.min(...altre), a = Math.max(...altre);
      premuto(bott, i); quale.textContent = M3.GUASTI[i][1] + ".";
      elenco.replaceChildren(...P.map(k => { const [x, c, y] = M(g, k); return h("div", { class: tutte.includes(k) ? "tutte" : "" }, h("span", null, NOMI[k]), h("b", null, x + " su 24"), fila(x, c, y, NOMI[k])); }));
      esito.textContent = "«" + NOMI[tutte[0]] + "» porta a 24 su 24. " + (chiede ? "Il modello più capace ne dà " + giuste(g, "modello") + " giuste, e le altre " + chiede + " volte si ferma e chiede la data che manca: " + sbagliate(g, "modello") + " sbagliate. " : "") + (g === "coppia" ? "«" + NOMI["documento-giusto"] + "» arriva a " + giuste(g, "documento-giusto") + ": i pezzi guasti sono due. " : "") + (da === a ? "Con le altre righe le risposte giuste sono " + da + ", come prima." : "Nelle altre righe le risposte giuste vanno da " + da + " a " + a + "."); };
    const bott = chiavi.map((k, i) => h("button", { onclick: () => mostra(i) }, CORTI[k])); mostra(2);
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Dov'è il guasto? Ogni riga è una prova, con 24 risposte vere."), h("div", { class: "riga m3k05-scelte" }, bott), quale, elenco, chiave(["nuova", "giusta"], ["chiede", "si ferma e chiede"], ["sbagliata", "sbagliata"]), esito);
  }

  /* scheda 2: due domande e quattro esiti, letti dalla tabella della lezione */
  function esiti(tabella) {
    const E = [...tabella.querySelectorAll("tbody tr")].map(r => [...r.children].map(c => c.textContent)); let arrivata = null, effetto = null;
    const caselle = E.map(([t], i) => h("li", null, h("span", { class: "num" }, String(i + 1)), t)), sotto = h("div", { "aria-live": "polite" });
    const si = [["Sì, l'ho visto", true], ["No", false]].map(([t, v]) => h("button", { onclick: () => { arrivata = v; mostra(); } }, t)), che = ["Sparisce quasi ogni volta", "Resta uguale", "Cambia, o compare più avanti"].map((t, i) => h("button", { onclick: () => { effetto = i; mostra(); } }, t));
    const mostra = () => { premuto(si, arrivata === null ? -1 : arrivata ? 0 : 1); premuto(che, arrivata === false ? -1 : effetto ?? -1); che.forEach(b => { b.disabled = arrivata !== true; });
      const k = arrivata === false ? 2 : arrivata && effetto !== null ? [0, 1, 3][effetto] : -1; caselle.forEach((x, i) => x.classList.toggle("scelto", i === k));
      sotto.replaceChildren(k < 0 ? h("p", { class: "esito" }, arrivata ? "E l'errore che cosa fa?" : "Prima di assolvere un sospettato, controlla che la modifica sia arrivata.") : h("dl", { class: "pannello" }, h("dt", null, "Esito"), h("dd", null, B(E[k][0])), h("dt", null, "Che cosa succede"), h("dd", null, E[k][1]), h("dt", null, "Che cosa concludi"), h("dd", null, E[k][2]))); };
    mostra();
    return h("div", { class: "banco" }, h("p", null, B("La modifica è arrivata al modello?")), h("div", { class: "riga m3k05-scelte" }, si), h("p", { class: "m3k05-seconda" }, B("Che cosa fa l'errore, ripetendo la prova?")), h("div", { class: "riga m3k05-scelte" }, che), h("ol", { class: "m3k05-esiti" }, caselle), sotto);
  }
  /* la stessa richiesta, cinque volte: con il guasto negli appunti, queste quattro prove rimettono un pezzo che era già giusto */
  function rilancia() {
    const L = ["niente", "richiesta-completa", "istruzioni-minime", "documento-giusto", "scheda-verificata"].map(k => giuste(GUASTO, k)); let n = 1;
    const elenco = h("div", { class: "m3k05-matrice" }), esito = h("p", { class: "esito", "aria-live": "polite" }), ancora = h("button", { class: "primo", onclick: () => { n++; mostra(); } }, "Rilancia, senza cambiare niente"), rifai = h("button", { onclick: () => { n = 1; mostra(); } }, "Ricomincia");
    const mostra = () => { const viste = L.slice(0, n), da = Math.min(...viste), a = Math.max(...viste), d = L[n - 1] - L[0]; elenco.replaceChildren(...viste.map((x, i) => h("div", null, h("span", null, i ? "Rilancio " + i : "Prima serie"), h("b", null, x + " su 24"), fila(x, 0, 24 - x, i ? "Rilancio " + i : "Prima serie")))); ancora.disabled = n === L.length;
      esito.textContent = n === 1 ? L[0] + " risposte giuste su 24. Rilancia: la richiesta è la stessa." : n === 2 ? (d > 0 ? "Sembra un miglioramento, e la richiesta è la stessa parola per parola. " : "") + "Dopo una modifica, avresti dato il merito a lei." : "La stessa richiesta, " + n + " serie: da " + da + " a " + a + " giuste. Senza la prova di confronto, una differenza così può sembrare l'effetto di una modifica."; };
    mostra();
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Sono risposte vere del centro corsi, con l'appunto superato fra i pezzi. I rilanci sono le quattro prove che rimettevano un pezzo già giusto: la richiesta restava uguale."), elenco, chiave(["nuova", "giusta"], ["sbagliata", "sbagliata"]), h("div", { class: "riga" }, ancora, rifai), esito);
  }

  /* scheda 3: la ricerca per metà, con i risultati veri della lezione: [prima metà, seconda metà, sbagliate, sbagliate] */
  const GIRI = [[[1, 8], [9, 16], 6, 0], [[1, 4], [5, 8], 0, 6], [[5, 6], [7, 8], 6, 0], [[5, 5], [6, 6], 0, 6]], REGOLE = 16, CASI = 6;
  function dimezza() {
    let k = 0, provato = false, sbagliato = false; const griglia = h("div", { class: "m3k05-regole", role: "img" }), corpo = h("div", { "aria-live": "polite" });
    const dentro = (n, [a, b]) => n >= a && n <= b, nome = ([a, b]) => a === b ? "Regola " + a : "Regole " + a + "-" + b;
    const mostra = () => { const fine = k === GIRI.length, [p, q, ep, eq] = GIRI[Math.min(k, GIRI.length - 1)];
      griglia.replaceChildren(...Array.from({ length: REGOLE }, (_, i) => h("i", { class: fine ? (i + 1 === 6 ? "trovata" : "fuori") : dentro(i + 1, p) ? "prima" : dentro(i + 1, q) ? "seconda" : "fuori" }, String(i + 1)))); griglia.setAttribute("aria-label", fine ? "Resta la regola 6." : "Ancora sospette: regole da " + p[0] + " a " + q[1] + ".");
      if (fine) { corpo.replaceChildren(h("p", { class: "bene" }, B("Resta la regola 6: "), "«quando conti i giorni considera solo quelli lavorativi». Quattro giri, " + GIRI.length * 2 * CASI + " risposte. Provarle una per volta ne avrebbe richieste " + REGOLE * CASI + "."), h("div", { class: "riga" }, h("button", { onclick: () => { k = 0; provato = sbagliato = false; mostra(); } }, "Ricomincia"))); return; }
      const lato = (m, e, classe) => h("div", { class: "m3k05-meta " + classe }, B(nome(m)), provato ? [h("div", { class: "m3k05-sei", role: "img", "aria-label": e + " sbagliate su " + CASI }, Array.from({ length: CASI }, () => h("i", { class: e ? "no" : "si" }))), h("span", null, "sbagliate: " + e + " su " + CASI)] : h("span", null, "da provare"));
      const scegli = primo => { const giusto = primo ? ep > 0 : eq > 0; if (giusto) { k++; provato = sbagliato = false; } else sbagliato = true; mostra(); };
      corpo.replaceChildren(...[h("p", { class: "passo-capo" }, "Giro " + (k + 1) + " di " + GIRI.length), h("div", { class: "m3k05-due" }, lato(p, ep, "prima"), lato(q, eq, "seconda")),
        provato ? h("div", null, h("p", { class: "esito" }, "Quale metà tieni?"), h("div", { class: "riga" }, h("button", { onclick: () => scegli(true) }, nome(p)), h("button", { onclick: () => scegli(false) }, nome(q)))) : h("div", { class: "riga" }, h("button", { class: "primo", onclick: () => { provato = true; mostra(); } }, "Prova le due metà")),
        sbagliato && h("p", { class: "avviso" }, "Con questa metà le risposte sono tutte giuste. La causa più probabile è nell'altra, dove l'errore resta.")].filter(Boolean)); };
    mostra();
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Le regole sono sedici, e si guardano sempre gli stessi sei iscritti: quelli con cui l'errore era uscito due volte su due."), griglia, corpo);
  }
  function ripeti() {
    const e = F.cursore("s32-f05-errore", "Quanto spesso esce l'errore", 1, 10, 3), n = F.cursore("s32-f05-riuscite", "Prove riuscite di fila con questa metà", 1, 15, 5), cento = h("div", { class: "m3k05-cento", role: "img" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const m = () => { const p = Number(e.i.value) / 10, k = Number(n.i.value), c = p === 1 ? 0 : 100 * (1 - p) ** k, t = Math.round(c), serve = p === 1 ? 1 : Math.ceil(Math.log(.05) / Math.log(1 - p) - 1e-9); e.o.textContent = p === 1 ? "ogni volta" : e.i.value + (e.i.value === "1" ? " volta su 10" : " volte su 10"); n.o.textContent = String(k);
      cento.replaceChildren(...Array.from({ length: 100 }, (_, i) => h("i", { class: i < t ? "no" : "" }))); const quanto = p === 1 ? "non può riuscire" : (k === 1 ? "riesce lo stesso, in una prova, " : "riesce lo stesso " + k + " volte di fila ") + (t === 0 ? "meno di una volta su cento" : t === 1 ? "circa una volta su cento" : t + " volte su cento"); cento.setAttribute("aria-label", "La metà colpevole " + quanto + ".");
      esito.textContent = "Se questa metà è la colpevole, " + quanto + ". " + (p === 1 ? "Con un errore che esce ogni volta il dimezzamento è netto." : "Per scendere sotto cinque su cento " + (serve === 1 ? "basta una prova riuscita." : "servono " + serve + " prove riuscite di fila.")); };
    [e.i, n.i].forEach(x => x.addEventListener("input", m)); m();
    return h("div", { class: "banco" }, h("p", null, B("E se l'errore non esce ogni volta?")), h("div", { class: "manopole" }, e.nodo, n.nodo), cento, h("p", { class: "chiave m3k05-chiave" }, h("span", null, h("i", { class: "q sbagliata" }), "su cento volte, quelle in cui la metà colpevole sembra innocente")), esito, h("p", { class: "piccolo" }, "Si parte dal caso della lezione: tre volte su dieci, cinque prove. Gli altri valori sono d'esempio e li scegli tu."));
  }

  /* scheda 4: le quattro combinazioni della coppia, e le due riparazioni */
  function coppia() {
    const N = [["nessuno", "coppia-b"], ["coppia-a", "coppia"]].map(r => r.map(g => sbagliate(g, "niente"))), rifatte = ["niente", "controlla", "richiesta-completa", "istruzioni-minime", "senza-memoria", "documento-giusto"].map(k => sbagliate("coppia-a", k)), da = Math.min(...rifatte), a = Math.max(...rifatte);
    const PRIMA = M3.dati.esempi["memoria-data"].pezzi[2][1].split("\n").find(x => x.startsWith("4.")).slice(3), SCHEDA = ["«quota pagata 176 euro»", "«quota 176 euro»"], REG = ["«" + PRIMA.replace(/\.$/, "") + "»", "«Chi ha la tessera socio ha uno sconto del 20% sulla quota: il rimborso si calcola sulla quota scontata»"];
    let x = 0, y = 0; const viste = new Set(["00"]), fs = h("p", { class: "m3k05-frase" }), fr = h("p", { class: "m3k05-frase" }), mappa = h("div", { class: "m3k05-quattro" }), dopo = h("div", { "aria-live": "polite" });
    const mk = (nomi, fare) => nomi.map((t, i) => h("button", { onclick: () => { fare(i); viste.add("" + x + y); mostra(); } }, t)), bs = mk(["Com'era", "Semplificata"], i => { x = i; }), br = mk(["Com'era", "Riscritto"], i => { y = i; });
    const mostra = () => { premuto(bs, x); premuto(br, y); fs.textContent = SCHEDA[x]; fr.textContent = REG[y]; fs.classList.toggle("cambiata", x === 1); fr.classList.toggle("cambiata", y === 1); const n = N[x][y];
      const casella = (i, j) => h("div", { class: [i === x && j === y ? "qui" : "", viste.has("" + i + j) && N[i][j] ? "errori" : ""].join(" ").trim() }, viste.has("" + i + j) ? h("b", null, String(N[i][j])) : h("b", { class: "ignota", "aria-label": "ancora da guardare" }, "?"), h("span", null, i ? "scheda semplificata" : "scheda com'era"), h("span", null, j ? "regolamento riscritto" : "regolamento com'era"));
      mappa.replaceChildren(casella(0, 0), casella(0, 1), casella(1, 0), casella(1, 1));
      dopo.replaceChildren(fila(24 - n, 0, n, "Questa combinazione"), h("p", { class: "esito" }, "Sbagliate: " + n + " su 24. " + (x && y ? "L'assistente legge 176, vede che la persona è socia e toglie un altro 20%: lo sconto viene applicato due volte." : x ? "La scheda semplificata fa qualche danno. Rifacendo la prova, da " + da + " a " + a + "." : y ? "Il regolamento riscritto, da solo, non fa niente." : "I due testi com'erano: nessun errore.")),
        viste.size === 4 ? h("p", { class: "bene" }, B("Le hai guardate tutte e quattro. "), "Insieme le due modifiche danno " + N[1][1] + " errori. La scheda da sola, rifacendo la prova, ne dà da " + da + " a " + a + ": insieme sono circa il doppio, e nessun pezzo da solo riproduce tutto l'errore.") : h("p", { class: "piccolo" }, "Combinazioni guardate: " + viste.size + " su 4.")); };
    mostra();
    return h("div", { class: "banco" }, h("p", { class: "m3k05-voce" }, B("La scheda")), h("div", { class: "riga m3k05-scelte" }, bs), fs, h("p", { class: "m3k05-voce" }, B("Il regolamento")), h("div", { class: "riga m3k05-scelte" }, br), fr, h("p", { class: "piccolo m3k05-spazio" }, "Risposte sbagliate su 24:"), mappa, dopo);
  }
  function ripara() {
    const V = [["Lascia tutto com'è", "niente", () => "I due pezzi sono guasti."], ["Rimetti a posto la scheda", "scheda-verificata", () => "Conviene riparare il pezzo che, corretto, sistema tutti i casi: qui è la scheda."], ["Rimetti a posto il regolamento", "documento-giusto", n => "Resta il danno della scheda: " + (24 - n) + " risposte sbagliate in questa serie, " + sbagliate("coppia-a", "niente") + " nella prova con la sola scheda semplificata."]];
    const corpo = h("div", { "aria-live": "polite" }), bott = V.map(([t], i) => h("button", { onclick: () => mostra(i) }, t)), mostra = i => { const [t, k, f] = V[i], n = giuste("coppia", k); premuto(bott, i); corpo.replaceChildren(h("div", { class: "m3k05-matrice" }, h("div", { class: n === 24 ? "tutte" : "" }, h("span", null, t), h("b", null, n + " su 24"), fila(n, 0, 24 - n, t))), h("p", { class: "esito" }, "Giuste: " + n + " su 24. " + f(n))); }; mostra(0);
    return h("div", { class: "banco" }, h("p", null, B("Quale dei due conviene riparare?")), h("div", { class: "riga m3k05-scelte" }, bott), corpo);
  }

  /* infografica operativa: i sei consigli della lezione, uno per riquadro */
  function operativa() {
    const riquadro = (i, t) => { const x = i % 2 ? 436 : 28, y = 98 + Math.floor(i / 2) * 178; return [scatola(x, y, 396, 168), numero(x + 25, y + 29, i + 1), scritta(x + 48, y + 35, t, { "font-size": 16, "font-weight": 700 })]; };
    const nota = (x, y, r) => scritta(x, y, r, { "font-size": 13.5, fill: C.due }, 1.35), tessera = (x, y, w, t, attr = {}, col = C.testo, a = 32) => [s("rect", { x, y, width: w, height: a, rx: 8, fill: C.spenta, ...attr }), centro(x + w / 2, y + a / 2 + 5, t, { "font-size": 13.5, fill: col })], vuota = { fill: "none", stroke: C.campo, "stroke-width": 1.5, "stroke-dasharray": "5 4" };
    const COL = [["Che cosa cambio", "tolgo gli appunti"], ["Che cosa mi aspetto", "l'errore sparisce"], ["Che cosa è successo", giuste(GUASTO, "senza-memoria") + " giuste su 24"]];
    const pallini = (y, colore) => Array.from({ length: 12 }, (_, i) => s("circle", { cx: 562 + i * 21, cy: y, r: 7.5, fill: colore }));
    const quadretti = (x0, y, n, vivi) => Array.from({ length: n }, (_, i) => s("rect", { x: x0 + i * 22, y, width: 18, height: 18, rx: 4, fill: vivi(i) ? C.verde : C.spenta }));
    const svg = tela(860, 650, "Sei consigli per cambiare una cosa alla volta: scrivere una riga per prova, sostituire i dati e togliere istruzioni e note, verificare che la modifica sia arrivata, far girare anche la versione di partenza, dimezzare quando i sospetti sono molti, cercare che cosa hanno in comune due pezzi che tolti separati fanno sparire l'errore.",
      testata("Da portare via", "Il foglio delle prove"),
      riquadro(0, "Una riga per prova"), COL.map(([t, v], i) => { const x = 42 + i * 124; return [s("rect", { x, y: 148, width: 120, height: 30, rx: 6, fill: C.verde }), centro(x + 60, 168, t.replace("Che cosa ", ""), { "font-size": 13.5, "font-weight": 700, fill: "#fff" }), s("rect", { x, y: 182, width: 120, height: 36, rx: 6, fill: C.tenue }), centro(x + 60, 205, v, { "font-size": 13 })]; }), nota(44, 246, "Un esempio, dal guasto negli appunti."),
      riquadro(1, "Sostituisci o togli"), scritta(454, 171, "I dati", { "font-size": 14, "font-weight": 700 }), tessera(590, 150, 82, "sospetti"), versoDestra(680, 166, 702), tessera(708, 150, 112, "presi alla fonte", { fill: C.chiaro }), scritta(454, 217, "Istruzioni e note", { "font-size": 14, "font-weight": 700 }), tessera(590, 196, 82, "sospette"), versoDestra(680, 212, 702), tessera(708, 196, 112, "tolte", vuota, C.due), nota(454, 250, "Le due mosse rispondono a domande diverse."),
      riquadro(2, "La modifica è arrivata?"), tessera(44, 336, 110, "la modifica", { fill: C.chiaro }, C.testo, 38), tratto("M162 355 H196", C.verde, 3.5, { "stroke-dasharray": "1 8" }), s("circle", { cx: 218, cy: 355, r: 17, fill: C.carta, stroke: C.petrolio, "stroke-width": 3 }), centro(218, 362, "?", { "font-size": 19, "font-weight": 700, fill: C.petrolio }), tratto("M242 355 H268", C.verde, 3.5, { "stroke-dasharray": "1 8" }), tratto("M264 348 L272 355 L264 362", C.verde, 3.5), tessera(282, 336, 110, "il modello", { fill: C.petrolio }, "#fff", 38), nota(44, 406, ["Verificalo prima di scartare un'ipotesi."]),
      riquadro(3, "Fai girare anche la partenza"), scritta(454, 347, "di partenza", { "font-size": 14 }), pallini(342, C.campo), scritta(454, 379, "modificata", { "font-size": 14 }), pallini(374, C.verde), nota(454, 418, "Lo stesso numero di volte."),
      riquadro(4, "Con molti sospetti, dimezza"), quadretti(44, 508, 16, i => i < 8), quadretti(44, 532, 8, i => i > 3), quadretti(132, 556, 4, i => i < 2), nota(290, 548, ["due metà per volta"]), nota(44, 595, ["Se sono più di quattro o cinque,", "su casi in cui l'errore esce sempre."]),
      riquadro(5, "Due pezzi, tolti separati"), s("circle", { cx: 530, cy: 541, r: 37, fill: C.chiaro, stroke: C.verde, "stroke-width": 2.5 }), s("circle", { cx: 578, cy: 541, r: 37, fill: C.tinta, "fill-opacity": .75, stroke: C.petrolio, "stroke-width": 2.5 }), centro(554, 548, "?", { "font-size": 20, "font-weight": 700 }), nota(636, 524, ["Se con l'uno o con l'altro", "l'errore sparisce, cerca", "che cosa hanno in comune."]));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Il foglio delle prove")), h("div", { class: "specchio-griglia" },
      h("div", null, h("b", null, "1. Una riga per prova"), h("dl", { class: "m3k05-riga" }, COL.map(([t, v]) => [h("dt", null, t), h("dd", null, v)])), h("p", { class: "piccolo" }, "Un esempio, dal guasto negli appunti.")),
      h("div", null, h("b", null, "2. Sostituisci o togli"), h("p", null, "I dati si sostituiscono con quelli presi alla fonte. Istruzioni e note si tolgono.")),
      h("div", null, h("b", null, "3. La modifica è arrivata?"), h("p", null, "Verificalo prima di scartare un'ipotesi.")),
      h("div", null, h("b", null, "4. Fai girare anche la partenza"), h("p", null, "Lo stesso numero di volte della versione modificata.")),
      h("div", null, h("b", null, "5. Con molti sospetti, dimezza"), h("p", null, "Se sono più di quattro o cinque, su casi in cui l'errore esce sempre.")),
      h("div", null, h("b", null, "6. Due pezzi, tolti separati"), h("p", null, "Se con l'uno o con l'altro l'errore sparisce, cerca che cosa hanno in comune."))));
    return F.tavola(svg, stretto, "Il foglio delle prove");
  }

  /* il caso, dalla seconda domanda di controllo della lezione e dalla sua risposta */
  const PASSI = [
    ["Un agente ignora una regola. Per capire perché, un collega la riscrive in maiuscolo, la sposta in cima e passa a un modello più recente. Ora la rispetta. Che cosa gli proponi prima di festeggiare?", [
      ["Tenere tutte e tre le modifiche: insieme funzionano", false, "Non sai quale delle tre serve, e il costo del modello si paga ogni giorno."],
      ["Tornare indietro su due delle tre modifiche, una per volta", true, "Così vedi se una basta da sola. Finché restano insieme, i sospetti sono tre."],
      ["Aggiungere una quarta modifica, per sicurezza", false, "I sospetti diventerebbero quattro. Prima l'elenco va accorciato."]]],
    ["Siete tornati al testo minuscolo, poi al modello di prima. La regola, spostata in cima, viene ancora rispettata. Che cosa fate delle altre due modifiche?", [
      ["Le lasciate fuori tutte e due", true, "Se basta aver spostato la regola in cima, il maiuscolo non serve e il modello nuovo nemmeno."],
      ["Rimettete il modello nuovo: è più recente", false, "Costa di più e può comportarsi in modo diverso altrove. Qui la regola viene rispettata anche senza."],
      ["Le rimettete tutte e due: serviranno per la prossima regola ignorata", false, "Fra un mese, quando un'altra regola verrà ignorata, conviene sapere quale mossa funziona invece di ripeterle tutte."]]],
    ["Resta un dubbio. Prima la regola veniva ignorata una volta su quattro, e il collega ha provato due volte. Che cosa gli chiedi ancora?", [
      ["Niente: due prove riuscite bastano", false, "Con un errore che esce una volta su quattro, due prove riuscite capitano anche senza aver cambiato niente."],
      ["Di domandare al modello perché prima la ignorava", false, "Avresti una spiegazione, e il dubbio resterebbe: per sapere se le modifiche contano serve un confronto con la versione di prima."],
      ["Di far girare di nuovo la versione vecchia", true, "Forse nessuna delle tre modifiche c'entra. La versione vecchia, rilanciata oggi, è la prova di confronto."]]]];

  M3.lezioni[5] = [TITOLO, MINUTI + 15, () => {
    const v = vecchia().map(x => typeof x === "function" ? x() : x);
    return [v[0], F.rotta([["Guarda", "s32-f05-guarda"], ["Cambia un pezzo", "s32-f05-prova"], ["Dimezza", "s32-f05-dimezza"], ["Il modello, e chi prova", "s32-f05-condizioni"], ["Porta via", "s32-f05-sintesi"], ["Mettiti alla prova", "s32-f05-verifica"]]),
      F.blocco("s32-f05-guarda", concettuale()),
      F.blocco("s32-f05-prova",
        F.scheda(1, "Un pezzo per volta", "Si cambia un pezzo solo, si lascia fermo il resto, si guarda se il risultato cambia. Scegli quanti pezzi cambiare, poi guarda com'è andata con i sei guasti del centro corsi.", [sospetti(), matrice()], v.slice(1, 11)),
        F.scheda(2, "Quattro esiti, e una prova di confronto", "Una prova può confermare l'ipotesi o smentirla, e può finire in altri due modi. Rispondi alle due domande, poi rilancia una richiesta senza toccarla.", [esiti(v[13]), rilancia()], v.slice(11, 19))),
      F.blocco("s32-f05-dimezza",
        F.scheda(3, "Quando i sospetti sono molti", "Provarli uno per volta costa troppo, e si taglia a metà. Prova le due metà, tieni quella in cui l'errore resta, e ricomincia da lì.", [dimezza(), ripeti()], v.slice(19, 27)),
        F.scheda(4, "Quando le cause sono due", "A volte un pezzo da solo fa poco o niente, e insieme a un altro fa molto. Cambia i due testi e guarda tutte e quattro le combinazioni.", [coppia(), ripara()], v.slice(27, 32)),
        F.scheda(5, "Un guasto a caso", "Adesso l'indagine è tua. Prima di provare un intervento, leggi i pezzi e scegli il tuo sospettato.", v.slice(32, 35))),
      F.blocco("s32-f05-condizioni", M3.aggiunte?.condizioni(6), M3.aggiunte?.affidare(7)), /* aggiunte del 30 dicembre 2026, in causa-h.js */
      F.blocco("s32-f05-sintesi", operativa()),
      F.blocco("s32-f05-verifica", F.scheda(8, "Mettiti alla prova: tre modifiche insieme", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "Si torna indietro una modifica per volta, e si fa girare di nuovo la versione vecchia: fra un mese saprete quale mossa funziona.")), v[36][0], v[36][1][0])];
  }];
}

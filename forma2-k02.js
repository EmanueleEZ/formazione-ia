"use strict";
/* Forma nuova della lezione «Da dove vengono i casi» (chiave 2 del modulo 2).
   Il testo completo è quello di valutare-a.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js (window.FORMA).
   I conteggi delle segnalazioni vengono da dati/segnalazioni.json; i voti di GPT-4 e quelli delle radiografie si leggono dalle tabelle e dal testo della lezione.
   L'archivio della scheda 3 è d'esempio, e la pagina lo dice. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { B, it } = M1, { s, C, scritta, numero, versoDestra, scatola } = F, [TITOLO, MINUTI, vecchia] = M2.lezioni[2];
  const centro = (x, y, righe, attr, passo) => scritta(x, y, righe, { "text-anchor": "middle", ...attr }, passo);
  const pallino = (x, y, r, giusto = true) => s("circle", { cx: x, cy: y, r: giusto ? r : r - 1.25, fill: giusto ? C.verde : C.carta, stroke: giusto ? null : C.petrolio, "stroke-width": giusto ? null : 2.5 });
  const tratto = (d, colore = C.verde, w = 3) => s("path", { d, fill: "none", stroke: colore, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" });
  const celle = nodo => [...nodo.querySelectorAll("tbody tr")].map(r => [...r.children].map(c => c.textContent)), valore = t => Number(t.replace("%", "").replace(",", "."));
  const giusta = c => M2.giusto(c, c.v1[0]), conta = l => ({ ok: l.filter(giusta).length, n: l.length }), su = x => x.ok + " su " + x.n, cento = x => M2.cento(x.ok, x.n);
  const gruppo = tipo => M2.chiari().filter(c => !tipo || c.t.includes(tipo));

  /* infografica concettuale: le stesse risposte, tre raccolte, tre voti. Le tre raccolte si toccano e accendono i loro pallini */
  function concettuale() {
    const f = conta(gruppo("f")), d = conta(gruppo("d")), t = conta(gruppo());
    const RACCOLTE = [["Solo le facili", f, "Se inventi dieci segnalazioni a mente ti verranno quasi tutte facili, e il voto sarà vicino a questo. Parla di quella raccolta."],
      ["Tutte e " + t.n, t, "È una media fra gli altri due voti. La decide chi compone la raccolta: qui le difficili sono " + d.n + " su " + t.n + "."],
      ["Solo le difficili", d, "Lo strumento è lo stesso e il tono inganna. Questa raccolta mostra dove sbaglia; il suo voto non prevede come andrà nell'uso."]];
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca una raccolta"), " per vedere quali segnalazioni contiene.");
    const campo = (x, y, colonne, g) => Array.from({ length: g.n }, (_, i) => pallino(x + Math.floor(i / 10) * 25, y + (i % 10) * 21, 8.5, i < g.ok));
    const facili = s("g", { class: "m2k02-parte" }, scatola(28, 134, 459, 284), scritta(48, 164, "Facili: " + f.n, { "font-size": 16, "font-weight": 700 }), campo(58, 192, 17, f), scritta(48, 408, "Sbagliate " + (f.n - f.ok) + " su " + f.n, { "font-size": 13.5, fill: C.due }));
    const diff = s("g", { class: "m2k02-parte" }, scatola(497, 134, 335, 284), scritta(517, 164, "Difficili, il tono inganna: " + d.n, { "font-size": 16, "font-weight": 700 }), campo(540, 192, 11, d), scritta(517, 408, "Sbagliate " + (d.n - d.ok) + " su " + d.n, { "font-size": 13.5, fill: C.due }));
    const X = [28, 300, 572], carte = RACCOLTE.map(([nome, g], i) => { const x = X[i], w = 260, q = [1, f.n / t.n, 0][i], L = w - 32; return s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": nome + ": " + su(g) },
      s("rect", { x, y: 474, width: w, height: 112, rx: 14, fill: C.carta, stroke: C.bordo, "stroke-width": 1.5 }), scritta(x + 16, 500, nome, { "font-size": 15, "font-weight": 700 }), scritta(x + 16, 544, cento(g), { "font-size": 34, "font-weight": 700, fill: C.verde }), scritta(x + w - 16, 541, su(g), { "font-size": 14.5, "text-anchor": "end" }),
      q > 0 && s("rect", { x: x + 16, y: 560, width: L * q - (q < 1 ? 1.5 : 0), height: 12, rx: 3, fill: C.spenta }), q < 1 && s("rect", { x: x + 16 + L * q + (q ? 1.5 : 0), y: 560, width: L * (1 - q) - (q ? 1.5 : 0), height: 12, rx: 3, fill: C.petrolio })); });
    const dici = i => { carte.forEach((g, k) => g.classList.toggle("acceso", k === i)); facili.classList.toggle("spenta", i === 2); diff.classList.toggle("spenta", i === 0); voce.replaceChildren(B(RACCOLTE[i][0] + ": " + cento(RACCOLTE[i][1]) + ". "), RACCOLTE[i][2]); };
    carte.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => dici(i))));
    const svg = F.tela(860, 660, "Le " + t.n + " segnalazioni con risposta chiara, divise in " + f.n + " facili e " + d.n + " difficili. Lo stesso assistente prende " + cento(f) + " sulle sole facili, " + cento(t) + " su tutte, " + cento(d) + " sulle sole difficili.",
      F.testata("Stesso assistente, stesse risposte", "Il voto complessivo lo decide chi compone la raccolta"),
      numero(43, 111, 1), scritta(66, 117, "Le segnalazioni provate", { "font-size": 16, "font-weight": 700 }), pallino(560, 111, 8), scritta(575, 116, "risposta giusta", { "font-size": 13.5 }), pallino(702, 111, 8, false), scritta(717, 116, "sbagliata", { "font-size": 13.5 }), facili, diff,
      numero(43, 447, 2), scritta(66, 453, "Tre raccolte, tre voti", { "font-size": 16, "font-weight": 700 }), s("rect", { x: 560, y: 441, width: 22, height: 12, rx: 3, fill: C.spenta }), scritta(589, 452, "facili", { "font-size": 13.5 }), s("rect", { x: 650, y: 441, width: 22, height: 12, rx: 3, fill: C.petrolio }), scritta(679, 452, "difficili", { "font-size": 13.5 }), carte,
      numero(43, 621, 3), scritta(66, 617, "E nell'uso?", { "font-size": 16, "font-weight": 700 }), scritta(66, 638, "Le proporzioni sono quelle in cui i casi arrivano. Si vedono con casi presi a sorte dal lavoro vero.", { "font-size": 13.5, fill: C.due }));
    const spiega = h("p", { class: "m2k02-dice", "aria-live": "polite" });
    const voci = RACCOLTE.map(([nome, g, testo], i) => { const q = [1, f.n / t.n, 0][i], li = h("li", { tabindex: 0, role: "button" }, h("b", null, nome), h("strong", null, cento(g)), h("span", null, su(g)), h("div", { class: "m2k02-striscia", "aria-hidden": "true" }, q > 0 && h("i", { style: "flex-grow:" + q }), q < 1 && h("i", { class: "d", style: "flex-grow:" + (1 - q) }))), apri = () => { spiega.textContent = testo; li.append(spiega); };
      li.addEventListener("click", apri); li.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); apri(); } }); return li; });
    const mucchio = (nome, g) => h("div", { class: "m2k02-mucchio" }, h("b", null, nome + ": " + g.n), h("div", { class: "m2k02-punti", "aria-hidden": "true" }, Array.from({ length: g.n }, (_, i) => h("i", { class: i < g.ok ? "" : "no" }))), h("span", { class: "piccolo" }, "Sbagliate " + (g.n - g.ok) + " su " + g.n)), giu = () => h("div", { class: "freccia", "aria-hidden": "true" });
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Stesso assistente, stesse risposte"), h("b", null, "Il voto complessivo lo decide chi compone la raccolta")),
      h("div", { class: "info-flusso" }, h("div", { class: "info-passo" }, h("span", { class: "num" }, "1"), h("b", null, "Le segnalazioni provate"), h("p", { class: "piccolo" }, "Pallino pieno: risposta giusta. Vuoto: sbagliata."), mucchio("Facili", f), mucchio("Difficili, il tono inganna", d)), giu(),
        h("div", { class: "info-passo" }, h("span", { class: "num" }, "2"), h("b", null, "Tre raccolte, tre voti"), h("p", { class: "piccolo" }, "Tocca una raccolta. La striscia dice quante facili (grigio) e quante difficili (blu) contiene."), h("ol", { class: "pila m2k02-pila" }, voci)), giu(),
        h("div", { class: "info-passo" }, h("span", { class: "num" }, "3"), h("b", null, "E nell'uso?"), h("p", { class: "piccolo" }, "Le proporzioni sono quelle in cui i casi arrivano. Si vedono con casi presi a sorte dal lavoro vero."))));
    return F.tavola(svg, stretto, "Il voto complessivo lo decide chi compone la raccolta", h("div", { class: "solo-largo" }, voce));
  }

  /* scheda 2: i voti di marzo e di giugno secondo quanti numeri primi ci sono nella prova. I sei voti vengono dalla tabella della lezione */
  function verdetto(tabella) {
    const [primi, altri, meta] = celle(tabella), c = F.cursore("s31-f02-primi", "Numeri primi nella prova", 0, 100, 100); c.i.step = 5;
    const strip = h("div", { class: "m2k02-numeri", role: "img" }), barre = h("div", { class: "barre" }), esito = h("p", { class: "m2k02-esito", "aria-live": "polite" });
    const m = () => { const q = Number(c.i.value) / 100, [mar, giu] = [1, 2].map(k => valore(primi[k]) * q + valore(altri[k]) * (1 - q)), n = Math.round(q * 20); c.o.textContent = c.i.value + "%";
      strip.replaceChildren(...Array.from({ length: 20 }, (_, i) => h("i", { class: i < n ? "primo-n" : "" }))); strip.setAttribute("aria-label", n + " quadretti su 20 sono numeri primi");
      barre.replaceChildren(barra("Marzo", mar / 100, "coda"), barra("Giugno", giu / 100));
      const detto = q === 1 ? primi[3] : q === 0 ? altri[3] : q === .5 ? meta[3] : null, voti = it(mar, 1) + "% a marzo, " + it(giu, 1) + "% a giugno."; esito.replaceChildren(...(detto ? ["Con questa raccolta concluderesti: ", B("«" + detto + "»."), " I voti sono " + voti] : ["Con questa raccolta i voti sono " + voti])); };
    c.i.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole" }, c.nodo), strip, h("p", { class: "chiave" }, h("span", null, h("i", { class: "q nuova" }), "numeri primi"), h("span", null, h("i", { class: "q passato" }), "numeri non primi")), barre, esito,
      h("p", { class: "piccolo" }, "Ai due estremi e a metà i voti si ricavano dai dati dello studio. Negli altri punti la pagina calcola la media fra i due estremi."));
  }

  /* scheda 3: cinque modi di prendere dodici casi da un archivio d'esempio. Ogni ufficio ha trenta richieste, le più recenti in alto */
  const UFFICI = 4, PER = 30, TUTTI = UFFICI * PER, QUANTI = 12, DURE = new Set([4, 17, 26, 38, 45, 57, 63, 74, 88, 95, 106, 113]);
  function pesca() {
    const dure = [...DURE], serie = Array.from({ length: TUTTI }, (_, i) => i), griglia = h("div", { class: "m2k02-archivio", role: "img" }), numeri = h("div", { class: "numeri" }), esito = h("p", { class: "m2k02-esito", "aria-live": "polite" });
    const MODI = [["A sorte", () => M2.pesca(serie, QUANTI), "È un campione vero", d => "Risponde a «quanto sbaglierà nell'uso?». Di casi difficili qui " + (d === 0 ? "non ce n'è nessuno" : d === 1 ? "ce n'è uno solo" : "ce ne sono " + d) + ". Un campione vero può contenerne pochissimi, e non dirti niente su come il sistema li tratta."],
      ["Scelti perché difficili", () => dure, "È una raccolta dei difficili", () => "Risponde a «dove sbaglia?». Il suo voto non prevede niente, perché nell'archivio i difficili sono " + dure.length + " su " + TUTTI + "."],
      ["I primi della cartella", () => serie.filter(i => i % PER < 3), "Non è un campione vero", () => "Sono i più recenti. Il resto del periodo non c'è."],
      ["Quelli di un collega", () => serie.filter(i => i >= PER && i < PER + QUANTI), "Non è un campione vero", () => "Arrivano tutti dal suo ufficio. Gli altri tre non ci sono."],
      ["Quelli che ricordi", () => [...dure.slice(0, 9), 11, 51, 100], "Non è un campione vero", () => "Sono i più strani."]];
    const bott = MODI.map(([nome], k) => h("button", { "aria-pressed": "false", onclick: () => mostra(k) }, nome));
    const mostra = k => { const [, prendi, titolo, detto] = MODI[k], p = new Set(prendi()), d = [...p].filter(i => DURE.has(i)).length, u = new Set([...p].map(i => Math.floor(i / PER))).size; bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));
      griglia.replaceChildren(...Array.from({ length: UFFICI }, (_, j) => h("div", null, h("small", null, "Ufficio " + (j + 1)), h("div", null, serie.slice(j * PER, j * PER + PER).map(i => h("i", { class: ((DURE.has(i) ? "d" : "") + (p.has(i) ? " preso" : "")).trim() })))))); griglia.setAttribute("aria-label", "Archivio di " + TUTTI + " richieste: " + p.size + " prese, da " + u + (u === 1 ? " ufficio" : " uffici") + ", " + d + " difficili");
      numeri.replaceChildren(h("div", null, B(d + " su " + p.size), h("span", null, "difficili fra i casi presi")), h("div", null, B(dure.length + " su " + TUTTI), h("span", null, "difficili nell'archivio")), h("div", null, B(u + " su " + UFFICI), h("span", null, "uffici presenti")));
      esito.replaceChildren(B(titolo + ". "), detto(d)); };
    mostra(0);
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Prendi " + QUANTI + " casi dall'archivio"), h("div", { class: "riga m2k02-modi" }, bott), griglia, h("p", { class: "chiave" }, h("span", null, h("i", { class: "m2k02-segno d" }), "un caso difficile"), h("span", null, h("i", { class: "m2k02-segno" }), "un caso facile"), h("span", null, h("i", { class: "m2k02-segno preso" }), "preso")), numeri, esito,
      h("p", { class: "piccolo" }, "L'archivio è d'esempio, con tutti i suoi numeri: " + TUTTI + " richieste di quattro uffici, le più recenti in alto. Tocca ancora «A sorte» per una pesca nuova."));
  }

  /* scheda 4: il voto delle radiografie secondo le lastre usate, e quanto si ottiene guardando solo l'ospedale */
  function lastre(nodo) {
    const [insieme, primo, secondo, terzo] = celle(nodo).map(r => valore(r[1])), solo = valore(nodo.textContent.match(/si arrivava a (0,\d+)/)[1]);
    const RIGHE = [["I due ospedali insieme", insieme, [1, 1], "È più alto del voto in ciascuna delle due parti. Per una media sarebbe impossibile: la spiegazione è nell'ultima riga."],
      ["Solo il primo ospedale", primo, [1, 0], "Il voto è più basso di quello sull'insieme."], ["Solo il secondo ospedale", secondo, [0, 1], "Anche qui il voto è più basso di quello sull'insieme."],
      ["Un terzo ospedale, mai visto", terzo, [0, 0], "Qui i malati erano pochi e il voto è incerto."], ["Le lastre in ordine di ospedale, senza guardare i polmoni", solo, [1, 1], "Ecco l'indizio. Nella raccolta del primo ospedale la polmonite era molto più frequente: bastava capire da dove veniva la lastra per indovinare spesso."]];
    const esito = h("p", { class: "m2k02-esito", "aria-live": "polite" }), quadro = (nome, quante, detto) => h("div", null, h("b", null, nome), h("div", { class: "m2k02-lastre", "aria-hidden": "true" }, Array.from({ length: 100 }, (_, i) => h("i", { class: i < quante ? "malata" : "" }))), h("span", null, detto));
    const ospedali = [quadro("Primo ospedale", 33, "polmonite in una lastra su tre"), quadro("Secondo ospedale", 1, "polmonite in circa una su cento")];
    const bott = RIGHE.map(([nome, v], i) => h("button", { class: "m2k02-misura", "aria-pressed": "false", onclick: () => mostra(i) }, h("span", null, nome), h("b", null, it(v, 3)), h("u", { "aria-hidden": "true" }, h("i", { style: "left:" + (200 * v - 100) + "%" }))));
    const mostra = k => { bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k))); ospedali.forEach((o, i) => o.classList.toggle("spento", !RIGHE[k][2][i])); esito.replaceChildren(B(it(RIGHE[k][1], 3) + ". "), RIGHE[k][3]); };
    mostra(0);
    return h("div", { class: "banco" }, h("div", { class: "m2k02-ospedali" }, ospedali), h("p", { class: "piccolo" }, "Ogni quadretto è una lastra su cento; quelli blu sono di polmonite."), h("div", { class: "m2k02-misure" }, bott), h("div", { class: "m2k02-assi", "aria-hidden": "true" }, h("span", null, "0,5: tirare a caso"), h("span", null, "1: non sbagliare mai")), esito);
  }

  /* scheda 5: l'assistente contro la regola «rispondi sempre ordinaria», al variare delle proporzioni. Le due quote dell'assistente vengono dai dati */
  function regola() {
    const u = conta(gruppo("U")), o = conta(gruppo("O")), c = F.cursore("s31-f02-ordinarie", "Ordinarie nella raccolta", 5, 95, 70), barre = h("div", { class: "barre" }), urg = h("div", { class: "barre" }), esito = h("p", { class: "m2k02-esito", "aria-live": "polite" }); c.i.step = 5;
    urg.append(barra("L'assistente", u.ok / u.n, "coda", su(u)), barra("Sempre «ordinaria»", 0, "", "0 su " + u.n));
    const m = () => { const q = Number(c.i.value) / 100, a = u.ok / u.n * (1 - q) + o.ok / o.n * q; c.o.textContent = c.i.value + "%"; barre.replaceChildren(barra("L'assistente", a, "coda"), barra("Sempre «ordinaria»", q));
      esito.textContent = q > a ? "La regola prende il voto più alto, e non ha letto niente. Di urgenze continua a non trovarne nessuna." : "La regola, senza leggere, arriva a " + c.i.value + "%. Un voto dell'assistente lì intorno, da solo, non dice che stia facendo qualcosa. Guarda le urgenze trovate."; };
    c.i.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole" }, c.nodo), h("p", { class: "m2k02-capo" }, B("Risposte giuste in tutto")), barre, h("p", { class: "m2k02-capo" }, B("Urgenze trovate")), urg, esito,
      h("p", { class: "piccolo" }, "L'assistente è la prima versione dello sportello: " + su(o) + " sulle ordinarie, " + su(u) + " sulle urgenti. Cambiando le proporzioni la pagina rifà la media. Nella nostra raccolta le ordinarie sono " + o.n + " su " + (o.n + u.n) + ", il " + M2.cento(o.n, o.n + u.n) + "."));
  }

  /* infografica operativa: due raccolte dal lavoro vero, e tre controlli */
  function operativa() {
    const DURI = [7, 18, 31, 45, 52, 66, 75], titolo = (x, y, n, t) => [numero(x, y, n), scritta(x + 23, y + 6, t, { "font-size": 16, "font-weight": 700 })], caso = (x, y, duro, r = 6) => s("circle", { cx: x, cy: y, r, fill: duro ? C.petrolio : C.spenta });
    const pillola = (x, y, w, t, pieno) => [s("rect", { x, y, width: w, height: 34, rx: 17, fill: pieno ? C.verde : C.carta, stroke: C.verde, "stroke-width": 2 }), centro(x + w / 2, y + 22, t, { "font-size": 14, "font-weight": 700, fill: pieno ? "#fff" : C.testo })];
    const svg = F.tela(860, 652, "Come componi la raccolta. Una raccolta è pescata a sorte dal lavoro vero, per sapere quanto sbaglia. L'altra è di casi difficili, presi dagli errori veri o costruiti apposta, per sapere dove; ci aggiungi ogni errore vero. Due voti, mai la media. Poi tre controlli: il risultato per gruppo, il confronto con una regola stupida, la risposta giusta che cambia.",
      F.testata("Da portare via", "Due raccolte, due voti, tre controlli"),
      scatola(28, 104, 150, 176), centro(103, 134, "Il lavoro vero", { "font-size": 16, "font-weight": 700 }), Array.from({ length: 80 }, (_, i) => caso(46 + (i % 10) * 12.7, 156 + Math.floor(i / 10) * 15, DURI.includes(i), 4.5)),
      scatola(28, 346, 150, 82), centro(103, 383, ["Errori veri,", "già successi"], { "font-size": 14.5, "font-weight": 700 }, 1.35), scatola(28, 440, 150, 82), centro(103, 477, ["Casi costruiti", "apposta"], { "font-size": 14.5, "font-weight": 700 }, 1.35),
      versoDestra(186, 190, 218), versoDestra(186, 387, 218), versoDestra(186, 481, 218),
      scatola(226, 104, 304, 176), titolo(253, 134, 1, "Pescata a sorte"), Array.from({ length: 24 }, (_, i) => caso(254 + (i % 12) * 22, 176 + Math.floor(i / 12) * 24, i === 15)), scritta(246, 240, ["Ti dice quanto", "sbaglia."], { "font-size": 14, fill: C.due }), pillola(404, 228, 108, "primo voto", true),
      s("line", { x1: 458, y1: 284, x2: 458, y2: 340, stroke: C.campo, "stroke-width": 2.5, "stroke-dasharray": "5 5" }), s("rect", { x: 340, y: 295, width: 180, height: 34, rx: 8, fill: C.tenue }), centro(430, 317, "due voti, mai la media", { "font-size": 14.5, "font-weight": 700 }),
      scatola(226, 346, 304, 176), titolo(253, 376, 2, "Casi difficili"), Array.from({ length: 24 }, (_, i) => caso(254 + (i % 12) * 22, 418 + Math.floor(i / 12) * 24, true)), scritta(246, 482, ["Ti dice dove", "sbaglia."], { "font-size": 14, fill: C.due }), pillola(396, 470, 116, "secondo voto", true),
      s("rect", { x: 28, y: 550, width: 502, height: 62, rx: 14, fill: C.chiaro }), scritta(46, 576, "Dopo ogni errore vero", { "font-size": 14.5, "font-weight": 700 }), scritta(46, 597, "aggiungi il caso alla raccolta dei difficili.", { "font-size": 14 }), tratto("M458 548 V530 M450 537 L458 528 L466 537"),
      scatola(548, 104, 284, 168), titolo(575, 134, 3, "Il risultato per gruppo"), [["un ufficio", .86], ["una lingua", .9], ["un periodo", .4]].map(([t, q], i) => [scritta(566, 170 + i * 21, t, { "font-size": 13.5 }), s("rect", { x: 650, y: 160 + i * 21, width: 162, height: 12, rx: 6, fill: C.bordo }), s("rect", { x: 650, y: 160 + i * 21, width: 162 * q, height: 12, rx: 6, fill: q < .5 ? C.petrolio : C.verde })]), scritta(566, 237, ["Un totale buono può nasconderne uno", "in cui va male."], { "font-size": 13.5, fill: C.due }, 1.35),
      scatola(548, 284, 284, 150), titolo(575, 312, 4, "Contro una regola stupida"), ["la risposta più frequente", "quella dell'anno prima", "l'ultima cifra dell'elenco"].map((t, i) => [s("rect", { x: 566, y: 334 + i * 32, width: 248, height: 27, rx: 14, fill: C.tenue, stroke: C.bordo, "stroke-width": 1.5 }), centro(690, 352.5 + i * 32, t, { "font-size": 14 })]),
      scatola(548, 446, 284, 166), titolo(575, 474, 5, "La risposta giusta cambia"), [["no", "sì", "no", "no", "sì"], ["sì", "sì", "sì", "sì", "sì"]].map((r, k) => [r.map((t, i) => [s("rect", { x: 566 + i * 40, y: 502 + k * 32, width: 34, height: 26, rx: 7, fill: t === "sì" ? C.chiaro : C.tinta }), centro(583 + i * 40, 520 + k * 32, t, { "font-size": 14, "font-weight": 700 })]), k ? tratto("M780 541 l13 13 M793 541 l-13 13", C.petrolio) : tratto("M777 516 l6 7 l12 -16")]),
      scritta(566, 580, ["Controlla che non sia sempre la stessa,", "né sempre nello stesso posto."], { "font-size": 13.5, fill: C.due }, 1.35),
      scritta(28, 634, "È uno schema: barre e proporzioni non sono misure.", { "font-size": 13, fill: C.due }));
    const chip = (...x) => h("ul", { class: "chip" }, x.map(t => h("li", null, t)));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Due raccolte, due voti, tre controlli")), h("div", { class: "specchio-griglia" },
      h("div", null, h("b", null, "Pescata a sorte dal lavoro vero"), h("p", null, "Ti dice quanto sbaglia. È il primo voto.")), h("div", null, h("b", null, "Casi difficili"), h("p", null, "Presi dagli errori veri o costruiti apposta. Ti dicono dove sbaglia. È il secondo voto, e fra i due non fai mai la media. Dopo ogni errore vero, aggiungi il caso qui.")),
      h("div", null, h("b", null, "Il risultato per gruppo"), chip("un ufficio", "una lingua", "un periodo"), h("p", null, "Un totale buono può nasconderne uno in cui va male.")), h("div", null, h("b", null, "Contro una regola stupida"), chip("la risposta più frequente", "quella dell'anno prima", "l'ultima cifra dell'elenco")),
      h("div", null, h("b", null, "La risposta giusta cambia"), h("p", null, "Controlla che non sia sempre la stessa, né sempre nello stesso posto."))));
    return F.tavola(svg, stretto, "Due raccolte, due voti, tre controlli");
  }

  /* il caso: dalla prima domanda di controllo della lezione e dalla sua risposta completa */
  const PASSI = [
    ["Un assistente controlla se una lettera di presentazione cita il ruolo giusto. Lo provi su quaranta lettere: venti buone, prese dall'archivio, e venti sbagliate, che hai fatto scrivere all'assistente stesso cambiando il ruolo. Le riconosce tutte. Che cosa ne concludi?", [
      ["Che sa riconoscere un ruolo sbagliato", false, "Può darsi. In questa raccolta però le lettere sbagliate sono anche le sole scritte da una macchina: chi guarda lo stile prende lo stesso voto di chi legge il ruolo."],
      ["Che servono altre lettere, preparate allo stesso modo", false, "La coincidenza resterebbe anche con mille lettere. Avresti un numero più preciso sulla domanda sbagliata."],
      ["Che potrebbe essersi accorto di chi le ha scritte", true, "Le lettere d'archivio hanno refusi, formule personali, impaginazioni diverse; quelle generate hanno lo stesso stile, la stessa lunghezza, lo stesso saluto. Lo stile coincide con la risposta giusta: è una scorciatoia."]]],
    ["Come scopri se lo stile lo aiuta?", [
      ["Venti lettere d'archivio con il ruolo cambiato a mano, e venti generate con il ruolo corretto", true, "Così rompi la coincidenza: se il voto scende, lo stile lo aiutava."],
      ["Le stesse quaranta lettere, provate una seconda volta", false, "La coincidenza è ancora tutta lì. Un secondo voto pieno non distingue chi legge il ruolo da chi guarda lo stile."],
      ["Le stesse lettere, dopo aver corretto i refusi di quelle d'archivio", false, "Togli un segno e ne restano altri: le formule personali, l'impaginazione, la lunghezza, il saluto."]]],
    ["Rifai la prova con le lettere nuove e il voto resta uguale. Che cosa ne concludi?", [
      ["L'assistente non usa nessuna scorciatoia", false, "Hai messo alla prova lo stile. Un altro indizio può ancora accompagnare la risposta giusta."],
      ["L'ipotesi dello stile perde forza, e ne cerchi un'altra", true, "Un voto più basso avrebbe detto che lo stile lo aiutava. È rimasto uguale: l'ipotesi perde forza, e ne cerchi un'altra."],
      ["La prova nuova è fatta male: il voto doveva scendere", false, "Se fosse sceso, lo stile lo aiutava. Anche il voto che resta uguale è un risultato: toglie forza a questa ipotesi."]]]];

  M2.lezioni[2] = [TITOLO, MINUTI, () => { const v = vecchia().map(x => typeof x === "function" ? x() : x); return [
    h("p", { class: "apertura" }, "I casi sono gli esempi su cui fai lavorare lo strumento per giudicarlo: una mail da smistare, un modulo da controllare. Il loro insieme si chiama raccolta. Questa lezione spiega dove si prendono e come si scelgono."), v[0], F.rotta([["Guarda", "s31-f02-guarda"], ["Cambia la raccolta", "s31-f02-raccolta"], ["Gli indizi", "s31-f02-indizi"], ["Porta via", "s31-f02-sintesi"], ["Mettiti alla prova", "s31-f02-verifica"]]),
    F.blocco("s31-f02-guarda", concettuale()),
    F.blocco("s31-f02-raccolta",
      F.scheda(1, "Due voti per lo stesso strumento", "Le risposte dell'assistente non cambiano. Sposta il cursore: aggiungi o togli casi difficili, e il voto complessivo si muove fra i due estremi.", v[3], [v[1], v[2], v[4]]),
      F.scheda(2, "Quando la raccolta rovescia il verdetto", "GPT-4 doveva riconoscere i numeri primi, a marzo e a giugno del 2023. Cambia quanti ce ne sono nella prova, e cerca il punto in cui giugno supera marzo.", verdetto(v[7]), [v[5], v[6], v[7], v[8], v[9]]),
      F.scheda(3, "Due raccolte, due domande", "«Quanto sbaglierà?» e «dove sbaglia?» chiedono casi presi in modo diverso. Prova cinque modi di prenderli.", pesca(), [v[10], v[11], v[12], v[13], v[14], v[15], v[16], v[17], v[25], v[26]])),
    F.blocco("s31-f02-indizi",
      F.scheda(4, "La scorciatoia", "Un programma impara a riconoscere la polmonite dalle lastre di due ospedali. Tocca le righe e cerca che cosa bastava per indovinare.", lastre(v[20]), [v[18], v[19], v[20], v[21]]),
      F.scheda(5, "La regola che non pensa", "Rispondere sempre «ordinaria», senza leggere: quanto prende? Sposta il cursore, poi guarda le urgenze trovate.", regola(), [v[22], v[23], v[24]])),
    F.blocco("s31-f02-sintesi", operativa()),
    F.blocco("s31-f02-verifica", F.scheda(6, "Mettiti alla prova: quaranta lettere su quaranta", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "Per cercare le scorciatoie chiedi il risultato per gruppo, e costruisci casi in cui l'indizio e la risposta si contraddicono.")), v[28][0], v[28][1][1])];
  }];
}

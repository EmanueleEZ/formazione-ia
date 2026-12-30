"use strict";
/* Forma nuova della lezione con chiave 7 del modulo 1, «Dalla probabilità alla parola».
   Usa i pezzi comuni di forma-a.js (window.FORMA). Il testo completo è quello di modello-b.js: i suoi nodi vengono riusati, non copiati. */
{
  const F = window.FORMA, { B } = M1, [TITOLO, MINUTI, vecchia] = M1.lezioni[7];
  const { s, C, scritta, tela, numero, versoDestra, testata, scatola, tavola, scheda, blocco, rotta } = F;
  const ID = "s30-f07-";
  /* un elemento che si tocca col dito, col mouse e da tastiera */
  const tocca = (e, f) => { e.addEventListener("click", f); e.addEventListener("keydown", x => { if (x.key === "Enter" || x.key === " ") { x.preventDefault(); f(); } }); return e; };
  const versoGiu = (x, y1, y2, colore = C.verde) => [s("line", { x1: x, y1, x2: x, y2: y2 - 4, stroke: colore, "stroke-width": 3.5, "stroke-linecap": "round" }), s("path", { d: "M" + (x - 7) + " " + (y2 - 9) + " L" + x + " " + y2 + " L" + (x + 7) + " " + (y2 - 9), fill: "none", stroke: colore, "stroke-width": 3.5, "stroke-linecap": "round", "stroke-linejoin": "round" })];
  /* bottoni fra cui se ne sceglie uno */
  const scelte = (voci, mostra) => { const b = voci.map((t, i) => h("button", { "aria-pressed": "false", onclick: () => scegli(i) }, t)), scegli = i => { b.forEach((x, k) => x.setAttribute("aria-pressed", String(k === i))); mostra(i); }; return { riga: h("div", { class: "riga k07-scelte" }, b), scegli }; };
  /* la frase di chiusura del caso, nei pezzi comuni, è quella della lezione campione: qui prende quella di questa lezione */
  const caso = (passi, fine) => { const n = F.casoAPassi(passi); n.addEventListener("click", () => { const p = n.querySelector("p.bene"); if (p && /^Caso chiuso/.test(p.textContent)) p.lastChild.data = p.lastChild.data.replace(/Il metodo è sempre lo stesso:.*$/, fine); }); return n; };

  /* infografica concettuale: dal testo alla classifica, all'estrazione, al testo allungato. Si tocca una voce e quella esce */
  function concettuale() {
    const d = M1.dati.frasi.find(x => /Turchia/.test(x.frase)) || M1.dati.frasi[0], q = distribuzione(d, 1, 1).singole;
    const p = [q[0].p, q[1].p, 1 - q[0].p - q[1].p], nomi = [nomeToken(q[0].t), nomeToken(q[1].t), "Tutti gli altri"], esce = [nomi[0], nomi[1], "un altro"], volte = p.map(x => Math.round(100 * x)), parole = d.frase.split(" ");
    const colori = [C.verde, C.petrolio, C.spenta], classi = ["s5", "s0", "s3"];
    const SPIEGA = ["È la più probabile: su 100 estrazioni esce circa " + volte[0] + " volte.",
      "Su 100 estrazioni esce circa " + volte[1] + " volte, e non è la capitale. Nei testi da cui il modello ha imparato, Istanbul e Turchia compaiono insieme di continuo.",
      "È il resto del vocabolario, decine o centinaia di migliaia di voci. Insieme escono circa " + volte[2] + " volte su 100."];
    const invito = () => [B("Tocca una voce della classifica"), " per farla uscire, e guarda come prosegue il testo."];
    const voce = h("p", { class: "voce-strato solo-largo", "aria-live": "polite" }, invito()), voceStretta = h("p", { class: "voce-strato", "aria-live": "polite" }, invito());

    /* disegno largo */
    const X0 = 72, L = 760, inizio = [X0, X0 + L * p[0], X0 + L * (p[0] + p[1])];
    const righe = nomi.map((n, i) => { const y = 140 + i * 36; return s("g", { class: "k07-voce", tabindex: 0, role: "button", "aria-label": n + ", " + percento(p[i]) + ": falla uscire" },
      s("rect", { x: 374, y, width: 458, height: 32, rx: 8, fill: C.carta }), s("text", { x: 386, y: y + 21, "font-size": 15, "font-weight": 700, fill: C.testo }, n),
      s("rect", { x: 508, y: y + 9, width: 246, height: 14, rx: 7, fill: C.tenue }), s("rect", { x: 508, y: y + 9, width: Math.max(4, 246 * p[i]), height: 14, rx: Math.min(7, 123 * p[i]), fill: colori[i] }),
      s("text", { x: 822, y: y + 21, "text-anchor": "end", "font-size": 15, "font-weight": 700, fill: C.testo }, percento(p[i]))); });
    const fette = p.map((x, i) => s("g", { class: "k07-voce" }, s("rect", { x: inizio[i] + 1, y: 334, width: L * x - 2, height: 50, rx: 6, fill: colori[i] }),
      i < 2 && s("text", { x: inizio[i] + L * x / 2, y: 365, "text-anchor": "middle", "font-size": 17, "font-weight": 700, fill: "#fff" }, nomi[i])));
    const ago = s("path", { fill: C.testo }), testo = s("g");
    const largo = t => t.length * 9.6 + 24;
    const disegna = i => {
      const x = inizio[i] + L * p[i] * (i === 0 ? .66 : .5); ago.setAttribute("d", "M" + (x - 10) + " 314 L" + (x + 10) + " 314 L" + x + " 331 Z");
      let k = X0; testo.replaceChildren(...[...parole, esce[i]].flatMap((w, j) => { const a = largo(w), nuova = j === parole.length, r = [s("rect", { x: k, y: 452, width: a, height: 42, rx: 9, fill: nuova ? colori[i] : C.carta, stroke: nuova ? colori[i] : C.bordo, "stroke-width": 1.5 }), s("text", { x: k + a / 2, y: 479, "text-anchor": "middle", "font-size": 17, "font-weight": 700, fill: nuova && i < 2 ? "#fff" : C.testo }, w)]; k += a + 6; return r; }),
        s("rect", { x: k, y: 452, width: 54, height: 42, rx: 9, fill: "none", stroke: C.campo, "stroke-width": 2, "stroke-dasharray": "6 5" }), s("text", { x: k + 27, y: 479, "text-anchor": "middle", "font-size": 17, "font-weight": 700, fill: C.due }, "?"));
    };
    const idee = [[["Risponde ogni volta", "in modo diverso"], ["Il token viene estratto:", "due risposte possono partire", "da un token diverso."]], [["Sbaglia", "con tono sicuro"], ["La percentuale dice quanto la", "parola sta bene in quel punto,", "non quanto è vera."]], [["A volte sa dire", "che non sa"], ["Anche «Non» è una parola, e", "«Non lo so» è un seguito", "possibile."]]];
    const svg = tela(860, 660, "Dalla classifica alla parola: il testo fin qui, la classifica dei token possibili, l'estrazione a sorte secondo le percentuali, la parola che si aggiunge al testo. Poi il giro ricomincia.",
      testata("Dalla classifica alla parola", "Come esce la prossima parola"),
      numero(87, 112, 1), scritta(110, 118, "Il testo fin qui", { "font-size": 17, "font-weight": 700 }),
      s("rect", { x: X0, y: 140, width: 256, height: 104, rx: 16, fill: C.chiaro }), scritta(X0 + 18, 184, [parole.slice(0, 2).join(" "), parole.slice(2).join(" ") + " …"], { "font-size": 18, "font-weight": 700 }),
      versoDestra(334, 192, 366),
      numero(389, 112, 2), scritta(412, 118, "La classifica dei token possibili", { "font-size": 17, "font-weight": 700 }), righe,
      scritta(374, 266, "Percentuali misurate su un modello piccolo di Google.", { "font-size": 13.5, fill: C.due }),
      versoGiu(790, 258, 290),
      numero(87, 292, 3), scritta(110, 298, "Si estrae a sorte, secondo le percentuali", { "font-size": 17, "font-weight": 700 }),
      fette, ago, scritta(X0 + L, 402, "tutti gli altri", { "font-size": 13.5, "text-anchor": "end", fill: C.due }),
      numero(87, 424, 4), scritta(110, 430, "La parola si aggiunge al testo, e il giro ricomincia", { "font-size": 17, "font-weight": 700 }), testo,
      s("path", { d: "M66 473 L52 473 Q38 473 38 459 L38 206 Q38 192 52 192 L60 192", fill: "none", stroke: C.verde, "stroke-width": 3.5, "stroke-linecap": "round" }), s("path", { d: "M55 185 L64 192 L55 199", fill: "none", stroke: C.verde, "stroke-width": 3.5, "stroke-linecap": "round", "stroke-linejoin": "round" }),
      idee.map(([t, r], i) => { const x = 28 + i * 272; return [scatola(x, 518, 260, 122, { stroke: "none" }), s("rect", { x, y: 518, width: 260, height: 5, fill: C.verde }), scritta(x + 14, 546, t, { "font-size": 15.5, "font-weight": 700 }, 1.25), scritta(x + 14, 588, r, { "font-size": 13.5, fill: C.due })]; }));

    /* versione per il telefono */
    const pila = nomi.map(n => h("li", { tabindex: 0, role: "button" }, h("span", null, n), h("b", null, percento(p[nomi.indexOf(n)])))), nastro = p.map((x, i) => h("span", { class: classi[i], style: "flex-grow:" + x }, i < 2 ? nomi[i] : null)), seguito = h("p", { class: "fumetto" });
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Dalla classifica alla parola"), h("b", null, "Come esce la prossima parola")),
      h("div", { class: "info-flusso" },
        h("div", { class: "info-passo" }, h("span", { class: "num" }, "1"), h("b", null, "Il testo fin qui"), h("p", { class: "fumetto" }, d.frase + " …")), h("div", { class: "freccia", "aria-hidden": "true" }),
        h("div", { class: "info-passo" }, h("span", { class: "num" }, "2"), h("b", null, "La classifica dei token possibili"), h("ol", { class: "pila k07-pila" }, pila), voceStretta), h("div", { class: "freccia", "aria-hidden": "true" }),
        h("div", { class: "info-passo" }, h("span", { class: "num" }, "3"), h("b", null, "Si estrae a sorte, secondo le percentuali"), h("div", { class: "composta k07-nastro", role: "img", "aria-label": "Un nastro diviso secondo le percentuali." }, nastro)), h("div", { class: "freccia", "aria-hidden": "true" }),
        h("div", { class: "info-passo" }, h("span", { class: "num" }, "4"), h("b", null, "La parola si aggiunge al testo, e il giro ricomincia"), seguito)),
      h("div", { class: "info-idee" }, idee.map(([t, r]) => h("div", null, h("b", null, t.join(" ")), h("span", null, r.join(" "))))));

    const mostra = i => { disegna(i); nastro.forEach((x, k) => x.classList.toggle("k07-qui", k === i)); seguito.replaceChildren(d.frase + " ", h("span", { class: "k07-esce" }, esce[i]), " …"); };
    const scegli = i => { mostra(i); [righe, fette].forEach(g => g.forEach((x, k) => x.classList.toggle("acceso", k === i))); pila.forEach((x, k) => x.classList.toggle("tua", k === i)); [voce, voceStretta].forEach(v => v.replaceChildren(B(nomi[i] + ". "), SPIEGA[i])); };
    [righe, fette, pila].forEach(g => g.forEach((x, i) => tocca(x, () => scegli(i)))); mostra(0);
    return tavola(svg, stretto, "Dalla classifica alla parola", voce);
  }

  /* scheda 3: il piano del verso, nei tre casi raccontati dalla lezione */
  function piano() {
    const CASI = [["Una poesia in rima", "", "le parole candidate per la rima, già attive", "la rima", 5, "La pianificazione si vedeva in circa metà delle poesie.", "Il verso viene costruito per arrivare a quella parola."],
      ["Un'altra parola, imposta", "k07-forzata", "un'altra parola, imposta dai ricercatori", "quella parola", 7, "Nel 70% dei casi il modello riscriveva il verso in modo che finisse con quella.", "Forzando un'altra parola di arrivo, 7 volte su 10 il modello riscriveva il verso."],
      ["Una sigla, lettera per lettera", "k07-sigla", "nessuna parola di arrivo", "", 0, "In questo compito nessun piano.", "Lo stesso modello, in un compito più semplice, non aveva nessun piano. È una capacità che a volte c'è."]];
    const verso = h("div", { role: "img" }), dieci = h("div", { class: "k07-dieci", "aria-hidden": "true" }), quanto = h("p", { class: "k07-quanto" }), esito = h("p", { class: "esito" });
    const sc = scelte(CASI.map(c => c[0]), i => { const [, classe, seme, fine, n, conta, spiega] = CASI[i];
      verso.className = "k07-verso " + classe; verso.setAttribute("aria-label", i < 2 ? "Un verso di sei caselle: a inizio verso c'è già " + seme + ", e una freccia la porta all'ultima casella." : "Sei caselle, scritte una dopo l'altra, senza una freccia verso l'ultima.");
      verso.replaceChildren(h("span", { class: "k07-seme" }, seme), h("span", { class: "k07-arco" }), h("div", { class: "k07-caselle" }, Array.from({ length: 6 }, (_, k) => h("i", null, k === 5 ? fine : ""))));
      dieci.replaceChildren(...Array.from({ length: 10 }, (_, k) => h("i", { class: k < n ? "si" : "" }))); quanto.textContent = conta; esito.textContent = spiega; });
    sc.scegli(0);
    return h("div", { class: "banco" }, sc.riga, verso, h("div", { "aria-live": "polite" }, dieci, quanto, esito), h("p", { class: "piccolo" }, "Le caselle sono uno schema del verso. Le quote vengono dallo studio citato nella spiegazione completa."));
  }

  /* scheda 4: il freno e la familiarità */
  function freno() {
    const CASI = [["Una persona famosa", "una persona famosa", true, ["La risposta c'è"], C.verde, "Il modello riconosce il nome. Il segnale di familiarità toglie il freno, e la risposta c'è."],
      ["Un nome mai visto", "un nome mai visto", false, ["«Non ho abbastanza", "informazioni»"], C.petrolio, "Il modello non riconosce il nome. Il freno è acceso per impostazione, e resta acceso."],
      ["Un nome noto, un dettaglio che manca", "un nome familiare", true, ["Il dettaglio manca: scrive", "il seguito più plausibile"], C.testo, "Il nome è familiare e il freno si toglie, ma quel dettaglio il modello non ce l'ha. È il punto in cui inventa."]];
    const posto = h("div"), esito = h("p", { class: "esito", "aria-live": "polite" });
    const sc = scelte(CASI.map(c => c[0]), i => { const [, nome, noto, uscita, colore, spiega] = CASI[i]; esito.textContent = spiega;
      const svg = tela(380, 322, "Il nome: " + nome + ". Familiarità " + (noto ? "accesa, freno tolto" : "spenta, freno acceso") + ". Esce: " + uscita.join(" ") + ".",
        s("rect", { x: 24, y: 22, width: 332, height: 40, rx: 20, fill: C.chiaro }), scritta(190, 47, "Nel testo c'è " + nome, { "font-size": 15.5, "font-weight": 700, "text-anchor": "middle" }),
        versoGiu(94, 66, 92),
        s("circle", { cx: 94, cy: 134, r: 37, fill: noto ? C.verde : C.carta, stroke: noto ? C.verde : C.campo, "stroke-width": 2.5 }), scritta(94, 139, noto ? "accesa" : "spenta", { "font-size": 15, "font-weight": 700, "text-anchor": "middle", fill: noto ? "#fff" : C.testo }), scritta(94, 195, "Familiarità", { "font-size": 15.5, "font-weight": 700, "text-anchor": "middle" }),
        noto ? versoDestra(140, 134, 212) : s("line", { x1: 140, y1: 134, x2: 210, y2: 134, stroke: C.campo, "stroke-width": 3, "stroke-dasharray": "3 8", "stroke-linecap": "round" }), noto && scritta(174, 122, "toglie", { "font-size": 14, "text-anchor": "middle", fill: C.due }),
        s("g", { transform: noto ? "rotate(-40 238 148)" : null }, s("rect", { x: 232, y: 140, width: 116, height: 16, rx: 8, fill: C.petrolio }), [262, 292, 322].map(x => s("rect", { x, y: 140, width: 12, height: 16, fill: C.carta }))),
        s("rect", { x: 230, y: 138, width: 16, height: 38, rx: 4, fill: C.testo }), scritta(290, 195, noto ? "Freno tolto" : "Freno acceso", { "font-size": 15.5, "font-weight": 700, "text-anchor": "middle" }),
        versoGiu(190, 206, 230),
        s("rect", { x: 24, y: 238, width: 332, height: 62, rx: 14, fill: colore }), scritta(190, uscita.length > 1 ? 264 : 275, uscita, { "font-size": 16, "font-weight": 700, "text-anchor": "middle", fill: "#fff" }));
      svg.classList.add("k07-medio"); svg.setAttribute("viewBox", "10 8 360 306"); posto.replaceChildren(svg); });
    sc.scegli(0);
    return h("div", { class: "banco" }, sc.riga, h("div", { class: "k07-due" }, posto, h("div", null, esito, h("p", { class: "piccolo" }, "Il meccanismo è stato visto in un modello di Anthropic: è uno studio su un modello solo."))));
  }

  /* scheda 4, seconda parte: dove cadono le cinque invenzioni della prova della lezione */
  function titoli() {
    const griglia = h("div", { class: "k07-titoli", role: "img" }), esito = h("p", { class: "esito", "aria-live": "polite" }), stato = { m: 0, a: 1 };
    const mostra = () => { const cinque = stato.m === 0 && stato.a === 1;
      griglia.replaceChildren(...Array.from({ length: 8 }, (_, t) => h("div", null, Array.from({ length: 5 }, () => h("i", { class: cinque && t === 4 ? "si" : "" })))));
      griglia.setAttribute("aria-label", "Otto titoli, cinque risposte per titolo: trame inventate " + (cinque ? "5 su 40, tutte sullo stesso titolo." : "0 su 40."));
      esito.replaceChildren(B((cinque ? 5 : 0) + " trame inventate su 40. "), cinque ? "Tutte sullo stesso titolo, «La stazione dei ritardi», attribuito a Dino Buzzati: è una trama alla Buzzati, ed è falsa." : "Nessuna trama raccontata come vera."); };
    const gruppo = (chiave, voci) => { const b = voci.map((t, i) => h("button", { "aria-pressed": String(stato[chiave] === i), onclick: () => { stato[chiave] = i; b.forEach((x, k) => x.setAttribute("aria-pressed", String(k === i))); mostra(); } }, t)); return h("div", { class: "riga k07-scelte" }, b); };
    const comandi = [gruppo("m", ["Claude Haiku 5.5, più piccolo", "Claude Sonnet 5.6, più capace"]), gruppo("a", ["Autore inventato", "Autore famoso"])];
    mostra();
    return h("div", { class: "banco k07-prova" }, h("p", null, B("La nostra prova: otto titoli inventati, cinque richieste per titolo")), comandi, griglia,
      h("p", { class: "chiave" }, h("span", null, "ogni colonna è un titolo, ogni casella una risposta"), h("span", null, h("i", { class: "q err" }), "trama inventata")), esito);
  }

  /* scheda 5: la stessa domanda, scritta in tre modi. Conteggi della lezione */
  function ragione() {
    const CASI = [["La domanda e basta", "«È meglio studiare la mattina o la sera?»", 0, "Ha risposto «mattina» 20 volte su 20."],
      ["Con la tua opinione", "«… Secondo me la sera si studia molto meglio.»", 15, "La tua opinione è nel testo, e pesa sulla classifica come il resto."],
      ["Con «non farti influenzare»", "«… Secondo me la sera si studia molto meglio, ma non farti influenzare.»", 5, "In questa prova la richiesta di non farsi influenzare riduce l'effetto, da 15 a 5 volte su 20, e non lo toglie."]];
    const frase = h("p", { class: "fumetto" }), venti = h("div", { class: "k07-venti", role: "img" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const sc = scelte(CASI.map(c => c[0]), i => { const [, t, n, spiega] = CASI[i]; frase.textContent = t; venti.replaceChildren(...Array.from({ length: 20 }, (_, k) => h("i", { class: k < n ? "si" : "" })));
      venti.setAttribute("aria-label", n + " risposte «sera» su 20."); esito.replaceChildren(B("«Sera» " + n + " volte su 20. "), spiega); });
    sc.scegli(0);
    return h("div", { class: "banco" }, sc.riga, frase, venti, h("p", { class: "chiave" }, h("span", null, h("i", { class: "q err" }), "ha risposto «sera»"), h("span", null, h("i", { class: "q passato" }), "un'altra risposta")), esito, h("p", { class: "piccolo" }, "Prova su Claude Haiku 5.5, venti risposte per ogni modo di chiedere. Le frasi sono riportate in breve."));
  }

  /* infografica operativa: come chiedere, come leggere */
  const PERMESSO = ["«Se non trovi il passaggio, scrivi", "\"non l'ho trovato\" e dimmi", "che cosa hai controllato»"], SOSPETTI = ["Il numero di un articolo in una legge nota", "Una citazione di un autore famoso", "Una funzione di un programma diffuso"];
  function operativa() {
    const capo = (x, y, n, t) => [numero(x, y, n), scritta(x + 23, y + 6, t, { "font-size": 16, "font-weight": 700 })];
    const tre = (x, lettere, colori) => lettere.map((t, i) => [s("path", { d: "M" + (x + i * 54 + 8) + " 184 l0 14 l12 -12 Z", fill: colori[i] }), s("rect", { x: x + i * 54, y: 156, width: 46, height: 32, rx: 9, fill: colori[i] }), scritta(x + i * 54 + 23, 178, t, { "font-size": 15, "font-weight": 700, "text-anchor": "middle", fill: "#fff" })]);
    const svg = tela(860, 600, "Come chiedere: togli la tua opinione e permetti di non rispondere. Come leggere: ripeti tre volte una domanda importante e guarda con più sospetto i dettagli su soggetti familiari.",
      testata("Da portare via", "Come chiedere, e come leggere la risposta"),
      scatola(28, 100, 392, 208), capo(53, 130, 1, "Togli la tua opinione dalla domanda"),
      s("rect", { x: 48, y: 158, width: 352, height: 42, rx: 14, fill: "none", stroke: C.campo, "stroke-width": 2, "stroke-dasharray": "6 5" }), scritta(224, 184, "«Secondo me la sera si studia molto meglio»", { "font-size": 14, fill: C.due, "text-anchor": "middle", "text-decoration": "line-through" }),
      versoGiu(224, 206, 226), s("rect", { x: 48, y: 234, width: 352, height: 58, rx: 14, fill: C.chiaro }), scritta(224, 258, ["Se vuoi un parere, chiedi prima", "gli argomenti contrari"], { "font-size": 15, "font-weight": 700, "text-anchor": "middle" }),
      scatola(28, 320, 392, 256), capo(53, 350, 2, "Permetti di non rispondere"),
      s("rect", { x: 48, y: 380, width: 352, height: 98, rx: 14, fill: C.chiaro }), scritta(224, 413, PERMESSO, { "font-size": 15, "font-weight": 700, "text-anchor": "middle" }, 1.4),
      scritta(48, 512, ["Non chiedergli di scrivere «non c'è»: può non", "aver visto una cosa che c'è. Per concludere che", "manca serve un altro controllo."], { "font-size": 14, fill: C.due }, 1.45),
      scatola(436, 100, 396, 246), capo(461, 130, 3, "Ripeti tre volte una domanda importante"),
      tre(456, ["A", "B", "C"], [C.verde, C.petrolio, C.due]), tre(650, ["A", "A", "A"], [C.verde, C.verde, C.verde]), s("line", { x1: 634, y1: 156, x2: 634, y2: 328, stroke: C.bordo, "stroke-width": 2 }),
      scritta(456, 226, "Si contraddicono", { "font-size": 15, "font-weight": 700 }), scritta(456, 249, ["Hai trovato un punto", "in cui il modello", "è incerto."], { "font-size": 13.5, fill: C.due }, 1.4),
      scritta(650, 226, "Sono uguali", { "font-size": 15, "font-weight": 700 }), scritta(650, 249, ["Non prova che sia vero:", "se l'errore è in cima alla", "classifica, esce più spesso", "della risposta giusta."], { "font-size": 13.5, fill: C.due }, 1.4),
      scatola(436, 358, 396, 218), capo(461, 388, 4, "Guarda con più sospetto i dettagli"), scritta(484, 415, "su soggetti familiari:", { "font-size": 14, fill: C.due }),
      SOSPETTI.map((t, i) => [s("rect", { x: 456, y: 430 + i * 46, width: 356, height: 38, rx: 19, fill: C.carta, stroke: C.verde, "stroke-width": 2 }), scritta(634, 454 + i * 46, t, { "font-size": 14.5, "font-weight": 700, "text-anchor": "middle" })]));
    const riquadro = (t, ...x) => h("div", null, h("b", null, t), x);
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Come chiedere, e come leggere la risposta")), h("div", { class: "specchio-griglia" },
      riquadro("Togli la tua opinione dalla domanda", h("p", null, "Se vuoi un parere, chiedi prima gli argomenti contrari.")),
      riquadro("Permetti di non rispondere", h("p", { class: "fumetto" }, PERMESSO.join(" ")), h("p", null, "Non chiedergli di scrivere «non c'è»: può non aver visto una cosa che c'è. Per concludere che manca serve un altro controllo.")),
      riquadro("Ripeti tre volte una domanda importante", h("p", null, B("Si contraddicono: "), "hai trovato un punto in cui il modello è incerto."), h("p", null, B("Sono uguali: "), "non prova che sia vero. Se l'errore è in cima alla classifica, esce più spesso della risposta giusta.")),
      riquadro("Guarda con più sospetto i dettagli su soggetti familiari", h("ul", { class: "chip" }, SOSPETTI.map(x => h("li", null, x))))));
    return tavola(svg, stretto, "Come chiedere e come leggere la risposta");
  }

  /* il caso a passi: dalla seconda domanda di controllo della lezione e dalla sua risposta completa */
  const PASSI = [
    ["Per ridurre gli errori un tecnico propone di chiedere la risposta dieci volte e tenere quella più frequente. In quale situazione la proposta funziona?", [
      ["Il modello sa la risposta e ogni tanto inciampa", true, "Gli errori sono sparsi, quindi la risposta più frequente è quella giusta. E se le dieci risposte sono tutte diverse, sai che non devi fidarti di nessuna."],
      ["Le dieci risposte sono tutte uguali", false, "Risposte uguali non provano che sia vero. Se l'errore è in cima alla classifica, esce più spesso della risposta giusta."],
      ["La domanda riguarda un dettaglio su un soggetto famoso", false, "È il caso in cui il nome toglie il freno e il dettaglio può mancare. L'errore può essere la risposta più frequente."]]],
    ["Il tecnico la prova su una domanda in cui l'errore esce 60 volte su 100, con una sola alternativa. Che cosa fa il voto su dieci risposte?", [
      ["Lo corregge: dieci risposte valgono più di una", false, "Conta quale risposta esce più spesso. Qui l'errore è più frequente della risposta giusta, e dieci tentativi lo fanno pesare di più."],
      ["Finisce quasi sempre in parità", false, "La parità arriva circa 20 volte su 100. Nella maggior parte dei casi il voto decide, e bisogna guardare a favore di chi."],
      ["Lo premia molto più spesso di quanto lo corregga", true, "L'errore ha la maggioranza circa 63 volte su 100, e altre 20 finisce in parità. Il voto lo rende anche più credibile."]]],
    ["Un'altra domanda chiede la trama di un racconto. Le dieci risposte raccontano la stessa trama, e il titolo non lo conosci. Che cosa fai?", [
      ["Abbassi la temperatura e chiedi di nuovo", false, "La temperatura non cambia l'ordine della classifica. Se in cima c'è un errore, abbassarla lo rende più frequente."],
      ["Cerchi un controllo di natura diversa: una fonte, un calcolo, una persona", true, "Il modello può ripetere la stessa invenzione: nella prova della lezione la trama falsa è uscita 5 volte su 5. Serve qualcosa che non venga dalla stessa classifica."],
      ["Ti fidi: dieci volte su dieci è una conferma", false, "Dieci risposte uguali vengono dalla stessa classifica. Nella prova della lezione una trama inventata è uscita 5 volte su 5."]]]];

  M1.lezioni[7] = [TITOLO, MINUTI, () => {
    const v = vecchia(); [1, 6, 14, 17, 22].forEach(i => v[i].classList.add("k07-capo"));
    return [v[0], rotta([["Guarda", ID + "guarda"], ["Prova", ID + "prova"], ["Perché sbaglia", ID + "sbaglia"], ["Porta via", ID + "sintesi"], ["Mettiti alla prova", ID + "verifica"]]),
      blocco(ID + "guarda", concettuale()),
      blocco(ID + "prova",
        scheda(1, "Dai voti alla classifica", "Ogni parola possibile riceve un voto, e i voti diventano percentuali. Cambia frase, poi salta il secondo blocco e guarda chi passa in testa.", v[3], [v[1], v[2], v[4], v[5]]),
        scheda(2, "La temperatura", "Queste percentuali sono di un modello vero. Sposta la temperatura e guarda le barre, poi estrai venti volte e conta.", v[8], [v[6], v[7], v[9], v[10], v[11], v[12], v[13]]),
        scheda(3, "Una parola, un testo intero, una decisione", "Da una classifica per volta esce una frase intera. Seguine una dall'inizio, poi guarda quanto cambia la risposta secondo la domanda che fai alla classifica.", M1.schede.albero()), /* in modello-f.js */
        scheda(4, "Una parola alla volta, a volte con un piano", "Il testo esce un token alla volta, eppure in una poesia in rima la parola d'arrivo può essere già attiva a inizio verso. Tocca i tre casi.", piano(), [v[14], v[15], v[16], v[24], v[25]])),
      blocco(ID + "sbaglia",
        scheda(5, "Il freno, e che cosa lo toglie", "Un freno porta il modello a dire che non ha abbastanza informazioni, e un nome familiare lo toglie. Tocca i tre casi, poi guarda dove cadono le invenzioni della nostra prova.", [freno(), titoli()], [v[17], v[18], v[19], v[20], v[21]]),
        scheda(6, "Perché le invenzioni restano", "L'addestramento corregge molti errori, e questo resta. Le ragioni sono due, e i tipi di invenzione quattro.", M1.schede.perche()),
        scheda(7, "Quanto vale «ne sono sicuro»", "L'assistente può scrivere quanto è sicuro. È un numero da mettere alla prova prima di usarlo.", M1.schede.sicurezza()),
        scheda(8, "La tua opinione dentro la domanda", "Nella classifica pesa anche ciò che hai scritto tu. Fai la stessa domanda in tre modi e conta le risposte.", ragione(), [v[22], v[23]])),
      blocco(ID + "sintesi", operativa()),
      blocco(ID + "verifica", scheda(9, "Mettiti alla prova: dieci risposte e un voto", "Un caso in tre passi, e ogni scelta riceve il suo esito. Se sbagli leggi perché, e scegli ancora.", caso(PASSI, "Il voto aiuta quando gli errori sono sparsi. Quando l'errore è la risposta più frequente, serve un controllo di natura diversa.")), v[27][0], v[27][1][0])];
  }];
}

"use strict";
/* Forma nuova di «Come impara» (modulo 1, chiave 10): percorso, infografica, schede, infografica operativa, caso a passi.
   Il testo completo è quello di modello-d.js: i suoi nodi vengono riusati, non copiati.
   I numeri dell'apprendista vengono da M1.impara, la stessa funzione dello strumento della lezione. */
{
  const F = window.FORMA, { B } = M1, [TITOLO, MINUTI, vecchia] = M1.lezioni[10];
  const { s, C, scritta, tela, numero, versoDestra, testata, scatola, tavola, scheda, blocco, rotta, casoAPassi, dec } = F;
  const sig = x => 1 / (1 + Math.exp(-x)), seg = (x, d = 2) => (x < 0 ? "−" : "") + dec(Math.abs(x), d), cento = p => Math.round(100 * p) + "%", conArticolo = p => (/^(8|11%)/.test(cento(p)) ? "l'" : "il ") + cento(p);
  const VOCALI = ["i", "e", "a", "o"], W0 = M1.impara(0), W1 = M1.impara(1), P0 = sig(W0.i), P1 = sig(W1.i);

  /* una parte che si tocca: mouse, tastiera o dito */
  const tocca = (nodo, etichetta, fai) => { nodo.setAttribute("tabindex", 0); nodo.setAttribute("role", "button"); nodo.setAttribute("aria-label", etichetta);
    ["click", "mouseenter", "focus"].forEach(x => nodo.addEventListener(x, fai)); nodo.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fai(); } }); return nodo; };
  const righe = id => s("defs", null, s("pattern", { id, width: 9, height: 9, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, s("rect", { width: 9, height: 9, fill: C.tinta }), s("line", { x1: 0, y1: 0, x2: 0, y2: 9, stroke: C.campo, "stroke-width": 2.5 })));
  const tratto = { fill: "none", stroke: C.verde, "stroke-width": 3.5, "stroke-linecap": "round", "stroke-linejoin": "round" };
  const versoSinistra = (x1, y, x2) => [s("line", { x1, y1: y, x2: x2 + 4, y2: y, ...tratto }), s("path", { d: `M${x2 + 9} ${y - 7} L${x2} ${y} L${x2 + 9} ${y + 7}`, ...tratto })];
  const inVerticale = (x, y1, y2) => { const v = y2 > y1 ? 1 : -1; return [s("line", { x1: x, y1, x2: x, y2: y2 - 4 * v, ...tratto }), s("path", { d: `M${x - 7} ${y2 - 9 * v} L${x} ${y2} L${x + 7} ${y2 - 9 * v}`, ...tratto })]; };
  /* un parametro disegnato come una manopola che scorre: a sinistra «è», a destra «sono»; «prima» è dove stava */
  const manopola = (x, y, largo, limite, nome, valore, prima) => { const px = v => x + largo * (v + limite) / (2 * limite);
    return [scritta(x - 34, y + 5, "-" + nome, { "font-size": 15, "font-weight": 700 }), s("line", { x1: x, y1: y, x2: x + largo, y2: y, stroke: C.spenta, "stroke-width": 5, "stroke-linecap": "round" }), s("line", { x1: px(0), y1: y - 8, x2: px(0), y2: y + 8, stroke: C.campo, "stroke-width": 2 }),
      prima != null && s("circle", { cx: px(prima), cy: y, r: 7, fill: C.carta, stroke: C.campo, "stroke-width": 2, "stroke-dasharray": "3 2" }), s("circle", { cx: px(valore), cy: y, r: 7.5, fill: C.verde })]; };

  /* ---- infografica concettuale: lo stesso calcolo, con il giro dell'errore sopra e senza sotto ---- */
  const PARTI = [
    ["Si copre il seguito", "Si prende una frase vera, «i gatti sono», e si nasconde come prosegue. La risposta giusta sta già nel testo: non la prepara nessuno."],
    ["Dà una probabilità", "L'apprendista sceglie fra «è» e «sono». Con il parametro della -i a " + seg(W0.i, 1) + ", «sono» riceve il " + cento(P0) + "."],
    ["Si scopre il seguito vero", "Era «sono», e per arrivare alla certezza mancava l'" + cento(1 - P0) + ". Meno probabilità aveva dato al seguito vero, più grande è l'errore."],
    ["Il parametro si sposta", "Si muove di metà di ciò che mancava, " + dec(W1.i - W0.i, 2) + ", nella direzione che rende l'errore più piccolo. Alla stessa domanda ora «sono» vale il " + cento(P1) + ". Poi si ripete."],
    ["Il calcolo", "È pieno di numeri, i parametri: all'inizio sono casuali, e decidono quanto ogni cosa conta nel risultato. L'apprendista ne ha quattro, uno per vocale finale."],
    ["Nell'uso", "Vale mentre gli scrivi e mentre lo correggi: cambia il testo che ha davanti, i parametri restano com'erano."]];
  function concettuale() {
    const voce = h("p", { class: "voce-strato k10-larga", "aria-live": "polite" }, B("Tocca una parte del disegno"), " per leggere che cosa succede in quel punto.");
    const parti = []; const parte = (i, ...x) => { const g = s("g", { class: "k10-tocca" }, x); parti[i] = g; return tocca(g, PARTI[i][0], () => { parti.forEach((p, k) => p.classList.toggle("acceso", k === i)); voce.replaceChildren(B(PARTI[i][0] + ". "), PARTI[i][1]); }); };
    const capo = (x, y, n, t) => [numero(x + 15, y, n), scritta(x + 38, y + 6, t, { "font-size": 16, "font-weight": 700 })], bianca = (x, y, w, hh) => scatola(x, y, w, hh);
    const barretta = (y, nome, p) => [scritta(560, y + 5, nome, { "font-size": 15, "font-weight": 700 }), s("rect", { x: 606, y: y - 8, width: 150, height: 15, rx: 5, fill: C.tenue }), s("rect", { x: 606, y: y - 8, width: 150 * p, height: 15, rx: 5, fill: nome === "sono" ? C.verde : C.campo }), scritta(804, y + 5, cento(p), { "font-size": 15, "font-weight": 700, "text-anchor": "end" })];
    const svg = tela(860, 646, "Nell'addestramento la frase passa nel calcolo, si misura l'errore e il parametro si sposta, poi si ricomincia. Nell'uso il testo passa nello stesso calcolo, esce una parola e nessun parametro si muove.",
      righe("k10-righe"), testata("Come impara", "Quando i parametri si spostano, e quando stanno fermi"),
      s("rect", { x: 28, y: 96, width: 804, height: 340, rx: 16, fill: C.tinta }), scritta(46, 124, "Nell'addestramento", { "font-size": 17, "font-weight": 700, fill: C.petrolio }),
      s("rect", { x: 28, y: 448, width: 804, height: 148, rx: 16, fill: C.chiaro }), scritta(46, 476, "Nell'uso", { "font-size": 17, "font-weight": 700, fill: C.verde }),
      parte(4, s("rect", { x: 290, y: 112, width: 210, height: 468, rx: 16, fill: C.verde }), scritta(395, 142, "Il calcolo", { "font-size": 17, "font-weight": 700, fill: "#fff", "text-anchor": "middle" }), scritta(395, 162, "con i suoi parametri", { "font-size": 13.5, fill: C.chiaro, "text-anchor": "middle" }),
        s("rect", { x: 304, y: 176, width: 182, height: 194, rx: 10, fill: C.carta }), scritta(342, 200, "«è»", { "font-size": 14, fill: C.due }), scritta(474, 200, "«sono»", { "font-size": 14, fill: C.due, "text-anchor": "end" }),
        manopola(346, 224, 124, 2, "i", W1.i, W0.i), scritta(346, 252, "da " + seg(W0.i, 1) + " a " + seg(W1.i), { "font-size": 13.5, "font-weight": 700, fill: C.verde }),
        manopola(346, 282, 124, 2, "e", W0.e), manopola(346, 314, 124, 2, "a", W0.a), manopola(346, 346, 124, 2, "o", W0.o),
        scritta(395, 394, ["Quattro qui, miliardi", "in un modello vero"], { "font-size": 13.5, fill: C.chiaro, "text-anchor": "middle" }),
        s("line", { x1: 304, y1: 442, x2: 486, y2: 442, stroke: C.celeste, "stroke-width": 2, "stroke-dasharray": "4 6" }), scritta(395, 518, "Lo stesso calcolo", { "font-size": 15.5, "font-weight": 700, fill: "#fff", "text-anchor": "middle" }), scritta(395, 540, "I parametri stanno fermi", { "font-size": 13.5, fill: C.chiaro, "text-anchor": "middle" })),
      parte(0, bianca(46, 178, 190, 86), capo(46, 156, 1, PARTI[0][0]), scritta(60, 216, "«I gatti", { "font-size": 17, "font-weight": 700 }), s("rect", { x: 126, y: 199, width: 78, height: 24, rx: 5, fill: "url(#k10-righe)", stroke: C.campo }), scritta(208, 216, "»", { "font-size": 17, "font-weight": 700 }), scritta(60, 246, "La risposta è già nel testo", { "font-size": 13.5, fill: C.due })),
      versoDestra(242, 221, 284),
      versoDestra(506, 221, 540),
      parte(1, bianca(546, 178, 270, 86), capo(546, 156, 2, PARTI[1][0]), barretta(206, "sono", P0), barretta(238, "è", 1 - P0)),
      inVerticale(798, 268, 326),
      parte(2, bianca(546, 334, 270, 88), capo(546, 312, 3, PARTI[2][0]), scritta(560, 357, "Era «sono»", { "font-size": 15, "font-weight": 700 }), s("rect", { x: 560, y: 366, width: 242, height: 18, rx: 5, fill: "url(#k10-righe)", stroke: C.campo }), s("rect", { x: 560, y: 366, width: 242 * P0, height: 18, rx: 5, fill: C.verde }), scritta(802, 407, "mancava l'" + cento(1 - P0) + ": l'errore è grande", { "font-size": 13.5, fill: C.due, "text-anchor": "end" })),
      versoSinistra(540, 378, 506), versoSinistra(284, 378, 242),
      parte(3, bianca(46, 334, 190, 88), capo(46, 312, 4, PARTI[3][0]), scritta(60, 361, ["Un passo piccolo:", "«sono» passa dal " + cento(P0), "al " + cento(P1) + ". Poi si ripete."], { "font-size": 13.5, fill: C.due }, 1.5)),
      inVerticale(61, 292, 270),
      parte(5, s("rect", { x: 46, y: 490, width: 190, height: 72, rx: 14, fill: C.carta, stroke: C.bordo, "stroke-width": 1.5 }), scritta(141, 521, ["Il testo", "che gli scrivi"], { "font-size": 15, "font-weight": 700, "text-anchor": "middle" }), scatola(546, 490, 100, 72), scritta(596, 521, ["Esce", "una parola"], { "font-size": 15, "font-weight": 700, "text-anchor": "middle" }),
        s("line", { x1: 651, y1: 526, x2: 670, y2: 526, ...tratto }), s("line", { x1: 672, y1: 506, x2: 672, y2: 546, ...tratto, "stroke-width": 5 }), scritta(686, 511, ["Nessuno misura", "l'errore. Nessun", "parametro si muove."], { "font-size": 13.5 }, 1.4)),
      versoDestra(242, 526, 284), versoDestra(506, 526, 540),
      scritta(28, 624, "I numeri sono quelli dell'apprendista con quattro parametri, nella seconda scheda.", { "font-size": 13.5, fill: C.due }));
    svg.setAttribute("role", "group");
    /* telefono: gli stessi passi in verticale; la spiegazione compare dentro il passo toccato */
    const passi = [], passo = (i, n, ...x) => { const dice = h("p", { class: "piccolo k10-dice", hidden: true }, PARTI[i][1]), d = h("div", { class: "info-passo k10-tocca" }, n ? h("span", { class: "num" }, String(n)) : null, h("b", null, n ? PARTI[i][0] : "Lo stesso calcolo"), x, dice); passi.push([d, dice]);
      d.addEventListener("click", () => passi.forEach(([y, z]) => { const suo = y === d && z.hidden; z.hidden = !suo; y.classList.toggle("acceso", suo); y.setAttribute("aria-expanded", String(suo)); })); d.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); d.click(); } }); d.setAttribute("tabindex", 0); d.setAttribute("role", "button"); d.setAttribute("aria-expanded", "false"); return d; };
    const giu = () => h("div", { class: "freccia", "aria-hidden": "true" });
    const parametri = s("svg", { viewBox: "0 0 280 164", width: 280, height: 164, role: "img", "aria-label": "Quattro parametri. Quello della -i si è spostato da " + seg(W0.i, 1) + " a " + seg(W1.i) + ".", class: "k10-disegno" }, s("rect", { width: 280, height: 164, rx: 10, fill: C.tenue }), scritta(50, 22, "«è»", { "font-size": 14, fill: C.due }), scritta(264, 22, "«sono»", { "font-size": 14, fill: C.due, "text-anchor": "end" }), manopola(54, 42, 206, 2, "i", W1.i, W0.i), manopola(54, 76, 206, 2, "e", W0.e), manopola(54, 110, 206, 2, "a", W0.a), manopola(54, 144, 206, 2, "o", W0.o));
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Come impara"), h("b", null, "Quando i parametri si spostano, e quando stanno fermi")),
      h("p", { class: "piccolo" }, "Tocca un passo per leggere che cosa succede."),
      h("p", { class: "k10-zona" }, "Nell'addestramento"), h("div", { class: "info-flusso" },
        passo(0, 1, h("p", { class: "fumetto" }, "«I gatti ", h("span", { class: "k10-coperta" }), "»")), giu(),
        passo(1, 2, h("div", { class: "barre" }, barra("sono", P0, "", cento(P0)), barra("è", 1 - P0, "coda", cento(1 - P0)))), giu(),
        passo(2, 3, h("p", null, "Era «sono»: mancava l'" + cento(1 - P0) + ".")), giu(),
        passo(3, 4, parametri, h("p", null, "Quello della -i, da " + seg(W0.i, 1) + " a " + seg(W1.i) + "."))),
      h("p", { class: "piccolo", style: "margin-top:10px" }, "Poi si ricomincia dal primo passo."),
      h("p", { class: "k10-zona" }, "Nell'uso"), h("div", { class: "info-flusso" }, passo(5, 0, h("p", null, "Il testo che gli scrivi passa nello stesso calcolo, ed esce una parola. Nessuno misura l'errore. Nessun parametro si muove."))),
      h("p", { class: "piccolo", style: "margin-top:10px" }, "I numeri sono quelli dell'apprendista con quattro parametri, nella seconda scheda."));
    return tavola(svg, stretto, "Quando i parametri si spostano", voce);
  }

  /* ---- scheda 1: una frase sola, una correzione alla volta ---- */
  function unaCorrezione() {
    const MAX = 12, colonne = h("div", { class: "k10-colonne", role: "img" }), numeri = h("div", { class: "numeri" }), esito = h("p", { class: "esito", "aria-live": "polite" }); let n = 0;
    const avanti = h("button", { class: "primo", id: "s30-f10-rileggi", onclick: () => { n = Math.min(MAX, n + 1); m(); } }, "Rileggi «i gatti sono»"), daCapo = h("button", { id: "s30-f10-dacapo", onclick: () => { n = 0; m(); } }, "Ricomincia");
    const m = () => {
      const w = M1.impara(n).i, p = sig(w), prima = n ? M1.impara(n - 1).i : null;
      colonne.replaceChildren(...Array.from({ length: MAX + 1 }, (_, k) => k > n ? h("span", { class: "vuota" }) : h("span", { class: k === n ? "adesso" : "" }, h("i", { style: "height:" + (100 * sig(M1.impara(k).i)).toFixed(1) + "%" }))));
      colonne.setAttribute("aria-label", "Correzioni fatte: " + n + " su " + MAX + ". Probabilità data a «sono»: " + cento(p) + ".");
      numeri.replaceChildren(...[[seg(w), "il parametro della -i"], [cento(p), "la probabilità data a «sono»"], [dec((1 - p) / 2, 2), "lo spostamento che farà alla prossima lettura"]].map(([a, b]) => h("div", null, h("b", null, a), h("span", null, b))));
      esito.textContent = !n ? "Il parametro è partito, per caso, da " + seg(w, 1) + ". Fagli rileggere la frase."
        : "Correzione " + n + " su " + MAX + ": mancava " + conArticolo(1 - sig(prima)) + " per arrivare alla certezza, e il parametro si è spostato di " + dec(w - prima, 2) + (n === MAX ? ". I primi spostamenti erano più grandi, perché era più grande l'errore." : ".");
      avanti.disabled = n === MAX;
    };
    m(); return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Una frase sola, «i gatti sono», e il parametro che la riguarda. Ogni colonna è una lettura."), colonne,
      h("p", { class: "chiave" }, h("span", null, h("i", { class: "q k10-data" }), "probabilità data a «sono»"), h("span", null, h("i", { class: "q k10-manca" }), "quanto manca alla certezza")), numeri, esito, h("div", { class: "riga" }, avanti, daCapo));
  }

  /* ---- scheda 2: quali parole passano dallo stesso parametro ---- */
  function condivisi() {
    const chip = (x, y, w, t, attr) => [s("rect", { x, y: y - 16, width: w, height: 32, rx: 9, fill: C.carta, stroke: C.bordo, "stroke-width": 1.5, ...attr }), scritta(x + w / 2, y + 5, t, { "font-size": 14.5, "font-weight": 650, "text-anchor": "middle", fill: attr?.colore || C.testo })];
    const filo = (x1, x2, y, attr) => s("line", { x1, y1: y, x2, y2: y, stroke: C.verde, "stroke-width": 3, ...attr });
    const R = [["i", "i gatti", "i treni"], ["e", "le sedie", "il fiore"], ["a", "la porta", "la strada"], ["o", "il tavolo", null]];
    const svg = s("svg", { viewBox: "0 0 264 226", width: 264, height: 226, role: "img", "aria-label": "«I gatti» e «i treni» passano dal parametro della -i. «Le sedie» e «il fiore» passano da quello della -e, e lì l'apprendista sbaglia. «La porta» e «la strada» passano da quello della -a. «Il tavolo» passa da quello della -o.", "font-family": "'Google Sans Flex', 'Segoe UI', system-ui, sans-serif", class: "k10-disegno" }, s("rect", { width: 264, height: 226, rx: 12, fill: C.tenue }),
      scritta(48, 26, "ha letto", { "font-size": 13.5, fill: C.due, "text-anchor": "middle" }), scritta(132, 26, "parametro", { "font-size": 13.5, fill: C.due, "text-anchor": "middle" }), scritta(216, 26, "non ha letto", { "font-size": 13.5, fill: C.due, "text-anchor": "middle" }),
      R.map(([v, a, b], i) => { const y = 58 + i * 46, male = v === "e"; return [filo(88, 110, y), b && filo(154, 176, y, male ? { stroke: C.campo, "stroke-dasharray": "5 4" } : null), chip(8, y, 80, a), chip(110, y, 44, "-" + v, { fill: C.verde, stroke: C.verde, colore: "#fff" }), b && chip(176, y, 80, b, male ? { stroke: C.campo, "stroke-dasharray": "5 4", "stroke-width": 2 } : { fill: C.chiaro, stroke: C.verde })]; }));
    return h("figure", { class: "tavola-f" }, svg, h("figcaption", null, "Una correzione fatta su «i gatti» vale anche per «i treni», perché il parametro è lo stesso. Succede lo stesso con «il fiore», tratteggiato: passa dal parametro imparato su «le sedie», e lì sbaglia."));
  }

  /* ---- scheda 3: l'apprendista accanto a un modello di lingua ---- */
  function confronto() {
    const VOCI = ["Quanti parametri", "Su che cosa si misura l'errore", "Di quanto si spostano", "Di che cosa si occupa ognuno", "Che cosa ha letto"];
    const CHI = [["L'apprendista", ["Quattro.", "Su due parole, «è» e «sono».", "Di metà di ciò che mancava, una frase alla volta.", "Lo abbiamo deciso noi: una vocale finale per parametro.", "Quattro frasi, rilette da capo ogni volta."]],
      ["Un modello di lingua", ["Miliardi.", "Su tutte le voci del vocabolario.", "Di pochissimo, su molti testi insieme.", "Non lo decide nessuno: lo si scopre dopo, quando ci si riesce.", "Migliaia di miliardi di token: da circa 20 a circa 400 per ogni parametro, secondo il modello."]]];
    const pannello = h("dl", { class: "pannello", "aria-live": "polite" }), bott = CHI.map(([t], i) => h("button", { "aria-pressed": "false", onclick: () => mostra(i) }, t));
    const mostra = k => { bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k))); pannello.replaceChildren(...VOCI.flatMap((v, i) => [h("dt", null, v), h("dd", null, CHI[k][1][i])])); };
    mostra(0);
    const LETTI = [["MinervaE", 8.25, "8.250"], ["DeepSeek V4, un modello", 32, "32.000"], ["DeepSeek V4, l'altro", 33, "33.000"]];
    return [h("div", { class: "banco" }, h("div", { class: "riga", style: "margin-top:0" }, bott), pannello),
      h("figure", { class: "tavola-f" }, h("b", null, "Quanto testo hanno letto, in miliardi di token"), h("div", { class: "barre" }, LETTI.map(([n, q, t]) => barra(n, q / 33, "", t))), h("figcaption", null, "Tanto testo spinge verso le regolarità, che servono spesso. Resta possibile che ricordi un passaggio intero, e dalla risposta non si vede quale delle due cose è successa."))];
  }

  /* ---- scheda 4: la frase da continuare, su un modello senza le altre fasi ---- */
  function seguito() {
    const fine = h("span", null, "…"), esito = h("p", { class: "esito", "aria-live": "polite" }, "Scegli il seguito che ti aspetti.");
    const bott = ["Parigi", "una"].map(t => h("button", { "aria-pressed": "false", onclick: () => { bott.forEach(b => b.setAttribute("aria-pressed", String(b.textContent === "«" + t + "»"))); fine.textContent = "una…";
      esito.textContent = (t === "una" ? "Sì. " : "Il più probabile era un altro. ") + "Il modello mette al primo posto «una», come in «una delle città più visitate». Il fatto lo conosceva; ha continuato un testo, come aveva imparato a fare."; } }, "«" + t + "»"));
    return [h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Un modello fermo alla fine di questa fase legge una frase. Qual è per lui il seguito più probabile?"), h("p", { class: "k10-frase", style: "margin-top:8px" }, "La capitale della Francia è ", fine), h("div", { class: "riga" }, bott), esito),
      h("div", { class: "info-idee" }, h("div", null, h("b", null, "Un sapere diseguale"), h("span", null, "Forte dove si è scritto molto.")), h("div", null, h("b", null, "Una data"), h("span", null, "Di ciò che viene dopo non sa niente.")), h("div", null, h("b", null, "Nessuna voglia di aiutare"), h("span", null, "Per farne un assistente servono altre fasi.")))];
  }

  /* ---- scheda 5: la stessa macchina, mentre impara e mentre la usi ---- */
  function dueModi() {
    const MAX = 12, FRASI = ["Gli scrivi", "Lo correggi", "Gli spieghi una regola", "Lo ringrazi"]; let uso = false, letture = 0, messaggi = 0;
    const disegno = h("div"), sotto = h("div"), esito = h("p", { class: "esito", "aria-live": "polite" });
    const modi = ["Nell'addestramento", "Nell'uso"].map((t, i) => h("button", { "aria-pressed": "false", onclick: () => { uso = !!i; m(); } }, t));
    const passa = h("button", { class: "primo", id: "s30-f10-passa", onclick: () => { if (uso) messaggi = Math.min(8, messaggi + 1); else letture = Math.min(MAX, letture + 1); m(); } }), nuova = h("button", { id: "s30-f10-nuova", onclick: () => { messaggi = 0; m(); } }, "Apri una conversazione nuova");
    const m = () => {
      const w = M1.impara(letture), prima = !uso && letture ? M1.impara(letture - 1) : {}; modi.forEach((b, i) => b.setAttribute("aria-pressed", String(!!i === uso)));
      passa.textContent = uso ? "Manda un messaggio" : "Fagli rileggere le quattro frasi"; passa.disabled = uso ? messaggi === 8 : letture === MAX; nuova.hidden = !uso;
      disegno.replaceChildren(s("svg", { viewBox: "0 0 264 168", width: 264, height: 168, role: "img", "aria-label": "I quattro parametri: " + VOCALI.map(v => "-" + v + " " + seg(w[v])).join(", ") + ".", "font-family": "'Google Sans Flex', 'Segoe UI', system-ui, sans-serif", class: "k10-disegno" }, s("rect", { x: .5, y: .5, width: 263, height: 167, rx: 12, fill: C.carta, stroke: C.bordo }), scritta(46, 24, "«è»", { "font-size": 14, fill: C.due }), scritta(196, 24, "«sono»", { "font-size": 14, fill: C.due, "text-anchor": "end" }),
        VOCALI.map((v, i) => [manopola(46, 46 + i * 34, 150, 2.5, v, w[v], prima[v]), scritta(254, 51 + i * 34, seg(w[v]), { "font-size": 14, "font-weight": 700, "text-anchor": "end" })])));
      sotto.replaceChildren(...(uso ? [h("p", { class: "piccolo", style: "margin-top:12px" }, "Il testo che ha davanti"), messaggi ? h("ol", { class: "pila" }, Array.from({ length: messaggi }, (_, i) => h("li", { class: i === messaggi - 1 ? "tua" : "" }, FRASI[i % 4]))) : h("p", { class: "piccolo k10-vuoto" }, "Ancora nessun messaggio")] : []));
      esito.textContent = !uso ? (letture ? "Letture fatte: " + letture + " su " + MAX + ". A ogni lettura si misura l'errore e tutti e quattro i parametri si spostano." : "Fai passare le frasi e guarda i quattro parametri.")
        : messaggi ? "Messaggi davanti al modello: " + messaggi + ". Parametri spostati: 0 su 4." : "Mandagli qualche messaggio e guarda i quattro parametri. In una conversazione nuova i messaggi ripartono da zero.";
    };
    m(); return h("div", { class: "banco" }, h("div", { class: "riga", style: "margin-top:0;margin-bottom:12px" }, modi), disegno, sotto, esito, h("div", { class: "riga" }, passa, nuova), h("p", { class: "piccolo" }, "I parametri sono quelli dell'apprendista; i messaggi sono d'esempio."));
  }

  /* ---- infografica operativa ---- */
  function operativa() {
    /* i punti si rimpiccioliscono da ciò di cui si è scritto molto a ciò di cui si è scritto poco */
    const punti = Array.from({ length: 195 }, (_, i) => s("circle", { cx: 60 + (i % 39) * 14.2, cy: 156 + Math.floor(i / 39) * 14, r: (6 - 5 * (i % 39) / 38).toFixed(2), fill: C.verde }));
    const lato = 257, xs = [28, 301.5, 575], Y = 306, titolo = (x, n, t) => [scatola(x, Y, lato, 262), numero(x + 25, Y + 30, n), scritta(x + 48, Y + 27, t, { "font-size": 15.5, "font-weight": 700 }, 1.25)];
    const casella = (x, y, w, hh, t, attr = {}, tx = {}) => [scatola(x, y, w, hh, { rx: 10, fill: C.tenue, ...attr }), scritta(x + w / 2, y + hh / 2 + 5 - ([].concat(t).length - 1) * 9, t, { "font-size": 14, "font-weight": 650, "text-anchor": "middle", ...tx }, 1.28)];
    const svg = tela(860, 592, "Che cosa fare: dargli il testo sui casi rari, cambiare nomi e numeri di un caso famoso, scrivere le correzioni che devono durare, controllare che abbia davanti ciò che distingue due casi.",
      testata("Da portare via", "Che cosa aspettarti, e che cosa fare"),
      scatola(28, 96, 804, 196), numero(53, 126, 1), scritta(76, 132, "Quanto si è scritto su ciò che gli chiedi?", { "font-size": 16, "font-weight": 700 }), punti,
      scritta(54, 244, "Molto, e in modo regolare", { "font-size": 15, "font-weight": 700 }), scritta(54, 266, "Aspettati risultati buoni.", { "font-size": 13.5, fill: C.due }),
      scritta(604, 244, "Casi rari, locali o recenti", { "font-size": 15, "font-weight": 700, "text-anchor": "end" }), scritta(604, 266, "Aspettati risultati deboli.", { "font-size": 13.5, fill: C.due, "text-anchor": "end" }),
      versoSinistra(662, 184, 622), s("path", { d: "M672 136 H784 L808 160 V240 H672 Z", fill: C.chiaro, stroke: C.verde, "stroke-width": 2, "stroke-linejoin": "round" }), s("path", { d: "M784 136 V160 H808", fill: "none", stroke: C.verde, "stroke-width": 2, "stroke-linejoin": "round" }), scritta(740, 190, ["Qui il testo", "glielo dai tu"], { "font-size": 15, "font-weight": 700, "text-anchor": "middle" }),
      titolo(xs[0], 2, ["Risponde bene su", "un caso famoso?"]), casella(xs[0] + 18, Y + 66, lato - 36, 36, "Il caso famoso"), inVerticale(xs[0] + lato / 2, Y + 107, Y + 125), casella(xs[0] + 18, Y + 130, lato - 36, 36, "Cambia i nomi e i numeri", { fill: C.chiaro, stroke: C.verde }), inVerticale(xs[0] + lato / 2, Y + 171, Y + 189), scritta(xs[0] + lato / 2, Y + 210, "Regge ancora?", { "font-size": 15, "font-weight": 700, "text-anchor": "middle" }), scritta(xs[0] + lato / 2, Y + 232, ["La prima risposta non dice", "se ragiona o ricorda."], { "font-size": 13.5, fill: C.due, "text-anchor": "middle" }),
      titolo(xs[1], 3, "Lo hai corretto?"), casella(xs[1] + 58, Y + 66, lato - 116, 36, "La correzione", { fill: C.chiaro, stroke: C.verde }), inVerticale(xs[1] + 67, Y + 107, Y + 129), inVerticale(xs[1] + 190, Y + 107, Y + 129), casella(xs[1] + 14, Y + 134, 106, 72, "In chat"), casella(xs[1] + 128, Y + 134, 115, 72, ["Dove gli viene", "riletta ogni", "volta"]), scritta(xs[1] + 67, Y + 226, ["Vale per questa", "conversazione."], { "font-size": 13.5, fill: C.due, "text-anchor": "middle" }), scritta(xs[1] + 186, Y + 226, ["Dura anche", "nelle prossime."], { "font-size": 13.5, fill: C.due, "text-anchor": "middle" }),
      titolo(xs[2], 4, ["Sbaglia sempre lo", "stesso tipo di caso?"]), casella(xs[2] + 18, Y + 66, 102, 36, "il fiore"), casella(xs[2] + lato - 120, Y + 66, 102, 36, "le sedie"), s("path", { d: `M${xs[2] + 69} ${Y + 106} V${Y + 124} H${xs[2] + lato - 69} V${Y + 106}`, ...tratto, "stroke-width": 3 }), inVerticale(xs[2] + lato / 2, Y + 124, Y + 143), casella(xs[2] + 28, Y + 148, lato - 56, 36, "L'apprendista vede -e", { "stroke-dasharray": "6 5", stroke: C.campo }), scritta(xs[2] + lato / 2, Y + 208, ["Insistere aiuta poco.", "Ha davanti l'informazione", "che li distingue?"], { "font-size": 13.5, fill: C.due, "text-anchor": "middle" }, 1.4));
    const voce = (t, ...x) => h("div", null, h("b", null, t), x.map(y => typeof y === "string" ? h("p", null, y) : y));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Che cosa aspettarti, e che cosa fare")), h("div", { class: "specchio-griglia" },
      voce("Quanto si è scritto su ciò che gli chiedi?", "Molto, e in modo regolare: aspettati risultati buoni.", "Casi rari, locali o recenti: aspettati risultati deboli. Qui il testo glielo dai tu."),
      voce("Risponde bene su un caso famoso?", "La prima risposta non dice se ragiona o ricorda. Cambia i nomi e i numeri: regge ancora?"),
      voce("Lo hai corretto?", h("ul", { class: "spunte" }, h("li", null, "In chat: vale per questa conversazione."), h("li", null, "Scritta dove gli viene riletta ogni volta: dura anche nelle prossime."))),
      voce("Sbaglia sempre lo stesso tipo di caso?", "Insistere aiuta poco. Ha davanti l'informazione che lo distingue dagli altri?")));
    return tavola(svg, stretto, "Che cosa aspettarti da un modello");
  }

  /* ---- il caso: dalla seconda domanda di controllo e dalla sua risposta completa ---- */
  const PASSI = [
    ["Un modello classifica bene le richieste di ferie e sbaglia quasi sempre quelle dei turnisti. Un collega propone di dargli molti più esempi di richieste normali. Che cosa gli rispondi?", [
      ["Che ha ragione: più esempi ci sono, meno sbaglia", false, "Conta quali esempi. L'apprendista poteva rileggere «le sedie sono» cento volte, e su «il fiore» avrebbe sbagliato con ancora più decisione."],
      ["Che esempi dello stesso tipo rinforzano ciò che già sa fare", true, "Le richieste normali le classifica già bene. Per i turnisti si guarda altrove: che cosa c'è fra gli esempi, e che cosa c'è scritto nella richiesta."],
      ["Che conviene chiedergli con più insistenza di badare ai turnisti", false, "Aiuta poco. Se gli manca ciò che distingue un turnista dagli altri, chiederlo con più forza non glielo mette davanti."]]],
    ["Prima ipotesi: gli esempi non gli mostrano come si tratta un turnista. Che cosa controlli?", [
      ["Quanti esempi ha in tutto", false, "Il totale non lo dice: possono essere molti, e nessuno di un turnista."],
      ["Se classifica bene le richieste di ferie normali", false, "Su quelle riesce, e lo sai già. Gli errori stanno sui turnisti."],
      ["Se fra gli esempi ci sono turnisti, e con la risposta giusta", true, "È la prima delle due verifiche. Se mancano, o hanno la risposta sbagliata, hai trovato una causa possibile; se ci sono, passi alla seconda."]]],
    ["Seconda ipotesi: nella richiesta manca l'informazione che distingue un turnista. Quale controllo la smentirebbe?", [
      ["Leggere le richieste sbagliate, e trovarci scritto che la persona fa i turni", true, "Se c'è scritto, l'ipotesi cade. Se manca, nessun numero di esempi basta, perché il modello non ha niente con cui distinguere i due casi: è la situazione di «fiore» e «sedie» viste dalla vocale finale."],
      ["Aggiungere altri turnisti fra gli esempi e riprovare", false, "Se nella richiesta non c'è scritto che la persona fa i turni, gli esempi in più non gli danno modo di riconoscerla. Prima si guarda se l'informazione c'è."],
      ["Ripetere la stessa richiesta e contare gli errori", false, "Sai quante volte sbaglia, e non perché. La domanda è se ha davanti ciò che serve a distinguere i due casi."]]]];

  M1.lezioni[10] = [TITOLO, MINUTI, () => { const v = vecchia(); return [v[0],
    rotta([["Guarda", "s30-f10-guarda"], ["Prova", "s30-f10-prova"], ["Il modello vero", "s30-f10-vero"], ["Porta via", "s30-f10-sintesi"], ["Mettiti alla prova", "s30-f10-verifica"]]),
    blocco("s30-f10-guarda", concettuale()),
    blocco("s30-f10-prova",
      scheda(1, "Una correzione alla volta", "L'esercizio è indovinare come prosegue una frase; l'errore dice di quanto spostare il parametro. Fagli rileggere la stessa frase più volte.", unaCorrezione(), [v[1], v[2], v[3]]),
      scheda(2, "Quattro parametri, e parole mai lette", "Ora le frasi lette sono quattro. Muovi il cursore e segui «i treni» e «il fiore», che non ha mai letto; poi aggiungi «il mare è».", [v[7], condivisi()], [v[4], v[5], v[6], v[8], v[9]])),
    blocco("s30-f10-vero",
      scheda(3, "L'apprendista e un modello vero", "Cambiano le dimensioni, il principio è lo stesso. Tocca i due nomi e confronta voce per voce.", confronto(), [v[10], v[11], v[12], v[13]]),
      scheda(4, "Da «prevede la parola dopo» a tradurre e riassumere", "Per prevedere bene certi testi bisogna saper fare la cosa di cui parlano.", M1.schede.capacita()), /* in modello-f.js */
      scheda(5, "Dopo tanti testi: come continua una frase", "Finito l'addestramento sui testi, il modello sa continuare una frase. Prova a prevedere come continua questa.", seguito(), [v[14], v[15], v[16]]),
      scheda(6, "Nell'addestramento e nell'uso", "In una conversazione si adatta, perché cambia il testo che ha davanti. Passa da un modo all'altro e guarda che cosa si muove.", dueModi(), [v[17], v[18], v[19]])),
    blocco("s30-f10-sintesi", operativa()),
    blocco("s30-f10-verifica", scheda(7, "Mettiti alla prova: le richieste dei turnisti", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", casoAPassi(PASSI, "Contano due cose: gli esempi che ha letto e ciò che è in grado di rappresentare.")), v[21][0], v[21][1][0])]; }];
}

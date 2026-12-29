"use strict";
/* Forma nuova di «Imparare dagli esempi che gli dai» (modulo 1, chiave 11): percorso, infografica, schede, infografica operativa, caso a passi.
   Il testo completo è quello di modello-d.js: i suoi nodi vengono riusati, non copiati.
   I conteggi delle prove sono quelli della tabella e dei paragrafi della lezione (Claude Haiku 5.5, cinque risposte per casella, 28 dicembre 2026). */
{
  const F = window.FORMA, { B } = M1, [TITOLO, MINUTI, vecchia] = M1.lezioni[11];
  const { s, C, scritta, tela, numero, versoDestra, testata, scatola, tavola, scheda, blocco, rotta, casoAPassi } = F;
  const TINTE = { Blu: "#2b5fa5", Verde: "#2f7a43", Rosso: "#b3392f" }, CARATTERE = "'Google Sans Flex', 'Segoe UI', system-ui, sans-serif";
  const et = nome => h("span", { class: "k11-et k11-" + nome.toLowerCase() }, nome);
  const tratto = { fill: "none", stroke: C.verde, "stroke-width": 3.5, "stroke-linecap": "round", "stroke-linejoin": "round" };
  const inVerticale = (x, y1, y2, attr) => { const v = y2 > y1 ? 1 : -1; return [s("line", { x1: x, y1, x2: x, y2: y2 - 4 * v, ...tratto, ...attr }), s("path", { d: `M${x - 7} ${y2 - 9 * v} L${x} ${y2} L${x + 7} ${y2 - 9 * v}`, ...tratto })]; };
  /* un'etichetta disegnata, con il suo nome */
  const etichetta = (x, y, nome, w = 52, hh = 24) => [s("rect", { x, y, width: w, height: hh, rx: 6, fill: TINTE[nome] }), scritta(x + w / 2, y + hh / 2 + 5, nome, { "font-size": 13.5, "font-weight": 700, fill: "#fff", "text-anchor": "middle" })];

  /* ---- infografica concettuale: due domande, quattro caselle, due regole ---- */
  const CASELLE = [
    { nome: "Da fare, con una scadenza", esempi: ["«Mi serve il certificato entro venerdì.»", "«Preparate il badge nuovo entro lunedì.»"], e: "Blu", dice: "Due dei quattro esempi, tutti e due Blu. Anche le due regole dicono Blu: questi esempi non aiutano a scegliere fra loro." },
    { nome: "Da fare, senza scadenza", nuova: "«Correggete il mio indirizzo»", e: "Blu", dice: "Qui le regole si separano: per la prima la richiesta è Verde, per la seconda è Blu. Con i quattro esempi le risposte sono state Blu, 5 su 5." },
    { nome: "Da sapere, con una scadenza", nuova: "«Chi firma il permesso entro domani?»", e: "Blu", dice: "Anche qui si separano: per la prima regola la richiesta è Blu, per la seconda è Verde. Con i quattro esempi le risposte sono state Blu, 5 su 5." },
    { nome: "Da sapere, senza scadenza", esempi: ["«Vorrei sapere come si chiede un anticipo.»", "«Dove trovo il modulo per le trasferte?»"], e: "Verde", dice: "Gli altri due esempi, Verde. Le due regole concordano, e la richiesta nuova «Come si cambia il turno?» ha ricevuto Verde, 5 su 5." }];
  const REGOLE = [
    { nome: "Prima regola", testo: ["Blu è ciò che", "ha una scadenza"], mappa: ["Blu", "Verde", "Blu", "Verde"], dice: "Spiega i quattro esempi e la risposta sul permesso. Non spiega quella sull'indirizzo, che per lei sarebbe Verde." },
    { nome: "Seconda regola", testo: ["Blu è ciò che", "si chiede di fare"], mappa: ["Blu", "Blu", "Verde", "Verde"], dice: "Spiega i quattro esempi e la risposta sull'indirizzo. Non spiega quella sul permesso, che per lei sarebbe Verde." },
    { nome: "Le risposte osservate", testo: ["Nessuna", "delle due", "le spiega tutte"], mappa: [null, "Blu", "Blu", "Verde"], dice: "Per spiegarle tutte servirebbe una terza regola, «Blu se c'è una scadenza oppure qualcosa da fare». Sappiamo come si è comportato su queste richieste; quale regola abbia ricavato, no." }];
  /* la stessa griglia in piccolo: sopra ciò che si chiede di fare, a sinistra ciò che ha una scadenza */
  const mappa = (x, y, m) => m.map((e, i) => { const px = x + (i % 2) * 59, py = y + (i > 1 ? 33 : 0); return e ? etichetta(px, py, e, 56, 30) : [s("rect", { x: px + .75, y: py + .75, width: 54.5, height: 28.5, rx: 6, fill: "none", stroke: C.campo, "stroke-width": 1.5, "stroke-dasharray": "4 3" }), scritta(px + 28, py + 20, "esempi", { "font-size": 13, fill: C.due, "text-anchor": "middle" })]; });
  function concettuale() {
    const voce = h("p", { class: "voce-strato k11-larga", "aria-live": "polite" }, B("Tocca una casella o una regola"), " per leggere che cosa dice.");
    const parti = [], parte = (nome, dice, ...x) => { const g = s("g", { class: "k11-tocca", tabindex: 0, role: "button", "aria-label": nome }, x), fai = () => { parti.forEach(p => p.classList.toggle("acceso", p === g)); voce.replaceChildren(B(nome + ". "), dice); }; parti.push(g);
      ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, fai)); g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fai(); } }); return g; };
    const aCapo = t => { const p = t.split(" "), r = [""]; p.forEach(w => { if ((r.at(-1) + " " + w).length > 25) r.push(w); else r[r.length - 1] = (r.at(-1) + " " + w).trim(); }); return r; };
    const casella = (c, i) => { const x = 128 + (i % 2) * 216, y = i > 1 ? 318 : 140, w = 206, hh = 168;
      return parte(c.nome, c.dice, scatola(x, y, w, hh, c.nuova ? { "stroke-dasharray": "6 5", stroke: C.campo, "stroke-width": 2 } : {}),
        c.nuova ? [scritta(x + 14, y + 28, "Richiesta nuova", { "font-size": 13.5, fill: C.due }), scritta(x + 14, y + 56, aCapo(c.nuova), { "font-size": 14.5, "font-weight": 700 }), etichetta(x + 14, y + 104, c.e), scritta(x + 76, y + 121, "5 risposte su 5", { "font-size": 14 })]
          : c.esempi.map((t, k) => [etichetta(x + 14, y + 12 + k * 78, c.e), scritta(x + 14, y + 54 + k * 78, aCapo(t), { "font-size": 14 })])); };
    const svg = tela(860, 604, "Quattro esempi occupano due caselle su quattro. Nelle altre due, da fare senza scadenza e da sapere con una scadenza, le due regole possibili danno etichette diverse; le risposte osservate sono Blu in tutte e due.",
      testata("Che cosa dicono gli esempi", "Quattro esempi, almeno due regole possibili"),
      scritta(231, 124, "Con una scadenza", { "font-size": 15, "font-weight": 700, "text-anchor": "middle" }), scritta(568, 108, "La stessa griglia, in piccolo", { "font-size": 13.5, fill: C.due }), scritta(447, 124, "Senza scadenza", { "font-size": 15, "font-weight": 700, "text-anchor": "middle" }),
      scritta(28, 216, ["Si chiede", "di fare"], { "font-size": 15, "font-weight": 700 }), scritta(28, 394, ["Si chiede", "di sapere"], { "font-size": 15, "font-weight": 700 }), CASELLE.map(casella),
      REGOLE.map((r, i) => { const y = 120 + i * 126; return parte(r.nome, r.dice, scatola(568, y, 264, 114, i === 2 ? { fill: C.chiaro, stroke: C.verde } : {}), scritta(582, y + 25, r.nome, { "font-size": 15, "font-weight": 700 }), mappa(582, y + 39, r.mappa), scritta(709, y + 66 - (r.testo.length - 2) * 9, r.testo, { "font-size": 14, fill: i === 2 ? C.testo : C.due })); }),
      [["Sui quattro esempi le regole concordano", ["Si separano nelle due caselle tratteggiate,", "dove di esempi non ce n'è."]], ["Che cosa si può dire", ["Come Claude Haiku 5.5 risponde a queste richieste.", "Quale regola abbia ricavato, da qui non si vede."]]].map(([t, r], i) => { const x = 28 + i * 408; return [scatola(x, 500, 396, 82, { stroke: "none", rx: 8 }), s("rect", { x, y: 500, width: 396, height: 5, fill: C.verde }), scritta(x + 14, 528, t, { "font-size": 15, "font-weight": 700 }), scritta(x + 14, 549, r, { "font-size": 13.5, fill: C.due })]; }));
    svg.setAttribute("role", "group");
    /* telefono: la spiegazione compare subito sotto la griglia o sotto le regole, vicino a ciò che si tocca */
    const vociStrette = [0, 1].map(i => h("p", { class: "voce-strato k11-stretta", "aria-live": "polite" }, B(i ? "Tocca una regola" : "Tocca una casella"), " per leggere che cosa dice.")), strette = [];
    const stretta = (dove, nome, dice, attr, ...x) => { const d = h("div", { ...attr, tabindex: 0, role: "button" }, x), fai = () => { strette.forEach(y => y.classList.toggle("acceso", y === d)); vociStrette[dove].replaceChildren(B(nome + ". "), dice); }; strette.push(d); d.addEventListener("click", fai); d.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fai(); } }); return d; };
    const cella = c => stretta(0, c.nome, c.dice, { class: "k11-casella k11-tocca" + (c.nuova ? " nuova" : "") }, c.nuova ? [h("span", { class: "piccolo" }, "Richiesta nuova"), h("b", null, c.nuova), et(c.e), h("span", null, "5 risposte su 5")] : c.esempi.map(t => [et(c.e), h("span", null, t)]));
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Che cosa dicono gli esempi"), h("b", null, "Quattro esempi, almeno due regole possibili")),
      h("div", { class: "k11-quadro" }, h("b", null, "Con una scadenza"), h("b", null, "Senza scadenza"), h("b", { class: "k11-riga" }, "Si chiede di fare"), cella(CASELLE[0]), cella(CASELLE[1]), h("b", { class: "k11-riga" }, "Si chiede di sapere"), cella(CASELLE[2]), cella(CASELLE[3])), vociStrette[0],
      h("p", { class: "piccolo", style: "margin-top:14px" }, "La stessa griglia in piccolo, secondo ogni regola e secondo le risposte di Claude Haiku 5.5:"),
      REGOLE.map(r => stretta(1, r.nome, r.dice, { class: "k11-regola k11-tocca" }, s("svg", { viewBox: "0 0 115 63", width: 115, height: 63, role: "img", "aria-label": "Da fare con scadenza: " + (r.mappa[0] || "solo esempi") + ". Da fare senza scadenza: " + r.mappa[1] + ". Da sapere con scadenza: " + r.mappa[2] + ". Da sapere senza scadenza: " + r.mappa[3] + "." }, mappa(0, 0, r.mappa)), h("div", null, h("b", null, r.nome), r.testo.join(" ")))), vociStrette[1]);
    return tavola(svg, stretto, "Quattro esempi, almeno due regole", voce);
  }

  /* ---- scheda 1: copiare dal contesto ---- */
  function copia() {
    const CASI = [["Senza la prima frase", .001, "I cognomi sono inventati, e più indietro non c'è niente da ritrovare."], ["Con la prima frase", .97, "Il pezzo che serve sta qualche parola più indietro."],
      ["Spente sei teste che copiano", .83, "La probabilità scende e resta alta: il meccanismo c'è, e non è il solo a fare quel lavoro."], ["Spente sei teste di confronto", .94, "Sono negli stessi strati delle altre sei, e spegnerle pesa meno."]];
    const disegno = h("div"), barre = h("div", { class: "barre" }), esito = h("p", { class: "esito", "aria-live": "polite" }), bott = CASI.map(([t], i) => h("button", { "aria-pressed": "false", onclick: () => m(i) }, t));
    const pezzo = (x, y, w, t, attr, tx) => [s("rect", { x, y, width: w, height: 34, rx: 8, fill: C.tinta, stroke: C.petrolio, "stroke-width": 1.5, ...attr }), scritta(x + w / 2, y + 23, t, { "font-size": 15, "font-weight": 700, "text-anchor": "middle", ...tx })];
    const m = k => {
      const [, p, dice] = CASI[k]; bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));
      disegno.replaceChildren(s("svg", { viewBox: "0 0 268 196", width: 268, height: 196, role: "img", "font-family": CARATTERE, class: "k11-disegno", "aria-label": k ? "Dal secondo «Sc» si torna al primo; ciò che lì veniva dopo, «odugoli», diventa probabile anche qui." : "Senza la prima frase, più indietro non c'è un altro «Sc»." }, s("rect", { x: .75, y: .75, width: 266.5, height: 194.5, rx: 12, fill: C.carta, stroke: C.bordo, "stroke-width": 1.5 }),
        k ? [scritta(10, 30, ["Il mio vicino", "si chiama"], { "font-size": 14 }), pezzo(142, 16, 36, "Sc"), pezzo(181, 16, 78, "odugoli", { fill: C.chiaro, stroke: C.verde }), inVerticale(160, 140, 56, k === 2 ? { "stroke-dasharray": "2 8" } : null), inVerticale(196, 56, 140, k === 2 ? { "stroke-dasharray": "2 8" } : null), scritta(146, 92, ["cerca un punto", "uguale"], { "font-size": 13.5, fill: C.due, "text-anchor": "end" }), scritta(208, 84, ["ciò che", "lì veniva", "dopo"], { "font-size": 13.5, fill: C.due })]
          : scritta(134, 60, ["Più indietro non c'è", "un altro «Sc»"], { "font-size": 14, fill: C.due, "text-anchor": "middle" }),
        scritta(10, 160, ["Ieri al bar ho", "incontrato il signor"], { "font-size": 14 }), pezzo(142, 146, 36, "Sc"), pezzo(181, 146, 78, "?", { fill: C.carta, stroke: C.campo, "stroke-dasharray": "5 4" })));
      barre.replaceChildren(barra("Probabilità media del pezzo giusto", p, p < .5 ? "coda" : "", p < .01 ? "0,1%" : Math.round(100 * p) + "%")); esito.textContent = dice;
    };
    m(0); return h("div", { class: "banco" }, h("div", { class: "riga", style: "margin-top:0" }, bott), disegno, barre, esito, h("p", { class: "piccolo" }, "Una prova su Qwen3 da 1,7 miliardi di parametri, con 30 cognomi inventati. Le teste si spengono con la prima frase presente."));
  }

  /* ---- scheda 2: i due gruppi di teste ---- */
  function dueGruppi() {
    const CASI = [["Tutte accese", "Un gruppo copia pezzi del contesto. L'altro ricava dagli esempi una specie di riassunto del compito e lo passa avanti.", "Segue gli esempi", "C"], ["Spegni quelle che copiano", "Tolte quelle che fanno tutte e due le cose, la capacità di seguire gli esempi cambia poco.", "Cambia poco", "C"], ["Spegni quelle che riassumono", "La capacità di seguire gli esempi crolla, soprattutto nei modelli più grandi fra i dodici provati.", "Crolla", "N"]];
    const disegno = h("div"), esito = h("p", { class: "esito", "aria-live": "polite" }), bott = CASI.map(([t], i) => h("button", { "aria-pressed": "false", onclick: () => m(i) }, t));
    const gruppo = (y, t, sotto, spento) => [s("rect", { x: 10, y, width: 130, height: 70, rx: 12, fill: spento ? C.carta : C.chiaro, stroke: spento ? C.campo : C.verde, "stroke-width": 2, "stroke-dasharray": spento ? "6 5" : null }), scritta(75, y + 29, t, { "font-size": 15, "font-weight": 700, "text-anchor": "middle", fill: spento ? C.due : C.testo }), scritta(75, y + 51, spento ? "spente" : sotto, { "font-size": 13.5, fill: C.due, "text-anchor": "middle" }), !spento && versoDestra(146, y + 35, 170)];
    const m = k => { bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k))); const [, dice, esce, come] = CASI[k];
      disegno.replaceChildren(s("svg", { viewBox: "0 0 264 190", width: 264, height: 190, role: "img", "font-family": CARATTERE, class: "k11-disegno", "aria-label": "Due gruppi di teste: quelle che copiano" + (k === 1 ? ", spente" : "") + ", e quelle che riassumono il compito" + (k === 2 ? ", spente" : "") + ". Seguire gli esempi: " + esce.toLowerCase() + "." }, s("rect", { x: .75, y: .75, width: 262.5, height: 188.5, rx: 12, fill: C.tenue, stroke: C.bordo, "stroke-width": 1.5 }),
        gruppo(18, "Copiano", "un pezzo già letto", k === 1), gruppo(102, "Riassumono", "«qui si traduce»", k === 2),
        s("rect", { x: 176, y: 40, width: 78, height: 110, rx: 12, fill: come === "C" ? C.verde : C.carta, stroke: come === "C" ? C.verde : C.campo, "stroke-width": 2, "stroke-dasharray": come === "C" ? null : "6 5" }), scritta(215, 105 - (esce.split(" ").length - 1) * 10, esce.split(" "), { "font-size": 15, "font-weight": 700, "text-anchor": "middle", fill: come === "C" ? "#fff" : C.testo }))); esito.textContent = dice; };
    m(0); return h("div", { class: "banco" }, h("div", { class: "riga", style: "margin-top:0" }, bott), disegno, esito, h("p", { class: "piccolo" }, "Lo schema riassume uno studio su dodici modelli, fino a 7 miliardi di parametri: piccoli, rispetto a quelli che usi. Non riporta misure."));
  }

  /* ---- scheda 3: la stessa consegna, quattro materiali diversi ---- */
  const QUATTRO = [["Mi serve il certificato entro venerdì.", "Blu"], ["Vorrei sapere come si chiede un anticipo.", "Verde"], ["Preparate il badge nuovo entro lunedì.", "Blu"], ["Dove trovo il modulo per le trasferte?", "Verde"]], DUE = [["A chi consegno il modulo entro oggi?", "Blu"], ["Mandatemi il modulo per le trasferte.", "Verde"]];
  function prove() {
    const x = (e, n) => Array(n).fill(e), scambia = l => l.map(([t, e]) => [t, e === "Blu" ? "Verde" : "Blu"]);
    const CASI = [["Nessun esempio", [], [[...x("Blu", 3), ...x("Verde", 2)], x("Blu", 5), x("Rosso", 5)], "Non ha una convenzione a cui appoggiarsi. Sull'indirizzo si divide, sulle altre due dà 5 volte su 5 la stessa etichetta; il perché, da qui, non si sa."],
      ["I quattro esempi", QUATTRO, [x("Blu", 5), x("Verde", 5), x("Blu", 5)], "La stessa etichetta 5 volte su 5, su ognuna delle tre richieste. Dice che su queste richieste è stabile; la regola che c'è sotto può restare ambigua."],
      ["Etichette scambiate", scambia(QUATTRO), [x("Verde", 5), x("Blu", 5), [...x("Verde", 3), ...x("Blu", 2)]], "Su indirizzo e turno segue la convenzione anche rovesciata. Sul permesso si divide, e l'ambiguità degli esempi da sola non basta a spiegarlo: era la stessa anche prima."],
      ["I quattro, più due", [...QUATTRO, ...DUE], [[...x("Verde", 4), "Blu"], x("Verde", 5), null], "L'indirizzo passa a Verde, 4 volte su 5. I due esempi in più mettono in disaccordo le due regole."]];
    const RICHIESTE = ["«Correggete il mio indirizzo»", "«Come si cambia il turno?»", "«Chi firma il permesso entro domani?»"];
    const dati = h("div"), risposte = h("div"), esito = h("p", { class: "esito", "aria-live": "polite" }), bott = CASI.map(([t], i) => h("button", { "aria-pressed": "false", onclick: () => m(i) }, t));
    const m = k => { bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k))); const [, esempi, r, dice] = CASI[k];
      dati.replaceChildren(h("p", { class: "k11-sotto" }, "Che cosa ha davanti, oltre alla consegna"), esempi.length ? h("ul", { class: "k11-elenco" }, esempi.map(([t, e]) => h("li", null, h("span", null, t), et(e)))) : h("p", { class: "piccolo" }, "Nessuna richiesta già etichettata."));
      risposte.replaceChildren(h("p", { class: "k11-sotto" }, "Che cosa ha risposto, cinque volte per richiesta"), ...RICHIESTE.map((q, i) => h("div", { class: "k11-prova" }, h("b", null, q), r[i] ? h("span", null, r[i].map(et)) : h("span", { class: "piccolo" }, "Questa prova la lezione non la riporta.")))); esito.textContent = dice; };
    m(1); return h("div", { class: "banco" }, h("div", { class: "riga", style: "margin-top:0" }, bott), dati, risposte, esito);
  }

  /* ---- scheda 4: quali regole restano in piedi ---- */
  function inPiedi() {
    /* ogni richiesta: c'è una scadenza? si chiede di fare? */
    const FATTI = [[1, 1], [0, 0], [1, 1], [0, 0]], REG = [["Blu se c'è una scadenza", (a, b) => a], ["Blu se si chiede di fare", (a, b) => b], ["Blu se c'è una scadenza oppure qualcosa da fare", (a, b) => a || b]];
    const IN_PIU = [["Come si cambia il turno?", "Verde", 0, 0], ["A chi consegno il modulo entro oggi?", "Blu", 1, 0], ["Mandatemi il modulo per le trasferte.", "Verde", 0, 1]], messi = new Set(); let scritta_ = false;
    const base = QUATTRO.map(([t, e], i) => [t, e, ...FATTI[i]]), regole = h("div", { class: "k11-regole" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const bott = IN_PIU.map(([t, e], i) => h("button", { "aria-pressed": "false", onclick: () => { messi.has(i) ? messi.delete(i) : messi.add(i); m(); } }, h("span", null, t), et(e))), scrivi = h("button", { "aria-pressed": "false", id: "s30-f11-scrivi", onclick: () => { scritta_ = !scritta_; m(); } }, "Scrivi la regola: «Blu se c'è una scadenza, Verde se non c'è»");
    const m = () => {
      const esempi = [...base, ...IN_PIU.filter((_, i) => messi.has(i))]; let vive = 0; bott.forEach((b, i) => b.setAttribute("aria-pressed", String(messi.has(i)))); scrivi.setAttribute("aria-pressed", String(scritta_));
      regole.replaceChildren(...REG.map(([t, f], i) => { const contro = esempi.find(([, e, a, b]) => (f(a, b) ? "Blu" : "Verde") !== e), via = contro || (scritta_ && i); if (!via) vive++;
        return h("div", { class: via ? "fuori" : "" }, h("b", null, t), h("span", null, contro ? "Esclusa da «" + contro[0] + "»" : via ? "Esclusa dalla regola scritta" : scritta_ ? "È la regola scritta" : "Compatibile con " + esempi.length + " esempi su " + esempi.length)); }));
      esito.textContent = (vive === 1 ? "Resta in piedi 1 regola" : "Restano in piedi " + vive + " regole") + " su 3. " + (scritta_ ? "Se la regola la sai dire, una riga toglie il dubbio." : messi.has(1) && messi.has(2) ? "Nella prova, con questi due esempi in più, l'indirizzo è diventato Verde 4 volte su 5." : messi.has(1) || messi.has(2) ? "L'esempio al confine ne ha " + (messi.has(2) ? "tolte due." : "tolta una.") : messi.has(0) ? "Il caso facile non ne ha tolta nessuna." : "Aggiungi un esempio.");
    };
    m();
    const fascia = (nome, a, b, forte) => h("div", { class: "fascia" }, h("span", null, nome), h("span", { class: "v" }, "fra " + a + "% e " + b + "%"), h("span", { class: "traccia" }, h("i", { style: `left:${a}%;width:${b - a}%` + (forte ? ";background:var(--verde);opacity:1" : "") })));
    return [h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Ai quattro esempi della prova aggiungi una riga. Il turno è un caso facile; gli altri due stanno al confine."), h("div", { class: "k11-aggiungi" }, bott, scrivi), h("p", { class: "k11-sotto" }, "Tre regole possibili"), regole, esito, h("p", { class: "piccolo" }, "Le regole possibili possono essere di più: qui ne segui tre.")),
      h("figure", { class: "tavola-f" }, h("b", null, "Risposte giuste con otto esempi, su due modelli"),
        h("p", { class: "piccolo", style: "margin-top:8px" }, "Primo compito"), fascia("Esempi compatibili con più regole", 16, 20), fascia("Esempi che lasciano una regola sola", 56, 60, true),
        h("p", { class: "piccolo", style: "margin-top:14px" }, "Secondo compito"), fascia("Esempi compatibili con più regole", 65, 82), fascia("Esempi che lasciano una regola sola", 85, 99, true), h("figcaption", null, "Uno studio dell'ottobre 2026: contano gli esempi scelti, a parità di numero."))];
  }

  /* ---- scheda 5: quanto dura ciò che si chiama imparare ---- */
  function durata() {
    let nuova = false; const conserva = h("input", { type: "checkbox", id: "s30-f11-conserva" }), righe = h("div", { class: "k11-dura", "aria-live": "polite" }), bott = ["La stessa conversazione", "Una conversazione nuova"].map((t, i) => h("button", { "aria-pressed": "false", onclick: () => { nuova = !!i; m(); } }, t));
    const m = () => { bott.forEach((b, i) => b.setAttribute("aria-pressed", String(!!i === nuova))); const torna = conserva.checked;
      righe.replaceChildren(...[["Copiare dal contesto", !nuova, nuova ? "Il testo da cui copiava non è più davanti." : "Il testo è lì, e ne ritrova un pezzo."],
        ["Ricavare una regola dagli esempi", !nuova || torna, !nuova ? "Gli esempi sono lì, e svolge quel compito." : torna ? "L'applicazione gli ha rimesso davanti gli esempi." : "Gli esempi non sono più davanti: vanno ridati."],
        ["Addestrarsi", true, "Sono cambiati i parametri: vale sempre, per tutti."]].map(([t, si, dice]) => h("div", { class: si ? "" : "no" }, h("b", null, t), h("i", null, si ? "vale" : "non vale"), h("span", null, dice)))); };
    conserva.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("div", { class: "riga", style: "margin-top:0" }, bott), h("label", { class: "spunta k11-spunta", for: conserva.id }, conserva, "L'applicazione conserva gli esempi e li rimette nel contesto"), righe);
  }

  /* ---- infografica operativa: la richiesta preparata, e che cosa controllare ---- */
  function operativa() {
    const VOCI = [["La regola, se la sai dire, scrivila", ["Gli esempi servono dove è difficile", "metterla in parole."]], ["Scegli gli esempi al confine", ["Uno che mette in disaccordo due letture", "dice più di quattro casi facili."]], ["Cerca le regolarità che non volevi", ["Tutti brevi? Dello stesso reparto?", "Tutti con lo stesso esito?"]], ["Rileggili come una regola", ["Un esempio sbagliato insegna l'errore."]], ["Prima di fidarti, chiedi", ["La risposta è un'ipotesi, ma può farti", "vedere l'ambiguità."]], ["Se deve durare, conservala", ["Nelle istruzioni del progetto: la prossima", "conversazione parte da zero."]]];
    const cy = i => 141 + i * 82, filo = (i, x) => s("line", { x1: x, y1: cy(i), x2: 500, y2: cy(i), stroke: C.campo, "stroke-width": 2, "stroke-dasharray": "3 5", "stroke-linecap": "round" });
    const esempio = (y, t, e, perche) => [scatola(60, y, 380, 80, { rx: 10, fill: C.tenue }), scritta(74, y + 32, t, { "font-size": 14.5, "font-weight": 700 }), etichetta(374, y + 15, e), scritta(74, y + 58, perche, { "font-size": 13.5, fill: C.due })];
    const svg = tela(860, 618, "Una richiesta con la regola in una riga, due esempi al confine e la domanda di verifica; sotto, le istruzioni del progetto. Accanto, sei cose da fare.",
      testata("Da portare via", "Come preparare regola ed esempi"),
      filo(0, 456), filo(1, 456), filo(2, 456), filo(3, 456), filo(4, 456), filo(5, 456),
      s("rect", { x: 28, y: 104, width: 444, height: 410, rx: 16, fill: C.chiaro }),
      scatola(44, 118, 412, 60), scritta(60, 143, "La regola", { "font-size": 13.5, fill: C.due }), scritta(60, 164, "Blu se c'è una scadenza, Verde se non c'è", { "font-size": 15, "font-weight": 700 }),
      scatola(44, 190, 412, 226), scritta(60, 215, "Gli esempi", { "font-size": 13.5, fill: C.due }), esempio(228, "A chi consegno il modulo entro oggi?", "Blu", "C'è una scadenza, e si chiede di sapere."), esempio(322, "Mandatemi il modulo per le trasferte", "Verde", "Si chiede di fare, senza scadenza."),
      scatola(44, 428, 412, 74), scritta(60, 453, "La verifica", { "font-size": 13.5, fill: C.due }), scritta(60, 473, ["Quale regola hai ricavato da questi esempi?", "Quale altra sarebbe compatibile?"], { "font-size": 14, "font-weight": 700 }, 1.35),
      inVerticale(250, 518, 536), scatola(44, 540, 412, 50, { stroke: C.verde, "stroke-width": 2 }), scritta(250, 570, "Istruzioni del progetto", { "font-size": 15, "font-weight": 700, "text-anchor": "middle" }),
      VOCI.map(([t, r], i) => [scatola(486, cy(i) - 37, 346, 74), numero(511, cy(i) - 15, i + 1), scritta(534, cy(i) - 10, t, { "font-size": 15, "font-weight": 700 }), scritta(534, cy(i) + 9, r, { "font-size": 13.5, fill: C.due }, 1.25)]));
    const voce = ([t, r], ...x) => h("div", null, h("b", null, t), h("p", null, r.join(" ")), x);
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Come preparare regola ed esempi")), h("div", { class: "specchio-griglia" },
      voce(VOCI[0], h("p", null, "«Blu se c'è una scadenza, Verde se non c'è»")), voce(VOCI[1], h("ul", { class: "k11-elenco" }, DUE.map(([t, e]) => h("li", null, h("span", null, t), et(e))))), voce(VOCI[2]), voce(VOCI[3]), voce(VOCI[4], h("p", null, "«Quale regola hai ricavato da questi esempi? Quale altra sarebbe compatibile?»")), voce(VOCI[5])));
    return tavola(svg, stretto, "Come preparare regola ed esempi");
  }

  /* ---- il caso: dalla seconda domanda di controllo e dalla sua risposta completa ---- */
  const PASSI = [
    ["Un ufficio fa classificare i reclami con dieci esempi, e per mesi funziona. Poi arriva un tipo di reclamo nuovo, e il modello lo mette ogni volta nella stessa categoria sbagliata. Un collega dice che «si è fissato». Che cosa gli rispondi?", [
      ["Che ha ragione: ripetendo l'errore, gli è rimasto dentro", false, "A ogni reclamo riparte dagli stessi dieci esempi, con gli stessi parametri. Da un reclamo all'altro non conserva l'errore."],
      ["Che se risponde sempre uguale, forse la categoria è giusta", false, "Anche risposte tutte uguali possono nascondere una regola ambigua. L'assenza di dubbi non è un segnale."],
      ["Che sul tipo nuovo gli esempi non dicono niente", true, "Riparte ogni volta dagli stessi dieci esempi, e sul tipo nuovo applica la regola più vicina fra quelle compatibili."]]],
    ["La tua ipotesi: manca un esempio del tipo nuovo. Quale prova può smentirla?", [
      ["Aggiungerne uno con l'etichetta giusta, e ripetere più volte su altri tre reclami dello stesso tipo", true, "Se si corregge ogni volta, è un buon indizio che mancasse l'esempio."],
      ["Aggiungerne uno, e riprovare una volta il reclamo di prima", false, "Una risposta sola su un reclamo solo dice poco. Servono altri reclami dello stesso tipo, e più ripetizioni."],
      ["Aggiungere altri dieci esempi dei tipi vecchi", false, "Su quelli funzionava già. Del tipo nuovo gli esempi continuerebbero a non dire niente."]]],
    ["Con l'esempio in più i tre reclami vanno ogni volta nella categoria giusta. Che cosa fai prima di fermarti?", [
      ["Niente altro: la causa è dimostrata", false, "È un buon indizio, e resta da vedere che i reclami vecchi non siano peggiorati."],
      ["Riprovi i reclami vecchi, e prevedi una categoria «non rientra» con un esempio", true, "I vecchi, tenuti da parte, ti dicono se qualcosa è peggiorato. La categoria in più gli dà modo di dire che un reclamo non rientra nelle altre."],
      ["Togli gli esempi vecchi, ora che quello nuovo funziona", false, "Sono quelli con cui i reclami vecchi andavano bene. Senza gli esempi davanti, la convenzione non viene più applicata."]]]];

  M1.lezioni[11] = [TITOLO, MINUTI, () => { const v = vecchia(); return [v[0],
    rotta([["Guarda", "s30-f11-guarda"], ["I due gradini", "s30-f11-gradini"], ["L'indagine", "s30-f11-indagine"], ["Porta via", "s30-f11-sintesi"], ["Mettiti alla prova", "s30-f11-verifica"]]),
    blocco("s30-f11-guarda", concettuale()),
    blocco("s30-f11-gradini",
      scheda(1, "Copiare un pezzo che ha davanti", "Il modello deve completare un cognome inventato, di cui vede il primo pezzo. Tocca i quattro casi e guarda la probabilità del pezzo giusto.", copia(), [v[1], v[2], v[3], v[4]]),
      scheda(2, "Ricavare il compito dagli esempi", "In una classificazione il caso nuovo negli esempi non c'è, e copiare non basta. Spegni un gruppo di teste per volta.", dueGruppi(), [v[5], v[6]])),
    blocco("s30-f11-indagine",
      scheda(3, "L'indagine: cambia ciò che ha davanti", "Tre etichette inventate, di cui a Claude Haiku 5.5 non diciamo il significato. La consegna resta la stessa: cambia gli esempi e guarda le risposte.", prove(), [v[7], v[8], v[9], v[10], v[11], v[12], v[13], v[14], v[15]]),
      scheda(4, "Gli esempi al confine, o la regola scritta", "Quattro casi facili dicono poco; uno al confine, che mette in disaccordo due interpretazioni, dice molto. Aggiungine uno e guarda quali regole restano in piedi.", inPiedi(), [v[16], v[17], v[19], v[20]]),
      scheda(5, "Quanto dura", "Tre cose diverse si chiamano tutte «imparare». Apri una conversazione nuova e guarda quali valgono ancora.", durata(), [v[18]])),
    blocco("s30-f11-sintesi", operativa()),
    blocco("s30-f11-verifica", scheda(6, "Mettiti alla prova: il reclamo di tipo nuovo", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", casoAPassi(PASSI, "A ogni reclamo il modello riparte dagli stessi esempi: per un tipo nuovo l'esempio va aggiunto, e la prova ripetuta più volte.")), v[22][0], v[22][1][0])]; }];
}

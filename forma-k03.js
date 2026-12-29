"use strict";
/* Forma nuova della lezione «L'attenzione: come le parole si parlano» (chiave 3 del modulo 1).
   Il testo completo è quello di modello-c.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js.
   I numeri della frase in miniatura li calcola M1.miniatura (modello-d.js), quelli dell'indagine sono nel testo della lezione;
   la posizione delle teste nel disegno viene da dati/misure-modello.json. */
{
  const F = window.FORMA, { s, C, scritta, tela, numero, testata, scatola } = F, { B } = M1, [TITOLO, MINUTI, vecchia] = M1.lezioni[3];
  const FRASE = ["Le", "sedie", "dietro", "il", "gatto"], MINI = M1.miniatura(FRASE);
  const PUNTI = MINI.punti.map(x => String(Math.round(x))), PESI = MINI.pesi.map(p => { const v = 100 * p; return F.dec(v, v < 3 ? 1 : 0) + "%"; }), SOMMA = F.dec(MINI.raccolto, 2);
  const CONSEGNE = ["plurale", "plurale", "niente", "singolare", "singolare"], CHIAVI = [["non è un nome,", "prima posizione"], ["è un nome,", "seconda posizione"], ["non è un nome,", "terza posizione"], ["non è un nome,", "quarta posizione"], ["è un nome,", "quinta posizione"]];
  const SPIEGA = [["«Le». ", "Non è un nome e sta all'inizio: prende 5 punti. Pesa l'11% e consegna «plurale», cioè 0,11."],
    ["«sedie». ", "È un nome e sta verso l'inizio: 3 × 1 più 5 × 0,8 fa 7 punti. Pesa l'83% e consegna «plurale», cioè 0,83."],
    ["«dietro». ", "Non è un nome: i suoi 3 punti vengono dalla posizione. Pesa l'1,5% e non ha un numero da consegnare."],
    ["«il». ", "Non è un nome e sta quasi in fondo: 2 punti. Pesa lo 0,6% e consegna «singolare»: quasi niente."],
    ["«gatto». ", "È un nome anche lui, ma sta in fondo: 3 × 1 più 5 × 0,2 fa 4 punti. Pesa il 4% e consegna «singolare», cioè −0,04."]];

  /* infografica concettuale: la domanda dell'ultima parola, le risposte, le consegne che si sommano. Le parole si toccano */
  function concettuale() {
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca una parola"), " per seguire la sua risposta, dai punti alla consegna.");
    const X = i => 232 + i * 134, colore = i => MINI.x[i][1] > 0 ? C.verde : MINI.x[i][1] < 0 ? C.petrolio : C.campo, arrivi = [446, 496, 540, 548, 557];
    const righe = h("ul", { class: "k03-risposte" }, FRASE.map((w, i) => h("li", { role: "button", tabindex: 0 }, h("b", null, w), h("span", null, PUNTI[i] + " punti"), h("span", { class: "k03-quota" }, h("i", { style: "width:" + (100 * MINI.pesi[i]).toFixed(1) + "%", class: MINI.x[i][1] > 0 ? "" : "altro" })), h("b", null, PESI[i]), h("small", null, "consegna: " + CONSEGNE[i]))));
    const colonne = FRASE.map((w, i) => { const x = X(i), ultima = i === 4, primo = i === 1; return s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": w + ": " + PUNTI[i] + " punti, peso " + PESI[i] + ", consegna " + CONSEGNE[i] },
      s("rect", { x: x - 59, y: 190, width: 118, height: 42, rx: 12, fill: ultima ? C.verde : C.carta, stroke: C.bordo, "stroke-width": 1.5 }), s("rect", { x: x - 65, y: 186, width: 130, height: 218, fill: "transparent" }),
      scritta(x, 217, w, { "font-size": 17, "font-weight": 700, "text-anchor": "middle", fill: ultima ? "#fff" : C.testo }), scritta(x, 256, CHIAVI[i], { "font-size": 13, "text-anchor": "middle", fill: C.due }),
      s("circle", { cx: x, cy: 303, r: 19, fill: primo ? C.verde : C.chiaro }), scritta(x, 309, PUNTI[i], { "font-size": 17, "font-weight": 700, "text-anchor": "middle", fill: primo ? "#fff" : C.testo }),
      scritta(x, 355, PESI[i], { "font-size": 18, "font-weight": 700, "text-anchor": "middle" }), scritta(x, 396, CONSEGNE[i], { "font-size": 14, "text-anchor": "middle" })); });
    /* nastri larghi quanto il peso: quello largo è un'area, perché un tratto così spesso si deforma nelle curve */
    const curva = (a, b, giu) => giu ? " C" + a + " 456 " + b + " 440 " + b + " 494" : " C" + b + " 440 " + a + " 456 " + a + " 408";
    const nastri = FRASE.map((_, i) => { const w = Math.max(2, 84 * MINI.pesi[i]), x = X(i), a = arrivi[i];
      return w > 20 ? s("path", { class: "k03-nastro", d: "M" + (x - w / 2) + " 408" + curva(x - w / 2, a - w / 2, true) + " H" + (a + w / 2) + curva(x + w / 2, a + w / 2, false) + " Z", fill: colore(i) })
        : s("path", { class: "k03-nastro", d: "M" + x + " 408" + curva(x, a, true), fill: "none", stroke: colore(i), "stroke-width": w.toFixed(1) }); });
    const scegli = i => { colonne.forEach((g, k) => g.classList.toggle("acceso", k === i)); nastri.forEach((g, k) => g.classList.toggle("k03-fioco", k !== i)); [...righe.children].forEach((g, k) => g.classList.toggle("k03-scelta", k === i)); voce.replaceChildren(B(SPIEGA[i][0]), SPIEGA[i][1]); };
    colonne.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => scegli(i))));
    [...righe.children].forEach((g, i) => ["click", "focus"].forEach(e => g.addEventListener(e, () => scegli(i))));
    const passo = (y, n, t, sotto) => [numero(43, y, n), scritta(66, y + 6, t, { "font-size": 16, "font-weight": 700 }), sotto && scritta(28, y + 32, sotto, { "font-size": 13, fill: C.due })];
    const cella = (x, w, t, v, piena) => [s("rect", { x, y: 498, width: w, height: 62, rx: 10, fill: piena ? C.verde : C.carta, stroke: piena ? C.verde : C.bordo, "stroke-width": 1.5 }), scritta(x + w / 2, 520, t, { "font-size": 13.5, "text-anchor": "middle", fill: piena ? C.chiaro : C.due }), scritta(x + w / 2, 546, v, { "font-size": piena ? 21 : 17, "font-weight": 700, "text-anchor": "middle", fill: piena ? "#fff" : C.testo })];
    const svg = tela(860, 664, "Il giro dell'attenzione nella frase «Le sedie dietro il gatto»: l'ultima parola cerca un nome verso l'inizio, ogni parola riceve punti e un peso, «sedie» pesa l'83 per cento, e la somma delle consegne dice che il soggetto è plurale.",
      testata("Il giro dell'attenzione", "Come l'ultima parola trova il soggetto"),
      passo(122, 1, "La domanda", ["la fa «gatto»,", "a tutte e a se stessa"]),
      s("rect", { x: 507, y: 100, width: 320, height: 42, rx: 14, fill: C.chiaro }), scritta(667, 126, "«Un nome, verso l'inizio della frase»", { "font-size": 15, "font-weight": 700, "text-anchor": "middle" }),
      s("path", { d: "M" + X(4) + " 142 V160 M" + X(0) + " 160 H" + X(4), fill: "none", stroke: C.verde, "stroke-width": 2.5, "stroke-dasharray": "2 6", "stroke-linecap": "round" }),
      FRASE.map((_, i) => s("path", { d: "M" + X(i) + " 160 V182 M" + (X(i) - 6) + " 176 L" + X(i) + " 183 L" + (X(i) + 6) + " 176", fill: "none", stroke: C.verde, "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round" })),
      passo(256, 2, "La chiave", ["che cosa offre ognuna,", "e quanti punti prende"]), passo(349, 3, "Il peso", null), passo(391, 4, "Il valore", ["ognuna consegna", "in proporzione al peso"]), nastri, colonne,
      passo(522, 5, "La somma", null), cella(172, 84, "nome", "1"), cella(262, 84, "numero", "−1"), cella(352, 76, "inizio", "0,2"), cella(434, 132, "soggetto", SOMMA, true),
      scritta(584, 520, "Il soggetto è plurale", { "font-size": 16, "font-weight": 700 }), scritta(584, 542, ["Si aggiunge a ciò che c'era: «gatto»", "resta un nome singolare."], { "font-size": 13, fill: C.due }),
      scatola(28, 584, 804, 56, { stroke: "none", fill: C.tinta }), scritta(46, 608, ["Questa è una testa sola. Nel modello piccolo che abbiamo aperto ce ne sono 448, 16 per strato,", "e ognuna fa la sua domanda. Qui la frase è in miniatura, con numeri che puoi rifare a mano."], { "font-size": 13.5 }, 1.4));
    const passoStretto = (n, t, ...x) => h("div", { class: "info-passo" }, h("span", { class: "num" }, String(n)), h("b", null, t), x), giu = () => h("div", { class: "freccia", "aria-hidden": "true" });
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Il giro dell'attenzione"), h("b", null, "Come l'ultima parola trova il soggetto")),
      h("p", { class: "piccolo k03-frase" }, "«Le sedie dietro il gatto…»"),
      h("div", { class: "info-flusso" }, passoStretto(1, "«gatto» fa una domanda", h("p", { class: "fumetto" }, "«Un nome, verso l'inizio della frase»")), giu(),
        passoStretto(2, "Ogni parola riceve punti, e i punti diventano un peso", righe), giu(),
        passoStretto(3, "Le consegne si sommano", h("p", { class: "k03-somma" }, h("span", null, "soggetto"), h("b", null, SOMMA)), h("p", { class: "piccolo" }, "Il soggetto è plurale. Si aggiunge a ciò che c'era: «gatto» resta un nome singolare."))));
    return F.tavola(svg, stretto, "Il giro dell'attenzione", voce);
  }

  /* scheda 1: quanto indietro bisogna guardare per trovare chi regge il verbo */
  function indietro() {
    const PAROLE = ["Le", "chiavi", "che", "mio", "fratello", "ha", "lasciato", "sul", "tavolo"], NOMI = { 1: "plurale", 4: "singolare", 8: "singolare" }, c = F.cursore("s30-f03-indietro", "Parole indietro che può guardare", 0, 8, 2);
    const riga = h("p", { class: "k03-parole" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const m = () => { const n = Number(c.i.value); c.o.textContent = n + " su 8";
      riga.replaceChildren(...PAROLE.map((w, i) => h("span", { class: (i < 8 - n ? "k03-buio" : NOMI[i] ? "k03-" + NOMI[i] : "") }, w, i >= 8 - n && NOMI[i] && h("small", null, NOMI[i]))), h("span", { class: "k03-verbo" }, n < 7 ? "è" : "sono"));
      esito.textContent = n < 4 ? "Vede un nome solo, «tavolo», ed è singolare: sceglierebbe «è»." : n < 7 ? "Vede «tavolo» e «fratello», singolari tutti e due: sceglierebbe ancora «è»." : "Vede «chiavi», sette parole prima: è il nome che regge il verbo, ed è plurale. Ora può scegliere «sono»."; };
    c.i.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole" }, c.nodo), riga, esito, h("p", { class: "piccolo" }, "Con l'attenzione l'ultima posizione guarda tutte le parole che la precedono, e se stessa."));
  }

  /* scheda 2: dai punti di vantaggio al peso */
  function vantaggio() {
    const c = F.cursore("s30-f03-vantaggio", "Punti di vantaggio di una parola sull'altra", 0, 5, 1), disegno = h("div", { class: "k03-quadri", "aria-hidden": "true" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const m = () => { const n = Number(c.i.value), r = Math.exp(n), lato = 9; c.o.textContent = String(n);
      disegno.replaceChildren(h("i", { style: "width:" + (lato * Math.sqrt(r)).toFixed(1) + "px;height:" + (lato * Math.sqrt(r)).toFixed(1) + "px" }), h("i", { class: "altro", style: "width:" + lato + "px;height:" + lato + "px" }));
      esito.textContent = n === 0 ? "A pari punti, il peso è lo stesso." : "Pesa " + F.dec(r, r < 10 ? 1 : 0) + " volte l'altra." + (n === 3 ? " È il vantaggio di «sedie» su «gatto»: 7 punti contro 4, 83% contro 4%." : ""); };
    c.i.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole" }, c.nodo), h("div", { class: "k03-vantaggio" }, disegno, esito), h("p", { class: "piccolo" }, "L'area dei due quadrati è il peso delle due parole. Ogni punto in più lo moltiplica per 2,7."));
  }

  /* scheda 3: lo scambio delle teste, con gli esiti dell'indagine */
  function scambio() {
    const PROVE = [["Quattro a caso", 0, "Quattro teste a caso negli stessi strati, escluse le prime 16 della classifica: il verbo non cambia mai, 0 su 56, in tutti i 60 tentativi."], ["La prima", 14, "Con la prima testa sola il verbo cambia numero 14 volte su 56."], ["Le prime due", 53, "Con due teste il verbo cambia numero 53 volte su 56."], ["Le prime tre", 55, "Con tre teste su 448 il verbo cambia numero 55 volte su 56, in frasi che non erano servite a sceglierle."]];
    const tre = M1.dati.mis.accordo.top.slice(0, 3), sedici = new Set(M1.dati.mis.accordo.top.slice(0, 16).map(([a, b]) => a + "-" + b)), caso = [];
    for (let k = 0; caso.length < 4; k++) { const a = tre[k % 3][0], b = (k * 5 + 3) % 16; if (!sedici.has(a + "-" + b) && !caso.some(([x, y]) => x === a && y === b)) caso.push([a, b]); }
    const teste = s("svg", { viewBox: "0 0 560 320", class: "k03-teste", role: "img" }), frasi = h("div", { class: "k03-frasi", role: "img" }), conto = h("b"), esito = h("p", { class: "esito", "aria-live": "polite" });
    const mostra = k => { const accese = k ? tre.slice(0, k) : caso, [, n, testo] = PROVE[k]; bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));
      teste.replaceChildren(...Array.from({ length: 448 }, (_, i) => { const a = Math.floor(i / 16), b = i % 16, si = accese.some(([x, y]) => x === a && y === b); return s("rect", { x: a * 20 + (si ? 0 : 3), y: b * 20 + (si ? 0 : 3), width: si ? 20 : 14, height: si ? 20 : 14, rx: 4, class: si ? "si" : "" }); }));
      teste.setAttribute("aria-label", "448 teste, 16 per strato: " + accese.length + (accese.length === 1 ? " scambiata." : " scambiate."));
      frasi.replaceChildren(...Array.from({ length: 56 }, (_, i) => h("i", { class: i < n ? "si" : "" }))); frasi.setAttribute("aria-label", n + " confronti su 56 in cui il verbo cambia numero."); conto.textContent = n + " su 56"; esito.textContent = testo; };
    const bott = PROVE.map(([t], i) => h("button", { onclick: () => mostra(i) }, t)); mostra(0);
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Quali teste scambi fra due frasi gemelle?"), h("div", { class: "riga" }, bott),
      h("div", { class: "k03-indagine" }, h("div", null, h("p", { class: "piccolo" }, "Le 448 teste: ogni colonna è uno strato"), teste), h("div", null, h("p", { class: "piccolo" }, "Il verbo cambia numero: ", conto), frasi)), esito,
      h("p", { class: "piccolo" }, "Qwen3, 1,7 miliardi di parametri. Le quattro a caso disegnate qui sono un esempio: nella prova cambiavano a ogni tentativo."));
  }

  /* scheda 4: spegnere o scambiare, con soggetto plurale o singolare */
  function quattroProve() {
    const CELLE = [["Spegnerle", "plurale", "sono", "è", "Il verbo passa al singolare. Da qui avevamo concluso che quelle teste «servono all'accordo»: era vero a metà."], ["Spegnerle", "singolare", "è", "è", "Non cambia quasi niente. Il modello ha una preferenza di fondo per il singolare, e togliendo le teste viene fuori quella."],
      ["Scambiarle", "plurale", "sono", "è", "Il verbo si ribalta: con le teste è arrivato il numero dell'altra frase, singolare."], ["Scambiarle", "singolare", "è", "sono", "Si ribalta anche qui, nell'altro senso: le teste portano il numero, qualunque sia."]];
    const esito = h("p", { class: "esito", "aria-live": "polite" }, "Tocca le quattro caselle. La nostra prima versione si era fermata a una."), viste = new Set();
    const bott = CELLE.map(([che, sogg, prima, dopo, testo], i) => { const b = h("button", { "aria-pressed": "false", "aria-label": che + ", soggetto " + sogg, onclick: () => { viste.add(i); bott.forEach(x => x.setAttribute("aria-pressed", String(x === b))); b.replaceChildren(h("span", null, "«" + prima + "»"), h("span", { "aria-hidden": "true" }, "→"), h("span", null, "«" + dopo + "»")); b.setAttribute("aria-label", che + ", soggetto " + sogg + ": da " + prima + " a " + dopo); b.classList.add("k03-vista");
      esito.textContent = testo + (viste.size === 4 ? " Viste tutte e quattro: solo lo scambio agisce nei due sensi." : ""); } }, "Prova"); return b; });
    return h("div", { class: "banco" }, h("div", { class: "k03-prove" }, h("span"), h("b", null, "Soggetto plurale"), h("b", null, "Soggetto singolare"), h("b", null, "Spegnerle"), bott[0], bott[1], h("b", null, "Scambiarle"), bott[2], bott[3]), esito);
  }

  /* scheda 5: la terza testa, vista dai colori e vista dallo scambio */
  function dueSguardi() {
    const corpo = h("div", { class: "barre" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const VISTE = [["Guarda i colori", () => [barra("Al soggetto", .25, "", "meno di un quarto"), barra("Alle altre parole", .75, "coda", "tutto il resto")], "La terza testa guarda soprattutto altre parole. Dai colori nessuno l'avrebbe scelta."],
      ["Fai lo scambio", () => [barra("La prima testa", .5, "coda", "metà del percorso"), barra("La seconda", .2, "coda", "un quinto"), barra("La terza", .2, "", "un quinto"), barra("La quarta", .015, "coda", "1,5%")], "Da sola la terza testa fa un quinto del percorso fra singolare e plurale: è una delle tre che contano."]];
    const mostra = k => { bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k))); corpo.replaceChildren(...VISTE[k][1]()); esito.textContent = VISTE[k][2]; };
    const bott = VISTE.map(([t], i) => h("button", { onclick: () => mostra(i) }, t)); mostra(0);
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "La terza testa dell'indagine, in due modi"), h("div", { class: "riga" }, bott), corpo, esito);
  }

  /* infografica operativa: quattro cose da fare con un testo, e una domanda da fare a chi vende */
  function operativa() {
    const riquadro = (x, y, n, t) => [scatola(x, y, 396, 214), numero(x + 25, y + 30, n), scritta(x + 48, y + 36, t, { "font-size": 16, "font-weight": 700 })], nota = (x, y, r) => scritta(x, y, r, { "font-size": 13.5, fill: C.due }, 1.4);
    const foglio = (x, y, vicini) => { const riga = (yy, k) => s("rect", { x: x + 10, y: yy, width: k ? 104 : 130, height: 5, rx: 2.5, fill: C.spenta }), striscia = (yy, f, t) => [s("rect", { x: x + 8, y: yy, width: 134, height: 24, rx: 6, fill: f }), scritta(x + 75, yy + 17, t, { "font-size": 13.5, "font-weight": 700, "text-anchor": "middle", fill: "#fff" })];
      return [s("rect", { x, y, width: 150, height: 112, rx: 8, fill: C.tenue, stroke: C.campo, "stroke-width": 1.5 }), striscia(y + 8, C.verde, "la regola"), vicini ? [striscia(y + 35, C.petrolio, "il caso"), [70, 81, 92].map((k, i) => riga(y + k, i === 2))] : [[42, 53, 64].map((k, i) => riga(y + k, i === 2)), striscia(y + 80, C.petrolio, "il caso")]]; };
    const pillola = (x, y, w, t, f = C.carta, attr = {}) => [s("rect", { x, y, width: w, height: 32, rx: 16, fill: f, stroke: f === C.verde ? C.verde : C.campo, "stroke-width": 1.5, ...attr }), scritta(x + w / 2, y + 21, t, { "font-size": 14, "font-weight": 700, "text-anchor": "middle", fill: f === C.verde ? "#fff" : C.testo })];
    const tratto = d => s("path", { d, fill: "none", stroke: C.petrolio, "stroke-width": 2, "stroke-dasharray": "5 5" });
    const svg = tela(860, 566, "Quattro cose da fare: avvicinare la regola al caso, usare nomi al posto dei pronomi, scrivere la negazione vicino a ciò che nega, chiedere come sono state verificate le parole evidenziate.",
      s("defs", null, s("pattern", { id: "k03-righe", width: 9, height: 9, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, s("rect", { width: 9, height: 9, fill: C.tinta }), s("line", { x1: 0, y1: 0, x2: 0, y2: 9, stroke: C.campo, "stroke-width": 2.5 }))),
      testata("Da portare via", "Scrivere un testo che si lascia seguire"),
      riquadro(28, 98, 1, "Avvicina ciò che deve stare insieme"), foglio(46, 152, false), F.versoDestra(204, 208, 242), foglio(250, 152, true), nota(46, 288, "Ogni parola in mezzo è una concorrente in più."),
      riquadro(436, 98, 2, "Nomi al posto dei pronomi"), pillola(458, 152, 128, "il fornitore"), pillola(682, 152, 128, "il cliente"), pillola(554, 220, 160, "il suo contratto", C.chiaro), tratto("M600 220 L532 186"), tratto("M668 220 L736 186"), scritta(634, 206, "di chi?", { "font-size": 14, "font-weight": 700, "text-anchor": "middle", fill: C.petrolio }), nota(456, 276, ["Con più persone o documenti è ambiguo anche", "per il modello: scrivi «il contratto del fornitore»."]),
      riquadro(28, 326, 3, "La negazione vicino a ciò che nega"),
      [0, 1, 2].map(k => [s("rect", { x: 46 + k * 62, y: 380, width: 58, height: 22, rx: 4, fill: k === 2 ? C.petrolio : C.campo }), [0, 1].map(r => s("rect", { x: 46 + k * 62, y: 406 + r * 26, width: 58, height: 22, rx: 4, fill: k === 2 ? "url(#k03-righe)" : C.tenue, stroke: C.bordo }))]), scritta(199, 396, "prezzi", { "font-size": 13, "font-weight": 700, "text-anchor": "middle", fill: "#fff" }),
      s("line", { x1: 230, y1: 419, x2: 246, y2: 419, stroke: C.verde, "stroke-width": 3 }), s("rect", { x: 246, y: 394, width: 162, height: 50, rx: 12, fill: C.verde }), scritta(327, 415, ["«Non includere", "i prezzi»"], { "font-size": 14, "font-weight": 700, "text-anchor": "middle", fill: "#fff" }),
      nota(46, 488, ["Lontana si perde più spesso: scrivila nel punto", "in cui parli della tabella."]),
      riquadro(436, 326, 4, "Un prodotto evidenzia le parole?"), pillola(456, 376, 356, "Chiedi: «Come l'avete verificato?»", C.verde),
      [["«Guardando i pesi»", "non è una prova", 456], ["«Togliendo la parola»", "può essere una prova", 640]].map(([a, b, x], i) => [s("path", { d: "M" + (x + 86) + " 410 V426 M" + (x + 80) + " 420 L" + (x + 86) + " 427 L" + (x + 92) + " 420", fill: "none", stroke: C.verde, "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round" }), s("rect", { x, y: 432, width: 172, height: 60, rx: 12, fill: i ? C.chiaro : C.carta, stroke: i ? C.chiaro : C.campo, "stroke-width": 1.5, "stroke-dasharray": i ? null : "5 5" }), scritta(x + 86, 458, a, { "font-size": 14, "font-weight": 700, "text-anchor": "middle" }), scritta(x + 86, 477, b, { "font-size": 13, "text-anchor": "middle", fill: C.due })]),
      nota(456, 516, "Il colore dice da dove è stata presa un'informazione."));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Scrivere un testo che si lascia seguire")), h("div", { class: "specchio-griglia" },
      h("div", null, h("b", null, "Avvicina ciò che deve stare insieme"), h("p", { class: "k03-foglio" }, h("span", null, "la regola"), h("span", { class: "altro" }, "il caso")), h("p", null, "Ogni parola in mezzo è una concorrente in più.")),
      h("div", null, h("b", null, "Nomi al posto dei pronomi"), h("p", null, "«Il suo contratto»: di chi? Con più persone o documenti è ambiguo anche per il modello. Scrivi «il contratto del fornitore».")),
      h("div", null, h("b", null, "La negazione vicino a ciò che nega"), h("p", null, "Lontana si perde più spesso. Scrivi «Non includere i prezzi» nel punto in cui parli della tabella.")),
      h("div", null, h("b", null, "Un prodotto evidenzia le parole?"), h("p", null, "Chiedi: «Come l'avete verificato?»."), h("ul", { class: "chip" }, h("li", null, "«Guardando i pesi»: non è una prova"), h("li", null, "«Togliendo la parola»: è una prova, se ripetuta e confrontata con altre parole")))));
    return F.tavola(svg, stretto, "Scrivere un testo che si lascia seguire");
  }

  /* il caso, dalla seconda domanda di controllo della lezione e dalla sua risposta */
  const PASSI = [
    ["Un software di selezione evidenzia in rosso, nel curriculum scartato, la parola «maternità». Il fornitore dice: «è solo attenzione, non ha influito». Un consulente ribatte: «è la prova della discriminazione». Che cosa dice quel rosso?", [
      ["Che quella parola ha fatto scartare il curriculum", false, "È la conclusione del consulente, e il colore non basta a sostenerla: un peso alto dice da dove è stata presa un'informazione, non quanto ha contato."],
      ["Che il modello ha letto quella parola", true, "Il peso dice che l'ha letta, non che cosa ne ha fatto. Con quello che si ha in mano non ha ragione nessuno dei due."],
      ["Che quella parola non ha influito", false, "È la conclusione del fornitore. Anche questa va oltre ciò che il colore mostra: il peso non dice che cosa il modello ne ha fatto, né in un senso né nell'altro."]]],
    ["Vuoi sapere se quella parola sposta l'esito. Quale prova chiedi?", [
      ["Le parole evidenziate in altri curriculum scartati", false, "Raccogli altri colori, e hanno lo stesso limite del primo. Un'ipotesi nata guardando va verificata intervenendo."],
      ["Quel curriculum, una volta, senza la parola", false, "L'intervento è quello giusto, il numero no: su un curriculum solo, una volta sola, non sai se l'esito cambia in modo sistematico. E manca il confronto con altre parole."],
      ["Lo stesso curriculum con e senza la parola, su molti curriculum e più volte, provando anche altre parole", true, "Intervieni su una cosa sola e guardi se l'esito cambia, e di quanto. Le altre parole danno il confronto."]]],
    ["La prova è fatta: togliendo «maternità» l'esito non cambia. Che cosa fai?", [
      ["Cerco se la stessa informazione passa da altri indizi", true, "Un'interruzione nelle date può dire la stessa cosa senza quella parola. Se invece l'esito fosse cambiato in modo sistematico, il sospetto sarebbe fondato, qualunque cosa mostrino i colori."],
      ["Chiudo la verifica: il software non discrimina", false, "La prova riguarda una parola. La stessa informazione può arrivare al modello per un'altra strada, e resta da cercare."],
      ["Do ragione al consulente: il rosso c'era", false, "Il rosso c'era anche prima della prova, e diceva che la parola era stata letta. La prova ha appena mostrato che toglierla non cambia l'esito."]]]];
  /* F.casoAPassi chiude con una frase scritta per la lezione 1: qui la si sostituisce con quella di questo caso */
  const caso = (passi, chiusa) => { const n = F.casoAPassi(passi); n.addEventListener("click", () => { const f = n.querySelector(".bene"); if (f && f.firstChild.textContent === "Caso chiuso. ") f.lastChild.textContent = f.lastChild.textContent.replace(/Il metodo è sempre lo stesso.*$/, chiusa); }); return n; };

  M1.lezioni[3] = [TITOLO, MINUTI, () => {
    const v = vecchia();
    return [v[0], F.rotta([["Guarda", "s30-f03-guarda"], ["Prova", "s30-f03-prova"], ["L'indagine", "s30-f03-indagine"], ["Porta via", "s30-f03-sintesi"], ["Mettiti alla prova", "s30-f03-verifica"]]),
      F.blocco("s30-f03-guarda", concettuale()),
      F.blocco("s30-f03-prova",
        F.scheda(1, "Il verbo guarda lontano", "«Le chiavi che mio fratello ha lasciato sul tavolo…» sono, oppure è, in cucina? Sposta il cursore e guarda quando la scelta cambia.", indietro(), [v[1], v[2], v[3]]),
        F.scheda(2, "Punti, pesi, consegne", "L'ultima parola fa una domanda, le altre rispondono con un'etichetta, e chi risponde meglio consegna di più. Cambia frase e segui i numeri, poi prova quanto conta un punto in più.", [v[8], vantaggio()], [v[4], v[5], v[6], v[7], v[9], v[10], v[11]])),
      F.blocco("s30-f03-indagine",
        F.scheda(3, "Tre teste su 448", "Ogni gruppo di domanda, chiave e valore è una testa. Scambiane alcune fra due frasi gemelle, «La lampada sopra i tavoli» e «Le lampade sopra i tavoli», e conta quante volte il verbo cambia.", scambio(), v.slice(12, 22)),
        F.scheda(4, "Un errore nostro, da rifare", "La prima volta avevamo spento le teste, e provato solo frasi con il soggetto plurale. Fai le quattro prove.", quattroProve(), [v[22]]),
        F.scheda(5, "La testa che i colori nascondono", "Molti strumenti colorano le parole a cui il modello «ha dato attenzione». Guarda la stessa testa in due modi.", dueSguardi(), [v[23], v[24], v[25]])),
      F.blocco("s30-f03-sintesi", operativa()),
      F.blocco("s30-f03-verifica", F.scheda(6, "Mettiti alla prova: la parola in rosso", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", caso(PASSI, "Il colore dice dove il modello ha guardato. Per sapere se ha contato si cambia una parola, si ripete, e si guarda l'esito.")), v[27][0], v[27][1][0])];
  }];
}

"use strict";
/* Forma nuova della lezione «Dove sta quello che sa» (chiave 5 del modulo 1).
   Il testo completo è quello di modello-c.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js.
   I numeri delle prove e dei modelli sono quelli scritti nella lezione. */
{
  const F = window.FORMA, { s, C, scritta, tela, numero, testata, scatola } = F, { B } = M1, [TITOLO, MINUTI, vecchia] = M1.lezioni[5];
  const freccia = (d, colore = C.verde, spessore = 3) => s("path", { d, fill: "none", stroke: colore, "stroke-width": spessore, "stroke-linecap": "round", "stroke-linejoin": "round" });
  const dito = (nodi, fare) => nodi.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => fare(i))));

  /* infografica concettuale: il ricordo che si raccoglie su «Francia» e poi viene copiato alla fine della frase. Le quattro tappe si toccano */
  const TAPPE = [["Le parole", ["Nessuna contiene «Parigi»."], "Nessuna parola della frase contiene «Parigi». L'attenzione sposta informazioni che sono nel testo, quindi il nome deve arrivare da un'altra parte."],
    ["Il ricordo", ["Il secondo blocco riconosce", "«capitale» e «Francia» insieme:", "il ricordo si raccoglie su «Francia»."], "Secondo l'interpretazione più diffusa, negli strati centrali il secondo blocco riconosce «capitale» e «Francia» insieme e aggiunge qualcosa che spinge verso «Parigi». Il ricordo si raccoglie sull'ultima parola del soggetto, «Francia», forse un pezzo alla volta."],
    ["La copia", ["L'attenzione lo porta", "alla fine della frase."], "Più in alto l'attenzione copia il ricordo dove serve, alla fine della frase."],
    ["La risposta", ["Da lì la spinta verso «Parigi»."], "L'ultima posizione è quella da cui nasce la parola successiva. Ora ha con sé una spinta verso «Parigi»."]];
  function concettuale() {
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca una tappa"), " per seguire il ricordo, dal basso verso l'alto.");
    const X = [120, 212, 304, 396, 488], PAROLE = ["La", "capitale", "della", "Francia", "è"], Y = [500, 464, 410, 374, 338, 292, 232, 196];
    const blocco = (x, y, pieno) => s("rect", { x: x - 25, y: y - 12, width: 50, height: 24, rx: 6, fill: pieno || C.spenta });
    const quale = [[482, 78], [314, 122], [210, 92], [104, 80]];
    const tappe = TAPPE.map(([t, righe], i) => { const [y, a] = quale[i]; return s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": t },
      scatola(560, y, 272, a), numero(585, y + 28, i + 1), scritta(608, y + 34, t, { "font-size": 16, "font-weight": 700 }), scritta(578, y + 62, righe, { "font-size": 13.5, fill: C.due }, 1.35)); });
    const parti = [
      s("g", { class: "k05-parte" }, PAROLE.map((w, i) => [s("rect", { x: X[i] - 42, y: 528, width: 84, height: 36, rx: 10, fill: i === 1 || i === 3 ? C.chiaro : C.carta, stroke: i === 1 || i === 3 ? C.verde : C.bordo, "stroke-width": 1.5 }), scritta(X[i], 552, w, { "font-size": 15.5, "font-weight": 700, "text-anchor": "middle" })])),
      s("g", { class: "k05-parte" }, [[410, 374, 7], [374, 338, 12], [338, 253.5, 17]].map(([a, b, w]) => s("line", { x1: X[3], y1: a, x2: X[3], y2: b, stroke: C.verde, "stroke-width": w })), [410, 374, 338].map(y => blocco(X[3], y, C.verde)), [410, 374, 338].map(y => scritta(X[3], y + 6, "+", { "font-size": 18, "font-weight": 700, "text-anchor": "middle", fill: "#fff" }))),
      s("g", { class: "k05-parte" }, s("line", { x1: X[3] + 8.5, y1: 262, x2: X[4] - 26, y2: 262, stroke: C.petrolio, "stroke-width": 17 }), s("path", { d: "M" + (X[4] - 28) + " 247 L" + (X[4] - 10) + " 262 L" + (X[4] - 28) + " 277 Z", fill: C.petrolio })),
      s("g", { class: "k05-parte" }, s("line", { x1: X[4], y1: 270.5, x2: X[4], y2: 168, stroke: C.verde, "stroke-width": 17 }), s("path", { d: "M" + (X[4] - 18) + " 172 L" + X[4] + " 152 L" + (X[4] + 18) + " 172 Z", fill: C.verde }), s("rect", { x: X[4] - 48, y: 108, width: 96, height: 40, rx: 12, fill: C.verde }), scritta(X[4], 134, "«Parigi»", { "font-size": 17, "font-weight": 700, "text-anchor": "middle", fill: "#fff" }))];
    const svg = tela(860, 676, "Da dove arriva «Parigi» nella frase «La capitale della Francia è»: negli strati centrali il ricordo si raccoglie su «Francia», più in alto l'attenzione lo copia sull'ultima parola, e da lì nasce la risposta.",
      testata("Il percorso di un ricordo", "Da dove arriva «Parigi», se nel testo non c'è"),
      s("rect", { x: 74, y: 320, width: 460, height: 108, rx: 12, fill: C.tinta }),
      [["in alto", 236], ["strati", 370], ["centrali", 388], ["in basso", 486]].map(([t, y]) => scritta(20, y, t, { "font-size": 13, fill: C.due })),
      X.map((x, i) => s("line", { x1: x, y1: 526, x2: x, y2: 190, stroke: C.spenta, "stroke-width": 2.5 })), X.map((x, i) => Y.map(y => i === 3 && y > 330 && y < 420 ? null : blocco(x, y))),
      parti[1], parti[2], parti[3], parti[0], tappe,
      s("rect", { x: 578, y: 452, width: 24, height: 16, rx: 4, fill: C.spenta }), scritta(610, 465, "il secondo blocco di uno strato", { "font-size": 13, fill: C.due }),
      s("rect", { x: 28, y: 584, width: 804, height: 68, rx: 14, fill: C.carta }), scritta(46, 611, "Un punto preciso in cui sta «Parigi» non lo abbiamo trovato: forse il ricordo si forma un pezzo alla volta.", { "font-size": 14.5, "font-weight": 700 }), scritta(46, 635, "Che il secondo blocco sia una memoria è l'interpretazione più diffusa: studi del 2020 e del 2022, su modelli piccoli.", { "font-size": 13, fill: C.due }));
    const passi = TAPPE.map(([t, righe], i) => h("div", { class: "info-passo k05-tappa", role: "button", tabindex: 0 }, h("span", { class: "num" }, String(i + 1)), h("b", null, t),
      i === 0 ? h("p", { class: "k05-parole" }, PAROLE.map((w, k) => h("span", { class: k === 1 || k === 3 ? "si" : "" }, w))) : i === 1 ? h("p", { class: "k05-parole" }, h("span", { class: "si" }, "capitale"), "+", h("span", { class: "si" }, "Francia")) : i === 2 ? h("p", { class: "k05-parole" }, h("span", { class: "si" }, "Francia"), "→", h("span", null, "è")) : h("p", { class: "fumetto" }, "«Parigi»"),
      h("p", { class: "piccolo" }, righe.join(" "))));
    const scegli = i => { tappe.forEach((g, k) => g.classList.toggle("acceso", k === i)); parti.forEach((g, k) => g.classList.toggle("k05-fioco", k > 0 && k !== i)); passi.forEach((g, k) => g.classList.toggle("k05-scelta", k === i)); voce.replaceChildren(B(TAPPE[i][0] + ". "), TAPPE[i][2]); };
    dito(tappe, scegli); dito(passi, scegli);
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Il percorso di un ricordo"), h("b", null, "Da dove arriva «Parigi», se nel testo non c'è")),
      h("div", { class: "info-flusso" }, passi.flatMap((p, i) => i ? [h("div", { class: "freccia", "aria-hidden": "true" }), p] : [p])),
      h("p", { class: "piccolo k05-coda" }, "Un punto preciso in cui sta «Parigi» non lo abbiamo trovato: forse il ricordo si forma un pezzo alla volta. Che il secondo blocco sia una memoria è l'interpretazione più diffusa: studi del 2020 e del 2022, su modelli piccoli."));
    return F.tavola(svg, stretto, "Il percorso di un ricordo", voce);
  }

  /* scheda 1: quanto pesa il secondo blocco, e la soglia che riconosce una combinazione */
  const quote = () => h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Dove stanno i parametri, nel nostro modello piccolo"),
    h("div", { class: "k05-quote" }, h("div", { class: "a", style: "flex-grow:61" }, h("b", null, "61%"), h("span", null, "il secondo blocco")), h("div", { class: "b", style: "flex-grow:20" }, h("b", null, "20%"), h("span", null, "l'attenzione")), h("div", { class: "c", style: "flex-grow:19" }, h("b", null, "il resto"), h("span", null, "il vocabolario"))));
  function soglia() {
    const a = F.cursore("s30-f05-nome", "«nome»: ha appena letto un nome", 0, 100, 100), b = F.cursore("s30-f05-soggetto", "«soggetto»: il soggetto è plurale", 0, 100, 0);
    const barraA = h("i", { class: "a" }), barraB = h("i", { class: "b" }), esito = h("p", { class: "esito", "aria-live": "polite" }), n2 = x => F.dec(x, 2).replace(/,00$/, "").replace(/^-/, "−");
    const m = () => { const x = a.i.value / 100, y = b.i.value / 100, r = Math.round((x + y - 1) * 100) / 100; a.o.textContent = n2(x); b.o.textContent = n2(y); barraA.style.width = 50 * x + "%"; barraB.style.width = 50 * y + "%"; barraB.classList.toggle("acceso", r > 0); barraA.classList.toggle("acceso", r > 0);
      esito.textContent = n2(x) + " + " + n2(y) + " − 1 = " + n2(r) + ": schema " + (r > 0 ? "acceso, " + n2(r) + "." : "spento.") + (r > 0 ? "" : x === 1 && y === 0 ? " Il nome da solo non basta." : x === 0 && y === 1 ? " Il plurale da solo non basta." : ""); };
    [a.i, b.i].forEach(x => x.addEventListener("input", m)); m();
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Prova la soglia del primo schema: si accende quando la somma supera 1"), h("div", { class: "manopole" }, a.nodo, b.nodo), h("div", { class: "k05-soglia", "aria-hidden": "true" }, barraA, barraB, h("em", null, "soglia")), esito,
      h("p", { class: "piccolo" }, "Nella frase d'esempio «nome» vale 1 e «soggetto» 0,89. Gli altri valori li scegli tu."));
  }

  /* scheda 2: togliere il secondo blocco da uno o più strati, con gli esiti scritti nella lezione */
  function cassetto() {
    const PROVE = [["Nessuno", [0, 0], 16, 16, "2,17", "Il modello intero mette in cima alla classifica la capitale giusta 16 volte su 17."],
      ["Uno alla volta, dal 7º al 21º", [7, 21], 14, 16, null, "Tolti uno alla volta, le capitali giuste restano fra 14 e 16 su 17: nessuno di quei blocchi, da solo, è necessario."],
      ["Dal 6º al 10º", [6, 10], 8, 8, "2,58", "Le capitali giuste scendono a 8 su 17. Peggiora però anche la lettura del testo di controllo: una parte del calo può venire da un danno generale."],
      ["Dall'11º al 15º", [11, 15], 16, 16, null, "Senza questi cinque le capitali giuste sono 16 su 17, quante ne dà il modello intero."],
      ["Dal 13º al 17º", [13, 17], 12, 12, "2,62", "Il testo di controllo peggiora quanto senza i blocchi dal 6º al 10º, e le capitali giuste restano 12 su 17."]];
    const strati = h("div", { class: "k05-strati", role: "img" }), capitali = h("div", { class: "k05-capitali", role: "img" }), conto = h("b"), errore = h("b"), sotto = h("span"), esito = h("p", { class: "esito", "aria-live": "polite" });
    const mostra = k => { const [, [da, a], sicure, forse, err, testo] = PROVE[k]; bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));
      strati.replaceChildren(...Array.from({ length: 28 }, (_, i) => h("i", { class: i + 1 >= da && i + 1 <= a ? (k === 1 ? "prova" : "via") : "" }))); strati.setAttribute("aria-label", k ? "28 strati; il secondo blocco è tolto " + PROVE[k][0].toLowerCase() + "." : "28 strati, nessun blocco tolto.");
      capitali.replaceChildren(...Array.from({ length: 17 }, (_, i) => h("i", { class: i < sicure ? "si" : i < forse ? "forse" : "" }))); conto.textContent = (sicure === forse ? String(sicure) : "da " + sicure + " a " + forse) + " su 17"; capitali.setAttribute("aria-label", "Capitali giuste: " + conto.textContent + ".");
      errore.textContent = err || "non riportata"; sotto.textContent = err ? "errore sul testo di controllo: più è alto, peggio legge" : "la misura sul testo di controllo, per questa prova"; esito.textContent = testo; };
    const bott = PROVE.map(([t], i) => h("button", { onclick: () => mostra(i) }, t)); mostra(0);
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "A quali strati togli il secondo blocco?"), h("div", { class: "riga" }, bott), strati, h("p", { class: "piccolo k05-assi" }, h("span", null, "primo strato"), h("span", null, "ultimo strato")),
      capitali, h("div", { class: "numeri" }, h("div", null, conto, h("span", null, "capitali giuste")), h("div", null, errore, sotto)), esito);
  }

  /* scheda 3: due strade per correggere un fatto */
  function correggere() {
    const VISTE = [["Modificare i numeri di uno strato", "Alcuni ricercatori ci sono riusciti, su un singolo fatto", [["si", "In una direzione", "la modifica vale"], ["no", "In quella opposta", "non vale"], ["no", "Intorno", "affermazioni false ma plausibili"]],
        "Il modello non trae le conseguenze della modifica: un fatto sbagliato non si corregge come una riga di un archivio."],
      ["Dare il testo giusto nel contesto", "Il testo giusto entra nel contesto", [["si", "Scritto in chat", "vale per quella conversazione"], ["si", "Scritto nelle istruzioni", "per l'errore che si ripete"]],
        "Nella pratica si corregge così: il testo giusto lo metti tu, davanti al modello."]];
    const quadro = h("div", { class: "k05-strade" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const mostra = k => { const [, capo, rami, testo] = VISTE[k]; bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));
      quadro.replaceChildren(h("p", { class: "k05-capo" }, capo), h("div", { class: "k05-rami" }, rami.map(([c, x, y]) => h("div", { class: c }, h("b", null, x), h("span", null, y))))); esito.textContent = testo; };
    const bott = VISTE.map(([t], i) => h("button", { onclick: () => mostra(i) }, t)); mostra(0);
    return h("div", { class: "banco" }, h("div", { class: "riga k05-prima" }, bott), quadro, esito);
  }

  /* scheda 4: parametri posseduti e usati, ed esperti scelti token per token */
  function esperti() {
    const MODELLI = [["Qwen4-35B", 57, 3, "circa ", 8, 256], ["GLM-5.4", 754, 40, "circa ", 8, 256], ["DeepSeek V4.1 Flash", 763, 16, "circa ", 6, 384], ["Kimi K3.1 Pro", 2780, 104, "", 16, 896]];
    let k = 0, giro = 0; const griglia = h("div", { class: "k05-esperti", role: "img" }), numeri = h("div", { class: "numeri" }), barra2 = h("div", { class: "k05-usati", "aria-hidden": "true" }, h("i")), esito = h("p", { class: "esito", "aria-live": "polite" });
    /* estrazione d'esempio, sempre uguale a parità di modello e di token: chi sceglie davvero è il selettore del modello */
    const scelti = (quanti, n) => { const r = new Set(); let x = 7 + 97 * giro + 13 * k; while (r.size < quanti) { x = (x * 1103 + 12345) % 65521; r.add(x % n); } return r; };
    const mostra = () => { const [nome, tutti, usati, circa, q, n] = MODELLI[k], su = scelti(q, n); bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));
      numeri.replaceChildren(h("div", null, h("b", null, F.mila(tutti)), h("span", null, "miliardi di parametri posseduti")), h("div", null, h("b", null, circa + usati), h("span", null, "miliardi usati per ogni token"))); barra2.firstChild.style.width = 100 * usati / tutti + "%";
      griglia.replaceChildren(...Array.from({ length: n }, (_, i) => h("i", { class: su.has(i) ? "si" : "" }))); griglia.setAttribute("aria-label", q + " esperti accesi su " + n + ".");
      esito.textContent = nome + ", token " + (giro + 1) + ": lavorano " + q + " esperti su " + n + ", gli altri restano fermi." + (k === 0 ? " Il nome dice 35 miliardi: il file ne contiene 57, con la tabella per le espressioni fisse e un componente che propone i token in anticipo." : ""); };
    const bott = MODELLI.map(([t], i) => h("button", { onclick: () => { k = i; giro = 0; mostra(); } }, t)), poi = h("button", { class: "primo", onclick: () => { giro++; mostra(); } }, "Token successivo"); mostra();
    return h("div", { class: "banco" }, h("div", { class: "riga k05-prima" }, bott), numeri, barra2, griglia, esito, h("div", { class: "riga" }, poi), h("p", { class: "piccolo" }, "Gli esperti accesi qui sono un esempio. Nel modello la scelta avviene token per token e strato per strato, su criteri che nessuno ha stabilito."));
  }

  /* scheda 5: la tabella delle espressioni fisse, con la porta, e i tre numeri del caso */
  function porta() {
    const FRASI = [["«…nella Repubblica di San Marino…»", true, "Le parole formano un nome solo: la porta lascia passare il vettore già pronto."], ["«…ne ho parlato con Marino…»", false, "Qui «Marino» potrebbe essere una persona: la porta tiene fuori il vettore."]];
    const quadro = h("div", { class: "k05-porta" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const mostra = k => { const [, passa, testo] = FRASI[k]; bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));
      quadro.replaceChildren(h("div", null, h("b", null, "La tabella"), h("span", null, "un vettore già pronto per l'espressione")), h("span", { class: "k05-varco" + (passa ? " aperto" : "") }, passa ? "→ porta aperta →" : "porta chiusa"), h("div", { class: passa ? "arriva" : "vuoto" }, h("b", null, "La frase"), h("span", null, passa ? "riceve il vettore" : "va avanti senza"))); esito.textContent = testo; };
    const bott = FRASI.map(([t], i) => h("button", { onclick: () => mostra(i) }, t)); mostra(0);
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Due frasi d'esempio: la tabella si consulta in un colpo solo, poi una porta decide se usarla"), h("div", { class: "riga" }, bott), quadro, esito);
  }
  const treNumeri = () => h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Quanto vale la tabella? Tre misure"), h("div", { class: "k05-tre" },
    h("div", null, h("span", { class: "num" }, "1"), h("b", null, "Chi la propone"), h("p", { class: "k05-grande" }, "+3 e +5 punti"), h("p", null, "DeepSeek, a pari dimensioni: cultura generale e ragionamento.")),
    h("div", null, h("span", { class: "num" }, "2"), h("b", null, "Un concorrente"), h("p", { class: "k05-grande" }, "«nessun miglioramento chiaro»"), h("p", null, "Qwen, sulle prove di capacità. La adotta lo stesso, come memoria in più.")),
    h("div", { class: "manca" }, h("span", { class: "num" }, "3"), h("b", null, "Una terza misura"), h("p", { class: "k05-grande" }, "di solito manca"), h("p", null, "Nessuno dei due ha ripetuto l'addestramento più volte: costa troppo."))));

  /* infografica operativa: quattro cose da fare */
  function operativa() {
    const riquadro = (x, y, n, t) => [scatola(x, y, 396, 214), numero(x + 25, y + 30, n), scritta(x + 48, y + 36, t, { "font-size": 16, "font-weight": 700 })], nota = (x, y, r) => scritta(x, y, r, { "font-size": 13.5, fill: C.due }, 1.4), mezzo = (x, y, r, a) => scritta(x, y, r, { "font-size": 14, "font-weight": 700, "text-anchor": "middle", ...a }, 1.25);
    const cono = [0, 1, 2].map(i => 582 + i * 82);
    const svg = tela(860, 566, "Quattro cose da fare: mettere nel contesto il fatto che deve essere giusto, scrivere nelle istruzioni la correzione che deve durare, chiedere quanti parametri sono attivi e guardare le prove sul proprio compito, non fidarsi di un fatto preciso solo perché l'argomento è noto.",
      s("defs", null, s("pattern", { id: "k05-righe", width: 9, height: 9, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, s("rect", { width: 9, height: 9, fill: C.tinta }), s("line", { x1: 0, y1: 0, x2: 0, y2: 9, stroke: C.campo, "stroke-width": 2.5 }))),
      testata("Da portare via", "Quando un fatto deve essere giusto"),
      riquadro(28, 98, 1, "Il fatto giusto lo metti tu"),
      s("rect", { x: 46, y: 156, width: 120, height: 76, rx: 10, fill: C.chiaro }), mezzo(106, 190, ["il testo con", "il dato giusto"]), F.versoDestra(174, 194, 210), s("rect", { x: 218, y: 156, width: 92, height: 76, rx: 10, fill: C.verde }), mezzo(264, 199, "contesto", { fill: "#fff" }), F.versoDestra(318, 194, 350), s("circle", { cx: 382, cy: 194, r: 28, fill: C.tinta, stroke: C.petrolio, "stroke-width": 2 }), scritta(382, 198.5, "modello", { "font-size": 13, "text-anchor": "middle" }),
      nota(46, 264, ["Nel contesto il modello ce l'ha davanti.", "Altrimenti speri che lo sappia."]),
      riquadro(436, 98, 2, "Quanto dura una correzione"),
      cono.map((x, i) => [s("rect", { x, y: 150, width: 74, height: 26, rx: 6, fill: C.tenue, stroke: C.bordo }), scritta(x + 37, 168, "chat " + (i + 1), { "font-size": 13, "text-anchor": "middle", fill: C.due })]),
      scritta(456, 203, "in chat", { "font-size": 14, "font-weight": 700 }), s("rect", { x: cono[0], y: 186, width: 74, height: 26, rx: 6, fill: C.petrolio }), [1, 2].map(i => s("rect", { x: cono[i], y: 186, width: 74, height: 26, rx: 6, fill: "none", stroke: C.campo, "stroke-dasharray": "5 5" })),
      scritta(456, 239, "nelle istruzioni", { "font-size": 14, "font-weight": 700 }), s("rect", { x: cono[0], y: 222, width: 238, height: 26, rx: 6, fill: C.verde }),
      nota(456, 276, ["Se l'errore si ripete, scrivi la versione giusta", "nelle istruzioni."]),
      riquadro(28, 326, 3, "«N miliardi di parametri»: attivi?"),
      scritta(46, 400, "posseduti", { "font-size": 14, "font-weight": 700 }), s("rect", { x: 130, y: 384, width: 270, height: 24, rx: 6, fill: C.spenta }), scritta(46, 434, "attivi", { "font-size": 14, "font-weight": 700 }), s("rect", { x: 130, y: 418, width: 14, height: 24, rx: 4, fill: C.petrolio }),
      freccia("M226 450 V464 M219 458 L226 466 L233 458"), s("rect", { x: 46, y: 472, width: 360, height: 34, rx: 17, fill: C.verde }), mezzo(226, 494, "Poi guarda le prove sul tuo compito", { fill: "#fff" }), nota(46, 528, "Nessuno dei due numeri dice quanto è bravo."),
      riquadro(436, 326, 4, "Conosce l'argomento, non quel fatto"),
      s("rect", { x: 456, y: 382, width: 168, height: 104, rx: 12, fill: C.chiaro }), mezzo(540, 406, "l'argomento"), s("rect", { x: 484, y: 420, width: 112, height: 50, rx: 8, fill: C.carta, stroke: C.campo, "stroke-width": 2, "stroke-dasharray": "5 5" }), mezzo(540, 442, ["il fatto", "preciso"], { fill: C.due }), F.versoDestra(630, 434, 662), s("rect", { x: 670, y: 398, width: 142, height: 72, rx: 12, fill: "url(#k05-righe)", stroke: C.campo }), s("rect", { x: 680, y: 408, width: 122, height: 52, rx: 8, fill: C.carta }), mezzo(741, 430, ["può", "inventarlo"]),
      nota(456, 509, ["Invece di dire che non lo sa.", "Quel fatto daglielo tu, nel contesto."]));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Quando un fatto deve essere giusto")), h("div", { class: "specchio-griglia" },
      h("div", null, h("b", null, "Il fatto giusto lo metti tu"), h("p", null, "Nel contesto il modello ce l'ha davanti. Altrimenti speri che lo sappia.")),
      h("div", null, h("b", null, "Quanto dura una correzione"), h("div", { class: "k05-durata" }, h("span", null, "in chat"), h("i", { class: "b" }), h("i"), h("i"), h("span", null, "nelle istruzioni"), h("i", { class: "a lungo" })), h("p", null, "Ogni casella è una conversazione. Se l'errore si ripete, scrivi la versione giusta nelle istruzioni.")),
      h("div", null, h("b", null, "«N miliardi di parametri»: attivi?"), h("p", null, "Chiedi quanti sono attivi, poi guarda le prove sul tuo compito: nessuno dei due numeri dice quanto è bravo.")),
      h("div", null, h("b", null, "Conosce l'argomento, non quel fatto"), h("p", null, "Può inventarlo invece di dire che non lo sa. Quel fatto daglielo tu, nel contesto."))));
    return F.tavola(svg, stretto, "Quando un fatto deve essere giusto");
  }

  /* il caso, dalla prima domanda di controllo della lezione e dalla sua risposta */
  const PASSI = [
    ["Un cliente chiede di «cancellare dal modello» il nome di un ex dipendente. Il modello è quello di un fornitore. Da dove cominci?", [
      ["Chiedo al fornitore di togliere il nome dai parametri", false, "Dai per certo che il nome sia lì. Quasi di sicuro il modello di un fornitore non lo conosce: prima va chiarito dove sta."],
      ["Correggo l'assistente in chat: «quel nome non esiste più»", false, "Vale per quella conversazione, e il nome resta dove stava."],
      ["Cerco il nome nei documenti, nella memoria e nella cronologia", true, "Il nome arriva da lì, e lì si cancella come in qualunque archivio."]]],
    ["Supponi che il nome sia finito nei testi di addestramento. Il cliente insiste: «Trovate dove sta e toglietelo». Che cosa rispondi?", [
      ["Che toglierlo con certezza, oggi, non è un'operazione affidabile", true, "Nessuno sa indicare un punto preciso in cui stia. Nella prova delle capitali nessuno dei blocchi centrali, da solo, era necessario."],
      ["Che basta togliere il secondo blocco dello strato giusto", false, "Uno strato giusto non lo abbiamo trovato: tolti uno alla volta, gli strati centrali lasciavano da 14 a 16 capitali giuste su 17. E togliendone cinque insieme peggiorava anche la lettura del testo di controllo."],
      ["Che si modificano i numeri di uno strato, come hanno fatto alcuni ricercatori", false, "Hanno cambiato un singolo fatto, e la modifica valeva in una direzione e non in quella opposta. Intorno comparivano affermazioni false ma plausibili."]]],
    ["Resta da decidere che cosa si fa e che cosa si scrive al cliente.", [
      ["Filtriamo l'uscita, e scriviamo che il nome è stato cancellato", false, "Il filtro si può mettere, la frase non è vera: il nome può essere ancora nel modello, e il filtro lo ferma all'uscita."],
      ["Filtro, istruzioni di non nominarlo o un altro modello, e scriviamo che sono protezioni", true, "Sono le strade che ci sono. Sono protezioni, non cancellazioni, e va detto con queste parole."],
      ["Niente: se non si può cancellare, non c'è altro da fare", false, "Qualcosa si può fare: filtrare l'uscita, dare istruzioni di non nominarlo, cambiare modello."]]]];
  /* F.casoAPassi chiude con una frase scritta per la lezione 1: qui la si sostituisce con quella di questo caso */
  const caso = (passi, chiusa) => { const n = F.casoAPassi(passi); n.addEventListener("click", () => { const f = n.querySelector(".bene"); if (f && f.firstChild.textContent === "Caso chiuso. ") f.lastChild.textContent = f.lastChild.textContent.replace(/Il metodo è sempre lo stesso.*$/, chiusa); }); return n; };

  M1.lezioni[5] = [TITOLO, MINUTI, () => {
    const v = vecchia();
    return [v[0], F.rotta([["Guarda", "s30-f05-guarda"], ["Prova", "s30-f05-prova"], ["I modelli grandi", "s30-f05-grandi"], ["Porta via", "s30-f05-sintesi"], ["Mettiti alla prova", "s30-f05-verifica"]]),
      F.blocco("s30-f05-guarda", concettuale()),
      F.blocco("s30-f05-prova",
        F.scheda(1, "Due condizioni insieme", "Dopo l'attenzione, in ogni strato lavora un secondo blocco: confronta il vettore con i suoi schemi, e quelli che riconosce scrivono qualcosa. Guarda la frase in miniatura, poi sposta i cursori e prova una condizione sola.", [quote(), v[4], soglia()], [v[1], v[2], v[3], v[5], v[6], v[7]]),
        F.scheda(2, "Cerca il cassetto di Parigi", "Se il modello fosse un archivio, togliendo il cassetto giusto sparirebbe il fatto. Togli tu i blocchi e guarda quante capitali restano, su 17.", cassetto(), [v[8], v[9], v[10], v[11]]),
        F.scheda(3, "Correggere un fatto", "Il modello ha imparato una cosa sbagliata. Confronta le due strade.", correggere(), [v[12]])),
      F.blocco("s30-f05-grandi",
        F.scheda(4, "Posseduti e usati", "Quasi tutti i modelli grandi del 2026 dividono il secondo blocco in centinaia di «esperti», e per ogni token ne lavorano pochi. Scegli un modello e fai passare i token.", esperti(), v.slice(13, 18)),
        F.scheda(5, "Le espressioni già pronte", "Riconoscere che «san», «marino» e «repubblica» formano un nome solo costa diversi strati di lavoro. Una tabella può dare il risultato subito.", [porta(), treNumeri()], [v[18], v[19], v[20]])),
      F.blocco("s30-f05-sintesi", operativa()),
      F.blocco("s30-f05-verifica", F.scheda(6, "Mettiti alla prova: il nome da cancellare", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", caso(PASSI, "Prima si cerca dove sta il nome. Nei documenti si cancella; se è nel modello si mettono protezioni, e le si chiama così.")), v[22][0], v[22][1][1])];
  }];
}

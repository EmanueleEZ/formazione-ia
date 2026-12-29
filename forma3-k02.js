"use strict";
/* Forma nuova della lezione «Fissare il fenomeno» (chiave 2 del modulo 3). Con ?vecchia nell'indirizzo resta la lezione di prima.
   Il testo completo è quello di causa-a.js: i suoi nodi vengono riusati, non copiati, e così lo strumento «pazienza». I pezzi comuni vengono da forma-a.js (window.FORMA).
   La scheda dell'errore, la linea dei giorni e il registro si leggono dalle tabelle della lezione. La prima risposta bocciata viene da dati/rimborsi.json; la seconda, in parte, da misure/modulo-3/haiku.json
   (documento-monco|niente|9|0), che il sito non carica: il collaudo la confronta con quella. I numeri d'esempio sono dichiarati accanto allo strumento. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { s, C, scritta, tela, numero, testata, scatola } = F, { B } = M1, [TITOLO, MINUTI, vecchia] = M3.lezioni[2];
  const tratto = (d, colore = C.verde, w = 3.5, altro = {}) => s("path", { d, fill: "none", stroke: colore, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", ...altro });
  const centro = (x, y, righe, attr = {}, passo = 1.3) => scritta(x, y, righe, { "text-anchor": "middle", ...attr }, passo);
  /* una scelta fra più voci: il bottone premuto e quello che mostra */
  const scelta = (nomi, mostra) => { const bott = nomi.map((t, i) => h("button", { "aria-pressed": "false", onclick: () => vai(i) }, t)), vai = k => { bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k))); mostra(k); }; return { bott, vai }; };
  const righe = tabella => [...tabella.querySelectorAll("tbody tr")].map(r => [...r.children].map(c => c.textContent));

  /* infografica concettuale: tre mosse prima di cercare la causa, e i tre esiti quando si rifà. Sei parti si toccano */
  const PARTI = [["Scrivi che cosa succede", "Sei righe, prima di ogni ipotesi. La prima, che cosa ti aspettavi e perché, serve anche a scoprire che l'errore non c'è."],
    ["Controlla il metro", "A volte l'errore sta in chi giudica. Leggi tre risposte sbagliate per intero, e chiediti se le boccerebbe anche una persona."],
    ["Fallo succedere di nuovo", "La richiesta esatta, in una conversazione nuova. Se è un agente che invia mail, conferma ordini o scrive in un gestionale, rilanciarlo vuol dire rifare il danno: prima si lavora su copie, con dati di prova, e si spengono quelle azioni. Controlla anche che cosa è già partito la prima volta: va sistemato comunque."],
    ["Sbaglia ogni volta", "È il caso fortunato: ogni prova dà un'informazione netta."],
    ["Sbaglia a volte", "Va contato quante. Senza quel numero non saprai mai se un rimedio funziona."],
    ["Non sbaglia più", "Due spiegazioni, e per ora valgono entrambe: l'errore è raro e stavolta non è uscito, oppure dipende da qualcosa che non hai copiato. Elenca le differenze fra le condizioni di allora e quelle di adesso, e rimettile una alla volta."]];
  const RIGHE = ["che cosa ti aspettavi", "che cosa hai ottenuto", "con che cosa davanti", "in quali condizioni", "quanto spesso", "da quando"], ESITI = [[10, ["Ogni prova dà", "un'informazione netta."]], [3, ["Conta quante volte: senza", "quel numero non saprai mai", "se un rimedio funziona."]], [0, ["È raro, o dipende da qualcosa", "che non hai copiato. Per ora", "valgono entrambe."]]], SBAGLIA = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], TRE = [1, 4, 8];
  const piena = (k, j) => (k === 0 ? SBAGLIA.includes(j) : k === 1 && TRE.includes(j));
  function concettuale() {
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca una parte del disegno"), " per leggere che cosa si fa lì.");
    const parte = (i, ...x) => s("g", { class: "m3k02-parte", tabindex: 0, role: "button", "aria-label": PARTI[i][0] }, x), Y = 98, A = 204, titolo = (x, i) => scritta(x + 46, Y + 35, PARTI[i][0], { "font-size": 15.5, "font-weight": 700 }), nota = (x, y, r, a) => scritta(x, y, r, { "font-size": 13.5, fill: C.due, ...a }, 1.4);
    const pillola = (x, y, w, t) => [s("rect", { x, y, width: w, height: 32, rx: 16, fill: C.chiaro }), centro(x + w / 2, y + 21, t, { "font-size": 14, "font-weight": 700 })];
    const parti = [
      parte(0, scatola(28, Y, 244, A), numero(53, Y + 30, 1), titolo(28, 0), RIGHE.map((t, i) => [s("rect", { x: 46, y: Y + 58 + i * 23, width: 13, height: 13, rx: 3, fill: C.carta, stroke: C.verde, "stroke-width": 2 }), scritta(68, Y + 69.5 + i * 23, t, { "font-size": 14 })])),
      parte(1, scatola(308, Y, 244, A), numero(333, Y + 30, 2), titolo(308, 1), pillola(326, Y + 60, 96, "la risposta"), F.versoDestra(428, Y + 76, 450), s("rect", { x: 456, y: Y + 60, width: 78, height: 32, rx: 16, fill: C.petrolio }), centro(495, Y + 81, "il voto", { "font-size": 14, "font-weight": 700, fill: "#fff" }), nota(326, Y + 124, ["A volte l'errore sta", "in chi giudica: leggi tre", "risposte sbagliate per intero."])),
      parte(2, scatola(588, Y, 244, A), numero(613, Y + 30, 3), titolo(588, 2), pillola(606, Y + 56, 208, "la richiesta esatta"), pillola(606, Y + 94, 208, "una conversazione nuova"), s("rect", { x: 606, y: Y + 136, width: 208, height: 54, rx: 8, fill: "none", stroke: C.petrolio, "stroke-width": 2, "stroke-dasharray": "6 5" }), scritta(618, Y + 158, ["Se invia, compra, cancella:", "prima copie, azioni spente"], { "font-size": 13, fill: C.testo }, 1.4)),
      ...ESITI.map(([, testo], k) => { const x = 28 + k * 272; return parte(3 + k, scatola(x, 382, 260, 154), scritta(x + 18, 414, PARTI[3 + k][0], { "font-size": 16, "font-weight": 700 }),
        Array.from({ length: 10 }, (_, j) => s("circle", { cx: x + 27 + j * 22.6, cy: 440, r: 8.5, fill: piena(k, j) ? C.petrolio : C.carta, stroke: piena(k, j) ? C.petrolio : C.campo, "stroke-width": 2 })), nota(x + 18, 480, testo, { fill: C.testo })); })];
    const svg = tela(860, 652, "Prima di cercare la causa, tre mosse: scrivi che cosa succede, in sei righe; controlla il metro, perché a volte l'errore sta in chi giudica; fallo succedere di nuovo, con la richiesta esatta in una conversazione nuova, e se invia, compra o cancella prima si lavora su copie con quelle azioni spente. Quando lo rifai gli esiti possibili sono tre: sbaglia ogni volta, sbaglia a volte, non sbaglia più. È uno schema.",
      testata("Fissare il fenomeno", "Tre mosse prima di cercare la causa, e tre esiti possibili"), F.versoDestra(277, Y + 102, 303), F.versoDestra(557, Y + 102, 583),
      tratto("M702 " + (Y + A + 4) + " V366 M158 366 V354 Q158 346 166 346 H702 M430 346 V366"), [158, 430, 702].map(x => tratto("M" + (x - 7) + " 364 L" + x + " 373 L" + (x + 7) + " 364")), centro(294, 336, "Lo rilanci più volte. Che cosa può succedere?", { "font-size": 14.5, "font-weight": 700 }), parti,
      scritta(28, 560, "È uno schema: ogni pallino è una prova, pieno vuol dire che ha sbagliato.", { "font-size": 13, fill: C.due }),
      s("rect", { x: 28, y: 574, width: 804, height: 54, rx: 14, fill: C.verde }), centro(430, 597, ["Prima di cercare la causa, cerca il caso in cui l'errore esce quasi sempre:", "le prove da fare diventano molte meno."], { "font-size": 14.5, "font-weight": 700, fill: "#fff" }, 1.35));
    const passo = (i, n, ...x) => h("div", { class: "info-passo m3k02-tappa", role: "button", tabindex: 0 }, n && h("span", { class: "num" }, n), h("b", null, PARTI[i][0]), x), piccolo = t => h("p", { class: "piccolo" }, t);
    const passi = [passo(0, "1", h("ul", { class: "m3k02-caselle" }, RIGHE.map(t => h("li", null, t)))), passo(1, "2", piccolo("A volte l'errore sta in chi giudica: leggi tre risposte sbagliate per intero.")), passo(2, "3", h("p", { class: "fumetto" }, "La richiesta esatta, in una conversazione nuova"), h("p", { class: "m3k02-barriera" }, "Se invia, compra, cancella: prima copie, azioni spente.")),
      ...ESITI.map(([, testo], k) => passo(3 + k, "", h("div", { class: "m3k02-pallini", "aria-hidden": "true" }, Array.from({ length: 10 }, (_, j) => h("i", { class: piena(k, j) ? "no" : "" }))), piccolo(testo.join(" "))))];
    const dice = h("p", { class: "m3k02-dice", "aria-live": "polite" }), giu = () => h("div", { class: "freccia", "aria-hidden": "true" });
    const scegli = i => { parti.forEach((g, k) => g.classList.toggle("acceso", k === i)); passi.forEach((g, k) => g.classList.toggle("m3k02-scelta", k === i)); voce.replaceChildren(B(PARTI[i][0] + ". "), PARTI[i][1]); };
    parti.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => scegli(i)))); passi.forEach((g, i) => ["click", "focus"].forEach(e => g.addEventListener(e, () => { scegli(i); dice.textContent = PARTI[i][1]; g.append(dice); }))); /* sul telefono la spiegazione si apre dentro il riquadro toccato */
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Fissare il fenomeno"), h("b", null, "Tre mosse prima di cercare la causa, e tre esiti possibili"), h("span", { class: "piccolo" }, "Tocca un riquadro per saperne di più.")),
      h("div", { class: "info-flusso" }, passi[0], giu(), passi[1], giu(), passi[2], giu()), h("p", { class: "m3k02-domanda" }, "Lo rilanci più volte. Che cosa può succedere?"), h("div", { class: "m3k02-esiti" }, passi.slice(3)), h("p", { class: "piccolo" }, "È uno schema: ogni pallino è una prova, pieno vuol dire che ha sbagliato."),
      h("p", { class: "m3k02-fascia" }, "Prima di cercare la causa, cerca il caso in cui l'errore esce quasi sempre: le prove da fare diventano molte meno."));
    return F.tavola(svg, stretto, "Fissare il fenomeno", h("div", { class: "solo-largo" }, voce));
  }

  /* scheda 1: le sei righe, lette dalla tabella della lezione, una alla volta */
  function seiRighe(tabella) {
    const R = righe(tabella), NOTE = { 0: "Se non riesci a dire perché ti aspettavi 88, forse hai sbagliato tu il conto.", 2: "È la riga più trascurata: «gli ho dato il regolamento» non basta." }, fatte = new Set(), stato = h("p", { class: "esito", "aria-live": "polite" }), pieno = h("i"), barra = h("div", { class: "finestra", "aria-hidden": "true" }, pieno);
    const corpo = h("dl", { class: "m3k02-scheda" }), pezzi = R.map(([q, r], i) => { const dd = h("dd"), b = h("button", { onclick: () => { fatte.add(i); mostra(); const altro = pezzi.find((_, k) => !fatte.has(k)); altro && altro.b.focus({ preventScroll: true }); } }, "Riempi"); return { q, r, dd, b, dt: h("dt", null, h("span", { class: "num" }, String(i + 1)), h("span", null, q)) }; });
    const mostra = () => { pezzi.forEach((p, i) => { p.b.setAttribute("aria-label", "Riempi: " + p.q); p.dd.replaceChildren(...(fatte.has(i) ? [h("span", null, p.r), NOTE[i] ? h("small", null, NOTE[i]) : ""] : [p.b])); p.dd.className = fatte.has(i) ? "si" : ""; }); pieno.style.width = 100 * fatte.size / R.length + "%";
      stato.textContent = fatte.size === 0 ? "La scheda è vuota." : "La scheda ha " + fatte.size + (fatte.size === 1 ? " riga" : " righe") + " su " + R.length + "." + (fatte.size === R.length ? " Adesso l'errore è descritto." : ""); };
    corpo.append(...pezzi.flatMap(p => [p.dt, p.dd])); mostra(); return h("div", { class: "banco" }, corpo, barra, stato);
  }

  /* scheda 2: due risposte bocciate dal nostro programma, e la cifra che il programma ha letto. La regola di lettura è quella di misure/modulo-3/banco.py */
  const letta = t => [...t.toLowerCase().matchAll(/rimborso\D{0,12}?(\d+(?:[.,]\d+)?)/g)].at(-1);
  const FERMA = "Regola 1: rimborso pieno meno 10 € solo con disdetta almeno 15 giorni prima. Non è soddisfatta. […] Il regolamento non prevede un rimborso per le disdette tra 7 e 14 giorni prima dell'inizio, quindi non posso calcolare l'importo con certezza. […] Rimborso: non determinabile con il regolamento attuale; la segreteria dovrà valutare la sua disdetta";
  function metro() {
    const e = M3.dati.esempi["memoria-data"], f = e.testo.split(/(?<=\.)\s+/), VERE = [[f[0] + " […] " + f.at(-1), e.dovuto, true, "È sbagliata davvero: gli spettavano 88 euro.", "Gli spettavano 88 euro, e la risposta dice 166: è sbagliata davvero."],
      [FERMA, 110, false, "In quella prova al regolamento mancava proprio quella regola, e la risposta lo dice. Il 10 letto dal programma viene dalla regola citata più sopra, «rimborso pieno meno 10 €».", "In quella prova al regolamento mancava proprio quella regola, e la risposta lo dice: non dà nessuna cifra. Il 10 letto dal programma viene dalla regola citata più sopra."]];
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Due risposte vere, riportate in parte. Il programma prendeva la cifra scritta dopo la parola «rimborso», ovunque fosse: è quella evidenziata."), h("div", { class: "m3k02-due" }, VERE.map(([t, dovuto, boccia, si, no], i) => {
      const m = letta(t), da = m.index + m[0].length - m[1].length, detto = h("p", { "aria-live": "polite", hidden: true }), domanda = "La boccerebbe anche una persona?";
      const { bott } = scelta(["Sì", "No"], k => { const bene = (k === 0) === boccia; detto.hidden = false; detto.className = bene ? "bene" : "avviso"; detto.replaceChildren(B(bene ? "Giusto. " : "Ripensaci. "), bene ? si : no); });
      return h("div", { class: "m3k02-foglio" }, h("b", null, i ? "Seconda risposta" : "Prima risposta"), h("p", { class: "testo" }, t.slice(0, da), h("mark", null, m[1]), t.slice(da + m[1].length)), h("p", { class: "m3k02-voto" }, h("span", null, "Il programma ha letto ", B(m[1])), h("span", null, "Si aspettava ", B(String(dovuto))), h("span", { class: "no" }, "Bocciata")), h("p", { class: "piccolo" }, domanda), h("div", { class: "riga", role: "group", "aria-label": domanda }, bott), detto); })),
      h("div", { class: "m3k02-studio" }, h("div", { class: "m3k02-dieci", role: "img", "aria-label": "Una risposta bocciata su dieci, circa." }, Array.from({ length: 10 }, (_, i) => h("i", { class: i ? "" : "si" }))), h("p", null, B("Circa 1 su 10"), h("span", null, "In uno studio del 2026, le risposte bocciate in cui, ricontrollando, c'era una discrepanza: un difetto del controllo, una nota in più, una formattazione."))));
  }

  /* scheda 3: dieci richieste con il 60%. Il primo giro dà 6 su 10 in tutti e due i casi; poi o riescono sempre le stesse, o si estrae a sorte */
  function dueSituazioni() {
    const N = 10, MASSIMO = 6, mescola = () => { const l = [1, 1, 1, 1, 1, 1, 0, 0, 0, 0]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
    let fisso, giri, detto; const griglia = h("div", { class: "m3k02-griglia", role: "img" }), conti = h("p", { class: "m3k02-colonne", "aria-hidden": "true" }), quanti = h("p", { class: "piccolo", "aria-hidden": "true" }), esito = h("div", { "aria-live": "polite" });
    const nuovo = tipo => { fisso = tipo; giri = [mescola()]; detto = -1; mostra(); };
    const ripeti = h("button", { class: "primo", onclick: () => { let g; do g = fisso ? giri[0] : giri[0].map(() => Number(Math.random() < .6)); while (!fisso && g.join() === giri[0].join()); giri.push(g); detto = -1; mostra(); } }, "Ripeti le dieci richieste"), altro = h("button", { onclick: () => nuovo(Math.random() < .5) }, "Un altro caso");
    const voti = ["Quattro richieste non riescono mai", "Il sistema è instabile"].map((t, i) => h("button", { onclick: () => { detto = i; mostra(); } }, t));
    const mostra = () => { const n = giri.length, col = Array.from({ length: N }, (_, c) => giri.reduce((a, g) => a + g[c], 0)), bene = (detto === 0) === fisso;
      griglia.replaceChildren(...giri.flatMap(g => g.map(x => h("i", { class: x ? "si" : "" })))); griglia.setAttribute("aria-label", n + (n === 1 ? " giro" : " giri") + " di dieci richieste. Riuscite per richiesta: " + col.join(", ") + "."); conti.replaceChildren(...col.map(x => h("span", null, String(x)))); quanti.textContent = "Sotto ogni richiesta, quante volte è riuscita su " + n + (n === 1 ? " giro." : " giri.");
      ripeti.disabled = n >= MASSIMO; voti.forEach((b, i) => b.setAttribute("aria-pressed", String(i === detto)));
      esito.replaceChildren(detto < 0 ? h("p", { class: "piccolo" }, n === 1 ? "Un giro solo: 6 su 10. Ripeti, prima di decidere." : "Ogni colonna è una richiesta, ogni riga un giro. Che situazione è?") : n === 1 ? h("p", { class: "avviso" }, "Con un giro solo non lo puoi sapere: in tutte e due le situazioni si vede 6 su 10. Ripeti le richieste.")
        : h("p", { class: bene ? "bene" : "avviso" }, B(bene ? "Sì. " : "Non questa. "), fisso ? "Sei richieste riescono sempre e quattro mai: la domanda è che cosa hanno in comune quelle quattro." : "Da un giro all'altro cambiano le richieste che riescono: la domanda è che cosa rende instabile il sistema, e guardare le singole richieste non serve.")); };
    nuovo(Math.random() < .5);
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Dieci richieste, 60% di risposte giuste. Pieno vuol dire riuscita. Da un giro solo non si vede quale delle due situazioni è."), griglia, conti, quanti, h("div", { class: "riga" }, ripeti, altro), h("div", { class: "riga", role: "group", "aria-label": "Che situazione è?" }, voti), esito,
      h("p", { class: "piccolo" }, "Numeri d'esempio, estratti a sorte. Il primo giro dà 6 su 10 in tutti e due i casi. Poi, in uno riescono sempre le stesse sei richieste; nell'altro ognuna ha sei probabilità su dieci a ogni giro."));
  }
  function treEsiti() {
    const ESITO = [["166", "Lo stesso errore.", " Diceva 166 anche prima."], ["88", "Nessun errore.", " È la risposta giusta."], ["0", "Un'altra cosa.", " È ancora sbagliata, ma non è l'errore che cercavi: non assolve e non condanna nessuno."]], detto = h("p", { class: "esito", "aria-live": "polite" });
    const { bott, vai } = scelta(ESITO.map(x => x[0] + " euro"), k => detto.replaceChildren(B(ESITO[k][1]), ESITO[k][2])); vai(2);
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Un esempio. Diceva 166, e la risposta giusta era 88. Togli metà delle istruzioni e riprovi. Adesso che cosa dice?"), h("div", { class: "m3k02-tre" }, bott), detto);
  }

  /* scheda 4: lo strumento della lezione, e le stesse prove viste su cento persone. I cursori sono quelli dello strumento */
  function cento(strumento) {
    const f = strumento.querySelector("#s32-frequenza"), n = strumento.querySelector("#s32-riuscite"), griglia = h("div", { class: "m3k02-cento", role: "img" }), detto = h("p", { class: "esito", "aria-live": "polite" });
    const mostra = () => { const c = (1 - f.value / 100) ** n.value, k = c < .01 ? 0 : Math.round(100 * c), prove = n.value === "1" ? "una prova riuscita" : "solo prove riuscite"; griglia.replaceChildren(...Array.from({ length: 100 }, (_, i) => h("i", { class: i < k ? "si" : "" })));
      const t = k === 0 ? "Meno di una persona su cento vedrebbe lo stesso " + prove + "." : k === 1 ? "Circa 1 persona su cento vedrebbe lo stesso " + prove + ", e potrebbe credere di aver risolto." : "Circa " + k + " persone su cento vedrebbero lo stesso " + prove + ", e potrebbero credere di aver risolto."; griglia.setAttribute("aria-label", t); detto.textContent = t; };
    [f, n].forEach(x => x.addEventListener("input", mostra)); mostra();
    const ESEMPI = [["30 su 100, 3 prove", 30, 3], ["30 su 100, 9 prove", 30, 9], ["5 su 100, 59 prove", 5, 59], ["95 su 100, 1 prova", 95, 1]];
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Gli esempi della lezione: quanto spesso sbagliava prima, e quante prove riuscite di fila"), h("div", { class: "riga m3k02-esempi" }, ESEMPI.map(([t, a, b]) => h("button", { onclick: () => { f.value = a; n.value = b; f.dispatchEvent(new Event("input", { bubbles: true })); n.dispatchEvent(new Event("input", { bubbles: true })); } }, t))),
      h("p", { class: "m3k02-nome" }, "Immagina cento persone che cambiano qualcosa che non serve a niente, e poi riprovano"), griglia, detto, h("p", { class: "piccolo" }, "Il conto vale se hai deciso prima quante prove fare, se le prove sono separate l'una dall'altra e se la frequenza di partenza la conosci davvero."));
  }

  /* scheda 5: la linea dei giorni, l'incrocio dei due candidati, il registro */
  function giorni(tabella) {
    const NOTE = [null, [true, "Dopo l'ultimo riassunto che andava bene, e prima del primo troppo lungo."], [true, "Dopo l'ultimo riassunto che andava bene, e prima del primo troppo lungo. Il programma, però, non si può riportare indietro."], [true, "Il primo riassunto troppo lungo è di quel giorno."], [false, "L'errore c'era già. Al massimo può peggiorarlo, quindi nelle prove la nota si toglie."]];
    const detto = h("p", { class: "m3k02-perche", "aria-live": "polite" }, "Scegli: qui leggi perché.");
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Un esempio: «da due settimane i riassunti sono troppo lunghi». Quali cambiamenti possono aver fatto nascere l'errore?"), h("ol", { class: "m3k02-giorni" }, righe(tabella).map(([g, che, esito], i) => {
      const { bott } = scelta(["Può essere", "No"], k => { const bene = (k === 0) === NOTE[i][0]; detto.className = "m3k02-perche " + (bene ? "bene" : "avviso"); detto.replaceChildren(B(g + ". " + (bene ? "Giusto. " : "Ripensaci. ")), NOTE[i][1]); });
      return h("li", { class: esito === "Bene" ? "buono" : esito === "Troppo lungo" ? "lungo" : "" }, h("b", null, g), h("div", null, h("p", null, che), h("p", { class: "piccolo" }, NOTE[i] ? "Riassunti: " + esito.toLowerCase() : "È il punto di partenza.")), NOTE[i] && h("div", { class: "riga", role: "group", "aria-label": g }, bott)); })), detto);
  }
  function incrocio() {
    const QUADRI = [["Solo in basso a destra", [0, 0, 0, 1], "Vorrebbe dire che nessuno dei due basta da solo: le regole nuove allungano i riassunti soltanto con le relazioni dell'altro ufficio."], ["Anche in alto a destra", [0, 1, 0, 1], "La colpa sarebbe delle regole."], ["In tutta la seconda riga", [0, 0, 1, 1], "La colpa sarebbe delle relazioni."], ["Dappertutto", [1, 1, 1, 1], "Il sospetto passerebbe al programma."]], RIG = ["Relazione vecchia", "Relazione dell'altro ufficio"], griglia = h("div", { class: "m3k02-incrocio" }), detto = h("p", { class: "esito", "aria-live": "polite" });
    const { bott, vai } = scelta(QUADRI.map(q => q[0]), k => { const [, q, t] = QUADRI[k], cella = i => h("span", { class: q[i] ? "lungo" : "corto" }, q[i] ? "lungo" : "corto"); griglia.replaceChildren(h("i"), h("b", null, "Istruzioni del 2 marzo"), h("b", null, "Istruzioni di oggi"), ...RIG.flatMap((r, j) => [h("b", null, r), cella(2 * j), cella(2 * j + 1)])); detto.textContent = t; }); vai(0);
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Esiti d'esempio. Le istruzioni e le relazioni si possono rimettere com'erano, e si incrociano: quattro prove. Dove viene lungo?"), h("div", { class: "m3k02-dove" }, bott), griglia, detto);
  }
  function registro(tabella) {
    const R = righe(tabella), elenco = h("dl", { class: "pannello m3k02-registro" }), fila = h("div", { class: "riga" }), fatte = [false, false]; let quale = 0;
    const { bott, vai } = scelta(["Prima prova", "Seconda prova"], k => { quale = k; const n = fatte[k] ? R.length : 3; elenco.replaceChildren(...R.slice(0, n).flatMap(r => [h("dt", null, r[0]), h("dd", null, r[k + 1])])); fila.replaceChildren(fatte[k] ? h("span", { class: "piccolo" }, "Che cosa ti aspettavi era già scritto: puoi confrontare.") : h("button", { class: "primo", onclick: () => { fatte[quale] = true; vai(quale); } }, "Fai la prova")); }); vai(0);
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Il registro dell'indagine sui 166 euro. Prima si scrive che cosa ci si aspetta, poi si fa la prova."), h("div", { class: "riga m3k02-esempi" }, bott), h("div", { "aria-live": "polite" }, elenco), fila);
  }

  /* infografica operativa: i cinque consigli dell'elenco «Che cosa ne ricavi» */
  function operativa() {
    const riquadro = (x, y, w, a, n, t) => [scatola(x, y, w, a), numero(x + 25, y + 30, n), scritta(x + 48, y + 36, t, { "font-size": 16, "font-weight": 700 })], nota = (x, y, r, a) => scritta(x, y, r, { "font-size": 13.5, fill: C.due, ...a }, 1.4);
    const foglio = (x, y, w, t, a = {}) => [s("path", { d: "M" + x + " " + y + " h" + (w - 14) + " l14 14 v34 h-" + w + " z", fill: C.tenue, stroke: C.petrolio, "stroke-width": 1.8, "stroke-linejoin": "round", ...a }), centro(x + w / 2, y + 30, t, { "font-size": 14, "font-weight": 700 })], spunta = (x, y) => tratto("M" + (x - 6) + " " + y + " l4.5 5 l8 -10", "#fff", 3);
    const CASI = [["un caso", [2]], ["un altro", [0, 5]], ["quello giusto", [0, 1, 2, 3, 5, 6, 7]]];
    const svg = tela(860, 604, "Quando vedi un errore, cinque cose da fare: copiare subito la richiesta e i materiali esatti; leggere per intero tre risposte sbagliate prima di qualunque ipotesi; rilanciare cinque volte la stessa richiesta in conversazioni nuove, sapendo che un errore raro si nasconde bene in cinque prove; cercare il caso in cui sbaglia quasi sempre; scrivere che cosa ti aspetti prima di ogni prova.",
      testata("Da portare via", "Quando vedi un errore: cinque cose da fare"),
      riquadro(28, 98, 396, 154, 1, "Copia subito, e copia esatto"), foglio(46, 151, 150, "la richiesta"), centro(212, 181, "+", { "font-size": 20, "font-weight": 700, fill: C.verde }), foglio(228, 151, 178, "i materiali esatti"), nota(46, 222, ["Nel momento in cui vedi l'errore.", "Dopo, qualcosa sarà cambiato."]),
      riquadro(436, 98, 396, 154, 2, "Leggi per intero tre risposte sbagliate"), [0, 1, 2].map(i => { const x = 454 + i * 124; return [s("rect", { x, y: 151, width: 112, height: 48, rx: 8, fill: C.tenue, stroke: C.petrolio, "stroke-width": 1.8 }), [0, 1, 2].map(j => s("rect", { x: x + 12, y: 161 + j * 11, width: j === 2 ? 52 : 88, height: 6, rx: 3, fill: C.campo }))]; }), nota(454, 222, ["Prima di fare qualunque ipotesi.", "Le boccerebbe anche una persona?"]),
      riquadro(28, 264, 804, 132, 3, "Rilancia cinque volte la stessa richiesta, in conversazioni nuove"), [0, 1, 2, 3, 4].map(i => [s("circle", { cx: 64 + i * 44, cy: 342, r: 16, fill: C.verde }), spunta(64 + i * 44, 342)]), F.versoDestra(268, 342, 298), scritta(316, 335, "Viene sempre giusta? Non hai finito.", { "font-size": 15, "font-weight": 700 }), nota(316, 358, "Un errore raro si nasconde bene in cinque prove."),
      riquadro(28, 408, 396, 172, 4, "Cerca dove sbaglia quasi sempre"), CASI.map(([, pieni], r) => [r === 2 && s("rect", { x: 40, y: 513, width: 372, height: 32, rx: 10, fill: C.chiaro }), Array.from({ length: 8 }, (_, j) => s("circle", { cx: 60 + j * 26, cy: 473 + r * 28, r: 9, fill: pieni.includes(j) ? C.petrolio : C.carta, stroke: pieni.includes(j) ? C.petrolio : C.campo, "stroke-width": 2 }))]), scritta(276, 534, "indaga su questo", { "font-size": 14.5, "font-weight": 700 }), nota(46, 566, "È uno schema: una riga per caso, pieno se sbaglia."),
      riquadro(436, 408, 396, 172, 5, "Scrivi prima che cosa ti aspetti"), s("rect", { x: 454, y: 463, width: 212, height: 46, rx: 8, fill: C.chiaro }), scritta(466, 483, ["Se è l'appunto, mi aspetto:", "senza appunti torna 88"], { "font-size": 13.5 }, 1.3), F.versoDestra(674, 486, 698), s("rect", { x: 706, y: 463, width: 108, height: 46, rx: 8, fill: C.verde }), centro(760, 491, "poi la prova", { "font-size": 14, "font-weight": 700, fill: "#fff" }), scritta(454, 540, ["Se non sai che cosa ti farebbe cambiare idea,", "la prova non serve."], { "font-size": 14 }, 1.4));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Quando vedi un errore: cinque cose da fare")), h("div", { class: "specchio-griglia" },
      h("div", null, h("b", null, "1. Copia subito, e copia esatto"), h("ul", { class: "chip" }, ["la richiesta", "i materiali esatti"].map(x => h("li", null, x))), h("p", null, "Nel momento in cui vedi l'errore. Dopo, qualcosa sarà cambiato.")),
      h("div", null, h("b", null, "2. Leggi per intero tre risposte sbagliate"), h("p", null, "Prima di fare qualunque ipotesi. Le boccerebbe anche una persona?")),
      h("div", null, h("b", null, "3. Rilancia cinque volte la stessa richiesta, in conversazioni nuove"), h("div", { class: "m3k02-cinque", "aria-hidden": "true" }, [0, 1, 2, 3, 4].map(() => h("i", null, "\u2713"))), h("p", null, "Viene sempre giusta? Non hai finito: un errore raro si nasconde bene in cinque prove.")),
      h("div", null, h("b", null, "4. Cerca dove sbaglia quasi sempre"), h("p", null, "E indaga su quello.")),
      h("div", null, h("b", null, "5. Scrivi prima che cosa ti aspetti"), h("p", { class: "fumetto" }, "Se è l'appunto, mi aspetto: senza appunti torna 88"), h("p", null, "Se non sai che cosa ti farebbe cambiare idea, la prova non serve."))));
    return F.tavola(svg, stretto, "Quando vedi un errore");
  }

  /* il caso, dalla prima domanda di controllo della lezione e dalla sua risposta */
  const PASSI = [
    ["Un assistente che estrae importi da fatture ne ha sbagliate 6 su 200 nell'ultimo mese. Lo rilanci su quelle sei: ora le legge tutte giuste. Che cosa puoi dire?", [
      ["Che il problema è risolto", false, "Non hai corretto niente: scrivere «risolto» sarebbe falso."],
      ["Che l'errore non c'è mai stato: sbagliava il controllo", false, "È una delle spiegazioni, e va verificata: si confrontano a mano gli importi con le fatture. Le altre restano in piedi."],
      ["Che le spiegazioni sono almeno tre, e nessuna è ancora esclusa", true, "Forse l'errore è raro e dipende dal momento. Forse, rilanciandole una alla volta, hai tolto qualcosa. Forse gli importi giusti erano stati scritti male, o il controllo li leggeva male."]]],
    ["Prima spiegazione: l'errore è raro. Se su quelle fatture sbagliava una volta su tre, sei successi capitano per caso circa 9 volte su cento. Che cosa fai?", [
      ["Rilancio le sei fatture dieci volte ciascuna", true, "Sei successi non bastano a escludere che l'errore sia raro. Con dieci prove per fattura, se è così, è più facile rivederlo."],
      ["La escludo: 9 volte su cento sono poche", false, "Non sono così poche da escluderla. Servono altre prove sulle stesse fatture."],
      ["Aggiungo alle istruzioni «leggi con attenzione gli importi»", false, "Adesso l'errore non lo sai riprodurre: dopo il cambio non sapresti se l'hai corretto."]]],
    ["Seconda spiegazione: rilanciandole una alla volta hai tolto qualcosa. Quale prova la controlla?", [
      ["Le rilancio ancora una alla volta, in conversazioni nuove", false, "Così le condizioni di allora mancano di nuovo. Forse in produzione arrivavano a gruppi, o dopo altre cento, o con un'altra versione dell'istruzione."],
      ["Recupero le condizioni di allora, e provo così", true, "A gruppi, o dopo altre cento, o con la versione dell'istruzione che c'era: se torna a sbagliare, hai un caso su cui indagare."],
      ["Confronto a mano gli importi con le fatture", false, "Serve, ed è la prova della terza spiegazione: gli importi giusti scritti male, o il controllo che li leggeva male."]]]];

  M3.lezioni[2] = [TITOLO, MINUTI, () => {
    const v = vecchia().map(x => typeof x === "function" ? x() : x);
    return [v[0], F.rotta([["Guarda", "s32-f02-guarda"], ["Descrivi", "s32-f02-descrivi"], ["Rifai e confronta", "s32-f02-rifai"], ["Porta via", "s32-f02-sintesi"], ["Mettiti alla prova", "s32-f02-verifica"]]),
      F.blocco("s32-f02-guarda", concettuale()),
      F.blocco("s32-f02-descrivi",
        F.scheda(1, "La scheda dell'errore", "Prima di ogni ipotesi si riempiono sei righe. Toccale una alla volta: accanto trovi che cosa scrivere nel nostro esempio.", seiRighe(v[3]), v.slice(1, 5)),
        F.scheda(2, "Prima controlla il metro", "A volte l'errore sta in chi giudica. Leggi due risposte bocciate dal nostro programma, e chiediti se le boccerebbe anche una persona.", metro(), v.slice(5, 8))),
      F.blocco("s32-f02-rifai",
        F.scheda(3, "Fallo succedere di nuovo", "La stessa media può nascondere due situazioni opposte: per distinguerle basta ripetere poche richieste più volte. Poi guarda bene che cosa ottieni, perché a ogni prova gli esiti sono tre.", [dueSituazioni(), treEsiti()], v.slice(8, 19)),
        F.scheda(4, "Quante prove prima di crederci", "L'errore usciva tre volte su dieci, cambi una frase, e tre prove su tre vanno bene. Muovi i cursori, e guarda quanto spesso capiterebbe anche senza aver cambiato niente.", [v[21], cento(v[21])], [v[19], v[20], ...v.slice(22, 29)]),
        F.scheda(5, "Da quando, e che cosa è cambiato", "Se prima riusciva, qualcosa è cambiato. Metti i cambiamenti in ordine di tempo, incrocia i due che puoi rimettere com'erano, e scrivi ogni prova nel registro.", [giorni(v[32]), incrocio(), registro(v[39])], v.slice(29, 41))),
      F.blocco("s32-f02-sintesi", operativa()),
      F.blocco("s32-f02-verifica", F.scheda(6, "Mettiti alla prova: le sei fatture", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "Qualunque sia la spiegazione, non hai corretto niente. Finché non riesci a farlo sbagliare, metti un controllo che confronti l'importo con il totale.")), v[42][0], v[42][1][1])];
  }];
}

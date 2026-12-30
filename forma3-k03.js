"use strict";
/* Forma nuova della lezione «La mappa» (chiave 3 del modulo 3). Con ?vecchia nell'indirizzo resta la lezione di prima.
   Il testo completo è quello di causa-b.js: i suoi nodi vengono riusati, non copiati, e gli strumenti leggono le tabelle della lezione. I pezzi comuni vengono da forma-a.js.
   Le risposte ai sei guasti e i conteggi dei tre esiti si leggono da dati/rimborsi.json; gli altri numeri sono quelli scritti nella lezione. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { s, C, scritta, tela, numero, testata, scatola } = F, { B, it } = M1, [TITOLO, MINUTI, vecchia] = M3.lezioni[3];
  const dito = (nodi, fare) => nodi.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => fare(i))));
  const giu = (x, y1, y2) => [s("line", { x1: x, y1, x2: x, y2: y2 - 4, stroke: C.verde, "stroke-width": 3.5, "stroke-linecap": "round" }), s("path", { d: "M" + (x - 7) + " " + (y2 - 9) + " L" + x + " " + y2 + " L" + (x + 7) + " " + (y2 - 9), fill: "none", stroke: C.verde, "stroke-width": 3.5, "stroke-linecap": "round", "stroke-linejoin": "round" })];
  const tondo = (x, y, n) => [s("circle", { cx: x, cy: y, r: 12, fill: C.verde }), s("text", { x, y: y + 4.8, "text-anchor": "middle", "font-size": 13.5, "font-weight": 700, fill: "#fff" }, String(n))];
  const minuscola = t => t[0].toLowerCase() + t.slice(1), punto = t => /[.?]$/.test(t) ? t : t + ".", euro = x => it(x, x % 1 ? 2 : 0) + " euro";
  const righe = nodo => [...nodo.querySelectorAll("tbody tr")].map(r => [...r.children].map(c => c.textContent));
  const scelta = (voci, fare) => { const b = voci.map((t, i) => h("button", { onclick: () => fare(i) }, t)); return { b, segna: k => b.forEach((x, i) => x.setAttribute("aria-pressed", String(i === k))) }; };

  /* una graffa: le due braccia da y1 a y2, la punta a metà. verso 1 = punta a destra, -1 = punta a sinistra */
  const graffa = (x, y1, y2, verso) => { const m = (y1 + y2) / 2, a = x + 7 * verso, b = x + 15 * verso; return s("path", { d: "M" + x + " " + y1 + " Q" + a + " " + y1 + " " + a + " " + (y1 + 9) + " V" + (m - 9) + " Q" + a + " " + m + " " + b + " " + m + " Q" + a + " " + m + " " + a + " " + (m + 9) + " V" + (y2 - 9) + " Q" + a + " " + y2 + " " + x + " " + y2, fill: "none", stroke: C.verde, "stroke-width": 3, "stroke-linecap": "round", "stroke-linejoin": "round" }); };

  /* ridisegna senza far perdere il punto a chi usa la tastiera */
  const ridisegna = (corpo, nodi) => { const i = [...corpo.querySelectorAll("button")].indexOf(document.activeElement); corpo.replaceChildren(...nodi); if (i < 0) return; const b = [...corpo.querySelectorAll("button")]; (b[i] && !b[i].disabled ? b[i] : corpo.querySelector("button.primo") || b.find(x => !x.disabled))?.focus({ preventScroll: true }); };

  /* i cinque gruppi dell'elenco «In che ordine si guarda», con i posti della tabella: metro e richiesta; documenti, strumenti, memoria; istruzioni e programma, per ciò che aggiunge da solo; conversazione; modello e programma, per il servizio */
  const GRUPPI = [[8, 0], [4, 5, 2], [1, 7], [3], [6, 7]], CORTI = [["Il metro", "e la richiesta"], ["I dati", "che ha usato"], ["Le istruzioni e ciò", "che si è aggiunto", "da solo"], ["La conversazione"], ["Il modello", "e il servizio"]];

  /* infografica concettuale: dove stanno i nove posti lungo la strada di una richiesta, e in quale gruppo si guardano */
  function concettuale(posti, gruppi) {
    const quando = i => i === 7 ? "Sta in due gruppi: nel terzo per ciò che si è aggiunto da solo, nel quinto per il servizio." : "Gruppo " + (GRUPPI.findIndex(g => g.includes(i)) + 1) + " su 5.";
    const dettoPosto = i => [B(punto(posti[i][0]) + " "), punto(posti[i][1]) + " ", B("Dove si guarda: "), punto(minuscola(posti[i][2])) + " ", B("In che ordine: "), minuscola(quando(i))], dettoGruppo = k => [B(k + 1 + ". " + gruppi[k][0] + " "), gruppi[k][1]];
    const invito = () => [B("Tocca un posto"), " per leggere che cosa può andare storto e dove si guarda, o ", B("un gruppo"), " per vedere quali posti comprende."];
    const voci = [h("p", { class: "voce-strato", "aria-live": "polite" }, invito()), h("p", { class: "voce-strato", "aria-live": "polite" }, invito())];
    const PILA = [1, 2, 3, 4, 5], gruppoDi = i => GRUPPI.findIndex(g => g.includes(i)) + 1;
    const tasto = (nome, ...x) => s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": nome }, x), casella = (i, x, y, w, hh, attr) => tasto(posti[i][0], s("rect", { x, y, width: w, height: hh, rx: 12, fill: C.carta, stroke: C.petrolio, "stroke-width": 1.5, ...attr }), scritta(x + 14, y + hh / 2 + 5, posti[i][0], { "font-size": 15, "font-weight": 700 }), tondo(x + w - 20, y + hh / 2, gruppoDi(i)));
    const tasti = []; tasti[7] = tasto(posti[7][0], s("rect", { x: 212, y: 104, width: 444, height: 336, rx: 18, fill: C.tinta, stroke: C.petrolio, "stroke-width": 2, "stroke-dasharray": "8 6" }), scritta(232, 134, posti[7][0], { "font-size": 15, "font-weight": 700 }),
      tondo(516, 368, 3), scritta(536, 365, ["ciò che si è", "aggiunto da solo"], { "font-size": 13, class: "m3k03-n" }), tondo(516, 410, 5), scritta(536, 415, "il servizio", { "font-size": 13, class: "m3k03-n" }));
    tasti[0] = casella(0, 28, 256, 158, 60); PILA.forEach((i, k) => { tasti[i] = casella(i, 250, 150 + k * 56, 194, 48); });
    tasti[6] = casella(6, 502, 242, 138, 88, { fill: C.chiaro, stroke: C.verde }); tasti[8] = casella(8, 694, 378, 138, 60);
    const cinque = CORTI.map((t, k) => { const x = 28 + k * 163; return tasto(k + 1 + ". " + t.join(" "), scatola(x, 502, 152, 116), numero(x + 27, 529, k + 1), scritta(x + 14, 566, t, { "font-size": 14 }, 1.3)); });
    const svg = tela(860, 694, "Nove posti in cui può stare la causa: la richiesta; dentro il programma intorno, le istruzioni fisse, la memoria, la conversazione, i documenti, gli strumenti e il modello; il metro, che giudica la risposta. Sotto, i cinque gruppi nell'ordine in cui conviene guardarli.",
      testata("La mappa", "Dove può stare la causa, e in che ordine si guarda"),
      scritta(28, 120, ["Il numero dice", "in quale ordine", "conviene guardare."], { "font-size": 13.5, fill: C.due }, 1.4), scritta(694, 120, ["È uno schema. I nove", "posti, e il gruppo in", "cui li mettiamo, sono", "una nostra sintesi."], { "font-size": 13.5, fill: C.due }, 1.4),
      tasti[7], tasti[0], PILA.map(i => tasti[i]), graffa(243, 152, 420, -1), graffa(451, 152, 420, 1), F.versoDestra(190, 286, 226), F.versoDestra(469, 286, 498), tasti[6], F.versoDestra(645, 286, 690),
      s("rect", { x: 694, y: 256, width: 138, height: 60, rx: 12, fill: C.carta, stroke: C.campo, "stroke-width": 1.5 }), scritta(763, 291, "La risposta", { "font-size": 15, "text-anchor": "middle", fill: C.due }), giu(763, 322, 372), tasti[8],
      scritta(28, 482, "Cinque gruppi: conviene partire da ciò che costa meno controllare", { "font-size": 16, "font-weight": 700 }), cinque,
      F.versoDestra(30, 642, 832), scritta(28, 668, "si comincia da qui: costa meno controllare", { "font-size": 13, fill: C.due }), scritta(832, 668, "per ultimi: i più lenti da provare", { "font-size": 13, fill: C.due, "text-anchor": "end" }));
    const bPosti = posti.map((p, i) => h("button", { class: i === 7 ? "m3k03-largo" : "" }, h("span", null, p[0]), h("span", { class: "m3k03-ordine" }, (i === 7 ? [3, 5] : [gruppoDi(i)]).map(n => h("span", { class: "num" }, String(n)))))), bGruppi = CORTI.map((t, k) => h("button", null, h("span", { class: "num" }, String(k + 1)), h("span", null, t.join(" "))));
    const accendi = (p, g, detto) => { [[tasti, p], [bPosti, p], [cinque, g], [bGruppi, g]].forEach(([l, quali]) => l.forEach((x, i) => x.classList.toggle(x instanceof SVGElement ? "acceso" : "m3k03-acceso", quali.includes(i)))); voci.forEach(v => v.replaceChildren(...detto())); };
    const posto = i => accendi([i], GRUPPI.flatMap((g, k) => g.includes(i) ? [k] : []), () => dettoPosto(i)), gruppo = k => accendi(GRUPPI[k], [k], () => dettoGruppo(k));
    dito(tasti, posto); dito(cinque, gruppo); bPosti.forEach((b, i) => b.addEventListener("click", () => posto(i))); bGruppi.forEach((b, k) => b.addEventListener("click", () => gruppo(k)));
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "La mappa"), h("b", null, "Dove può stare la causa, e in che ordine si guarda")),
      h("p", { class: "piccolo" }, "È uno schema. I nove posti, e il gruppo in cui li mettiamo, sono una nostra sintesi. Il numero dice in quale ordine conviene guardare."), h("div", { class: "m3k03-posti" }, bPosti), voci[1],
      h("p", { class: "m3k03-sotto" }, "Cinque gruppi: conviene partire da ciò che costa meno controllare"), h("div", { class: "m3k03-gruppi" }, bGruppi));
    return F.tavola(svg, stretto, "Dove può stare la causa", h("div", { class: "solo-largo" }, voci[0]));
  }

  /* scheda 1: si legge che cosa è andato storto, si dice in quale posto. Le frasi sono la seconda colonna della tabella */
  function abbina(posti) {
    let ordine, k, primi, sbagliati, fatto; const corpo = h("div", { "aria-live": "polite" });
    const nuovo = () => { ordine = posti.map((_, i) => i); for (let i = ordine.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ordine[i], ordine[j]] = [ordine[j], ordine[i]]; } k = 0; primi = 0; apri(); };
    const apri = () => { sbagliati = []; fatto = false; mostra(); };
    const prova = i => { if (fatto) return; if (i === ordine[k]) { fatto = true; if (!sbagliati.length) primi++; } else if (!sbagliati.includes(i)) sbagliati.push(i); mostra(); };
    const mostra = () => {
      if (k === posti.length) { ridisegna(corpo, [h("p", { class: "bene" }, B("Finito. "), "Al primo colpo: " + primi + " su " + posti.length + ". L'elenco serve da promemoria più che da classificazione: conta passare da tutti e nove prima di scegliere."), h("div", { class: "riga" }, h("button", { onclick: nuovo }, "Ricomincia"))]); return; }
      const giusto = ordine[k], ultimo = sbagliati.at(-1);
      ridisegna(corpo, [h("p", { class: "piccolo" }, "Frase " + (k + 1) + " di " + posti.length), h("p", { class: "m3k03-frase" }, punto(posti[giusto][1])),
        h("div", { class: "m3k03-nove" }, posti.map(([nome], i) => h("button", { class: fatto && i === giusto ? "si" : sbagliati.includes(i) ? "no" : "", disabled: fatto || sbagliati.includes(i), onclick: () => prova(i) }, nome))),
        fatto ? h("p", { class: "bene" }, B(posti[giusto][0] + ". "), "Dove si guarda: " + punto(minuscola(posti[giusto][2]))) : sbagliati.length ? h("p", { class: "avviso" }, B("Non questo. "), posti[ultimo][0] + ": " + punto(minuscola(posti[ultimo][1]))) : null,
        fatto && h("div", { class: "riga" }, h("button", { class: "primo", onclick: () => { k++; apri(); } }, k === posti.length - 1 ? "Vedi il risultato" : "Prossima frase"))].filter(Boolean));
    };
    nuovo(); return h("div", { class: "banco m3k03-abbina" }, corpo);
  }

  /* scheda 2: sei guasti e le cifre che producono. Cifre, pezzi e risposte sono quelli di dati/rimborsi.json */
  function imbuto() {
    const PEZZI = { richiesta: ["Messaggio"], "istruzioni-giorni": ["Istruzioni"], "memoria-data": ["Appunti"], documento: ["Regolamento"], strumento: ["Scheda"], coppia: ["Scheda", "Regolamento"] };
    const G = M3.GUASTI.map(([k, t]) => ({ k, t, e: M3.dati.esempi[k] })), cifre = [...new Set(G.map(g => g.e.dato))].map(c => ({ c, chi: G.flatMap((g, i) => g.e.dato === c ? [i] : []) })), N = G.length;
    const pannello = h("div", { "aria-live": "polite" });
    const nastri = G.map((g, i) => { const chi = cifre.find(c => c.c === g.e.dato).chi, y = i * 100 + 50, a = chi.reduce((x, j) => x + j * 100 + 50, 0) / chi.length; return s("path", { d: "M0 " + (y - 26) + " C50 " + (y - 26) + " 50 " + (a - 26) + " 100 " + (a - 26) + " V" + (a + 26) + " C50 " + (a + 26) + " 50 " + (y + 26) + " 0 " + (y + 26) + " Z" }); });
    const origini = G.map((g, i) => h("button", { style: "grid-row:" + (i + 1), onclick: () => origine(i) }, g.t)), numeri = cifre.map((c, j) => h("button", { class: "m3k03-cifra", style: "grid-row:" + (c.chi[0] + 1) + " / span " + c.chi.length, onclick: () => cifra(j) }, h("b", null, it(c.c, c.c % 1 ? 2 : 0)), h("span", null, "euro")));
    const accendi = (chi, i, j) => { nastri.forEach((n, x) => n.classList.toggle("acceso", chi.includes(x))); origini.forEach((b, x) => { b.classList.toggle("m3k03-fuori", !chi.includes(x)); b.setAttribute("aria-pressed", String(x === i)); }); numeri.forEach((b, x) => { b.classList.toggle("m3k03-fuori", !cifre[x].chi.some(y => chi.includes(y))); b.setAttribute("aria-pressed", String(x === j)); }); };
    const cifra = j => { const { c, chi } = cifre[j]; accendi(chi, -1, j); pannello.replaceChildren(h("p", { class: "esito" }, chi.length === 1 ? "«" + euro(c) + "»: fra questi " + N + " guasti lo dà uno solo." : "«" + euro(c) + "»: lo danno " + chi.length + " guasti su " + N + ". Dal numero non si può risalire al guasto."), h("p", { class: "piccolo" }, chi.length === 1 ? "Toccalo per leggere che cosa aveva davanti l'assistente." : "Toccali uno per uno e leggi che cosa aveva davanti l'assistente.")); };
    const origine = i => { const { k, t, e } = G[i], j = cifre.findIndex(c => c.c === e.dato); accendi([i], i, -1); pannello.replaceChildren(h("p", { class: "esito" }, t + "."), h("p", null, "Gli spettavano " + euro(e.dovuto) + ", ha detto " + euro(e.dato) + "." + (cifre[j].chi.length > 1 ? " La stessa cifra esce da " + (cifre[j].chi.length === 2 ? "un altro guasto." : "altri " + (cifre[j].chi.length - 1) + " guasti.") : "")),
      h("div", { class: "m3k03-due" }, h("div", null, h("small", null, PEZZI[k].length > 1 ? "I pezzi guasti che aveva davanti" : "Il pezzo guasto che aveva davanti"), PEZZI[k].map(n => h("p", { class: "m3k03-testo" }, B(n + ". "), e.pezzi.find(([x]) => x === n)[1]))), h("div", null, h("small", null, "Che cosa ha risposto"), h("p", { class: "m3k03-testo" }, e.testo)))); };
    cifra(cifre.findIndex(c => c.chi.length === Math.max(...cifre.map(x => x.chi.length))));
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "A sinistra che cosa avevamo guastato, a destra la cifra che l'assistente ha dato. Tocca una cifra, poi un guasto."),
      h("div", { class: "m3k03-imbuto", style: "grid-template-rows:repeat(" + N + ",1fr)" }, origini, s("svg", { viewBox: "0 0 100 " + N * 100, preserveAspectRatio: "none", "aria-hidden": "true", style: "grid-row:1 / span " + N }, nastri), numeri), pannello,
      h("p", { class: "piccolo" }, "Due iscritti, tutti e due con diritto a metà della quota: quello di teatro nella prima riga, quello di inglese nelle altre cinque."));
  }

  /* scheda 3: la data che il programma aggiungeva, e il controllo che leggeva solo l'importo. I numeri sono quelli del caso raccontato nella lezione */
  function dataNascosta() {
    let tolta = 0, intera = 0; const NOTE = 9, TOT = 12, pacco = h("div", { class: "m3k03-pacco" }), esito = h("div", { "aria-live": "polite" });
    const data = scelta(["La data c'è", "La data è tolta"], i => { tolta = i; mostra(); }), occhio = scelta(["Solo l'importo", "La risposta intera"], i => { intera = i; mostra(); });
    const pezzo = (t, x, c = "") => h("div", { class: c }, h("small", null, t), h("span", null, x));
    const mostra = () => { data.segna(tolta); occhio.segna(intera);
      pacco.replaceChildren(pezzo("Il messaggio", tolta ? "Chiede di disdire, e non dice che giorno è" : "Dice che oggi è l'8 ottobre 2026, e chiede di disdire"), pezzo("Gli altri pezzi", "In ordine"), intera ? pezzo("Altro? Il sospetto", "Una data che non abbiamo scritto noi: 27 dicembre 2026. Si conferma guardando che cosa invia il programma", "m3k03-nascosto") : pezzo("Altro?", "Con il solo importo non si vede", "m3k03-buio"));
      esito.replaceChildren(...(tolta ? [h("p", { class: "m3k03-cita" }, intera ? "«Il corso di teatro è iniziato il 19 ottobre 2026, mentre oggi è il 27 dicembre 2026»" : "«Rimborso: 0 euro»"), h("p", { class: "esito" }, intera ? "La data che nessuno di noi aveva scritto è nella risposta." : "Risponde sempre così. Ci aspettavamo che chiedesse: che giorno è?")]
        : [h("div", { class: "m3k03-dodici", role: "img", "aria-label": TOT + " risposte giuste su " + TOT + (intera ? ", " + NOTE + " con una nota sulla data." : ".") }, Array.from({ length: TOT }, (_, i) => h("i", { class: intera && i < NOTE ? "m3k03-segnata" : "" }))), h("p", { class: "esito" }, intera ? "In " + NOTE + " risposte buone su " + TOT + " c'era una nota: la data di sistema era successiva, e conveniva verificare." : "Giusta " + TOT + " volte su " + TOT + ": il controllo non segnala niente.")])); };
    mostra(); return h("div", { class: "banco" }, h("div", { class: "m3k03-comandi" }, h("div", null, h("p", { class: "piccolo" }, "Nel messaggio"), h("div", { class: "riga" }, data.b)), h("div", null, h("p", { class: "piccolo" }, "Che cosa guarda il controllo"), h("div", { class: "riga" }, occhio.b))), h("p", { class: "piccolo m3k03-spazio" }, "Che cosa arriva al modello"), pacco, h("p", { class: "piccolo m3k03-spazio" }, "Che cosa vediamo noi"), esito);
  }
  function osserva(tabella) {
    const R = righe(tabella); let k = 0, no = 0; const pannello = h("div", { class: "m3k03-risposta", "aria-live": "polite" });
    const quale = scelta(R.map(r => r[0]), i => { k = i; mostra(); }), posso = scelta(["Posso guardare", "Non posso"], i => { no = i; mostra(); });
    const mostra = () => { quale.segna(k); posso.segna(no); pannello.replaceChildren(...[h("p", null, punto(R[k][1 + no])), no ? h("p", { class: "piccolo" }, "Nella relazione: «questo passaggio, con il mio assistente, non lo posso osservare».") : null].filter(Boolean)); };
    mostra(); return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Che cosa vuoi sapere?"), h("div", { class: "riga" }, quale.b), h("p", { class: "piccolo m3k03-spazio" }, "Con il tuo assistente"), h("div", { class: "riga" }, posso.b), pannello);
  }

  /* scheda 4: le stesse 24 risposte, contate con due esiti e con tre. I tre esiti sono in dati/rimborsi.json; il primo conteggio di Sonnet, 12 giuste, è scritto nella lezione */
  function esiti() {
    const m = M3.dati.matrice.richiesta, PRIMA = 12, MODELLI = [["Claude Haiku", m.niente, m.niente[0]], ["Claude Sonnet, più capace", m.modello, PRIMA]], somma = l => l.reduce((a, b) => a + b, 0), [g, f, x] = m.modello, corpo = h("div", { "aria-live": "polite" });
    const modo = scelta(["Due esiti", "Tre esiti"], i => mostra(i));
    const mostra = tre => { modo.segna(tre); corpo.replaceChildren(...MODELLI.map(([nome, t, prima]) => { const n = somma(t), conti = tre ? t : [prima, 0, n - prima], voci = [["Giuste", conti[0]], tre ? ["Si ferma e chiede", conti[1]] : null, ["Sbagliate", conti[2]]].filter(Boolean);
        return h("div", { class: "m3k03-modello" }, h("b", null, nome), h("div", { class: "m3k03-venti", role: "img", "aria-label": nome + ", su " + n + " risposte: " + voci.map(([a, b]) => a.toLowerCase() + " " + b).join(", ") + "." }, Array.from({ length: n }, (_, i) => h("i", { class: i < conti[0] ? "si" : i < conti[0] + conti[1] ? "ferma" : "no" }))), h("p", { class: "piccolo" }, voci.map(([a, b]) => a + " " + b).join(" · ") + ", su " + n)); }),
      h("p", { class: "chiave" }, h("span", null, h("i", { class: "q nuova" }), "giusta"), tre ? h("span", null, h("i", { class: "q m3k03-ferma" }), "si ferma e chiede") : null, h("span", null, h("i", { class: "q err" }), "sbagliata")),
      h("p", { class: "esito" }, tre ? "In " + f + " casi su " + somma(m.modello) + " Sonnet si era accorto che mancava un'informazione. Le sbagliate sono " + x + ", le giuste " + g + "." : "Con due esiti Sonnet sembra andare peggio: " + PRIMA + " giuste contro " + m.niente[0] + "."),
      tre ? h("p", null, "Haiku supponeva «oggi» e chiudeva comunque con una cifra: " + m.niente[0] + " giuste su " + somma(m.niente) + ", per fortuna.") : null,
      tre ? h("dl", { class: "pannello" }, h("dt", null, "Che cosa ha fatto Sonnet"), h("dd", null, "Si è fermato e ha chiesto la data, " + f + " volte su " + somma(m.modello) + "."), h("dt", null, "Era la cosa giusta?"), h("dd", null, "Qui sì: mancava davvero un dato. Altre volte può essere inutile, perché c'è tutto."), h("dt", null, "Che cosa ne concludi"), h("dd", null, "La richiesta era incompleta. Qui lo sappiamo: la data l'avevamo tolta noi.")) : h("p", { class: "piccolo" }, "Risposte come «Rimborso: 88 o 166 euro, secondo la data della disdetta» finivano fra le sbagliate, o fra le giuste se la cifra che il programma leggeva era quella buona.")); };
    mostra(0); return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "La stessa domanda, senza la data della disdetta: 24 risposte per modello. Come le conti?"), h("div", { class: "riga" }, modo.b), corpo);
  }

  /* scheda 5: metti in ordine i cinque gruppi, poi le quattro prove per arrivare a dire «è il modello» */
  function ordina(gruppi) {
    const MESCOLATI = [2, 4, 0, 3, 1], nome = k => gruppi[k][0].replace(/\.$/, ""); let miei = []; const corpo = h("div", { "aria-live": "polite" });
    const mostra = () => { const finito = miei.length === 5, uguali = miei.filter((k, i) => k === i).length, dove = miei.indexOf(4);
      ridisegna(corpo, [h("div", { class: "m3k03-ordina" }, MESCOLATI.map(k => { const p = miei.indexOf(k); return h("button", { disabled: p >= 0, onclick: () => { miei.push(k); mostra(); } }, h("span", { class: "num" + (p < 0 ? " m3k03-vuoto" : "") }, p < 0 ? "" : String(p + 1)), nome(k)); })),
        finito && h("div", null, h("p", { class: "esito" }, uguali === 5 ? "È l'ordine della lezione." : uguali === 0 ? "Nessun gruppo è al posto in cui lo mette la lezione." : uguali === 1 ? "1 gruppo su 5 è al posto in cui lo mette la lezione." : uguali + " gruppi su 5 sono al posto in cui li mette la lezione."),
          h("ol", { class: "m3k03-esatto" }, gruppi.map(([t, x], k) => h("li", null, h("b", null, t), " " + x, miei[k] !== k && h("span", { class: "piccolo" }, " Tu: " + (miei.indexOf(k) + 1) + "°.")))),
          dove !== 4 && h("p", { class: "avviso" }, dove === 0 ? "Hai cominciato dal modello: è quello che viene spontaneo. Conviene lasciarlo per ultimo." : "Il modello e il servizio conviene lasciarli per ultimi.")),
        h("div", { class: "riga" }, h("button", { disabled: !miei.length, onclick: () => { miei = []; mostra(); } }, "Ricomincia"))].filter(Boolean)); };
    mostra(); return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Tocca i cinque gruppi nell'ordine in cui li guarderesti tu."), corpo);
  }
  function quattro(tabella, nessuna) {
    const R = righe(tabella), pannello = h("div", { "aria-live": "polite" }), quale = scelta([...R.map(r => r[0]), "Non riesce in nessuno dei quattro modi"], i => mostra(i));
    const mostra = k => { quale.segna(k); pannello.replaceChildren(k < R.length ? h("dl", { class: "pannello" }, h("dt", null, "Se così riesce"), h("dd", null, "diventa più probabile che " + punto(R[k][1])), h("dt", null, "Rimedio da provare"), h("dd", null, punto(R[k][2]))) : h("p", { class: "avviso" }, nessuna)); };
    mostra(0); return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Tutto il resto è in ordine e l'errore resta. Quattro prove: ognuna rende più probabile una spiegazione, non la dimostra."), h("div", { class: "scelte" }, quale.b), pannello);
  }

  /* infografica operativa: la scheda da tenere accanto, dai cinque consigli della lezione */
  function operativa(posti) {
    const DOVE = ["falla leggere a un collega", "il testo intero che arriva", "l'elenco delle note, con la data", "il primo messaggio con l'errore", "il testo consegnato davvero", "la risposta dello strumento", "stessa richiesta, uno più capace", "registrazione, novità, proteste", "leggi tre risposte bocciate"];
    const riquadro = (x, y, a, n, t) => [scatola(x, y, 396, a), numero(x + 25, y + 29, n), scritta(x + 48, y + 35, t, { "font-size": 16, "font-weight": 700 })], nota = (x, y, r) => scritta(x, y, r, { "font-size": 13.5, fill: C.due }, 1.4), medio = (x, y, t, attr = {}) => scritta(x, y, t, { "font-size": 14, "font-weight": 700, "text-anchor": "middle", ...attr });
    const svg = tela(860, 640, "Cinque cose da fare: spuntare i nove posti; verificare i dati prima delle istruzioni e le istruzioni prima del modello; aprire il documento che il modello ha ricevuto o scrivere che non lo sai; contare tre esiti; leggere anche alcune risposte giuste.",
      testata("Da portare via", "La scheda dei nove posti, da tenere accanto"),
      riquadro(28, 98, 322, 1, "Spunta i nove posti"), posti.map(([t], i) => { const y = 163 + i * 25; return [s("rect", { x: 44, y: y - 13, width: 15, height: 15, rx: 3, fill: C.carta, stroke: C.verde, "stroke-width": 1.8 }), scritta(66, y, t, { "font-size": 13.5, "font-weight": 700 }), scritta(217, y, DOVE[i], { "font-size": 13, fill: C.due })]; }), nota(44, 398, "Il più pericoloso è quello a cui non avevi pensato."),
      riquadro(436, 98, 136, 2, "I dati prima, il modello per ultimo"), [["I dati", C.verde, "#fff"], ["Le istruzioni", C.chiaro, C.testo], ["Il modello", C.carta, C.testo]].map(([t, f, c], i) => { const x = 454 + i * 124; return [s("rect", { x, y: 154, width: 102, height: 56, rx: 10, fill: f, stroke: C.verde, "stroke-width": 1.5 }), medio(x + 51, 187, t, { fill: c }), i < 2 ? F.versoDestra(x + 105, 182, x + 121) : null]; }),
      riquadro(436, 246, 174, 3, "Il documento che il modello ha ricevuto"), [["Lo puoi vedere", "aprilo", C.chiaro, null], ["Non puoi", "scrivi che non lo sai", C.carta, "5 5"]].map(([a, b, f, tratto], i) => { const y = 300 + i * 56; return [scritta(454, y + 26, a, { "font-size": 14 }), F.versoDestra(566, y + 21, 600), s("rect", { x: 608, y, width: 206, height: 42, rx: 10, fill: f, stroke: C.verde, "stroke-width": 1.5, "stroke-dasharray": tratto }), medio(711, y + 26, b)]; }),
      riquadro(28, 432, 150, 4, "Conta tre esiti"), scritta(214, 467, "un esempio, se ne spettano 88", { "font-size": 13, fill: C.due }), [["giusta", C.verde, ["88 euro"]], ["sbagliata", "#8a5300", ["166 euro"]], ["si ferma e chiede", C.petrolio, ["88 o 166,", "secondo la data"]]].map(([t, c, e], i) => { const x = 44 + i * 122; return [s("rect", { x, y: 486, width: 114, height: 50, rx: 10, fill: C.carta, stroke: c, "stroke-width": 2 }), scritta(x + 57, 516 - (e.length - 1) * 8.5, e, { "font-size": 13, "text-anchor": "middle" }, 1.3), scritta(x + 57, 558, t, { "font-size": 13, "font-weight": 700, "text-anchor": "middle" })]; }),
      riquadro(436, 432, 150, 5, "Leggi anche alcune risposte giuste"), s("rect", { x: 456, y: 484, width: 128, height: 82, rx: 8, fill: C.carta, stroke: C.verde, "stroke-width": 2 }), [498, 511, 548].map((y, i) => s("rect", { x: 468, y, width: [96, 78, 88][i], height: 6, rx: 3, fill: C.spenta })), s("rect", { x: 464, y: 523, width: 112, height: 18, rx: 5, fill: C.tinta, stroke: C.petrolio, "stroke-width": 1.5 }), s("rect", { x: 470, y: 529, width: 86, height: 6, rx: 3, fill: C.petrolio }), nota(604, 516, ["A volte contengono", "già il segnale."]),
      scritta(28, 614, "Tre guasti diversi hanno dato la stessa cifra, 166: dal numero non si può risalire al guasto.", { "font-size": 15, "font-weight": 700 }));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "La scheda dei nove posti, da tenere accanto")), h("div", { class: "specchio-griglia" },
      h("div", null, h("b", null, "1. Spunta i nove posti"), h("ul", { class: "m3k03-lista" }, posti.map(([t], i) => h("li", null, h("b", null, t), h("span", null, DOVE[i])))), h("p", null, "Il più pericoloso è quello a cui non avevi pensato.")),
      h("div", null, h("b", null, "2. I dati prima, il modello per ultimo"), h("p", null, "Prima i dati, poi le istruzioni, poi il modello.")),
      h("div", null, h("b", null, "3. Il documento che il modello ha ricevuto"), h("p", null, "Quando puoi, aprilo. Quando non puoi, scrivi che non lo sai.")),
      h("div", null, h("b", null, "4. Conta tre esiti"), h("ul", { class: "chip" }, ["giusta: 88 euro", "sbagliata: 166 euro", "si ferma e chiede: 88 o 166, secondo la data"].map(x => h("li", null, x))), h("p", null, "Un esempio, se ne spettano 88.")),
      h("div", null, h("b", null, "5. Leggi anche alcune risposte giuste"), h("p", null, "A volte contengono già il segnale."))), h("p", { class: "m3k03-fondo" }, "Tre guasti diversi hanno dato la stessa cifra, 166: dal numero non si può risalire al guasto."));
    return F.tavola(svg, stretto, "La scheda dei nove posti");
  }

  /* il caso, dalla prima domanda di controllo della lezione e dalla sua risposta */
  const PASSI = [
    ["Un assistente che riassume contratti ha scritto che la durata è di 24 mesi. Nel contratto è scritto 36. Da dove cominci?", [
      ["Dal modello: ne provo uno più capace", false, "Il modello si guarda per ultimo: è il più facile da accusare e il più lento da provare. Prima di arrivarci restano i posti che costano meno."],
      ["Dal testo che ha ricevuto: ci cerco «36»", true, "Basta una ricerca di parola per dividere in due l'elenco dei posti."],
      ["Dalla conversazione: rifaccio la richiesta in una nuova", false, "Può c'entrare, se prima si parlava di un altro contratto. Però viene dopo i dati, che si controllano in due minuti."]]],
    ["Il contratto è una scansione. Nel testo che l'assistente ha ricevuto «36» non c'è: al suo posto si legge 24. Quale posto guardi adesso?", [
      ["La memoria: una nota può dire che i contratti standard durano 24 mesi", false, "È un'origine possibile di un 24. Qui però il 24 è già nel testo del contratto che gli è arrivato, e una nota non lo spiega."],
      ["Il modello: può aver scritto 24 con il testo giusto davanti", false, "Il testo giusto davanti non lo aveva: quello che gli è arrivato dice 24."],
      ["Gli strumenti: il programma che ha letto la scansione", true, "Può aver letto 24 al posto di 36. Guardi il testo estratto e lo confronti con l'originale."]]],
    ["Cambiamo il contratto. Questa volta il testo ricevuto è quello giusto, e dice: durata di 24 mesi, rinnovo di 12. L'assistente scrive 24, tu ti aspettavi 36. Quale posto guardi?", [
      ["La richiesta: «durata» può voler dire due cose", true, "La durata, o la durata con il rinnovo: la parola poteva voler dire l'una o l'altra. Prima di cambiare altro si chiarisce la richiesta."],
      ["I documenti: gli sarà arrivata una bozza precedente", false, "Con una bozza il testo ricevuto sarebbe diverso dal contratto. Qui è quello giusto, e contiene tutti e due i numeri."],
      ["Il modello: ha dimenticato il rinnovo", false, "Non lo sai ancora: 24 è la durata scritta nel testo. Prima del modello viene la richiesta, che costa meno controllare."]]]];

  M3.lezioni[3] = [TITOLO, MINUTI + 10, () => {
    const v = vecchia().map(x => typeof x === "function" ? x() : x), posti = righe(v[2]), gruppi = [...v[23].querySelectorAll("li")].map(l => [l.querySelector("b").textContent, l.textContent.slice(l.querySelector("b").textContent.length).trim()]);
    return [v[0], F.rotta([["Guarda la mappa", "s32-f03-guarda"], ["Lo stesso sintomo", "s32-f03-prova"], ["Che cosa sfugge", "s32-f03-sfugge"], ["Porta via", "s32-f03-sintesi"], ["Mettiti alla prova", "s32-f03-verifica"]]),
      F.blocco("s32-f03-guarda", concettuale(posti, gruppi)),
      F.blocco("s32-f03-prova",
        F.scheda(1, "Nove posti", "Lo stesso sintomo può nascere in posti molto diversi. Leggi che cosa può andare storto, e di' in quale dei nove posti sei.", abbina(posti), v.slice(1, 4)),
        F.scheda(2, "Un sintomo, sei origini", "In tutti e sei l'assistente dà a qualcuno un importo sbagliato, con un ragionamento ordinato e un conto corretto. Qui vedi un esempio per guasto.", imbuto(), v.slice(4, 9)),
        M3.aggiunte?.registro(3)), /* aggiunta del 30 dicembre 2026, in causa-h.js */
      F.blocco("s32-f03-sfugge",
        F.scheda(4, "Il pezzo che non avevamo messo noi", "Il programma intorno e il metro ci sono capitati tutti e due, costruendo questa lezione. Cambia che cosa guarda il controllo, poi vedi che cosa fare quando non puoi guardare.", [dataNascosta(), osserva(v[15])], v.slice(9, 17)),
        F.scheda(5, "Giusta, sbagliata, si ferma", "Un sistema che si ferma e chiede non sta sbagliando. Conta le stesse risposte in due modi, e guarda come cambia il giudizio sul modello più capace.", esiti(), v.slice(17, 21)),
        F.scheda(6, "In che ordine si guarda", "Nove posti sono tanti: conviene partire da ciò che costa meno controllare. Al modello si arriva per ultimo, e anche lì «il modello» è ancora un'etichetta larga.", [ordina(gruppi), quattro(v[27], v[28].textContent)], v.slice(21, 29))),
      F.blocco("s32-f03-sintesi", operativa(posti)),
      F.blocco("s32-f03-verifica", F.scheda(7, "Mettiti alla prova: 24 mesi o 36", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "Si comincia dal testo ricevuto, perché una ricerca di parola divide in due l'elenco dei posti.")), v[30][0], v[30][1][1])];
  }];
}

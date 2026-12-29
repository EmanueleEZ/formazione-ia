"use strict";
/* Forma nuova della lezione «Quando la causa è nelle istruzioni» (chiave 6 del modulo 3). Con ?vecchia nell'indirizzo resta la lezione di prima.
   Il testo completo è quello di causa-c.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js.
   Le cinque cause, i loro segni e i rimedi si leggono dalla tabella della lezione. I conteggi sulla regola dei giorni lavorativi vengono da dati/rimborsi.json; gli altri numeri degli studi sono quelli scritti nella lezione.
   I numeri d'esempio (quante regole, quante ne segue, quante volte capita in un anno) sono dichiarati accanto allo strumento. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { s, C, scritta, tela, numero, versoDestra, testata, scatola } = F, { B } = M1, [TITOLO, MINUTI, vecchia] = M3.lezioni[6];
  const tratto = (d, colore = C.verde, w = 3, altro = {}) => s("path", { d, fill: "none", stroke: colore, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", ...altro });
  const centro = (x, y, righe, attr = {}, passo = 1.3) => scritta(x, y, righe, { "text-anchor": "middle", ...attr }, passo);
  const barretta = (x, y, w, colore = C.spenta, a = 8) => s("rect", { x, y, width: w, height: a, rx: a / 2, fill: colore });
  const premuto = (bott, k) => bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));
  const decimale = x => F.dec(x, 1).replace(/,0$/, "");
  /* cento quadretti: una classe per ogni tratto */
  const cento = (tratti, nome) => h("div", { class: "m3k06-cento", role: "img", "aria-label": nome }, tratti.flatMap(([n, c]) => Array.from({ length: n }, () => h("i", { class: c }))));

  /* i disegni delle cinque cause, in un riquadro di 132 per 80 */
  const DISEGNI = [
    (x, y) => [s("rect", { x, y: y + 6, width: 46, height: 66, rx: 7, fill: C.carta, stroke: C.campo, "stroke-width": 1.5 }), barretta(x + 8, y + 17, 30), barretta(x + 8, y + 34, 30, C.verde), barretta(x + 8, y + 51, 30), tratto("M" + (x + 53) + " " + (y + 39) + " H" + (x + 66), C.verde, 3, { "stroke-dasharray": "1 7" }), tratto("M" + (x + 74) + " " + (y + 14) + " V" + (y + 64), C.testo, 3.5), s("rect", { x: x + 84, y: y + 13, width: 46, height: 52, rx: 10, fill: C.tinta, stroke: C.petrolio, "stroke-width": 2 }), centro(x + 107, y + 46, "?", { "font-size": 20, "font-weight": 700, fill: C.petrolio })],
    (x, y) => [s("rect", { x, y: y + 8, width: 74, height: 28, rx: 8, fill: C.verde }), tratto("M" + (x + 82) + " " + (y + 22) + " H" + (x + 124) + " M" + (x + 116) + " " + (y + 14) + " l8 8 l-8 8", C.verde, 3.5), s("rect", { x: x + 56, y: y + 44, width: 74, height: 28, rx: 8, fill: C.petrolio }), tratto("M" + (x + 48) + " " + (y + 58) + " H" + (x + 6) + " M" + (x + 14) + " " + (y + 50) + " l-8 8 l8 8", C.petrolio, 3.5)],
    (x, y) => Array.from({ length: 24 }, (_, i) => barretta(x + Math.floor(i / 6) * 34, y + 7 + (i % 6) * 12, 28, i === 15 ? C.verde : C.spenta, 7)),
    (x, y) => [s("rect", { x, y: y + 24, width: 48, height: 30, rx: 8, fill: C.chiaro, stroke: C.verde, "stroke-width": 1.5, "stroke-dasharray": "4 4" }), tratto("M" + (x + 55) + " " + (y + 34) + " L" + (x + 84) + " " + (y + 21) + " M" + (x + 55) + " " + (y + 45) + " L" + (x + 84) + " " + (y + 58), C.campo, 2.5), s("circle", { cx: x + 108, cy: y + 20, r: 15, fill: C.petrolio }), s("rect", { x: x + 93, y: y + 45, width: 30, height: 30, rx: 5, fill: C.verde })],
    (x, y) => [s("rect", { x, y: y + 10, width: 54, height: 30, rx: 5, fill: C.chiaro, stroke: C.verde, "stroke-width": 2 }), barretta(x + 9, y + 21, 36, C.verde, 7), tratto("M" + (x + 27) + " " + (y + 41) + " V" + (y + 72), C.verde, 4), tratto("M" + (x + 97) + " " + (y + 36) + " V" + (y + 26) + " a12 12 0 0 1 24 0 V" + (y + 36), C.testo, 4), s("rect", { x: x + 88, y: y + 36, width: 42, height: 34, rx: 6, fill: C.testo }), s("circle", { cx: x + 109, cy: y + 53, r: 4.5, fill: C.carta })]];
  const DICE = ["I file di istruzioni sembrano sempre attivi, e non lo sono: un file può esistere senza che il modello lo veda.",
    "Il modello spesso sa trovare la contraddizione, e spesso non te la segnala da solo. Va chiesta a parte, in una conversazione dedicata.",
    "Un numero massimo di istruzioni non esiste: dipende da quali sono. Cadono per prime le cose da fare alla fine e tutto ciò che chiede di contare.",
    "Il segno è questo: due persone, con la stessa regola davanti, farebbero due cose diverse.",
    "Le istruzioni sono testo che il modello legge e cerca di seguire. Una regola che deve scattare sempre va scritta come comando automatico e non come frase."];
  /* a capo entro una larghezza in battute */
  const aCapo = (t, max) => t.split(" ").reduce((r, p) => { const u = r.at(-1); if (u && (u + " " + p).length <= max) r[r.length - 1] = u + " " + p; else r.push(p); return r; }, []);

  /* infografica concettuale: un sintomo, cinque cause, dalla tabella della lezione. Le cause si toccano */
  function concettuale(tabella) {
    const T = [...tabella.querySelectorAll("tbody tr")].map(r => [...r.children].map(c => c.textContent)), voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca una causa"), " per saperne di più.");
    const cause = T.map(([causa, segno, rimedio], i) => { const y = 122 + i * 102; return s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": causa + ". Come la riconosci: " + segno + ". Il rimedio: " + rimedio + "." },
      scatola(28, y, 804, 94), numero(55, y + 47, i + 1), DISEGNI[i](86, y + 7),
      scritta(244, y + 27, causa, { "font-size": 15.5, "font-weight": 700 }), scritta(244, y + 49, aCapo(segno, 48), { "font-size": 13.5, fill: C.due, class: "m3k06-n" }, 1.35),
      versoDestra(596, y + 49, 620), s("rect", { x: 630, y: y + 12, width: 188, height: 70, rx: 10, fill: C.chiaro }), (r => scritta(642, y + 52 - (r.length - 1) * 9, r, { "font-size": 13.5, class: "m3k06-n" }, 1.35))(aCapo(rimedio, 25))); });
    const svg = tela(860, 676, "Una regola non viene seguita: almeno cinque cause diverse, ognuna con il suo segno e il suo rimedio. " + T.map(([a], i) => (i + 1) + ", " + a.charAt(0).toLowerCase() + a.slice(1)).join("; ") + ".",
      testata("«Non la segue»", "Lo stesso sintomo, almeno cinque cause diverse"),
      ["La causa, e come la riconosci", "Il rimedio"].map((t, i) => scritta([244, 642][i], 110, t, { "font-size": 13, "font-weight": 700, fill: C.due })), cause,
      scritta(28, 655, "L'ordine conta. La prima si verifica in un minuto, e finché non è esclusa ogni altra ipotesi è tempo perso.", { "font-size": 13.5, fill: C.due }));
    const figurina = i => s("svg", { viewBox: "0 0 136 80", width: 136, height: 80, "aria-hidden": "true" }, DISEGNI[i](2, 0));
    const passi = T.map(([causa, segno, rimedio], i) => h("div", { class: "info-passo m3k06-causa", role: "button", tabindex: 0 }, h("div", { class: "m3k06-capo" }, h("span", { class: "num" }, String(i + 1)), figurina(i)), h("b", null, causa), h("p", { class: "piccolo" }, segno + "."), h("p", { class: "m3k06-rimedio" }, rimedio)));
    const dice = h("p", { class: "m3k06-dice", "aria-live": "polite" }); /* sul telefono la spiegazione si apre dentro la causa toccata */
    const scegli = i => { cause.forEach((g, k) => g.classList.toggle("acceso", k === i)); passi.forEach((g, k) => g.classList.toggle("m3k06-scelta", k === i)); voce.replaceChildren(B(T[i][0] + ". "), DICE[i]); };
    cause.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => scegli(i))));
    passi.forEach((g, i) => ["click", "focus"].forEach(e => g.addEventListener(e, () => { scegli(i); dice.textContent = DICE[i]; g.append(dice); })));
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "«Non la segue»"), h("b", null, "Lo stesso sintomo, almeno cinque cause diverse"), h("span", { class: "piccolo" }, "Per ognuna: come la riconosci e, in verde, il rimedio. Tocca una causa per saperne di più.")),
      h("div", { class: "m3k06-cause" }, passi), h("p", { class: "piccolo m3k06-ordine" }, "L'ordine conta. La prima si verifica in un minuto, e finché non è esclusa ogni altra ipotesi è tempo perso."));
    return F.tavola(svg, stretto, "Cinque cause per una regola non seguita", h("div", { class: "solo-largo" }, voce));
  }

  /* scheda 1: dove sta la regola, e che cosa il modello ha davanti. [dove, righe del testo, posto della regola, righe che arrivano, spiegazione] */
  function arrivata() {
    const L = [["In un file caricato all'inizio", 6, 2, 6, "La regola è davanti al modello. Il rimedio per questa causa è metterla dove viene caricata ogni volta."],
      ["In una sottocartella non ancora aperta", 6, 2, 0, "Il file esiste e il modello non lo vede."],
      ["In fondo a un file troppo lungo", 9, 7, 5, "Il file supera la lunghezza oltre la quale viene tagliato, e la regola è nella parte tagliata."],
      ["Detta solo in conversazione, poi compressa", 6, 1, -1, "Era stata detta solo in conversazione, ed è sparita quando la conversazione è stata compressa."],
      ["Nelle note salvate, in fondo all'elenco", 9, 7, 4, "Quando comincia una conversazione, il modello riceve subito soltanto la prima parte dell'elenco."]];
    const scritto = h("div", { class: "m3k06-foglio", role: "img" }), davanti = h("div", { class: "m3k06-foglio modello", role: "img" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const mostra = k => { const [, n, r, v, t] = L[k], c = r < v; premuto(bott, k); const riga = (i, via) => h("i", { class: (i === r ? "regola" : "") + (via ? " via" : "") }, i === r && !via ? "la regola" : null);
      scritto.replaceChildren(...Array.from({ length: n }, (_, i) => riga(i, false))); scritto.setAttribute("aria-label", "Un testo di " + n + " righe, con la regola alla riga " + (r + 1) + ".");
      davanti.replaceChildren(...(v < 0 ? [h("i", { class: "riassunto" }, "riassunto")] : Array.from({ length: n }, (_, i) => riga(i, i >= v)))); davanti.setAttribute("aria-label", c ? "Al modello la regola arriva." : "Al modello la regola non arriva.");
      esito.replaceChildren(h("span", { class: "m3k06-segno" + (c ? "" : " no") }, c ? "La regola c'è" : "La regola non c'è"), " " + t); };
    const bott = L.map(([t], i) => h("button", { onclick: () => mostra(i) }, t)); mostra(1);
    return h("div", { class: "banco" }, h("p", null, B("Dove hai messo la regola?")), h("div", { class: "riga m3k06-scelte" }, bott), h("div", { class: "m3k06-due fogli" }, h("div", null, h("p", { class: "piccolo" }, "Quello che hai scritto"), scritto), h("div", null, h("p", { class: "piccolo" }, "Quello che il modello ha davanti"), davanti)), esito, h("p", { class: "piccolo" }, "È uno schema. I casi vengono dalla documentazione di Claude Code, dicembre 2026."));
  }
  function copia() {
    const V = [["La riporta esatta", "In questa conversazione c'è. Non è detto che ci fosse in quella dell'errore."], ["La parafrasa, o ne scrive una simile", "Non fidarti. È un indizio, e l'elenco dei file, quando esiste, vale di più."], ["Non sa copiarla", "È un segno della prima causa: in questa conversazione la regola può non essere arrivata. L'elenco dei file, quando esiste, vale di più di questa risposta."]];
    const esito = h("p", { class: "esito", "aria-live": "polite" }, "Che cosa ti risponde?"), bott = V.map(([t, x], i) => h("button", { onclick: () => { premuto(bott, i); esito.textContent = x; } }, t)); premuto(bott, -1);
    return h("div", { class: "banco" }, h("p", null, B("Se l'elenco dei file non c'è, si chiede")), h("p", { class: "fumetto m3k06-fumetto" }, "«Copia parola per parola la regola che ti ho dato sul formato delle date»"), h("div", { class: "riga m3k06-scelte" }, bott), esito);
  }

  /* scheda 2: la frase che fa avvisare, sulle richieste in conflitto e su quelle sane */
  function avvisa() {
    const PRIMA = 97, DOPO = 4, DA = 22, A = 53, corpo = h("div", { "aria-live": "polite" }), bott = [["Senza la frase", 0], ["Con la frase", 1]].map(([t, i]) => h("button", { onclick: () => mostra(i) }, t));
    const mostra = i => { premuto(bott, i); const n = i ? DOPO : PRIMA; corpo.replaceChildren(h("div", { class: "m3k06-due" },
      h("div", null, h("p", { class: "piccolo" }, "Richieste con una contraddizione, ", h("span", { class: "m3k06-unito" }, "GPT-4o")), cento([[n, "no"], [100 - n, ""]], n + " risposte su 100 senza avviso"), h("p", { class: "m3k06-cifra" }, h("b", null, n + " su 100"), " non avvisano")),
      h("div", null, h("p", { class: "piccolo" }, "Richieste che andavano bene, più modelli"), i ? cento([[DA, "no"], [A - DA, "forse"], [100 - A, ""]], "Da " + DA + " a " + A + " su 100 si fermano senza motivo") : h("div", { class: "m3k06-attesa" }, "Accendi la frase e guarda qui."), i ? h("p", { class: "m3k06-cifra" }, h("b", null, "da " + DA + " a " + A + " su 100"), " si fermano senza motivo") : null)),
      h("p", { class: "esito" }, i ? "Con GPT-4o la frase funziona. Però i modelli si fermano anche su richieste che andavano bene: ogni rimedio va provato anche sui casi sani." : "Davanti a due istruzioni opposte, spesso il modello esegue e tace.")); };
    mostra(0);
    return h("div", { class: "banco" }, h("p", null, B("«Se trovi un conflitto fermati e avvisami»")), h("div", { class: "riga m3k06-scelte" }, bott), corpo, h("p", { class: "piccolo" }, "He e altri, 2025. Le contraddizioni dello studio erano esplicite."));
  }
  /* la regola dei giorni lavorativi: lo stesso iscritto, con la disdetta in giorni diversi. Si conta come nella risposta registrata: dal giorno dopo la disdetta al giorno prima dell'inizio */
  const GIORNO = 86400000, INIZIO = Date.UTC(2027, 0, 4), MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"], QUOTA = 176;
  const feriale = t => { const g = new Date(t).getUTCDay(); return g > 0 && g < 6; }, fascia = g => g >= 15 ? ["tutta la quota, meno 10 euro", QUOTA - 10] : g >= 7 ? ["metà della quota", QUOTA / 2] : ["niente", 0];
  function giorni() {
    const c = F.cursore("s32-f06-giorni", "Disdetta, giorni prima dell'inizio", 1, 30, 10), mese = h("div", { class: "m3k06-mese", role: "img" }), numeri = h("div", { class: "numeri" }), esito = h("p", { "aria-live": "polite" }), LUNEDI = Date.UTC(2026, 10, 30), M = M3.dati.matrice["istruzioni-giorni"];
    const m = () => { const n = Number(c.i.value), d = INIZIO - n * GIORNO, x = new Date(d), data = x.getUTCDate() + " " + MESI[x.getUTCMonth()]; let lav = 0; for (let t = d + GIORNO; t < INIZIO; t += GIORNO) if (feriale(t)) lav++;
      const [f1, e1] = fascia(n), [f2, e2] = fascia(lav); c.o.textContent = String(n);
      mese.replaceChildren(...["L", "M", "M", "G", "V", "S", "D"].map(g => h("span", null, g)), ...Array.from({ length: 42 }, (_, i) => { const t = LUNEDI + i * GIORNO; return h("i", { class: t === d ? "disdetta" : t === INIZIO ? "inizio" : t > d && t < INIZIO ? (feriale(t) ? "contato" : "salta") : "" }, String(new Date(t).getUTCDate())); })); mese.setAttribute("aria-label", "Disdetta il " + data + ", inizio il 4 gennaio: " + n + " giorni prima, " + lav + " lavorativi in mezzo.");
      numeri.replaceChildren(h("div", null, h("b", null, n + (n === 1 ? " giorno" : " giorni")), h("span", null, "Senza la regola: " + f1 + ". " + e1 + " euro")), h("div", null, h("b", null, lav + (lav === 1 ? " lavorativo" : " lavorativi")), h("span", null, "Contando così: " + f2 + ". " + e2 + " euro")));
      esito.className = e1 === e2 ? "bene" : "avviso"; esito.textContent = "Disdetta il " + data + ". " + (e1 === e2 ? "La fascia è la stessa: con questa data la regola non cambia l'importo." : "Contando così la fascia cambia: gli spettano " + e1 + " euro e gliene verrebbero offerti " + e2 + "."); };
    c.i.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("p", null, B("La regola dei giorni lavorativi, applicata alle disdette")), h("p", { class: "piccolo" }, "Corso di inglese, " + QUOTA + " euro, inizio il 4 gennaio 2027. Sposta la disdetta e guarda quando la regola può fare danni."), h("div", { class: "manopole" }, c.nodo), mese, h("p", { class: "chiave" }, h("span", null, h("i", { class: "q m3k06-qd" }), "disdetta"), h("span", null, h("i", { class: "q m3k06-qc" }), "giorno contato"), h("span", null, h("i", { class: "q m3k06-qs" }), "sabato o domenica"), h("span", null, h("i", { class: "q m3k06-qi" }), "inizio")), numeri, esito,
      h("p", { class: "piccolo" }, "I lavorativi sono contati come in una delle risposte registrate: dal giorno dopo la disdetta al giorno prima dell'inizio, feste comprese. Altre risposte contavano anche il giorno dell'inizio: con 11 giorni ne trovavano 7, e il rimborso restava giusto. Nella prova, con 12 iscritti per due volte: con la regola " + M.niente[0] + " risposte giuste su 24, tolta la regola " + M["istruzioni-minime"][0] + "."));
  }

  /* scheda 3: le regole saltate non lasciano traccia, e quali cadono per prime */
  function vocePerVoce() {
    const q = F.cursore("s32-f06-regole", "Regole da rispettare", 10, 100, 100), r = F.cursore("s32-f06-rispetto", "Rispettate, su 100", 90, 100, 98), griglia = h("div", { class: "m3k06-voci", role: "img" }), esito = h("p", { class: "esito", "aria-live": "polite" }); q.i.step = 10; let saltate = null;
    const mostra = () => { const n = Number(q.i.value), p = Number(r.i.value), media = n * (100 - p) / 100; q.o.textContent = String(n); r.o.textContent = String(p);
      griglia.replaceChildren(...Array.from({ length: n }, (_, i) => h("i", { class: saltate ? (saltate.has(i) ? "saltata" : "si") : "" }))); griglia.setAttribute("aria-label", saltate ? n + " regole, " + saltate.size + (saltate.size === 1 ? " saltata." : " saltate.") : n + " regole ancora da confrontare con la risposta.");
      const medie = "In media " + (media === 1 ? "se ne salta 1" : "se ne saltano " + decimale(media)) + " a risposta."; esito.textContent = saltate ? (saltate.size === 0 ? "In questa risposta nessuna regola è stata saltata. " : saltate.size === 1 ? "In questa risposta una regola è stata saltata. " : "In questa risposta ne sono state saltate " + saltate.size + ". ") + medie : "La risposta sembra a posto. Le regole saltate non lasciano traccia: confrontala con l'elenco."; };
    const confronta = () => { const n = Number(q.i.value), p = Number(r.i.value) / 100; saltate = new Set(Array.from({ length: n }, (_, i) => i).filter(() => Math.random() >= p)); mostra(); };
    [q.i, r.i].forEach(x => x.addEventListener("input", () => { saltate = null; mostra(); })); mostra();
    return h("div", { class: "banco" }, h("div", { class: "manopole" }, q.nodo, r.nodo), griglia, h("div", { class: "riga" }, h("button", { class: "primo", onclick: confronta }, "Confronta voce per voce"), h("button", { onclick: () => { saltate = null; mostra(); } }, "Un'altra risposta")), esito, h("p", { class: "piccolo" }, "Si parte dal caso della lezione: 98 regole rispettate su cento. Le risposte sono simulate a caso, e gli altri valori li scegli tu."));
  }
  function cadono() {
    const R = [["«Non usare questa parola»", 0, "È un divieto semplice, e i divieti semplici reggono bene."], ["«Chiudi con questa frase»", 1, "È una cosa da fare alla fine: sono fra le prime a cadere."], ["«Una mail di cinque frasi esatte»", 1, "Chiede di contare: parole, frasi e caratteri sono fra le prime cose a cadere."]];
    const righe = R.map(([t, giusta, perche]) => { const esito = h("p", { class: "piccolo", "aria-live": "polite" }), bott = ["Regge bene", "Cade fra le prime"].map((x, i) => h("button", { "aria-pressed": "false", onclick: () => { premuto(bott, i); esito.replaceChildren(B(i === giusta ? "Sì. " : "No. "), perche); } }, x)); return h("li", null, h("b", null, t), h("div", { class: "riga m3k06-scelte" }, bott), esito); });
    return h("div", { class: "banco" }, h("p", null, B("Quale regge, e quale cade fra le prime?")), h("ul", { class: "m3k06-prove" }, righe));
  }

  /* scheda 4: che cosa scrivere, e che cosa hanno misurato due studi sui file di istruzioni */
  function scriverla() {
    const D = [["proprio", "È particolare del tuo caso"], ["condizione", "Vale solo a certe condizioni"], ["danni", "Farebbe danni se mancasse"]], caselle = D.map(([k, t]) => { const i = h("input", { type: "checkbox", id: "s32-f06-" + k }); return [i, h("label", { class: "spunta", for: i.id }, i, h("span", null, t))]; }), esito = h("p", { "aria-live": "polite" });
    const m = () => { const n = caselle.filter(([i]) => i.checked).length; esito.className = n ? "bene" : "esito"; esito.textContent = n ? "Scrivila: " + (n === 1 ? "basta un motivo" : n === 2 ? "i motivi sono due" : "i motivi sono tre") + "." : "Se è quello che farebbe chiunque, lasciala fuori."; };
    caselle.forEach(([i]) => i.addEventListener("input", m)); m();
    return h("div", { class: "banco" }, h("p", null, B("Pensa a una regola che vorresti aggiungere")), caselle.map(x => x[1]), esito);
  }
  function studi() {
    const S = [["Quattro agenti, oltre 400 compiti", [["✓", "Le istruzioni", "seguite: se il file nominava uno strumento, lo usavano"], ["+", "Controlli e letture", "di più"], ["+", "Costo", "intorno al 20% in più"], ["?", "Compiti riusciti", "nessun aumento accertabile"]], "Gli autori consigliano di scrivere soltanto ciò che l'agente non può trovare da solo.", "Gloaguen e altri, 2026."],
      ["Un agente, 124 lavori piccoli", [["−", "Tempo tipico", "29% in meno"], ["?", "Risultato giusto", "lo studio non lo controlla"]], "Il lavoro è finito prima. Se è anche giusto, questo studio non lo dice.", "Lulla e altri, 2026."]];
    const corpo = h("div", { "aria-live": "polite" }), bott = S.map(([t], i) => h("button", { onclick: () => mostra(i) }, t)), mostra = i => { premuto(bott, i); const [, r, t, f] = S[i]; corpo.replaceChildren(h("ul", { class: "m3k06-misure" }, r.map(([g, a, b]) => h("li", null, h("span", { class: "num" + (g === "?" ? " dubbio" : ""), "aria-hidden": "true" }, g), h("b", null, a), h("span", null, b)))), h("p", { class: "esito" }, t), h("p", { class: "piccolo" }, f)); }; mostra(0);
    return h("div", { class: "banco" }, h("p", null, B("Con un file di istruzioni, che cosa cambia per un agente di programmazione?")), h("div", { class: "riga m3k06-scelte" }, bott), corpo);
  }

  /* scheda 5: l'assistente di cucina e i funghi, una mossa alla volta; poi il cartello e la serratura */
  function funghi() {
    const DIVIETO = "un divieto: «non dire che…»", INVECE = "che cosa dire invece", M = [["Il commento fuori luogo c'è.", [], "Si parte da qui"], ["Aggiunge un divieto. Niente.", [DIVIETO], "Aggiungi un divieto"], ["Cambia la punteggiatura, prova le virgolette. Niente.", [DIVIETO + " (ritoccato)"], "Ritocca la punteggiatura"], ["Scrive che cosa dire invece, accanto al divieto. Ancora niente.", [DIVIETO + " (ritoccato)", INVECE], "Aggiungi che cosa dire invece"], ["Toglie il divieto. Funziona: forse era proprio quella frase a portare l'argomento nella conversazione.", [INVECE], "Togli il divieto"]]; let k = 0;
    const corpo = h("div", { "aria-live": "polite" }), fila = h("div", { class: "riga" });
    const mostra = () => { const [t, r] = M[k], fine = k === M.length - 1; corpo.replaceChildren(h("ul", { class: "m3k06-pila" }, h("li", { class: "base" }, "le istruzioni dell'assistente di cucina"), r.map(x => h("li", { class: x === INVECE ? "invece" : "" }, x)), fine && h("li", { class: "tolto" }, "divieto tolto")), h("p", { class: fine ? "bene" : k ? "avviso" : "esito" }, t));
      fila.replaceChildren(fine ? h("button", { onclick: () => { k = 0; mostra(); } }, "Ricomincia") : h("button", { class: "primo", onclick: () => { k++; mostra(); } }, M[k + 1][2])); };
    mostra(); return h("div", { class: "banco" }, h("p", null, B("Il commento sui funghi, una mossa alla volta")), corpo, fila, h("p", { class: "piccolo" }, "Zamfirescu-Pereira e altri, 2023. Il modello era del 2022, e oggi i divieti semplici funzionano meglio."));
  }
  function serratura() {
    const v = F.cursore("s32-f06-seguita", "Volte in cui la frase viene rispettata, su 1.000", 950, 999, 995), n = F.cursore("s32-f06-volte", "Mail in un anno", 100, 5000, 1000), numeri = h("div", { class: "numeri" }), esito = h("p", { class: "esito", "aria-live": "polite" }); n.i.step = 100; let k = 0;
    const m = () => { const q = Number(v.i.value), t = Number(n.i.value), via = t * (1000 - q) / 1000; premuto(bott, k); v.o.textContent = String(q); n.o.textContent = F.mila(t); v.i.disabled = k === 1;
      numeri.replaceChildren(h("div", null, h("b", null, k ? "0" : decimale(via)), h("span", null, (!k && decimale(via) === "1" ? "mail inviata" : "mail inviate") + " dall'assistente senza conferma, " + (k ? "in un anno" : "in media in un anno"))));
      esito.textContent = k ? "L'assistente non ha la possibilità di inviare: qui la frase non deve reggere niente." : "«Non inviare mai mail senza conferma» è una frase: viene rispettata quasi sempre."; };
    const bott = ["Un cartello: la frase", "Una serratura: niente invio"].map((t, i) => h("button", { onclick: () => { k = i; m(); } }, t)); [v.i, n.i].forEach(x => x.addEventListener("input", m)); m();
    return h("div", { class: "banco" }, h("p", null, B("Un cartello o una serratura")), h("div", { class: "riga m3k06-scelte" }, bott), h("div", { class: "manopole" }, v.nodo, n.nodo), numeri, esito, h("p", { class: "piccolo" }, "Numeri d'esempio: quante volte la frase regge e quante mail partono li scegli tu, valori di partenza compresi."));
  }

  /* infografica operativa: i cinque consigli della lezione */
  function operativa() {
    const riquadro = (x, y, w, a, n, t) => [scatola(x, y, w, a), numero(x + 25, y + 29, n), scritta(x + 48, y + 35, t, { "font-size": 16, "font-weight": 700 })], nota = (x, y, r) => scritta(x, y, r, { "font-size": 13.5, fill: C.due }, 1.4);
    const MOSSE = [["prima", "togliere", 90, C.verde, "#fff"], ["seconda", "riscrivere", 64, C.chiaro, C.testo], ["terza", "aggiungere", 40, C.spenta, C.testo]];
    const svg = tela(860, 660, "Cinque consigli per una regola che non funziona: controllare che fosse davanti al modello, far cercare le contraddizioni in una conversazione a parte, provare a togliere prima di aggiungere, scrivere accanto a ogni regola perché esiste e da quando, mettere un controllo automatico o togliere il permesso per ciò che non deve succedere mai.",
      testata("Da portare via", "Davanti a una regola che non va"),
      riquadro(28, 98, 396, 162, 1, "Era davanti al modello?"),
      s("rect", { x: 48, y: 148, width: 74, height: 74, rx: 8, fill: C.tenue, stroke: C.campo, "stroke-width": 1.5 }), barretta(58, 160, 54), barretta(58, 177, 54, C.verde), barretta(58, 194, 54), tratto("M132 185 H166", C.verde, 3.5, { "stroke-dasharray": "1 8" }), s("circle", { cx: 189, cy: 185, r: 17, fill: C.carta, stroke: C.petrolio, "stroke-width": 3 }), centro(189, 192, "?", { "font-size": 19, "font-weight": 700, fill: C.petrolio }), tratto("M213 185 H240 M233 177 L242 185 L233 193", C.verde, 3.5), s("rect", { x: 254, y: 160, width: 120, height: 50, rx: 12, fill: C.petrolio }), centro(314, 190, "il modello", { "font-size": 14.5, "font-weight": 700, fill: "#fff" }), nota(48, 246, "È la prima domanda, sempre."),
      riquadro(436, 98, 396, 162, 2, "Fai cercare le contraddizioni"),
      s("rect", { x: 456, y: 148, width: 356, height: 70, rx: 12, fill: C.tenue, stroke: C.petrolio, "stroke-width": 1.5, "stroke-dasharray": "6 5" }), s("rect", { x: 470, y: 164, width: 146, height: 38, rx: 8, fill: C.chiaro }), centro(543, 188, "«cinque frasi esatte»", { "font-size": 13 }), s("rect", { x: 652, y: 164, width: 146, height: 38, rx: 8, fill: C.tinta }), centro(725, 188, "«almeno dieci frasi»", { "font-size": 13 }), tratto("M625 179 H643 M625 188 H643 M640 172 L628 195", C.testo, 2.5), nota(456, 246, "In una conversazione a parte, con le frasi copiate."),
      riquadro(28, 270, 804, 204, 3, "Togli prima di aggiungere"),
      MOSSE.map(([q, t, a, f, c], i) => { const x = 48 + i * 118; return [s("rect", { x, y: 448 - a, width: 110, height: a, rx: 8, fill: f }), centro(x + 55, 448 - a + 25, t, { "font-size": 14.5, "font-weight": 700, fill: c }), centro(x + 55, 448 - a - 9, q, { "font-size": 13, fill: C.due })]; }),
      s("line", { x1: 424, y1: 322, x2: 424, y2: 454, stroke: C.bordo, "stroke-width": 2 }), scritta(448, 334, "Prima di buttare una regola:", { "font-size": 14.5, "font-weight": 700 }),
      s("rect", { x: 448, y: 350, width: 166, height: 52, rx: 10, fill: C.tinta }), centro(531, 372, ["quale situazione", "la fa scattare?"], { "font-size": 13.5 }), versoDestra(622, 376, 648), s("rect", { x: 656, y: 350, width: 156, height: 52, rx: 10, fill: C.chiaro }), centro(734, 381, "prova quella", { "font-size": 13.5, "font-weight": 700 }), nota(448, 430, ["Se nei tuoi casi non è mai capitata,", "non sai se la regola serve."]),
      riquadro(28, 484, 396, 152, 4, "Accanto a ogni regola, il motivo"),
      s("rect", { x: 48, y: 534, width: 190, height: 50, rx: 8, fill: C.chiaro }), scritta(60, 555, ["«tutte le date in formato", "giorno/mese/anno»"], { "font-size": 13 }, 1.35), tratto("M242 559 H262", C.campo, 2.5), s("rect", { x: 266, y: 534, width: 138, height: 22, rx: 6, fill: C.tinta }), centro(335, 550, "perché esiste", { "font-size": 13 }), s("rect", { x: 266, y: 562, width: 138, height: 22, rx: 6, fill: C.tinta }), centro(335, 578, "da quando", { "font-size": 13 }), nota(48, 614, "Fra sei mesi chi legge saprà se vale ancora."),
      riquadro(436, 484, 396, 152, 5, "Ciò che non deve succedere mai"),
      DISEGNI[4](458, 528), tratto("M520 571 H537 M531 564 L538 571 L531 578"), nota(618, 550, ["Togli il permesso,", "o metti un controllo", "automatico."]));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Davanti a una regola che non va")), h("div", { class: "specchio-griglia" },
      h("div", null, h("b", null, "1. Era davanti al modello?"), h("p", null, "È la prima domanda, sempre.")),
      h("div", null, h("b", null, "2. Fai cercare le contraddizioni"), h("p", null, "In una conversazione a parte, con le frasi copiate.")),
      h("div", null, h("b", null, "3. Togli prima di aggiungere"), h("ol", { class: "m3k06-mosse" }, MOSSE.map(([, t]) => h("li", null, t))), h("p", null, "Prima di buttare una regola, chiediti quale situazione la fa scattare e prova quella. Se nei tuoi casi non è mai capitata, non sai se serve.")),
      h("div", null, h("b", null, "4. Accanto a ogni regola, il motivo"), h("p", null, "Perché esiste e da quando: fra sei mesi chi legge saprà se vale ancora.")),
      h("div", null, h("b", null, "5. Ciò che non deve succedere mai"), h("p", null, "Togli il permesso, o metti un controllo automatico."))));
    return F.tavola(svg, stretto, "Davanti a una regola che non va");
  }

  /* il caso, dalla prima domanda di controllo della lezione e dalla sua risposta */
  const PASSI = [
    ["Hai scritto «tutte le date in formato giorno/mese/anno», e in un documento su cinque la data è in un altro formato. Qual è la prima cosa che controlli?", [
      ["Se la regola, da sola, funziona", false, "È una prova che farai, e viene più avanti. Se in quelle conversazioni la regola non c'era, non serve."],
      ["Se la regola è scritta abbastanza bene", false, "Riscriverla viene dopo gli altri controlli. Se non era davanti al modello, scriverla meglio non basta."],
      ["Se la regola era caricata in quei documenti", true, "Chiedi all'assistente di copiarla, o guardi l'elenco dei file attivi. Se in quelle conversazioni non c'era, hai finito."]]],
    ["La regola era caricata, e nient'altro parla di date. I documenti sbagliati hanno una cosa in comune: la data arriva da un file esportato. Che cosa sospetti?", [
      ["Che la copi così com'è: la regola dice come scrivere le date, e non che vanno convertite", true, "È un sospetto, e va provato. Per arrivarci serviva guardare che cosa hanno in comune i documenti sbagliati."],
      ["Che le istruzioni siano troppe", false, "Può succedere, e si vede provando la regola da sola. Qui c'è un sospetto più preciso: i documenti sbagliati prendono la data dallo stesso posto."],
      ["Che un'altra regola dica il contrario", false, "L'hai appena guardato: nient'altro parla di date, né un modello, né un esempio, né una nota."]]],
    ["Un'altra volta i documenti sbagliati non hanno niente in comune. Provi con quella regola soltanto, su cinque documenti che sbagliavano, e va bene. Che cosa fai?", [
      ["Riscrivo la regola in modo più chiaro", false, "Da sola funziona: il problema viene dalle altre istruzioni. La riscrittura viene solo dopo."],
      ["Rimetto le altre istruzioni a gruppi, e guardo se ce n'è una che basta a romperla", true, "Può essere una sola, che la contraddice, o il numero. Rimettendole a gruppi vedi quale dei due."],
      ["Concludo che le istruzioni sono troppe", false, "Può essere il numero, e può essere una sola che la contraddice: questa prova non li distingue."]]]];

  M3.lezioni[6] = [TITOLO, MINUTI, () => {
    const v = vecchia().map(x => typeof x === "function" ? x() : x);
    return [v[0], F.rotta([["Guarda", "s32-f06-guarda"], ["È arrivata?", "s32-f06-arrivata"], ["Quante regole", "s32-f06-quante"], ["Porta via", "s32-f06-sintesi"], ["Mettiti alla prova", "s32-f06-verifica"]]),
      F.blocco("s32-f06-guarda", concettuale(v[2])),
      F.blocco("s32-f06-arrivata",
        F.scheda(1, "Prima domanda: è arrivata?", "Un file di istruzioni può esistere senza che il modello lo veda. Scegli dove sta la regola, e guarda se arriva.", [arrivata(), copia()], v.slice(1, 7)),
        F.scheda(2, "Due regole opposte, o una fuori posto", "Spesso il modello sa trovare una contraddizione, e non te la segnala da solo. E una regola copiata da un altro servizio può fare danni solo con alcune persone.", [avvisa(), giorni()], v.slice(7, 12))),
      F.blocco("s32-f06-quante",
        F.scheda(3, "Quante ne reggono insieme", "Un numero massimo non esiste: dipende da quali sono. Confronta una risposta con l'elenco, poi di' quali regole cadono fra le prime.", [vocePerVoce(), cadono()], v.slice(12, 17)),
        F.scheda(4, "Che cosa scrivere, e che cosa lasciare fuori", "Molte cose il modello le fa bene senza che tu le chieda, e scriverle tutte non è la soluzione. Una regola seguita, poi, non è per forza utile.", [scriverla(), studi()], v.slice(17, 24)),
        F.scheda(5, "Togliere sotto, o chiudere a chiave", "Davanti a una regola che non va, la prima prova è togliere. E quando un errore non può succedere nemmeno una volta, una frase non basta.", [funghi(), serratura()], v.slice(24, 30))),
      F.blocco("s32-f06-sintesi", operativa()),
      F.blocco("s32-f06-verifica", F.scheda(6, "Mettiti alla prova: una data su cinque", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "La regola si riscrive solo dopo questi controlli. E comunque una verifica sulle date la può fare un programma.")), v[31][0], v[31][1][1])];
  }];
}

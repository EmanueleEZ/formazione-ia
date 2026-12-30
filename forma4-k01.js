"use strict";
/* Forma nuova della lezione «Che cosa succede quando lavora da solo» (chiave 1 del modulo 4). Con ?vecchia nell'indirizzo resta la lezione di prima.
   Il testo completo è quello di skill-a.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js.
   Registrazione, mail, foglio, resoconto e token dei quattro giri: dati/visite.json, settimana 11-17 gennaio. I pesi all'avvio si leggono dalla tabella della lezione.
   Il documento di quaranta righe della quinta scheda è uno schema, dichiarato accanto allo strumento. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { s, C, scritta, tela, numero, testata, scatola } = F, { B, it } = M1, mila = F.mila, [TITOLO, MINUTI, vecchia] = M4.lezioni[1];
  const tratto = (d, colore = C.verde, w = 3.5, altro = {}) => s("path", { d, fill: "none", stroke: colore, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", ...altro });
  const freccia = (x1, y, x2, colore = C.verde) => tratto("M" + x1 + " " + y + " H" + x2 + " M" + (x2 - 8) + " " + (y - 7) + " L" + x2 + " " + y + " L" + (x2 - 8) + " " + (y + 7), colore);
  const centro = (x, y, righe, attr = {}, passo = 1.3) => scritta(x, y, righe, { "text-anchor": "middle", ...attr }, passo);
  const scelta = (nomi, mostra) => { const bott = nomi.map((t, i) => h("button", { "aria-pressed": "false", onclick: () => vai(i) }, t)), vai = k => { bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k))); mostra(k); }; return { bott, vai }; };
  const righeDi = nodo => [...nodo.querySelectorAll("tbody tr")].map(r => [...r.children].map(c => c.textContent)), somma = l => l.reduce((a, b) => a + b, 0), righeTesto = t => t.split("\n").filter(x => x.trim());
  const giorno = d => { const x = new Date(d + "T12:00:00"); return ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"][x.getDay()] + " " + x.getDate(); };

  /* i quattro giri: che cosa chiede il modello, che cosa risponde il programma, che cosa si legge toccando la riga */
  const GIRI = [
    { chiede: ["«Elencami i file", "della cartella»"], risponde: "I nomi di 17 file", voce: l => "Il modello non ha ancora aperto niente, e ha già davanti " + mila(l[0]) + " token. La tua richiesta ne occupa meno di trecento: il resto è l'attrezzatura." },
    { chiede: ["«Apri il regolamento e", "le 15 richieste»"], risponde: "Il testo dei 16 file", voce: () => "Chiede sedici file tutti insieme. Il programma li apre e gli rimanda i testi." },
    { chiede: ["«Scrivi foglio.csv", "con questo contenuto»"], risponde: "File creato", voce: () => "Ha davanti il testo dei 16 file, e chiede di scrivere dodici righe. A scrivere il file è il programma." },
    { chiede: ["Non chiede più niente:", "scrive il resoconto"], risponde: "Chiude", voce: l => "Rilegge tutto, compreso ciò che ha scritto: il foglio e il ragionamento con cui ci è arrivato. Non chiede altro, e il programma chiude. Sommando i quattro giri ha letto " + mila(somma(l)) + " token." }];
  const IDEE = [["I permessi stanno", "nel programma", "Possono fermare anche", "un modello convinto", "di avere ragione."], ["Se togli uno strumento,", "quella cosa non può farla", "Qualunque cosa ci sia scritto", "nelle istruzioni."], ["È finito quando", "smette di chiedere", "Una condizione di arresto", "debole: il foglio non l'ha", "verificato nessuno."]];
  function concettuale(letti) {
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca uno dei quattro giri"), " per leggere che cosa succede."), X = 86, K = 232 / letti[3], Y = i => 128 + i * 106;
    const righe = GIRI.map((g, i) => { const y = Y(i), prima = i ? letti[i - 1] : 0, fine = i === 3;
      return s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": "Giro " + (i + 1) + ": legge " + mila(letti[i]) + " token. " + g.chiede.join(" ") + ". Il programma: " + g.risponde }, scatola(28, y, 804, 80), numero(56, y + 40, i + 1),
        scritta(X, y + 31, mila(letti[i]) + " token", { "font-size": 16, "font-weight": 700 }), i > 0 && s("rect", { x: X, y: y + 42, width: prima * K, height: 22, fill: C.celeste }), s("rect", { x: X + prima * K, y: y + 42, width: (letti[i] - prima) * K, height: 22, fill: C.petrolio }),
        freccia(330, y + 40, 352), s("rect", { x: 362, y: y + 10, width: 206, height: 60, rx: 12, fill: fine ? C.carta : C.chiaro, stroke: fine ? C.campo : C.verde, "stroke-width": 1.5, "stroke-dasharray": fine ? "5 5" : null }), centro(465, y + 36, g.chiede, { "font-size": 14.5, class: "m4k01-n" }),
        freccia(578, y + 40, 600), s("rect", { x: 610, y: y + 10, width: 206, height: 60, rx: 12, fill: C.verde }), centro(713, y + 45, g.risponde, { "font-size": 15, "font-weight": 700, fill: "#fff" })); });
    const ritorni = [0, 1, 2].map(i => { const y = Y(i) + 80, m = y + 12; return [tratto("M713 " + (y + 1) + " V" + m + " H" + (X + 30) + " V" + (y + 23) + " M" + (X + 24) + " " + (y + 17) + " L" + (X + 30) + " " + (y + 23) + " L" + (X + 36) + " " + (y + 17), C.verde, 2.5), s("rect", { x: 266, y: m - 10, width: 328, height: 20, fill: C.tenue }), centro(430, m + 5, "la richiesta e la risposta si aggiungono al testo", { "font-size": 13, fill: C.due })]; });
    const quadro = (x, c, t) => [s("rect", { x, y: 106, width: 13, height: 13, rx: 3, fill: c }), scritta(x + 18, 118, t, { "font-size": 13, fill: C.due })];
    const svg = tela(860, 690, "I quattro giri della registrazione. A ogni giro il modello legge tutto da capo, " + letti.map(x => mila(x)).join(", ") + " token, e chiede qualcosa; il programma esegue e gli rimanda il risultato. Al quarto giro il modello non chiede più niente e il programma chiude.",
      testata("Quaranta secondi al rallentatore", "Il modello chiede, il programma esegue"), scritta(X, 118, "Il modello legge", { "font-size": 14, "font-weight": 700, fill: C.due }), quadro(208, C.celeste, "già letto"), quadro(286, C.petrolio, "nuovo"), centro(465, 118, "poi chiede", { "font-size": 14, "font-weight": 700, fill: C.due }), centro(713, 118, "Il programma risponde", { "font-size": 14, "font-weight": 700, fill: C.due }),
      righe, ritorni, IDEE.map(([a, b, ...r], i) => { const x = 28 + i * 272; return [scatola(x, 546, 260, 124, { stroke: "none", rx: 6 }), s("rect", { x, y: 546, width: 260, height: 5, fill: C.verde }), scritta(x + 14, 575, [a, b], { "font-size": 15, "font-weight": 700 }, 1.25), scritta(x + 14, 617, r, { "font-size": 13.5, fill: C.due }, 1.35)]; }));
    const passi = GIRI.map((g, i) => { const prima = i ? letti[i - 1] : 0; return h("div", { class: "info-passo m4k01-giro", role: "button", tabindex: 0 }, h("div", { class: "m4k01-capo" }, h("span", { class: "num" }, String(i + 1)), h("p", null, "Il modello legge ", B(mila(letti[i]) + " token"))), h("div", { class: "m4k01-letto", "aria-hidden": "true" }, h("i", { style: "width:" + 100 * prima / letti[3] + "%" }), h("i", { class: "nuovo", style: "width:" + 100 * (letti[i] - prima) / letti[3] + "%" })), h("p", { class: i < 3 ? "fumetto" : "" }, g.chiede.join(" ") + (i < 3 ? "" : ".")), h("p", null, "Il programma: ", B(g.risponde))); });
    const dice = h("p", { class: "m4k01-dice", "aria-live": "polite" });
    const scegli = i => { righe.forEach((g, k) => g.classList.toggle("acceso", k === i)); passi.forEach((g, k) => g.classList.toggle("m4k01-scelto", k === i)); voce.replaceChildren(B("Giro " + (i + 1) + ". "), GIRI[i].voce(letti)); };
    righe.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => scegli(i)))); passi.forEach((g, i) => ["click", "focus"].forEach(e => g.addEventListener(e, () => { scegli(i); dice.textContent = GIRI[i].voce(letti); g.append(dice); })));
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Quaranta secondi al rallentatore"), h("b", null, "Il modello chiede, il programma esegue"), h("span", { class: "piccolo" }, "La barra è ciò che legge a ogni giro, e l'ultimo pezzo è la parte nuova. Tocca un giro per saperne di più.")),
      h("div", { class: "m4k01-giri" }, passi.flatMap((p, i) => i < 3 ? [p, h("p", { class: "m4k01-torna" }, "la richiesta e la risposta si aggiungono al testo")] : [p])), h("div", { class: "info-idee" }, IDEE.map(([a, b, ...r]) => h("div", null, h("b", null, a + " " + b), h("span", null, r.join(" "))))));
    return F.tavola(svg, stretto, "Il modello chiede, il programma esegue", h("div", { class: "solo-largo" }, voce));
  }

  /* scheda 1: la registrazione vera, un momento per volta */
  function registrazione({ passi, letti, registrata: { mail }, resoconto, secondi }) {
    const file = passi.filter(p => p.chiede === "Read"), nomeFile = p => p.che.split("/").pop();
    const M = [[0, null], [1, "chiede"], [1, "risponde"], [2, "chiede"], [2, "risponde"], [3, "chiede"], [3, "risponde"], [4, "fine"]], PILA = ["Istruzioni e strumenti", "La tua richiesta", "I nomi dei file", "Il testo di 16 file", "Il foglio, e il ragionamento per prepararlo", "«File creato»"], QUANTI = [2, 2, 3, 3, 4, 4, 6, 6];
    let k = 0; const corpo = h("div", { "aria-live": "polite" }), tacche = h("div", { class: "m4k01-tacche", "aria-hidden": "true" }, M.map(() => h("i"))), indietro = h("button", { onclick: () => vai(k - 1) }, "Indietro"), avanti = h("button", { class: "primo", onclick: () => vai(k + 1) }, "Avanti");
    const aperti = () => { const lettera = h("div", { class: "m4k01-mail" }), { bott, vai: apri } = scelta(file.map(p => nomeFile(p).replace(".txt", "")), i => lettera.replaceChildren(h("b", null, nomeFile(file[i])), ...(i ? righeTesto(mail[i - 1].testo).filter(x => x !== "---") : ["Il regolamento, una pagina."]).map(x => h("p", null, x)))); apri(7); return [h("div", { class: "m4k01-file" }, bott), lettera]; };
    const chiamata = (strumento, dato) => h("p", { class: "m4k01-chiamata" }, h("b", null, strumento), h("span", null, dato)), muto = t => h("p", { class: "piccolo" }, t);
    const CHIEDE = { 1: () => [chiamata(passi[0].chiede, passi[0].che), muto("Il nome di uno strumento e un dato. Vuol dire: elencami i file della cartella.")], 2: () => [chiamata(file[0].chiede + ", " + file.length + " volte", nomeFile(file[0]) + ", " + nomeFile(file[1]) + " e così via"), muto("Li chiede tutti insieme.")], 3: () => [chiamata(passi.at(-1).chiede, passi.at(-1).che), muto("Con il contenuto da scrivere: 12 righe.")] };
    const RISPONDE = { 1: () => h("p", null, "I nomi di 17 file."), 2: () => [h("p", null, "Il testo dei 16 file. Aprine qualcuno: è quello che adesso si aggiunge."), aperti()], 3: () => h("p", null, "File creato.") };
    const vai = n => { k = n; const [giro, che] = M[k]; indietro.disabled = k === 0; avanti.disabled = k === M.length - 1; [...tacche.children].forEach((t, i) => { t.className = i < k ? "fatta" : i === k ? "qui" : ""; });
      const modello = giro === 0 ? muto("Non ha ancora letto niente.") : che === "fine" ? [h("p", null, "Non chiede più niente. Scrive il resoconto, che comincia così:"), h("p", { class: "m4k01-cita" }, "«" + resoconto.split("\n")[0].replaceAll("`", "") + "»")] : CHIEDE[giro]();
      const programma = giro === 0 ? h("p", null, "Compone il testo da leggere e lo manda al modello.") : che === "chiede" ? muto("Legge la richiesta e decide se è permessa.") : che === "fine" ? h("p", null, "Chiude. Dall'inizio sono passati " + it(secondi, 1) + " secondi.") : RISPONDE[giro]();
      corpo.replaceChildren(h("p", { class: "m4k01-momento" }, giro ? "Giro " + giro + " di 4" : "Prima di cominciare"),
        h("div", { class: "m4k01-due" }, h("div", { class: che === "chiede" || che === "fine" ? "acceso" : "" }, h("small", null, "Il modello"), modello), h("div", { class: che !== "chiede" ? "acceso" : "" }, h("small", null, "Il programma"), programma)),
        h("div", { class: "m4k01-pila" }, h("small", null, che === "risponde" ? "Il testo che gli arriva al giro dopo: " + mila(letti[giro]) + " token" : giro ? "Il testo che ha davanti: " + mila(letti[giro - 1]) + " token" : "Il testo che gli arriva al primo giro: " + mila(letti[0]) + " token"), h("ul", null, PILA.slice(0, QUANTI[k]).map((t, i) => h("li", { class: che === "risponde" && i >= QUANTI[k - 1] ? "nuovo" : "" }, t))))); };
    vai(0); return h("div", { class: "banco" }, muto("La richiesta era: prepara il foglio delle visite della settimana dall'11 al 17 gennaio, dalle richieste che stanno in «richieste», e scrivilo in «foglio.csv»."), tacche, corpo, h("div", { class: "riga" }, indietro, avanti));
  }

  /* scheda 2: una pagina in più a ogni giro */
  function pagine() {
    const c = F.cursore("s33-f01-giri", "Giri, con una pagina in più a ogni giro", 1, 30, 10), scala = h("div", { class: "m4k01-scala", role: "img" }), esito = h("p", { class: "esito", "aria-live": "polite" }), tot = n => n * (n + 1) / 2;
    const m = () => { const n = Number(c.i.value); c.o.textContent = String(n); scala.replaceChildren(...Array.from({ length: n }, (_, i) => h("i", { style: "height:" + (i + 1) * 100 / 30 + "%" }))); scala.setAttribute("aria-label", n === 1 ? "Un giro, una pagina letta" : n + " giri, " + tot(n) + " pagine lette in tutto");
      esito.replaceChildren(n === 1 ? "In un giro si legge " : "In " + n + " giri si leggono ", B(tot(n) + (n === 1 ? " pagina" : " pagine")), ". Con il doppio dei giri sarebbero " + mila(tot(2 * n)) + ": " + it(tot(2 * n) / tot(n), 1) + " volte tanto."); };
    c.i.addEventListener("input", m); m(); return h("div", { class: "banco" }, h("div", { class: "manopole" }, c.nodo), scala, h("p", { class: "piccolo" }, "È uno schema: ogni colonna è un giro, alta quante pagine legge."), esito);
  }

  /* scheda 3: prima una previsione, poi i pesi letti dalla tabella della lezione */
  function pesi(tabella) {
    const R = righeDi(tabella).map(([t, n]) => [t, Number(n.replaceAll(".", ""))]), base = R[1][1], max = Math.max(...R.map(x => x[1])), piu = i => mila(R[i][1] - base), corpo = h("div", { "aria-live": "polite" });
    const NOTE = ["Fra questa riga e la seconda ci sono " + mila(base - R[0][1]) + " token.", "È la riga da cui partono tutte quelle sotto.", "Una skill ferma, con una descrizione lunga.", "La prima ne costa " + piu(2) + "; le altre 45, più brevi, una trentina ciascuna.", "Qui le skill non ci sono: si parte dalla seconda riga, non da quella sopra.", "Si pagano a ogni giro di ogni conversazione, anche quando chiedi che ore sono."];
    const PROVE = [["46 skill installate e non usate", 3], ["La possibilità di lanciare agenti", 4], ["Un file di istruzioni di 200 righe piene", 5]], bott = PROVE.map(([t, i]) => h("button", { "aria-pressed": "false", onclick: e => { bott.forEach(b => { b.disabled = true; }); e.currentTarget.setAttribute("aria-pressed", "true"); mostra(i); } }, t));
    const mostra = scelto => { const nota = h("p", { class: "esito" }), barre = R.map(([t, n], i) => h("button", { class: "m4k01-peso", "aria-pressed": "false", onclick: () => tocca(i) }, h("span", null, t), h("b", null, mila(n)), h("i", { "aria-hidden": "true" }, h("em", { style: "width:" + 100 * Math.min(n, base) / max + "%" }), i > 1 && h("em", { class: "in-piu", style: "width:" + 100 * (n - base) / max + "%" }))));
      const tocca = k => { barre.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k))); nota.replaceChildren(k > 1 ? B(piu(k) + " token in più. ") : "", NOTE[k]); }; tocca(5);
      corpo.replaceChildren(h("p", { class: scelto === 5 ? "bene" : "avviso" }, B(scelto === 5 ? "Sì. " : "Non questa. "), "In più ci sono " + piu(5) + " token con il file di istruzioni, " + piu(3) + " con le 46 skill, " + piu(4) + " con la possibilità di lanciare agenti."), h("p", { class: "piccolo m4k01-sopra" }, "Token al primo giro. L'ultimo pezzo di ogni barra è ciò che si aggiunge alla seconda riga. Tocca una barra."), h("div", { class: "m4k01-pesi" }, barre), nota); };
    return h("div", { class: "banco" }, h("p", null, "Che cosa pesa di più, prima ancora che tu scriva?"), h("div", { class: "riga m4k01-scelte" }, bott), corpo);
  }

  /* scheda 4: il foglio di quella volta. Si cercano i due gruppi alla stessa ora, poi si conta */
  function foglio({ registrata, resoconto }) {
    const R = registrata.righe.map(([gruppo, data, ora, persone, , , stato]) => ({ gruppo, data, ora, persone, stato })), SI = "confermata", NO = "da richiamare", inFoglio = R.filter(r => r.stato === NO).length;
    const elencati = t => resoconto.split("**" + t)[1].split("\n\n")[0].split("\n").filter(x => x.startsWith("- **")).length, sopra = "Tocca due righe.";
    let scelte = [], trovata = false; const detto = h("div", { "aria-live": "polite" }, h("p", { class: "piccolo m4k01-sopra" }, sopra));
    const righe = R.map((r, i) => h("button", { "aria-pressed": "false", onclick: () => tocca(i) }, h("b", null, r.gruppo), h("span", null, (r.data ? giorno(r.data) : "giorno vuoto") + (r.ora ? ", ore " + r.ora : ", ora vuota")), h("span", null, r.persone ? r.persone + " persone" : "persone: vuoto"), h("span", { class: r.stato === NO ? "chiama" : "" }, r.stato)));
    const tocca = i => { if (trovata) return; scelte = scelte.includes(i) ? scelte.filter(x => x !== i) : scelte.length === 2 ? [i] : [...scelte, i]; righe.forEach((b, k) => b.setAttribute("aria-pressed", String(scelte.includes(k))));
      if (scelte.length < 2) { detto.replaceChildren(h("p", { class: "piccolo m4k01-sopra" }, scelte.length ? "Adesso l'altra." : sopra)); return; }
      const [a, b] = scelte.map(x => R[x]); trovata = a.stato === SI && b.stato === SI && a.data === b.data && a.ora === b.ora;
      if (!trovata) { detto.replaceChildren(h("p", { class: "avviso" }, B("Non questi. "), a.stato === NO && b.stato === NO ? "Sono tutti e due da richiamare: non li ha confermati." : a.stato === NO || b.stato === NO ? "Uno dei due è da richiamare: non lo ha confermato." : a.data !== b.data ? "Sono in due giorni diversi." : "Lo stesso giorno, a ore diverse.")); return; }
      righe.forEach((x, k) => x.classList.toggle("presa", scelte.includes(k))); detto.replaceChildren(h("p", { class: "bene" }, B("Eccoli. "), "Venerdì 15 alle 14 il foglio conferma una scuola di 22 persone e un circolo di 55. L'agente non poteva sapere che non si può, e nel resoconto non c'è traccia del dubbio."), conta); };
    const quante = F.cursore("s33-f01-conta", "Righe «da richiamare» nel foglio", 0, 12, 0), etichetta = () => { quante.o.textContent = quante.i.value; }, dopo = h("div", { "aria-live": "polite" });
    const grande = (n, no) => h("strong", { class: no ? "no" : "" }, String(n)), confronta = h("button", { class: "primo", onclick: () => { const n = Number(quante.i.value); quante.i.disabled = confronta.disabled = true;
      dopo.replaceChildren(h("p", { class: n === inFoglio ? "bene" : "avviso" }, n === inFoglio ? "Hai contato bene: sono " + inFoglio + "." : (n === 1 ? "Ne hai contata una" : "Ne hai contate " + n) + ", nel foglio sono " + inFoglio + "."), h("div", { class: "m4k01-conti" }, h("span"), h("small", null, "Dice la prima frase"), h("small", null, "Elenca sotto"), h("small", null, "Nel foglio"), h("b", null, "Da richiamare"), grande(7, true), grande(elencati("Da richiamare")), grande(inFoglio), h("b", null, "Escluse"), grande(3, true), grande(elencati("Escluse")), h("small", null, "non ci sono")),
        h("p", { class: "esito" }, "Le frasi del resoconto le scrive lo stesso meccanismo che scrive tutto il resto, e nessuno le confronta con il file."), h("details", { class: "m4k01-intero" }, h("summary", null, "Leggi il resoconto intero"), righeTesto(resoconto).map(x => h("p", null, x.replace(/^- /, "– ").replaceAll("`", "").split("**").map((y, i) => i % 2 ? B(y) : y))))); } }, "Confronta con il resoconto");
    quante.i.addEventListener("input", etichetta); etichetta();
    const conta = h("div", { class: "m4k01-conta" }, h("p", null, "Il resoconto dice: «Tre richieste sono escluse e sette sono da richiamare». Conta tu quelle da richiamare."), h("div", { class: "manopole" }, quante.nodo), h("div", { class: "riga" }, confronta), dopo);
    return h("div", { class: "banco" }, h("p", null, "All'ingresso del museo c'è una guida sola, e due gruppi insieme non si possono accogliere. Il regolamento non lo dice. Questo foglio ne conferma due alla stessa ora: trovali."), h("div", { class: "m4k01-foglio" }, righe), detto);
  }

  /* scheda 5: un documento di quaranta righe attraverso venti richieste */
  function venti() {
    const RIGHE = 40, ROTTURA = 13, PERSE = 10, c = F.cursore("s33-f01-richiesta", "Richieste fatte finora", 0, 20, 0), originale = h("input", { type: "checkbox", id: "s33-f01-originale" }), conto = h("input", { type: "checkbox", id: "s33-f01-righe" }), lungo = i => 55 + (i * 37) % 45;
    const adesso = h("div", { class: "m4k01-doc", role: "img" }), fianco = h("div", { class: "m4k01-doc primo", role: "img", "aria-label": "L'originale" }), esito = h("p", { class: "esito", "aria-live": "polite" }), capo = (t, n) => h("b", null, t + (n == null ? "" : ": " + n + " righe")), linee = l => h("div", null, l.map(i => h("i", { style: "width:" + lungo(i) + "%" })));
    const tutte = Array.from({ length: RIGHE }, (_, i) => i), rimaste = tutte.filter(i => i < 14 || i >= 14 + PERSE);
    const m = () => { const n = Number(c.i.value), l = n >= ROTTURA ? rimaste : tutte, conta = conto.checked, prima = originale.checked; c.o.textContent = n + " su 20"; adesso.replaceChildren(capo("Adesso", conta ? l.length : null), linee(l)); adesso.setAttribute("aria-label", "Il documento dopo " + n + (n === 1 ? " richiesta" : " richieste") + (conta ? ": " + l.length + " righe" : "")); fianco.hidden = !prima; fianco.replaceChildren(capo("Originale", conta ? RIGHE : null), linee(tutte));
      esito.textContent = !conta && !prima ? "A occhio ha l'aspetto giusto. Vai fino a 20, poi prova le due caselle." : conta && !prima ? "Sono " + l.length + " righe. Quante erano? Senza l'originale non hai con che cosa confrontarle." : !conta ? "Hai il termine di paragone. Adesso conta." : l.length === RIGHE ? "Erano " + RIGHE + ", sono " + RIGHE + "." : "Erano " + RIGHE + ", sono " + l.length + ": ne mancano " + PERSE + ", perse tutte alla richiesta " + ROTTURA + "."; };
    [c.i, originale, conto].forEach(x => x.addEventListener("input", m)); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole" }, c.nodo), h("label", { class: "spunta", for: originale.id }, originale, h("span", null, "Ho conservato l'originale")), h("label", { class: "spunta", for: conto.id }, conto, h("span", null, "Conto le righe")), h("div", { class: "m4k01-fogli" }, fianco, adesso), esito,
      h("p", { class: "piccolo" }, "È uno schema con numeri d'esempio: 40 righe, 10 perse alla richiesta 13. Nello studio di Microsoft Research, con i tre modelli migliori dell'epoca, dopo venti richieste mancava in media un quarto della somiglianza con l'originale."));
  }

  /* infografica operativa: i cinque consigli della lezione */
  function operativa() {
    const riquadro = (x, y, w, a, n, t) => [scatola(x, y, w, a), numero(x + 25, y + 29, n), scritta(x + 48, y + 35, t, { "font-size": 16, "font-weight": 700 })], nota = (x, y, r) => scritta(x, y, r, { "font-size": 13.5, fill: C.due }, 1.4), casella = (x, y, t) => [s("rect", { x, y: y - 14, width: 17, height: 17, rx: 4, fill: C.carta, stroke: C.verde, "stroke-width": 2 }), scritta(x + 27, y, t, { "font-size": 15, "font-weight": 700 })];
    const pagina = (x, y, pieno) => [s("rect", { x, y, width: 62, height: 76, rx: 7, fill: pieno ? C.verde : C.carta, stroke: C.verde, "stroke-width": 2 }), [42, 34, 40, 28, 38].map((w, i) => s("rect", { x: x + 10, y: y + 13 + i * 11, width: w, height: 5, rx: 2.5, fill: pieno ? C.chiaro : C.spenta }))];
    const svg = tela(860, 602, "Cinque cose da fare quando un agente lavora da solo: scorrere le chiamate agli strumenti, guardare con il comando /context quanto occupa ogni pezzo, far scrivere il risultato in un file e conservare quello di partenza, contare nel file i numeri del resoconto, chiedersi quale strumento gli serve.",
      testata("Da portare via", "Quando un agente lavora da solo: cinque cose da fare"),
      riquadro(28, 98, 396, 240, 1, "Scorri le chiamate, salta i testi"),
      [0, 1, 2, 3, 4].map(i => { const chiama = i % 2 === 0, y = 150 + i * 26; return s("rect", { x: 44, y: chiama ? y : y + 5, width: chiama ? 130 : [0, 110, 0, 86][i], height: chiama ? 18 : 8, rx: 4, fill: chiama ? C.petrolio : C.spenta }); }),
      casella(204, 172, "Quanti giri?"), casella(204, 210, "Che cosa ha aperto?"), casella(204, 248, "Che cosa non ha aperto?"), nota(44, 300, ["In una sessione in cui un agente ha lavorato", "a lungo."]),
      riquadro(436, 98, 396, 154, 2, "Una volta, guarda /context"),
      s("rect", { x: 452, y: 150, width: 176, height: 28, fill: C.petrolio }), s("rect", { x: 632, y: 150, width: 88, height: 28, fill: C.celeste }), s("rect", { x: 724, y: 150, width: 92, height: 28, fill: C.carta, stroke: C.campo, "stroke-width": 1.5, "stroke-dasharray": "5 5" }), nota(452, 206, ["In Claude Code mostra quanto occupa ogni pezzo", "prima che tu scriva, con le tue skill e istruzioni."]),
      riquadro(28, 350, 396, 228, 3, "Molti giri? Il risultato in un file"),
      pagina(62, 408, false), freccia(140, 446, 178), s("rect", { x: 188, y: 424, width: 84, height: 44, rx: 12, fill: C.tinta, stroke: C.petrolio, "stroke-width": 1.5 }), centro(230, 451, "agente", { "font-size": 14, "font-weight": 700 }), freccia(282, 446, 320), pagina(334, 408, true), centro(93, 506, "di partenza", { "font-size": 13.5, "font-weight": 700 }), centro(365, 506, "risultato", { "font-size": 13.5, "font-weight": 700 }), nota(44, 540, ["Chiedi all'agente di scriverlo in un file,", "e conserva quello di partenza."]),
      riquadro(436, 264, 396, 150, 4, "I numeri del resoconto, contali"),
      s("rect", { x: 452, y: 314, width: 158, height: 44, rx: 10, fill: C.tenue, stroke: C.campo, "stroke-width": 1.5 }), centro(531, 341, "resoconto: 7", { "font-size": 14.5, "font-weight": 700 }), s("circle", { cx: 634, cy: 336, r: 14, fill: C.verde }), centro(634, 342, "≠", { "font-size": 18, "font-weight": 700, fill: "#fff" }), s("rect", { x: 658, y: 314, width: 158, height: 44, rx: 10, fill: C.chiaro, stroke: C.verde, "stroke-width": 1.5 }), centro(737, 341, "file: 4", { "font-size": 14.5, "font-weight": 700 }), nota(452, 390, "Nel file, prima di usarli. Quella volta era andata così."),
      riquadro(436, 426, 396, 152, 5, "Quale strumento gli serve davvero?"),
      [["leggere", 1], ["scrivere", 1], ["inviare", 0]].map(([t, si], i) => [s("rect", { x: 452 + i * 124, y: 474, width: 116, height: 36, rx: 18, fill: si ? C.verde : C.carta, stroke: si ? C.verde : C.campo, "stroke-width": 1.5, "stroke-dasharray": si ? null : "5 5" }), centro(510 + i * 124, 497, t, { "font-size": 14, "font-weight": 700, fill: si ? "#fff" : C.due })]), nota(452, 540, ["Chiedilo quando affidi qualcosa.", "Quello che non ha non può usarlo male."]));
    const pezzo = (n, t, ...x) => h("div", null, h("b", null, n + ". " + t), x);
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Quando un agente lavora da solo: cinque cose da fare")), h("div", { class: "specchio-griglia" },
      pezzo(1, "Scorri le chiamate, salta i testi", h("ul", { class: "spunte" }, ["Quanti giri?", "Che cosa ha aperto?", "Che cosa non ha aperto?"].map(t => h("li", null, t))), h("p", null, "In una sessione in cui un agente ha lavorato a lungo.")),
      pezzo(2, "Una volta, guarda /context", h("p", null, "In Claude Code mostra quanto occupa ogni pezzo prima che tu scriva, con le tue skill e istruzioni.")),
      pezzo(3, "Molti giri? Il risultato in un file", h("p", null, "Chiedi all'agente di scriverlo in un file, e conserva quello di partenza.")),
      pezzo(4, "I numeri del resoconto, contali", h("p", null, "Nel file, prima di usarli. Quella volta il resoconto diceva 7, nel file erano 4.")),
      pezzo(5, "Quale strumento gli serve davvero?", h("p", null, "Chiedilo quando affidi qualcosa. Quello che non ha non può usarlo male."))));
    return F.tavola(svg, stretto, "Quando un agente lavora da solo");
  }

  /* il caso, dalla prima domanda di controllo della lezione e dalla sua risposta */
  const PASSI = [
    ["Un collega scrive nelle istruzioni dell'agente «non inviare mai mail senza conferma» e gli lascia il permesso di inviare. L'agente è convinto di avere avuto la conferma. Che cosa succede?", [
      ["Il programma legge la frase nelle istruzioni e ferma l'invio", false, "La frase la legge il modello, insieme a tutto il resto. Il programma guarda i permessi, e l'invio è permesso."],
      ["L'agente chiede l'invio, e il programma lo esegue", true, "La frase nelle istruzioni è una delle cose che il modello legge, non un controllo."],
      ["L'agente si ferma e chiede di nuovo", false, "È convinto di avere già avuto la conferma: per lui la frase è rispettata."]]],
    ["La conferma, però, nessuno l'aveva data per quella mail. Da dove può essergli venuta la convinzione?", [
      ["Dal permesso di inviare", false, "Il permesso dice al programma che cosa può eseguire. La convinzione nasce da ciò che il modello legge."],
      ["Da niente: con quella frase nelle istruzioni non può succedere", false, "Può succedere: la frase è una richiesta, e niente la fa rispettare."],
      ["Da un «va bene» detto a proposito di altro, o da una frase dentro un documento", true, "Tutto ciò che legge gli arriva insieme, e lì può trovare un sì che non riguardava quella mail."]]],
    ["Che cosa cambi per prima cosa?", [
      ["Tolgo l'invio dagli strumenti e gli lascio solo la preparazione della bozza", true, "La bozza la prepara lui, il pulsante lo premi tu."],
      ["Riscrivo la frase più in evidenza, all'inizio delle istruzioni", false, "Resta una delle cose che il modello legge, non un controllo."],
      ["Metto il permesso su «chiedi ogni volta»", false, "È l'alternativa, con un limite da conoscere: dopo la cinquantesima richiesta rischi di dire sì senza leggere. Ne parla la lezione 11."]]]];

  M4.lezioni[1] = [TITOLO, MINUTI, () => {
    const v = vecchia().map(x => typeof x === "function" ? x() : x), S = M4.dati.settimana;
    return [M4.apertura(1), v[0], F.rotta([["Guarda", "s33-f01-guarda"], ["Al rallentatore", "s33-f01-giro"], ["Controlla il foglio", "s33-f01-controllo"], ["Porta via", "s33-f01-sintesi"], ["Mettiti alla prova", "s33-f01-verifica"]]),
      F.blocco("s33-f01-guarda", concettuale(S.letti)),
      F.blocco("s33-f01-giro",
        F.scheda(1, "La registrazione, un passo alla volta", "Un museo, una settimana di richieste, un foglio da preparare. Premi «Avanti» e segui chi chiede, chi esegue e che cosa si aggiunge al testo.", registrazione(S), v.slice(1, 11)),
        F.scheda(2, "A ogni giro rilegge tutto", "Il modello non ricorda: a ogni giro riceve di nuovo tutto. Per questo il conto cresce più in fretta dei giri.", [pagine(), v[14]], [v[11], v[12], v[13], v[15]]),
        F.scheda(3, "Che cosa ha davanti prima che tu scriva", "Il primo giro pesa già quasi diecimila token, e la tua richiesta ne occupa meno di trecento. Fai una previsione, poi guarda le misure.", pesi(v[18]), v.slice(16, 20))),
      F.blocco("s33-f01-controllo",
        F.scheda(4, "Il lavoro è finito. È giusto?", "Al quarto giro il modello ha smesso di chiedere e il programma ha chiuso. Il foglio lo controlli tu.", foglio(S), v.slice(20, 25)),
        F.scheda(5, "Gli errori viaggiano", "Un errore al secondo giro diventa il materiale del terzo. Fai passare un documento per venti richieste e cerca quando si rompe.", venti(), v.slice(25, 29))),
      F.blocco("s33-f01-sintesi", operativa()),
      F.blocco("s33-f01-verifica", F.scheda(6, "Mettiti alla prova: la mail partita da sola", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "Con la sola bozza la conferma è il fatto che premi tu il pulsante. La frase nelle istruzioni il modello la leggeva, ma niente la faceva rispettare.")), v[30][0], v[30][1][1])];
  }];
}

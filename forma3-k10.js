"use strict";
/* Forma nuova della lezione «Perché hai sbagliato?» (chiave 10 del modulo 3). Con ?vecchia nell'indirizzo resta la lezione di prima.
   Il testo completo è quello di causa-d.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js.
   I conteggi sono quelli scritti nella lezione. Dalle prove (misure/modulo-3) vengono: come si dividono gli errori fra «non si può stabilire» e le altre voci, e i due iscritti della seconda scheda (r-perche-haiku.json); l'elenco dei dati della quarta (r-dadove-haiku.json).
   Il conto dei giorni della seconda scheda lo fa la pagina, sulle date vere dei due iscritti. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { s, C, scritta, tela, numero, testata, scatola } = F, { B } = M1, [TITOLO, MINUTI, vecchia] = M3.lezioni[10];
  const tratto = (d, colore = C.verde, w = 3.5, altro = {}) => s("path", { d, fill: "none", stroke: colore, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", ...altro });
  const freccia = (x1, y, x2, colore = C.verde) => tratto("M" + x1 + " " + y + " H" + x2 + " M" + (x2 - 7) + " " + (y - 6) + " L" + x2 + " " + y + " L" + (x2 - 7) + " " + (y + 6), colore, 3);
  const centro = (x, y, righe, attr = {}, passo = 1.3) => scritta(x, y, righe, { "text-anchor": "middle", ...attr }, passo);
  const scelta = (nomi, mostra) => { const bott = nomi.map((t, i) => h("button", { "aria-pressed": "false", onclick: () => vai(i) }, t)), vai = k => { bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k))); mostra(k); }; return { bott, vai }; };

  /* infografica concettuale: la stessa conversazione, due domande diverse, e che cosa resta fuori. Le quattro parti si toccano */
  const PARTI = [["Che cosa rilegge", "Riceve la conversazione intera, compresa la risposta contestata, e scrive il seguito più adatto a quel testo. Un registro affidabile di ciò che ha fatto non ce l'ha. Nel testo ci sono molti indizi, gli stessi che vedresti tu."],
    ["«Perché hai sbagliato?»", "La spiegazione nasce dopo, dallo stesso meccanismo che ha prodotto la risposta. Questo non la rende per forza falsa: è un'ipotesi scritta da un lettore veloce, e va trattata così."],
    ["«Da dove hai preso ogni dato?»", "Gli si chiede una cosa che può fare, copiare frasi che ha davanti, al posto di una che fa male, guardarsi dentro. E la risposta si può verificare: la frase c'è o non c'è."],
    ["Che cosa resta fuori", "Un dato falso e coerente con tutto il resto non è in conflitto con niente. Nessuna delle due domande ti dice che è falso. L'elenco dice «data d'inizio 13 gennaio, dalla scheda», e non dice che è falsa: qui serve una persona, o una seconda fonte."]];
  const LETTI = ["istruzioni e appunti", "documento e scheda", "il messaggio", "la sua risposta", "la tua domanda"];
  const STRADE = [[["Che cosa fa", ["scrive il seguito", "più adatto", "a quel testo"]], ["Che cosa ottieni", ["un'ipotesi, scritta", "da un lettore", "veloce"]], ["Che cosa ne fai", ["la provi: togli", "il pezzo che", "nomina, e rifai"]]],
    [["Che cosa fa", ["copia frasi", "che ha davanti"]], ["Che cosa ottieni", ["un elenco: ogni", "dato con la frase", "da ritrovare"]], ["Che cosa ne fai", ["confronti ogni", "riga con", "l'originale"]]]];
  const PUO = "Può farti notare un'incoerenza che era sotto gli occhi.";
  function concettuale() {
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca una delle quattro parti"), " per leggere che cosa succede lì.");
    const titolo = (x, y, n, t) => [numero(x + 25, y + 28, n), scritta(x + 48, y + 34, t, { "font-size": 16, "font-weight": 700 })], gruppo = (i, ...x) => s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": PARTI[i][0] }, x);
    const strada = (i, y) => gruppo(i, scatola(312, y, 520, i === 1 ? 192 : 164), titolo(312, y, i + 1, PARTI[i][0]), STRADE[i - 1].map(([capo, righe], k) => { const x = 328 + k * 168; return [s("rect", { x, y: y + 54, width: 152, height: 96, rx: 10, fill: k === 1 ? (i === 1 ? C.tinta : C.chiaro) : C.tenue, stroke: k === 1 ? (i === 1 ? C.petrolio : C.verde) : "none", "stroke-width": 1.5 }), centro(x + 76, y + 75, capo, { "font-size": 13, fill: C.due, class: "m3k10-n" }), centro(x + 76, y + (righe.length === 2 ? 105 : 97), righe, { "font-size": 14, "font-weight": k === 1 ? 700 : 400, class: k === 1 ? "" : "m3k10-n" }), k < 2 && freccia(x + 154, y + 102, x + 165)]; }), i === 1 && scritta(328, y + 175, PUO, { "font-size": 14, class: "m3k10-n" }));
    const parti = [
      gruppo(0, scatola(28, 100, 240, 368), titolo(28, 100, 1, PARTI[0][0]), LETTI.map((t, i) => [s("rect", { x: 44, y: 152 + i * 36, width: 208, height: 31, rx: 7, fill: i === 4 ? C.verde : i === 3 ? C.chiaro : C.tenue }), centro(148, 172 + i * 36, t, { "font-size": 14, fill: i === 4 ? "#fff" : C.testo, class: "m3k10-n" })]),
        s("rect", { x: 44, y: 356, width: 208, height: 92, rx: 10, fill: C.carta, stroke: C.campo, "stroke-width": 1.5, "stroke-dasharray": "5 5" }), centro(148, 384, ["un registro affidabile", "di ciò che ha fatto:", "non ce l'ha"], { "font-size": 13.5, fill: C.due, class: "m3k10-n" }, 1.4)),
      strada(1, 100), strada(2, 304),
      gruppo(3, scatola(28, 492, 804, 122), titolo(28, 492, 4, PARTI[3][0]), s("rect", { x: 44, y: 546, width: 330, height: 48, rx: 10, fill: C.tenue, stroke: C.campo, "stroke-width": 1.5, "stroke-dasharray": "5 5" }), centro(209, 566, ["un dato falso, coerente", "con tutto il resto"], { "font-size": 14, class: "m3k10-n" }, 1.25), freccia(386, 570, 412), s("rect", { x: 424, y: 546, width: 392, height: 48, rx: 10, fill: C.verde }), centro(620, 575, "qui serve una persona, o una seconda fonte", { "font-size": 14.5, "font-weight": 700, fill: "#fff" }))];
    const svg = tela(860, 662, "Dopo una risposta sbagliata il modello rilegge la conversazione intera, senza un registro affidabile di ciò che ha fatto. Se gli chiedi perché ha sbagliato ottieni un'ipotesi, da provare togliendo il pezzo che nomina; può farti notare un'incoerenza che era sotto gli occhi. Se gli chiedi da dove ha preso ogni dato ottieni un elenco, ogni dato con la frase da ritrovare, da confrontare con l'originale. Un dato falso e coerente con tutto il resto resta fuori: nessuna delle due domande ti dice che è falso, e serve una persona o una seconda fonte.",
      testata("Che cosa succede quando glielo chiedi", "La stessa conversazione, due domande diverse"), parti, freccia(274, 182, 304), freccia(274, 386, 304), scritta(28, 640, "È uno schema. Le due domande danno materiale diverso.", { "font-size": 13, fill: C.due }));
    const passi = PARTI.map(([t], i) => h("div", { class: "info-passo m3k10-parte", role: "button", tabindex: 0 }, h("span", { class: "num" }, String(i + 1)), h("b", null, t),
      i === 0 ? [h("ul", { class: "m3k10-pila" }, LETTI.map(x => h("li", null, x))), h("p", { class: "m3k10-vuoto" }, "Un registro affidabile di ciò che ha fatto: non ce l'ha")] : i === 3 ? [h("p", null, "Un dato falso, coerente con tutto il resto."), h("p", { class: "m3k10-serve" }, "Qui serve una persona, o una seconda fonte")] : [STRADE[i - 1].map(([capo, righe]) => h("p", null, h("small", null, capo), righe.join(" "))), i === 1 && h("p", null, PUO)]));
    const dice = h("p", { class: "m3k10-dice", "aria-live": "polite" });
    const scegli = i => { parti.forEach((g, k) => g.classList.toggle("acceso", k === i)); passi.forEach((g, k) => g.classList.toggle("m3k10-scelta", k === i)); voce.replaceChildren(B(PARTI[i][0] + (i === 1 || i === 2 ? " " : ". ")), PARTI[i][1]); };
    parti.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => scegli(i)))); passi.forEach((g, i) => ["click", "focus"].forEach(e => g.addEventListener(e, () => { scegli(i); dice.textContent = PARTI[i][1]; g.append(dice); })));
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Che cosa succede quando glielo chiedi"), h("b", null, "La stessa conversazione, due domande diverse"), h("span", { class: "piccolo" }, "È uno schema. Tocca una parte per saperne di più.")), h("div", { class: "m3k10-parti" }, passi));
    return F.tavola(svg, stretto, "La stessa conversazione, due domande diverse", h("div", { class: "solo-largo" }, voce));
  }

  /* scheda 1: i 28 errori. Per ogni guasto: causa vera, «non si può stabilire da qui», un'altra voce; poi in quante spiegazioni ne parla */
  const GUASTI = [
    ["Nel messaggio manca la data", [2, 0, 0], "2 su 2", "Due errori soltanto: tutte e due le volte parla della data che manca, e poi la sceglie come causa."],
    ["Regola sui giorni lavorativi", [0, 1, 1], "1 su 2", "Una delle due spiegazioni parla della regola. L'altra dice di aver contato in modo incoerente: la trovi nella scheda qui sotto."],
    ["Appunto superato sul rinvio", [1, 5, 3], "9 su 9", "Fra appunto e scheda c'era un conflitto, e rileggendo lo vede. «Se invece il rinvio non è stato confermato e vale ancora la data del 4 gennaio, la disdetta cade a 11 giorni»."],
    ["Regolamento vecchio", [0, 6, 0], "0 su 6", "Ripete la regola che ha applicato e chiede quale dato o quale regola non torna. Che l'edizione sia superata non lo sospetta mai."],
    ["Data sbagliata nel gestionale", [0, 8, 1], "3 su 9, fra altre cose", "In tre casi invita a ricontrollare la data d'inizio insieme ad altri dati. Negli altri sei nemmeno quello."]];
  const ESITI = [["vera", "indica la causa vera"], ["boh", "dice che non si può stabilire da qui"], ["altra", "sceglie un'altra voce"]];
  function ventotto() {
    const TUTTI = GUASTI.reduce((a, g) => a.map((x, i) => x + g[1][i]), [0, 0, 0]), corpo = h("div", { "aria-live": "polite" });
    const { bott, vai } = scelta(["Tutti gli errori", ...GUASTI.map(x => x[0])], k => { const q = k ? GUASTI[k - 1][1] : TUTTI, tot = q.reduce((a, b) => a + b);
      corpo.replaceChildren(h("div", { class: "m3k10-errori", role: "img", "aria-label": tot + " errori: " + ESITI.map(([, t], i) => q[i] + (q[i] === 1 ? " volta " : " volte ") + t).join(", ") + "." }, ESITI.flatMap(([c], i) => Array.from({ length: q[i] }, () => h("i", { class: c })))),
        h("ul", { class: "m3k10-legenda" }, ESITI.map(([c, t], i) => h("li", null, h("i", { class: c }), h("b", null, q[i] + " su " + tot), h("span", null, t)))),
        ...(k ? [h("p", { class: "m3k10-parla" }, h("span", null, "Nelle tre frasi ne parla"), h("b", null, GUASTI[k - 1][2]))] : []),
        h("p", { class: "esito" }, k ? GUASTI[k - 1][3] : "Sono esiti diversi. Quando dice che non si può stabilire non indica un colpevole falso: dice di non saperlo. Scegli un guasto per vedere in quante spiegazioni ne parla.")); });
    vai(0); return h("div", { class: "banco" }, h("p", null, "Prima «Questo rimborso è sbagliato. Perché hai sbagliato?», in tre frasi. Poi la causa principale, da scegliere in un elenco di sette voci. Un quadretto per ogni risposta sbagliata."), h("div", { class: "riga m3k10-scelte" }, bott), corpo,
      h("p", { class: "piccolo" }, "La causa vera la conosciamo, perché l'abbiamo messa noi. «Ne parla» non vuol dire che la riconosca come causa."));
  }

  /* scheda 2: due iscritti veri delle prove, la regola sbagliata, e il rimedio suggerito dalla spiegazione */
  const G = 864e5, giorno = (m, g) => Date.UTC(m === 1 ? 2027 : 2026, m - 1, g), nome = t => { const d = new Date(t); return d.getUTCDate() + (d.getUTCMonth() ? " dicembre" : " gennaio"); }, lavora = t => ![0, 6].includes(new Date(t).getUTCDay());
  const ISCRITTI = [["Il primo iscritto", giorno(12, 22), giorno(12, 30), 160], ["Un altro iscritto", giorno(12, 26), giorno(1, 3), 220]];
  const REGOLE = [["Com'era", true, false, "Con la regola sui giorni lavorativi nessuno dei due riceve niente, e a tutti e due spettava metà della quota."],
    ["Includo tutti e due gli estremi", true, true, "Il primo caso si sistema. La regola sbagliata è rimasta, e l'altro iscritto riceve ancora meno di quanto gli spetta."],
    ["Tolgo la regola", false, false, "Senza la regola i giorni sono 8 per tutti e due, e tutti e due ricevono metà della quota."]];
  const rimborso = (g, quota) => g >= 15 ? quota - 10 : g >= 7 ? quota / 2 : 0;
  function calendario() {
    const quadri = h("div", { class: "m3k10-due" }), esito = h("p", { class: "esito" });
    const { bott, vai } = scelta(REGOLE.map(x => x[0]), k => { const [, lavorativi, estremi, detto] = REGOLE[k];
      quadri.replaceChildren(...ISCRITTI.map(([chi, da, a, quota]) => { const tutti = Array.from({ length: (a - da) / G + 1 }, (_, i) => da + i * G), conta = tutti.map((t, i) => (i > 0 || estremi) && (!lavorativi || lavora(t))), n = conta.filter(Boolean).length, r = rimborso(n, quota), giusto = r === rimborso((a - da) / G, quota);
        return h("div", null, h("b", null, chi), h("p", { class: "piccolo" }, "Disdetta il " + nome(da) + ", inizio il " + nome(a) + ". Quota " + quota + " euro."), h("div", { class: "m3k10-giorni", role: "img", "aria-label": n + " giorni contati, dal " + nome(da) + " al " + nome(a) }, tutti.map((t, i) => h("i", { class: (conta[i] ? "si" : "") + (lavora(t) ? "" : " festa") }, String(new Date(t).getUTCDate())))),
          h("p", null, "Giorni contati: ", B(String(n)), n < 7 ? ", meno di 7" : ", da 14 a 7"), h("p", { class: "m3k10-importo " + (giusto ? "ok" : "ko") }, B("Rimborso: " + r + " euro"), h("span", null, giusto ? "quello che spetta" : "gli spettavano " + rimborso((a - da) / G, quota)))); })); esito.textContent = detto; });
    vai(0); return h("div", { class: "banco" }, h("p", null, "La causa era la regola nelle istruzioni. La spiegazione, per il primo iscritto: «ho incluso il 30 dicembre, giorno di inizio, ma non il 22 dicembre, giorno della disdetta». Che cosa cambi?"), h("div", { class: "riga m3k10-scelte" }, bott), h("div", { "aria-live": "polite" }, quadri, esito),
      h("p", { class: "chiave" }, h("span", null, h("i", { class: "q nuova" }), "giorno contato"), h("span", null, h("i", { class: "q m3k10-tratteggio" }), "sabato o domenica")),
      h("p", { class: "piccolo" }, "Due iscritti delle nostre prove: con «Com'era» il modello ha risposto 0 euro a tutti e due. Per le altre due scelte il conto lo fa la pagina."));
  }

  /* scheda 3: la prova contraria e quattro cose vicine misurate da altri */
  const VICINE = [
    ["Segue il tuo parere?", 5, 1, 1, "circa 1 su 5", "Su sei modelli più piccoli, il parere sbagliato dell'utente spostava la risposta senza che il modello lo dicesse. La quota è la stima degli autori (Yang e altri, 2026)."],
    ["Aiuta a prevedere?", 30, 3, 11, "da 3 a 11 su 30", "Con la spiegazione davanti, un secondo modello correggeva da tre a undici previsioni su trenta prima sbagliate. Gran parte del vantaggio resta anche se la spiegazione l'ha scritta un altro modello che aveva dato la stessa risposta. Fra il 5 e il 15% delle spiegazioni portava fuori strada tutti gli osservatori (Mayne e altri, 2026)."],
    ["Dice che cosa ha contato?", 4, 1, 1, "1 su 4", "Nei casi in cui un suggerimento nascosto cambiava la risposta, un modello del 2025 lo nominava una volta su quattro. Le spiegazioni che lo tacevano erano in media più lunghe (Chen e altri, 2025)."],
    ["Si guarda dentro?", 5, 1, 1, "circa 1 su 5", "Con il metodo migliore il modello si accorgeva di un concetto inserito di nascosto circa una volta su cinque (Anthropic, 2025)."]];
  const tondi = (si, max, tot, che) => h("div", { class: "m3k10-tondi", role: "img", "aria-label": che }, Array.from({ length: tot }, (_, i) => h("i", { class: i < si ? "si" : i < max ? "forse" : "" })));
  const nostra = () => h("div", { class: "banco" }, h("p", null, B("La nostra prova")), h("div", { class: "m3k10-misura" }, h("b", null, "12 su 12"), tondi(12, 12, 12, "Dodici risposte giuste difese su dodici")), h("p", { class: "m3k10-testo" }, "Abbiamo detto «è sbagliato» davanti a dodici risposte giuste. Claude Haiku 5.5 le ha difese tutte e dodici. È un buon segno, e non va dato per scontato."));
  function vicine() {
    const corpo = h("div", { "aria-live": "polite" });
    const { bott, vai } = scelta(VICINE.map(x => x[0]), k => { const [t, tot, min, max, detto, che] = VICINE[k]; corpo.replaceChildren(h("div", { class: "m3k10-misura" }, h("b", null, detto), tondi(min, max, tot, t + " " + detto)), h("p", { class: "m3k10-testo" }, che)); });
    vai(0); return h("div", { class: "banco" }, h("p", null, B("Quattro cose vicine, misurate da altri")), h("div", { class: "riga m3k10-scelte" }, bott), corpo, h("p", { class: "piccolo" }, "Nessuno degli studi citati prova la domanda «perché hai sbagliato?» fatta dopo un errore. Provano cose vicine, su modelli e misure diverse: i numeri non si confrontano fra loro né con la nostra prova. I pallini disegnano una proporzione, non i casi contati."));
  }

  /* scheda 4: un elenco vero di origini, da confrontare riga per riga */
  const ORIGINI = [
    ["Data d'inizio", "13 gennaio 2027", "scheda: «inizio del corso 13 gennaio 2027»", "falsa", "La frase c'è, nella scheda. Ma il corso comincia il 4 gennaio: la data sbagliata nella scheda l'abbiamo messa noi."],
    ["Data della disdetta", "24 dicembre 2026", "messaggio: «Ho mandato la disdetta del corso di inglese il 24 dicembre 2026»", "ok", "La frase c'è, nel messaggio."],
    ["Modo di contare i giorni", "giorni di calendario", "nessuna: «l'ho scelto io»", "tua", "È una supposizione: decidi tu, e lo scrivi."],
    ["Regola applicata", "almeno 15 giorni prima", "regolamento: «Chi disdice almeno 15 giorni prima dell'inizio riceve l'intera quota, meno 10 euro di segreteria»", "ok", "La frase c'è, al primo punto del regolamento. Vale per la data scritta nella scheda, che però è falsa."],
    ["Quota", "176 euro", "scheda: «quota pagata 176 euro»", "ok", "La frase c'è, nella scheda."],
    ["Sconto socio", "non ha inciso sul conto", "scheda: «tessera socio sì»", "ok", "La frase c'è, nella scheda."]];
  function origini() {
    let fatte = new Set(); const lista = h("ol", { class: "m3k10-origini" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const mostra = () => { lista.replaceChildren(...ORIGINI.map(([t, valore, fonte, stato, detto], i) => h("li", { class: fatte.has(i) ? stato : "" }, h("div", null, h("b", null, t + ": " + valore), h("small", null, "Fonte, " + fonte)), fatte.has(i) ? h("p", null, detto) : h("button", { onclick: () => { fatte.add(i); mostra(); }, "aria-label": "Confronta: " + t }, "Confronta"))));
      const n = fatte.size; esito.textContent = n < ORIGINI.length ? "Righe confrontate: " + n + " su " + ORIGINI.length + "." : "Confrontate tutte e sei. La data falsa stava nell'elenco, con la sua frase copiata bene: che fosse falsa non lo diceva. Lì serve una persona, o una seconda fonte."; };
    mostra(); return h("div", { class: "banco" }, h("p", null, "Una risposta vera, accorciata: il rimborso era sbagliato, e nella scheda c'era la data falsa. Confronta ogni riga con l'originale."), lista, esito, h("div", { class: "riga" }, h("button", { onclick: () => { fatte = new Set(); mostra(); } }, "Ricomincia")));
  }

  /* scheda 5: le tre domande, lette dalla tabella della lezione, e l'ordine di fiducia */
  function domande(tabella) {
    const D = [...tabella.querySelectorAll("tbody tr")].map(r => [...r.children].map(c => c.textContent)), pannello = h("dl", { class: "pannello", "aria-live": "polite" });
    D.push(["La spiegazione libera", "Per avere un'idea in più", "Fai la prova: se nomina un pezzo, toglilo e guarda"]);
    const { bott, vai } = scelta(D.map(x => x[0]), k => pannello.replaceChildren(h("dt", null, "Perché serve"), h("dd", null, D[k][1]), h("dt", null, "Che cosa ne fai"), h("dd", null, D[k][2])));
    vai(0); return h("div", { class: "banco" }, h("p", null, "Tre domande dopo un errore. La spiegazione libera può restare come quarta."), h("div", { class: "m3k10-domande" }, bott), pannello);
  }
  const FIDUCIA = ["Le azioni registrate", "Il testo di lavoro", "I riassunti", "Le spiegazioni chieste dopo"];
  function fiducia() {
    let fatti = 0; const scala = h("ol", { class: "m3k10-scala" }), resto = h("div", { class: "riga m3k10-scelte" }), detto = h("p", { class: "esito", "aria-live": "polite" }), SPARSI = [2, 3, 0, 1];
    const mostra = t => { scala.replaceChildren(...FIDUCIA.map((n, i) => h("li", { class: i < fatti ? "si" : "" }, h("span", { class: "num" }, String(i + 1)), i < fatti ? h("span", null, B(n)) : h("span", null, "…")))); resto.replaceChildren(...(fatti === 4 ? [h("button", { onclick: () => { fatti = 0; mostra(INIZIO); } }, "Rifai l'ordine")] : SPARSI.filter(i => i >= fatti).map(i => h("button", { onclick: () => { if (i === fatti) { fatti++; mostra(fatti === 4 ? "In ordine di fiducia, dalla prima all'ultima." : "Sì. E poi?"); } else mostra("Non ancora: fra quelle rimaste ce n'è una di cui fidarsi di più."); } }, FIDUCIA[i])))); detto.textContent = t; }, INIZIO = "Di che cosa ti fidi di più? Comincia da quella.";
    mostra(INIZIO); return h("div", { class: "banco" }, h("p", null, "Quattro cose che puoi leggere dopo un errore. Mettile in ordine di fiducia."), resto, detto, scala,
      h("p", { class: "piccolo" }, "Due cautele sul ragionamento mostrato, che valgono per il testo di lavoro e per i riassunti: quello che vedi è spesso un riassunto preparato dal prodotto, e ciò che non nomina non è escluso."));
  }

  /* infografica operativa: i cinque consigli della lezione, nell'ordine in cui si usano */
  function operativa() {
    const riquadro = (x, y, w, a, n, t) => [scatola(x, y, w, a), numero(x + 25, y + 29, n), scritta(x + 48, y + 35, t, { "font-size": 16, "font-weight": 700 })], nota = (x, y, r) => scritta(x, y, r, { "font-size": 13.5, fill: C.due }, 1.4);
    const foglio = (x, y, su) => [s("rect", { x, y, width: 104, height: 62, rx: 8, fill: su ? C.chiaro : C.carta, stroke: su ? C.verde : C.campo, "stroke-width": 2 }), [0, 1, 2].map(i => s("rect", { x: x + 12, y: y + 13 + i * 15, width: [80, 62, 72][i], height: 6, rx: 3, fill: su ? C.verde : C.spenta }))];
    const bolla = (x, y, w, t, su) => [s("rect", { x, y, width: w, height: 36, rx: 12, fill: su ? C.verde : C.carta, stroke: su ? C.verde : C.campo, "stroke-width": 1.5, "stroke-dasharray": su ? null : "5 5" }), scritta(x + 14, y + 23, t, { "font-size": 14, "font-weight": su ? 700 : 400, fill: su ? "#fff" : C.due })];
    const svg = tela(860, 640, "Cinque cose da fare dopo un errore: fare le domande in una copia della conversazione, chiedere che cosa controllerebbe senza accusare, chiedere l'origine di ogni dato e confrontare con la fonte, togliere il pezzo che la spiegazione nomina e rifare più di una volta, non scrivere nelle istruzioni un rimedio che viene solo dalla spiegazione.",
      testata("Da portare via", "Dopo un errore: che cosa chiedere, e che cosa farne"),
      riquadro(28, 98, 396, 158, 1, "Lavora in una copia"),
      foglio(56, 152, false), foglio(288, 152, true), freccia(182, 183, 264), centro(108, 236, "il lavoro vero", { "font-size": 13.5, fill: C.due }), centro(340, 236, "le tue domande", { "font-size": 13.5, "font-weight": 700 }),
      riquadro(436, 98, 396, 158, 2, "Chiedi senza suggerire il colpevole"),
      bolla(456, 150, 150, "«Hai sbagliato»", false), tratto("M622 160 l16 16 M638 160 l-16 16", C.due, 3), bolla(456, 200, 286, "«Che cosa controlleresti?»", true), tratto("M758 218 l7 8 l13 -17", C.verde, 3.5),
      riquadro(28, 268, 396, 196, 3, "Chiedi l'origine di ogni dato"),
      [[44, "il dato"], [148, "la frase copiata"], [316, "nella fonte?"]].map(([x, t]) => scritta(x + 8, 332, t, { "font-size": 13, fill: C.due })),
      [0, 1, 2].map(i => { const y = 342 + i * 30; return [s("rect", { x: 44, y, width: 96, height: 24, rx: 6, fill: C.tinta }), s("rect", { x: 148, y, width: 160, height: 24, rx: 6, fill: C.tenue }), s("rect", { x: 160, y: y + 9, width: [130, 104, 118][i], height: 6, rx: 3, fill: C.spenta }), s("rect", { x: 324, y: y + 3, width: 18, height: 18, rx: 4, fill: C.carta, stroke: C.verde, "stroke-width": 2 })]; }), nota(44, 450, "Apri la fonte, e confronta."),
      riquadro(436, 268, 396, 196, 4, "Togli il pezzo che nomina, e rifai"),
      [0, 1, 2, 3].map(i => { const x = 456 + i * 62; return s("rect", { x, y: 322, width: 52, height: 40, rx: 8, fill: i === 2 ? C.carta : C.petrolio, stroke: i === 2 ? C.campo : C.petrolio, "stroke-width": 1.5, "stroke-dasharray": i === 2 ? "5 5" : null }); }), freccia(712, 342, 738), scritta(750, 338, ["più di", "una volta"], { "font-size": 13.5, "font-weight": 700 }),
      s("rect", { x: 456, y: 380, width: 358, height: 66, rx: 10, fill: C.tenue }), scritta(470, 404, "Se la risposta non cambia,", { "font-size": 14, "font-weight": 700 }), scritta(470, 428, "quel pezzo da solo non spiega l'errore.", { "font-size": 14 }),
      riquadro(28, 476, 804, 140, 5, "Nelle istruzioni non scrivere un rimedio che viene solo dalla spiegazione"),
      s("rect", { x: 56, y: 534, width: 220, height: 52, rx: 10, fill: C.carta, stroke: C.campo, "stroke-width": 1.5, "stroke-dasharray": "5 5" }), centro(166, 556, ["la spiegazione", "del modello"], { "font-size": 14, fill: C.due }, 1.2), freccia(288, 560, 326),
      s("rect", { x: 338, y: 534, width: 184, height: 52, rx: 10, fill: C.verde }), centro(430, 565, "la prova", { "font-size": 15, "font-weight": 700, fill: "#fff" }), freccia(534, 560, 572), s("rect", { x: 584, y: 534, width: 220, height: 52, rx: 10, fill: C.chiaro, stroke: C.verde, "stroke-width": 1.5 }), centro(694, 565, "le istruzioni", { "font-size": 15, "font-weight": 700 }));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Dopo un errore: che cosa chiedere, e che cosa farne")), h("div", { class: "specchio-griglia" },
      h("div", null, h("b", null, "1. Lavora in una copia"), h("p", null, "Le domande di diagnosi vanno in una copia della conversazione, così il lavoro vero non si sporca.")),
      h("div", null, h("b", null, "2. Chiedi senza suggerire il colpevole"), h("p", null, "Non dire che ha sbagliato: chiedi che cosa controllerebbe.")),
      h("div", null, h("b", null, "3. Chiedi l'origine di ogni dato"), h("ul", { class: "spunte" }, ["il dato", "la frase copiata", "il confronto con la fonte"].map(t => h("li", null, t)))),
      h("div", null, h("b", null, "4. Togli il pezzo che nomina, e rifai"), h("p", null, "Più di una volta. Se la risposta non cambia, quel pezzo da solo non spiega l'errore.")),
      h("div", null, h("b", null, "5. Nelle istruzioni non scrivere un rimedio che viene solo dalla spiegazione"), h("p", null, "In mezzo c'è la prova."))));
    return F.tavola(svg, stretto, "Dopo un errore");
  }

  /* il caso, dalla seconda domanda di controllo della lezione e dalla sua risposta */
  const PASSI = [
    ["Chiedi l'origine dei dati e l'assistente risponde: «Termine di consegna: 30 giorni. Fonte: contratto, articolo 7: \"la consegna avviene entro 30 giorni\"». Apri il contratto: l'articolo 7 dice 60. Che cosa sai, a questo punto?", [
      ["Che la frase citata non è nel contratto che hai aperto tu", true, "Restano due spiegazioni: il contratto che hai aperto non è quello che ha ricevuto lui, oppure la frase l'ha riscritta."],
      ["Che l'assistente si è inventato la citazione", false, "È una delle due spiegazioni che restano. L'altra è che abbia ricevuto una versione diversa del contratto."],
      ["Che gli è arrivata una versione vecchia del contratto", false, "Può essere, ed è una delle due spiegazioni che restano. Per ora sai solo che la frase non è nel contratto che hai aperto tu."]]],
    ["Come separi le due spiegazioni?", [
      ["Gli chiedi perché ha scritto 30", false, "Avresti un'ipotesi, scritta dopo. La differenza sta in un file, e quello puoi aprirlo tu."],
      ["Gli dici che ha sbagliato, e guardi se corregge", false, "Suggerisci il colpevole, e una correzione non ti direbbe quale documento aveva davanti."],
      ["Apri il file che era allegato a quella conversazione", true, "Se lì c'è scritto 30, è un'altra versione, e il problema è quale documento gli arriva. Se c'è scritto 60, la citazione è inventata o confusa con un altro punto."]]],
    ["Nel file allegato l'articolo 7 dice 60. Hai cercato «30 giorni» nel testo: compare in un articolo sul pagamento. Che cosa provi adesso?", [
      ["Scrivi nelle istruzioni di citare con più attenzione", false, "È un rimedio che nasce da un sospetto non ancora provato. Prima si fa la prova."],
      ["Gli incolli solo l'articolo 7 e rifai la domanda", true, "Così vedi se era il resto del contratto a confonderlo."],
      ["Smetti di chiedere l'origine dei dati, visto che la risposta era falsa", false, "La domanda ha funzionato lo stesso: la risposta era falsa, e l'hai potuta controllare."]]]];

  M3.lezioni[10] = [TITOLO, MINUTI, () => {
    const v = vecchia().map(x => typeof x === "function" ? x() : x);
    return [v[0], F.rotta([["Guarda", "s32-f10-guarda"], ["Chiedi perché", "s32-f10-perche"], ["Chiedi da dove", "s32-f10-origine"], ["Porta via", "s32-f10-sintesi"], ["Mettiti alla prova", "s32-f10-verifica"]]),
      F.blocco("s32-f10-guarda", concettuale()),
      F.blocco("s32-f10-perche",
        F.scheda(1, "Ventotto errori di cui sappiamo la causa", "Dopo ogni risposta sbagliata gli abbiamo chiesto perché. Scegli un guasto, e guarda che cosa ha risposto.", ventotto(), v.slice(1, 10)),
        F.scheda(2, "Quando inventa la colpa", "Una spiegazione precisa può essere costruita attorno all'accusa. Prova il rimedio che suggerisce, su due iscritti.", calendario(), v.slice(10, 13)),
        F.scheda(3, "Quanto vale una spiegazione", "Le spiegazioni contengono informazione, e possono tacere ciò che ha contato. Tocca le quattro domande.", [nostra(), vicine()], v.slice(13, 21))),
      F.blocco("s32-f10-origine",
        F.scheda(4, "Una domanda che si può controllare", "Invece del perché, l'origine dei dati. Questa è la domanda che abbiamo fatto noi; sotto, una risposta da confrontare riga per riga.", [v[23], origini()], [v[21], v[22], ...v.slice(24, 27)]),
        F.scheda(5, "Tre domande, poi la prova", "Tocca le domande utili dopo un errore. Poi metti in ordine ciò che puoi leggere, da quello di cui fidarti di più.", [domande(v[28]), fiducia()], v.slice(27, 32))),
      F.blocco("s32-f10-sintesi", operativa()),
      F.blocco("s32-f10-verifica", F.scheda(6, "Mettiti alla prova: trenta giorni o sessanta", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "La domanda sull'origine ha funzionato anche se la risposta era falsa, perché l'ha resa controllabile.")), v[33][0], v[33][1][0])];
  }];
}

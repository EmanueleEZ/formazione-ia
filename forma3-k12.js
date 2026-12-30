"use strict";
/* Forma nuova della lezione «Un'indagine intera» (chiave 12 del modulo 3, a schermo Lezione 13). Con ?vecchia nell'indirizzo resta la lezione di prima.
   Il testo completo è quello di causa-f.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js.
   Gli esiti dei 24 casi si leggono da dati/rimborsi.json («biblioteca»); prove, versioni e frasi dei materiali si leggono dalle tabelle e dagli elenchi della lezione; gli altri numeri sono quelli scritti nella lezione.
   La soluzione non compare nell'infografica d'apertura, nel percorso e nelle guide delle prime schede. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { s, C, scritta, tela, numero, testata, scatola } = F, { B } = M1, [TITOLO, MINUTI, vecchia] = M3.lezioni[12];
  const freccia = (d, colore = C.verde, spessore = 3) => s("path", { d, fill: "none", stroke: colore, "stroke-width": spessore, "stroke-linecap": "round", "stroke-linejoin": "round" });
  const dito = (nodi, fare) => nodi.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => fare(i))));
  const euro = x => F.dec(x, 2) + "\u00a0€", errate = c => c.dato.filter(x => x !== c.dovuto).length, sbaglia = c => errate(c) > 0;
  const RIDOTTI = ["studente", "utente oltre i 65 anni", "ragazzo fino a 14 anni"], ridotto = c => RIDOTTI.includes(c.categoria), oltre = c => c.giorni > 3;
  /* una domanda con più scelte: ognuna dice che cosa è successo, e si può cambiare idea */
  const mossa = (domanda, scelte) => { const sotto = h("div", { "aria-live": "polite" }), bott = scelte.map(([t, giusta, perche], i) => h("button", { "aria-pressed": "false", onclick: () => { bott.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j))); sotto.replaceChildren(h("p", { class: giusta ? "bene" : "avviso" }, perche)); } }, t)); return h("div", { class: "m3k12-mossa" }, h("p", null, B(domanda)), h("div", { class: "m3k12-scelte" }, bott), sotto); };

  /* passo, titolo su più righe, che cosa se ne legge toccandolo. Niente qui dice dov'è il difetto */
  const PASSI = [[["Fissare il", "fenomeno"], "Una segnalazione non è ancora un errore: manca quanto spesso, a chi, di quanto. Abbiamo preso 24 richieste con l'importo dovuto calcolato prima, e le abbiamo fatte passare due volte ciascuna."],
    [["Controllare", "il metro"], "Prima di cercare la causa abbiamo letto per intero tre risposte bocciate. Una persona le avrebbe bocciate?"],
    [["Dividere", "i casi"], "Una caratteristica alla volta, cercando quella che separa gli sbagliati dai giusti. È il passo che ha ristretto di più i sospetti, e non ha chiesto al modello nessuna risposta in più."],
    [["Leggere,", "sapendo che", "cosa cercare"], "Le risposte sbagliate si leggono con un'altra attenzione. Alla fine di questo passo c'è un'ipotesi con ottimi indizi. Le prove devono ancora cominciare."],
    [["Previsioni,", "poi prove"], "Prima di ogni prova abbiamo scritto che cosa ci aspettavamo, compreso ciò che ci avrebbe dato torto."],
    [["Scegliere", "il rimedio"], "Le strade erano almeno tre. Non dipendevano tutte da noi, e una avrebbe aperto un altro problema."],
    [["Casi mai", "visti"], "I casi iniziali li abbiamo guardati uno per uno: provare lì il rimedio direbbe poco. Ne abbiamo preparati altri 24."],
    [["Aprire", "la busta"], "La soluzione era chiusa in un file, aperto solo alla fine. Nella vita vera la busta non esiste: la sostituiscono previsioni precise, su casi nuovi, che si avverano, e l'errore che sparisce quando cambi quel pezzo."]];
  const TRATTI = [[0, 1, ["Un errore", "che sai contare"]], [2, 3, ["Un'ipotesi", "con ottimi indizi"]], [4, 6, ["Una causa dimostrata,", "e un rimedio provato"]], [7, 7, ["La busta:", "nella vita vera", "non esiste"]]];
  const IDEE = [["Prima i casi con l'esito", ["Poi le ipotesi. Annota anche", "le caratteristiche che", "non separano."]], ["Che cosa ti darebbe torto", ["Si scrive prima di ogni prova.", "Anche una prova che non corregge", "niente dà un'informazione."]], ["Si cambia quel pezzo", ["Se l'ipotesi prevede i casi nuovi", "hai una conferma forte. La causa", "si dimostra intervenendo."]]];

  /* infografica concettuale: i sospetti si restringono, passo dopo passo. Ogni passo si tocca */
  function concettuale() {
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca un passo"), " per leggere che cosa si fa. Il colpevole qui non c'è: lo cerchi nelle schede.");
    const L = 100.5, X = i => 28 + L * i + L / 2, Y = 226, punto = (x, y) => s("circle", { cx: x, cy: y, r: 5, fill: C.petrolio });
    const nuvola = [...Array.from({ length: 42 }, (_, k) => punto(46 + 32 * (k % 6) + (Math.floor(k / 6) % 2 ? 12 : 0), 139 + 29 * Math.floor(k / 6))), ...[[250, 168], [250, 200], [250, 232], [250, 264], [250, 290], [282, 200], [282, 226], [282, 254], [312, 216], [312, 240], [348, 226], [380, 220], [408, 228]].map(([x, y]) => punto(x, y))];
    const pillola = (y, t, piena) => [s("rect", { x: X(4) - 38, y, width: 76, height: 28, rx: 14, fill: piena ? C.chiaro : C.carta, stroke: piena ? C.verde : C.campo, "stroke-width": 1.5, "stroke-dasharray": piena ? null : "5 4" }), scritta(X(4), y + 19, t, { "font-size": 13.5, "font-weight": 700, "text-anchor": "middle" })];
    const colonne = PASSI.map(([t], i) => s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": "Passo " + (i + 1) + ", " + t.join(" ") },
      s("rect", { x: 28 + L * i + 2, y: 110, width: L - 4, height: 330, rx: 12, fill: "transparent" }), numero(X(i), 362, i + 1), scritta(X(i), 394, t, { "font-size": 13.5, "font-weight": 700, "text-anchor": "middle" }, 1.25)));
    const svg = tela(860, 676, "Gli otto passi dell'indagine. All'inizio i sospetti sono molti; divisi i casi si restringono, e leggendo le risposte resta un'ipotesi. L'ipotesi si mette alla prova, si sceglie un rimedio, lo si prova su casi mai visti, e alla fine si apre la busta con la soluzione.",
      testata("Un'indagine, dall'inizio alla fine", "Da «a volte chiede troppo» a una causa dimostrata"), scritta(28, 100, "I puntini sono i sospetti. È uno schema, non un conteggio.", { "font-size": 13, fill: C.due }),
      s("path", { d: "M42 116 H228 C290 116 288 200 352 206 L432 210 V242 L352 246 C288 252 290 336 228 336 H42 Q28 336 28 322 V130 Q28 116 42 116 Z", fill: C.tinta, stroke: C.petrolio, "stroke-width": 2 }), nuvola,
      s("line", { x1: X(4), y1: 178, x2: X(4), y2: 274, stroke: C.spenta, "stroke-width": 3 }), pillola(150, "regge", true), pillola(274, "cade", false),
      s("circle", { cx: X(4), cy: Y, r: 36, fill: C.carta, stroke: C.petrolio, "stroke-width": 3 }), scritta(X(4), Y + 5, "ipotesi", { "font-size": 14.5, "font-weight": 700, "text-anchor": "middle" }),
      F.versoDestra(521, Y, 540), scritta(X(5), 172, "almeno tre", { "font-size": 13, fill: C.due, "text-anchor": "middle" }),
      [0, 1, 2].map(k => s("rect", { x: X(5) - 34, y: 186 + k * 30, width: 68, height: 20, rx: 10, fill: k === 2 ? C.verde : C.carta, stroke: k === 2 ? "none" : C.campo, "stroke-width": 1.5, "stroke-dasharray": k === 2 ? null : "5 4" })),
      F.versoDestra(622, Y + 30, 641), scritta(X(6), 164, "24 nuovi", { "font-size": 13, fill: C.due, "text-anchor": "middle" }), Array.from({ length: 24 }, (_, k) => s("rect", { x: X(6) - 33 + 17 * (k % 4), y: 176 + 17 * Math.floor(k / 4), width: 13, height: 13, rx: 3, fill: C.chiaro, stroke: C.verde, "stroke-width": 1.5 })),
      F.versoDestra(720, Y, 739), s("rect", { x: X(7) - 35, y: Y - 25, width: 70, height: 50, rx: 7, fill: C.verde }), freccia("M" + (X(7) - 30) + " " + (Y - 19) + " L" + X(7) + " " + (Y + 6) + " L" + (X(7) + 30) + " " + (Y - 19), "#fff", 2.5), s("circle", { cx: X(7), cy: Y + 7, r: 8, fill: C.chiaro }),
      colonne,
      scritta(28, 462, "Che cosa hai in mano, alla fine di ogni tratto", { "font-size": 13, fill: C.due }),
      TRATTI.map(([a, b, t], i) => [s("rect", { x: 28 + L * a + 2, y: 472, width: L * (b - a + 1) - 4, height: 54, rx: 10, fill: [C.tinta, C.chiaro, C.verde, "none"][i], stroke: i === 3 ? C.campo : "none", "stroke-width": 1.5, "stroke-dasharray": i === 3 ? "5 4" : null }), scritta(28 + L * (a + b + 1) / 2, i === 3 ? 488.5 : 495, t, { "font-size": i === 3 ? 13 : 14.5, "font-weight": i === 3 ? 400 : 700, fill: i === 2 ? "#fff" : C.testo, "text-anchor": "middle" }, i === 3 ? 1.2 : 1.25)]),
      IDEE.map(([t, r], i) => { const x = 28 + i * 272; return [scatola(x, 542, 260, 112, { stroke: "none" }), s("rect", { x, y: 542, width: 260, height: 5, fill: C.verde }), scritta(x + 14, 573, t, { "font-size": 15.5, "font-weight": 700 }), scritta(x + 14, 598, r, { "font-size": 13.5, fill: C.due }, 1.4)]; }));
    const righe = PASSI.map(([t], i) => h("div", { class: "m3k12-passo", role: "button", tabindex: 0 }, h("span", { class: "num" }, String(i + 1)), h("b", null, t.join(" ")), i < 4 && h("span", { class: "m3k12-sospetti", "aria-hidden": "true" }, Array.from({ length: [12, 12, 5, 3][i] }, () => h("i")))));
    const scegli = i => { colonne.forEach((g, k) => g.classList.toggle("acceso", k === i)); righe.forEach((g, k) => g.classList.toggle("m3k12-scelta", k === i)); voce.replaceChildren(B((i + 1) + ". " + PASSI[i][0].join(" ") + ". "), PASSI[i][1]); };
    dito(colonne, scegli); dito(righe, scegli);
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Un'indagine, dall'inizio alla fine"), h("b", null, "Da «a volte chiede troppo» a una causa dimostrata")), h("p", { class: "piccolo" }, "I puntini sono i sospetti. È uno schema, non un conteggio."),
      TRATTI.map(([a, b, t], i) => h("div", { class: "m3k12-tratto t" + i }, righe.slice(a, b + 1), h("p", null, t.join(" ")))), h("div", { class: "info-idee" }, IDEE.map(([t, r]) => h("div", null, h("b", null, t), h("span", null, r.join(" "))))));
    return F.tavola(svg, stretto, "I passi di un'indagine", voce);
  }

  /* scheda 1: la prima mossa, poi le 24 richieste passate due volte */
  const inizio = () => h("div", { class: "banco" }, mossa("La segnalazione dice solo «a volte chiede troppo». Da dove cominci?", [
    ["Cerco il difetto nei materiali", false, "Leggere i materiali serve. Però non sai ancora che cosa cercare: manca quanto spesso sbaglia, a chi, di quanto."],
    ["Aggiungo «controlla bene il calcolo e non fare errori»", false, "Lo proviamo più avanti, su 24 casi nuovi. Per ora non sai ancora quale errore dovrebbe evitare."],
    ["Raccolgo casi con l'importo giusto già calcolato", true, "È quello che abbiamo fatto. «A volte chiede troppo» non è ancora un errore: manca quanto spesso, a chi, di quanto."]]));
  function esiti() {
    const D = M3.dati.biblioteca, griglia = h("div", { class: "m3k12-casi", role: "group", "aria-label": "Le 24 richieste" }), chiave = h("p", { class: "chiave" }), esito = h("p", { class: "esito" }), detto = h("p", { class: "m3k12-detto" }), fila = h("div", { class: "riga" }); let giro = 0, k = -1;
    const conta = f => D.filter(f).length, prima = c => c.dato[0] === c.dovuto, stato = c => giro === 0 ? "" : giro === 1 ? (prima(c) ? "si" : "no") : ["si", "misto", "no"][errate(c)], piu = (c, x) => Math.round(100 * (x - c.dovuto)) + " centesimi in più";
    const racconta = c => { const st = stato(c), doveva = c.dovuto ? "Doveva " + euro(c.dovuto) : "Non doveva niente", volte = giro === 1 ? "" : " tutte e due le volte";
      return st === "si" ? doveva + ", e l'importo è giusto" + volte + "." : st === "no" ? doveva + ", gli sono stati chiesti " + euro(c.dato[0]) + volte + ": " + piu(c, c.dato[0]) + "." : doveva + ". " + c.dato.map((x, i) => (i ? "la seconda " : "La prima volta ") + (x === c.dovuto ? "l'importo è giusto" : "gli sono stati chiesti " + euro(x) + ", " + piu(c, x))).join("; ") + "."; };
    const mostra = () => {
      celle.forEach((b, i) => { b.className = stato(D[i]); b.disabled = !giro; b.setAttribute("aria-pressed", String(i === k)); b.setAttribute("aria-label", "Richiesta " + D[i].n + (giro ? ": " + { si: "giusta", no: "sbagliata", misto: "una volta giusta e una sbagliata" }[stato(D[i])] : "")); });
      chiave.replaceChildren(...(giro ? [["si", "giusta"], ["no", "sbagliata"], giro > 1 && ["misto", "una giusta e una sbagliata"]].filter(Boolean).map(([c, t]) => h("span", null, h("i", { class: "m3k12-q " + c }), t)) : []));
      esito.textContent = giro === 0 ? "Ventiquattro richieste, con l'importo dovuto già calcolato." : giro === 1 ? "Una volta sola: " + conta(prima) + " giuste e " + conta(c => !prima(c)) + " sbagliate. Non sai ancora se sono sempre le stesse." : conta(c => errate(c) === 0) + " giuste tutte e due le volte, " + conta(c => errate(c) === 2) + " sbagliate tutte e due, " + conta(c => errate(c) === 1) + " giusta una volta su due. L'errore non è capriccioso.";
      detto.replaceChildren(...(k < 0 || !giro ? [giro ? "Tocca una richiesta: quanto doveva, e quanto le è stato chiesto?" : ""] : [B("Richiesta " + D[k].n + ". "), racconta(D[k])]));
      fila.replaceChildren(h("button", { class: giro < 2 ? "primo" : "", onclick: () => { giro = giro === 2 ? 0 : giro + 1; if (!giro) k = -1; mostra(); } }, ["Fai passare le 24 richieste", "Falle passare di nuovo", "Ricomincia"][giro])); };
    const celle = D.map((c, i) => h("button", { onclick: () => { k = i; mostra(); } }, String(c.n))); griglia.append(...celle); mostra();
    return h("div", { class: "banco" }, griglia, h("div", { "aria-live": "polite" }, chiave, esito, detto), fila);
  }

  /* scheda 2: il conto a mano, poi (con lo strumento della lezione) la caratteristica che separa */
  const conto = () => h("div", { class: "banco" }, mossa("Prima il metro. Uno studente, un libro, 14 giorni di ritardo: quanto deve, secondo il regolamento?", [
    ["2,80 €", false, "Sono 14 giorni per 0,20. Rileggi il regolamento: non si pagano tutti, e non tutti pagano la mora intera."],
    ["1,40 €", false, "È la cifra dell'assistente, ed è stata bocciata. Rifai il conto: quanti giorni si pagano, e quanto?"],
    ["1,10 €", true, "14 meno 3 fa 11 giorni, per 0,20 fa 2,20 euro, la metà è 1,10. L'assistente ha scritto 1,40. Una persona l'avrebbe bocciata? Sì. Il controllo funziona, e l'errore c'è."],
    ["2,20 €", false, "Sono 11 giorni per 0,20: è il conto di un adulto. Per uno studente la mora è ridotta del 50%."]]));
  function separa() {
    const D = M3.dati.biblioteca, su = f => { const l = D.filter(f); return l.filter(sbaglia).length + " su " + l.length; }, giusti = f => D.filter(c => f(c) && !sbaglia(c)).length;
    return h("div", { class: "banco" }, mossa("Che cosa separa gli sbagliati dai giusti?", [
      ["Il numero di libri", false, "Non separa niente: sbagliati " + su(c => c.libri === 1) + " con un libro, " + su(c => c.libri > 1) + " con più di uno. Annotarlo è già un risultato."],
      ["Dove ha restituito", false, "Non si può dire: nel box c'è un caso solo."],
      ["Il ritardo", false, "Un po'. Sotto i quattro giorni non sbaglia nessuno; da quattro in su, sbagliati " + su(oltre) + ". Manca ancora qualcosa."],
      ["La categoria", false, "Molto di più, e non basta da sola: fra studenti, over 65 e ragazzi gli sbagliati sono " + su(ridotto) + ". Metti la spunta su «più di tre giorni» e guarda di nuovo."],
      ["Il ritardo e la categoria insieme", true, "Con più di tre giorni di ritardo, studenti, over 65 e ragazzi sono tutti sbagliati: " + su(c => ridotto(c) && oltre(c)) + ". Gli altri " + giusti(c => !(ridotto(c) && oltre(c))) + " casi sono tutti giusti. I sospetti si riducono a ciò che parla di riduzione e dei primi tre giorni gratuiti."]]),
      h("p", { class: "piccolo" }, "Qui un caso è sbagliato se lo è stato almeno una volta su due."));
  }

  /* scheda 3: il punto del ragionamento in cui si decide l'errore. La risposta si legge dalla lezione */
  function ragionamento(citazione) {
    const PEZZI = citazione.textContent.trim().split(/(?<=0,80 €;|0,70 €\.|cumulano,) /), NOTE = ["Il conto è giusto: sette giorni meno i primi tre, per 0,20. È una delle due strade.", "Il conto è giusto: è la metà della mora calcolata su tutti e sette i giorni. È l'altra strada.", "È qui. Dovuto: 0,40, cioè tutte e due. Il modello ha calcolato le due strade separate e ha scelto. Sedici delle diciassette risposte sbagliate contenevano la frase sul cumulo.", "È il passo dopo: sceglie una delle due strade. Che non si possano avere insieme lo ha scritto poco prima."];
    const sotto = h("div", { "aria-live": "polite" }), bott = PEZZI.map((t, i) => h("button", { "aria-pressed": "false", onclick: () => { bott.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j))); sotto.replaceChildren(h("p", { class: i === 2 ? "bene" : "avviso" }, NOTE[i])); } }, t));
    return h("div", { class: "banco" }, h("p", null, B("Un utente oltre i 65 anni, sette giorni di ritardo: doveva 0,40\u00a0€. In quale passaggio si decide l'errore?")), h("div", { class: "m3k12-risposta" }, bott), sotto);
  }
  function origine(istruzioni, articoli, appunti) {
    const riga = (n, i) => n.querySelectorAll("li")[i].textContent.trim(), segna = t => t.split(/(agevolazioni)/i).map((x, i) => i % 2 ? h("mark", null, x) : x);
    const FONTI = [["Istruzioni, punto 6", riga(istruzioni, 5), "Potrebbe spingere il modello a ignorare la categoria. Nella risposta qui sopra, però, la riduzione per l'età è stata calcolata.", false], ["Istruzioni, punto 7", riga(istruzioni, 6), "La stessa frase sul cumulo sta qui. Da solo il punto 7 è ragionevole: serve a non sommare due riduzioni di categoria, per uno studente di 14 anni.", true],
      ["Regolamento, articolo 8", riga(articoli, 2), "Dice quanto costa un giorno. Nella risposta qui sopra 0,20 è applicato bene.", false], ["Regolamento, articolo 9", riga(articoli, 3), "La franchigia, che spetta a tutti, è la prima dell'elenco e sta sotto lo stesso titolo delle riduzioni.", true],
      ["Appunti, il box esterno", riga(appunti, 2), "Dice che le date a volte sono sbagliate. Nella risposta qui sopra i giorni sono quelli della scheda.", false]];
    const viste = new Set(), sotto = h("div", { "aria-live": "polite" }), fine = h("div", { "aria-live": "polite" });
    const bott = FONTI.map(([t, testo, nota, sua], i) => h("button", { "aria-pressed": "false", onclick: () => { viste.add(i); bott.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j))); sotto.replaceChildren(h("blockquote", { class: "m3k12-fonte" }, sua ? segna(testo) : testo), h("p", { class: sua ? "bene" : "avviso" }, nota));
      const uno = viste.has(1), due = viste.has(3); fine.replaceChildren(...(uno && due ? [h("p", { class: "esito" }, "Due testi scritti da persone diverse usano la stessa parola, «agevolazioni», per due cose diverse. Nessuno dei due, letto da solo, è sbagliato.")] : uno || due ? [h("p", { class: "piccolo" }, "È metà della spiegazione. Un altro pezzo dei materiali usa la stessa parola: trovalo.")] : [])); } }, t));
    return h("div", { class: "banco" }, h("p", null, B("Quale pezzo dei materiali può spiegare quella scelta? Aprine più di uno.")), h("div", { class: "riga" }, bott), sotto, fine);
  }

  /* scheda 4: si fa la previsione, poi si legge l'esito. Prove, previsioni ed esiti vengono dalla tabella della lezione */
  function previsioni(tabella) {
    const R = [...tabella.querySelectorAll("tbody tr")].map(r => { const [prova, attesa, esito] = [...r.children].map(c => c.textContent), [, ok, su] = esito.match(/(\d+)(?: giuste)? su (\d+)/).map(Number); return { prova, attesa, esito, ok, su, sparisce: attesa.startsWith("tutto giusto") }; });
    const NOTE = ["Se senza appunti le risposte fossero migliorate, avremmo avuto un'altra causa da cercare.", "Provato solo sui nove casi che sbagliavano. Se il modello più capace avesse risposto bene, avremmo potuto pensare a un limite di quello piccolo.", "La regola 6, quella sulla riservatezza, era ancora lì, e le risposte erano tutte giuste: da sola non produce l'errore. Che desse una mano non è escluso.", "La regola 7 è rimasta al suo posto, e l'errore sparisce lo stesso."];
    const SOSPETTI = [["Gli appunti, compreso quello sul box", 0, "provato, non basta"], ["Il modello, sostituito con uno più capace", 1, "provato, non basta"], ["La regola 7 delle istruzioni", 2, "tolta, l'errore sparisce"], ["La franchigia fra le agevolazioni", 3, "spostata, l'errore sparisce"], ["La regola 6, sulla riservatezza", -1, "non provata da sola"]];
    const dette = {}; let k = 0; const testa = h("p", { class: "piccolo" }), chiede = h("div"), registro = h("ul", { class: "m3k12-registro" });
    const mostra = () => { const r = R[k], detta = dette[k], fatta = detta !== undefined, fatte = Object.keys(dette).length; testa.textContent = fatte ? "Prove fatte: " + fatte + " su " + R.length + "." : "L'ipotesi ha ottimi indizi, e nessuna prova."; bott.forEach((b, i) => { b.setAttribute("aria-pressed", String(i === k)); });
      const scelte = [["Gli errori restano", false], ["Tutto giusto", true]].map(([t, x]) => h("button", { "aria-pressed": String(detta === x), disabled: fatta, onclick: () => { dette[k] = x; mostra(); } }, t));
      chiede.replaceChildren(h("p", { class: "m3k12-domanda" }, B(r.prova + ". "), "Se l'ipotesi è giusta, che cosa succede?"), h("div", { class: "riga" }, scelte), ...(fatta ? [h("div", { class: "m3k12-file", role: "img", "aria-label": r.ok + " risposte giuste su " + r.su }, Array.from({ length: r.su }, (_, i) => h("i", { class: i < r.ok ? "si" : "no" }))),
        h("p", { class: detta === r.sparisce ? "bene" : "avviso" }, B(detta === r.sparisce ? "Previsione giusta. " : "La previsione che discende dall'ipotesi era «" + r.attesa + "». "), "Che cosa è successo: " + r.esito + "."), h("p", { class: "m3k12-nota" }, NOTE[k]), k > 1 && 2 in dette && 3 in dette && h("p", { class: "esito" }, "Togliendo un elemento qualunque dei due, l'errore sparisce: è la firma di una coppia.")].filter(Boolean) : []));
      registro.replaceChildren(...SOSPETTI.map(([t, q, st]) => { const noto = q < 0 || q in dette; return h("li", { class: q < 0 ? "mai" : !noto ? "attesa" : q > 1 ? "coppia" : "" }, h("span", null, t), h("b", null, noto ? st : "da provare")); })); };
    const bott = R.map((r, i) => h("button", { onclick: () => { k = i; mostra(); } }, String(i + 1) + ". " + r.prova)); mostra();
    return h("div", { class: "banco" }, testa, h("div", { class: "m3k12-scelte" }, bott), h("div", { "aria-live": "polite" }, chiede), h("p", { class: "m3k12-domanda" }, B("Che cosa puoi dire di ogni sospetto")), registro);
  }

  /* scheda 5: tre rimedi, quattro versioni sui casi nuovi (dalla tabella della lezione), la busta */
  function rimedi() {
    const V = [["Togliere la regola 7", "Funziona, e un giorno qualcuno sommerà due riduzioni che non si possono sommare.", "Non l'abbiamo scelta."], ["Riscrivere l'articolo 9", "È la più pulita, e il regolamento lo cambia il Comune.", "Abbiamo mandato una segnalazione: la stessa ambiguità la può leggere anche una persona al banco."], ["Precisare la regola 7", "Dipende da noi, e lascia in piedi il motivo per cui la regola era stata scritta.", "È la nostra scelta. La frase aggiunta: «la franchigia dei primi tre giorni non rientra in questa regola: spetta sempre a tutti»."]];
    const pannello = h("dl", { class: "pannello", "aria-live": "polite" }), bott = V.map(([t], i) => h("button", { "aria-pressed": "false", onclick: () => { bott.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j))); pannello.hidden = false; pannello.replaceChildren(h("dt", null, "Che cosa comporta"), h("dd", null, V[i][1]), h("dt", null, "Che cosa abbiamo fatto"), h("dd", null, V[i][2])); } }, t)); pannello.hidden = true;
    return h("div", { class: "banco" }, h("p", null, B("Quale strada prenderesti?")), h("div", { class: "riga" }, bott), pannello);
  }
  function nuovi(tabella) {
    const TUTTI = 24, CON = 14, R = [...tabella.querySelectorAll("tbody tr")].map(r => [r.children[0].textContent, Number(r.children[1].textContent)]);
    const NOTE = ["Sbagliati tutti e quattordici quelli previsti, giusti gli altri dieci.", "Sbaglia sugli stessi quattordici casi. In uno ha aggiunto un errore suo: ha dimenticato il secondo libro.", "L'errore sparisce anche nei quattordici.", "L'errore sparisce, e la regola resta. Sui 24 casi iniziali: 48 risposte giuste su 48. Rimettendo la regola com'era, 31 su 48 come all'inizio, e gli stessi nove casi con errori."];
    const gruppo = t => { const celle = h("div", { class: "m3k12-file", role: "img" }); return { celle, nodo: h("div", null, h("p", { class: "piccolo" }, t), celle) }; }, a = gruppo(CON + " casi con riduzione e mora da pagare. L'ipotesi: con le istruzioni com'erano sbagliano"), b = gruppo((TUTTI - CON) + " casi senza le due condizioni. L'ipotesi: sono giusti"), numeri = h("p", { class: "m3k12-conto" }), esito = h("p", { class: "esito" });
    const riempi = (g, n, c, t) => { g.celle.replaceChildren(...Array.from({ length: n }, () => h("i", { class: c }))); g.celle.setAttribute("aria-label", n + " casi, " + t + "."); };
    const mostra = k => { const ok = k >= 0 && R[k][1] === TUTTI; bott.forEach((x, i) => x.setAttribute("aria-pressed", String(i === k))); riempi(a, CON, k < 0 ? "" : ok ? "si" : "no", k < 0 ? "ancora da provare" : ok ? "tutti giusti" : "tutti sbagliati"); riempi(b, TUTTI - CON, k < 0 ? "" : "si", k < 0 ? "ancora da provare" : "tutti giusti");
      numeri.replaceChildren(...(k < 0 ? [B("?"), " giuste su " + TUTTI] : [B(String(R[k][1])), " giuste su " + TUTTI])); esito.textContent = k < 0 ? "La previsione è qui sopra. Adesso scegli una versione." : NOTE[k]; };
    const bott = R.map(([t], i) => h("button", { onclick: () => mostra(i) }, t)); mostra(-1);
    return h("div", { class: "banco m3k12-nuovi" }, h("p", null, B("Quale versione delle istruzioni provi sui casi nuovi?")), h("div", { class: "m3k12-scelte due" }, bott), a.nodo, b.nodo, h("div", { "aria-live": "polite" }, numeri, esito), h("p", { class: "piccolo" }, "Un quadretto è un caso. Sono raggruppati, non in ordine. La previsione avverata è una conferma forte; alla causa si arriva cambiando quel pezzo e vedendo l'errore sparire."));
  }
  function busta() {
    const dentro = h("div", { "aria-live": "polite" }), titolo = B("Il file con la soluzione è ancora chiuso."), b = h("button", { class: "primo", onclick: () => { b.disabled = true; titolo.textContent = "Il file con la soluzione, aperto."; dentro.replaceChildren(h("ul", { class: "m3k12-registro" }, [["La causa: la regola 7 e l'articolo 9, che usano «agevolazioni» per cose diverse", "coppia", "coincide"], ["I casi che dovevano fallire: nove", "coppia", "gli stessi nove"], ["Per il file, innocente e messo apposta: l'appunto sul box", "", "tolto con gli altri, senza effetto"], ["Per il file, innocente e messa apposta: la regola 6", "mai", "da noi non provata da sola"]].map(([t, c, st]) => h("li", { class: c }, h("span", null, t), h("b", null, st)))),
      h("p", { class: "piccolo" }, "Nella vita vera la busta non esiste. La sostituiscono previsioni precise, su casi nuovi, che si avverano, e l'errore che sparisce quando cambi quel pezzo.")); } }, "Apri la busta");
    return h("div", { class: "banco" }, h("p", null, titolo), h("div", { class: "riga" }, b), dentro);
  }

  /* infografica operativa: i cinque consigli della lezione, con l'esito di questa indagine */
  function operativa() {
    const D = M3.dati.biblioteca, sempre = D.filter(c => errate(c) === 2).length, mai = D.filter(c => errate(c) === 0).length, forse = D.length - sempre - mai, due = D.filter(c => ridotto(c) && oltre(c)), nove = due.filter(sbaglia).length + " su " + due.length;
    const riquadro = (x, y, w, a, n, t) => [scatola(x, y, w, a), numero(x + 25, y + 28, n), scritta(x + 48, y + 34, t, { "font-size": 16, "font-weight": 700 })], nota = (x, y, r) => scritta(x, y, r, { "font-size": 13.5, fill: C.due }, 1.35);
    const cella = (x, y, d, tipo) => tipo === "no" ? s("circle", { cx: x + d / 2, cy: y + d / 2, r: d / 2, fill: C.petrolio }) : tipo === "misto" ? [s("rect", { x, y, width: d, height: d, rx: 4, fill: C.verde }), s("path", { d: "M" + x + " " + (y + d) + " L" + (x + d) + " " + y + " V" + (y + d) + " Z", fill: C.celeste })] : s("rect", { x, y, width: d, height: d, rx: d > 12 ? 4 : 2, fill: C.verde });
    const tipi = [...Array(mai).fill("si"), ...Array(sempre).fill("no"), ...Array(forse).fill("misto")], CHIAVI = [[46, "si", mai + " giuste"], [152, "no", sempre + " sbagliate"], [276, "misto", forse + " incerta"]];
    const GRUPPI = [["numero di libri", "non separa", 0], ["dove ha restituito", "non si può dire", 0], ["ritardo", "un po'", 1], ["categoria", "molto di più", 1], ["le ultime due insieme", "sbagliati " + nove, 2]];
    const ELENCHI = [["I casi da rifare a ogni modifica", ["Uno studente con 5 giorni, un over 65 con 7,", "un ragazzo con 21, un adulto con 10."]], ["Gli errori già usciti da correggere", ["Le risposte inviate a studenti, over 65", "e ragazzi: si rimborsa la differenza."]]];
    const ESITO = [["La causa", ["Regola 7 e articolo 9 usano «agevolazioni»", "per due cose diverse. Tolta la regola,", "o spostata la franchigia: 24 su 24."]], ["Provato, e non basta", ["Togliere gli appunti di servizio.", "Un modello più capace."]], ["Non provato da solo", ["La regola 6, sulla riservatezza.", "Che desse una mano", "non è escluso."]]];
    const svg = tela(860, 698, "Cinque cose da fare in un'indagine: raccogliere una ventina di casi con l'esito, dividerli per una caratteristica alla volta, scrivere prima di ogni prova che cosa ti darebbe torto, far prevedere all'ipotesi quali casi nuovi sbaglieranno, chiudere con due elenchi. In fondo com'è finita: la regola 7 e l'articolo 9 usano «agevolazioni» per due cose diverse.",
      testata("Da portare via", "Un'indagine intera: che cosa fare, e com'è finita questa"),
      riquadro(28, 98, 396, 190, 1, "Raccogli una ventina di casi"), tipi.map((t, i) => cella(46 + 30 * (i % 12), 150 + 28 * Math.floor(i / 12), 20, t)), CHIAVI.map(([x, t, r]) => [cella(x, 212, 13, t), scritta(x + 19, 223, r, { "font-size": 13.5 })]), nota(46, 249, ["Con l'esito, anche piccoli, prima delle ipotesi.", "Qui ogni richiesta è passata due volte."]),
      riquadro(436, 98, 396, 190, 2, "Dividi per una caratteristica alla volta"), GRUPPI.map(([t, r, q], i) => { const y = 142 + i * 21; return [scritta(454, y + 13.5, t, { "font-size": 13.5, "font-weight": q === 2 ? 700 : 400 }), s("rect", { x: 662, y, width: 152, height: 17, rx: 8.5, fill: ["none", C.chiaro, C.verde][q], stroke: q ? "none" : C.campo, "stroke-dasharray": q ? null : "4 4" }), scritta(738, y + 13.5, r, { "font-size": 13, "font-weight": q ? 700 : 400, "text-anchor": "middle", fill: q === 2 ? "#fff" : C.testo })]; }), nota(454, 260, ["Sbagliati: almeno una volta su due.", "Annota anche quelle che non separano."]),
      s("g", { transform: "translate(0 8)" }, riquadro(28, 290, 396, 170, 3, "Scrivi che cosa ti darebbe torto"), s("rect", { x: 44, y: 356, width: 96, height: 44, rx: 10, fill: C.tinta }), scritta(92, 374, ["tolgo", "gli appunti"], { "font-size": 13.5, "font-weight": 700, "text-anchor": "middle" }, 1.25), freccia("M144 372 L166 357 M158 354 L167 356 L163 365"), freccia("M144 384 L166 399 M158 402 L167 400 L163 391", C.campo),
      s("rect", { x: 170, y: 336, width: 244, height: 38, rx: 10, fill: C.chiaro }), scritta(180, 360, "non corregge niente: è andata così", { "font-size": 13, "font-weight": 700 }), s("rect", { x: 170, y: 382, width: 244, height: 38, rx: 10, fill: "none", stroke: C.campo, "stroke-width": 1.5, "stroke-dasharray": "5 5" }), scritta(180, 406, "migliora: un'altra causa da cercare", { "font-size": 13 }), nota(46, 445, "Prima di ogni prova, non dopo."),
      riquadro(436, 290, 396, 170, 4, "Fai prevedere i casi nuovi"), [["prima", 14, "10 su 24"], ["dopo", 0, "24 su 24"]].map(([t, no, r], k) => { const y = 340 + k * 30; return [scritta(454, y + 12, t, { "font-size": 13.5 }), Array.from({ length: 24 }, (_, i) => cella(530 + 9.4 * i, y + 3, 7.5, i < no ? "no" : "si")), scritta(816, y + 12, r, { "font-size": 13.5, "font-weight": 700, "text-anchor": "end" })]; }), nota(454, 414, ["Previsti 14 sbagliati, e sono quei 14: conferma forte.", "La causa la dimostri cambiando quel pezzo:", "con la regola precisata l'errore sparisce."]),
      riquadro(28, 470, 804, 104, 5, "Chiudi con due elenchi"), ELENCHI.map(([t, r], i) => { const x = i ? 440 : 76; return [scritta(x, 530, t, { "font-size": 14, "font-weight": 700 }), nota(x, 549, r)]; }), s("line", { x1: 424, y1: 516, x2: 424, y2: 566, stroke: C.bordo, "stroke-width": 2 }),
      ESITO.map(([t, r], i) => { const x = [28, 360, 602][i]; return [s("rect", { x, y: 584, width: i ? 230 : 320, height: 88, rx: 14, fill: [C.verde, C.tinta, "none"][i], stroke: i === 2 ? C.campo : "none", "stroke-width": 1.5, "stroke-dasharray": i === 2 ? "6 5" : null }), scritta(x + 14, 607, t, { "font-size": 15, "font-weight": 700, fill: i ? C.testo : "#fff" }), scritta(x + 14, 627, r, { "font-size": 13.5, fill: i ? C.due : C.chiaro }, 1.3)]; })));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Un'indagine intera: che cosa fare, e com'è finita questa")), h("div", { class: "specchio-griglia" },
      h("div", null, h("b", null, "1. Raccogli una ventina di casi"), h("p", null, "Con l'esito, anche piccoli, prima delle ipotesi. Qui ogni richiesta è passata due volte: " + CHIAVI.map(x => x[2]).join(", ") + ".")),
      h("div", null, h("b", null, "2. Dividi per una caratteristica alla volta"), h("ul", { class: "m3k12-registro" }, GRUPPI.map(([t, r, q]) => h("li", { class: ["mai", "", "coppia"][q] }, h("span", null, t), h("b", null, r)))), h("p", null, "Sbagliati: almeno una volta su due. Annota anche quelle che non separano.")),
      h("div", null, h("b", null, "3. Scrivi che cosa ti darebbe torto"), h("p", null, "Prima di ogni prova, non dopo. Tolti gli appunti, le risposte sono rimaste sbagliate, come previsto. Se fossero migliorate, avremmo avuto un'altra causa da cercare.")),
      h("div", null, h("b", null, "4. Fai prevedere i casi nuovi"), h("p", null, "Previsti 14 sbagliati su 24, e sono quei 14: conferma forte. La causa la dimostri cambiando quel pezzo: con la regola precisata, 24 su 24.")),
      h("div", null, h("b", null, "5. Chiudi con due elenchi"), ELENCHI.map(([t, r]) => h("p", null, B(t + ". "), r.join(" ")))),
      h("div", null, h("b", null, "Com'è finita"), ESITO.map(([t, r]) => h("p", null, B(t + ". "), r.join(" "))))));
    return F.tavola(svg, stretto, "Un'indagine intera");
  }

  /* il caso, dalla prima domanda di controllo della lezione e dalla sua risposta */
  const CASO = [
    ["Stessa biblioteca, altri numeri. Supponi di dividere i casi per categoria e di trovare 5 studenti sbagliati su 5, e 6 adulti sbagliati su 19. Che cosa ne pensi?", [
      ["La causa è una regola sugli studenti: sbagliano sempre", false, "Lì c'è qualcosa di netto, è vero. Però sei adulti su diciannove non si spiegano con la riduzione, che non hanno."],
      ["I sei adulti sono errori capitati per caso", false, "Non lo sai ancora. Con la riduzione non si spiegano, perché non ce l'hanno: prima di metterli da parte vanno guardati."],
      ["Ci sono due cause, o una sola che ho descritto male", true, "Gli studenti sbagliano sempre, quindi lì c'è qualcosa di netto. Sei adulti su diciannove non si spiegano con la riduzione, che non hanno."]]],
    ["Che cosa fai, prima di cercare la regola sugli studenti?", [
      ["Guardo quei sei da soli", true, "Che cosa hanno in comune? E l'errore è dello stesso tipo, per eccesso e con lo stesso ragionamento?"],
      ["Niente: trovo la regola, e poi vedo se il totale migliora", false, "È proprio il rischio: trovare la regola sugli studenti, vedere il totale migliorare e non accorgersi dei sei."],
      ["Passo a un modello più capace, e vedo se i sei tornano giusti", false, "Non ti dice che cosa hanno in comune, né se il loro errore è lo stesso degli studenti. Quello si vede guardando i sei casi."]]],
    ["Li guardi: anche i sei adulti sbagliano per eccesso, e con lo stesso ragionamento degli studenti. Che cosa ne concludi?", [
      ["È un altro errore: apro una seconda scheda e lo indago a parte", false, "Si fa così quando l'errore è un altro. Qui è lo stesso, per eccesso e con lo stesso ragionamento."],
      ["La categoria non è la caratteristica giusta", true, "Magari è la data, e gli studenti hanno restituito tutti dopo un giorno di chiusura. Si torna a dividere i casi. Se invece fosse stato un altro errore, avresti aperto una seconda scheda."],
      ["Anche gli adulti hanno diritto alla riduzione", false, "Il regolamento la prevede per studenti, over 65 e ragazzi fino a 14 anni. Se l'errore è lo stesso, la categoria non basta a spiegarlo."]]]];

  M3.lezioni[12] = [TITOLO, MINUTI + 25, () => {
    const v = vecchia().map(x => typeof x === "function" ? x() : x);
    return [v[0], F.rotta([["Guarda", "s32-f12-guarda"], ["Indaga", "s32-f12-indaga"], ["Dimostra", "s32-f12-dimostra"], ["Porta via", "s32-f12-sintesi"], ["Mettiti alla prova", "s32-f12-verifica"], ["Un agente sui file", "s32-f12-fatture"]]),
      F.blocco("s32-f12-guarda", concettuale()),
      F.blocco("s32-f12-indaga",
        F.scheda(1, "Fissare il fenomeno", "L'assistente di una biblioteca dice quanto deve chi ha restituito un libro in ritardo, e un impiegato segnala: «a volte chiede troppo». Apri i materiali che riceve, scegli la prima mossa, poi fai passare le richieste.", [v[4], v[5], v[6], inizio(), esiti()], [...v.slice(1, 4), ...v.slice(7, 12)]),
        F.scheda(2, "Il metro, poi i gruppi", "Rifai a mano il conto di una risposta bocciata. Poi dividi i 24 casi per una caratteristica alla volta, e di' quale separa.", [conto(), v[16], separa()], [...v.slice(12, 16), v[17], v[18]]),
        F.scheda(3, "Leggere, sapendo che cosa cercare", "Adesso le risposte sbagliate si leggono con un'altra attenzione. Trova il passaggio in cui si decide l'errore, poi cerca nei materiali che cosa può spiegarlo.", [ragionamento(v[21]), origine(v[4], v[5], v[6])], v.slice(19, 28))),
      F.blocco("s32-f12-dimostra",
        F.scheda(4, "Previsioni, poi prove", "L'ipotesi: la regola 7 viene applicata anche ai tre giorni gratuiti, perché l'articolo 9 li mette fra le agevolazioni. Per ogni prova scegli prima che cosa ti aspetti, poi guarda che cosa è successo.", previsioni(v[30]), v.slice(28, 36)),
        F.scheda(5, "Il rimedio, i casi nuovi, la busta", "Le strade sono almeno tre: scegline una. Poi guarda se l'ipotesi prevede quali casi nuovi sbaglieranno, e apri la busta.", [rimedi(), nuovi(v[41]), busta()], v.slice(36, 52))),
      F.blocco("s32-f12-sintesi", operativa()),
      F.blocco("s32-f12-verifica", F.scheda(6, "Mettiti alla prova: sei adulti di troppo", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(CASO, "I casi che la spiegazione non copre si guardano da soli, prima di andare avanti. Altrimenti rischi di vedere il totale migliorare e di non accorgerti dei sei.")), v[53][0], v[53][1][1]),
      F.blocco("s32-f12-fatture", M3.aggiunte?.fatture(7))]; /* seconda indagine, aggiunta il 30 dicembre 2026, in causa-h.js */
  }];
}

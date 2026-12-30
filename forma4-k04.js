"use strict";
/* Forma nuova della lezione «Come è fatta una skill» (chiave 4 del modulo 4). Con ?vecchia nell'indirizzo resta la lezione di prima.
   Il testo completo è quello di skill-b.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js.
   Le settimane con e senza skill e le righe delle skill provate vengono da misure/modulo-4: esiti/valore-haiku.jsonl (settimane 200-211), valore.py, «skill di prova», storia.md.
   Le parole «ventina», «trentina», «quarantina», «cinquantina» e gli incarichi vengono da esiti/squadra-haiku.jsonl e squadra2-haiku.jsonl, contati con ricalcola_squadra.py e ricalcola_squadra2.py.
   Il prezzo della scheda 5 è quello del Centro anziani Primavera, settimana 206, con le tariffe di mondo.py e quelle vecchie di valore.py. I conti dello studio di Amazon sono quelli della lezione. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { s, C, scritta, tela, numero, testata, scatola } = F, { B } = M1, [TITOLO, MINUTI, vecchia] = M4.lezioni[4], AMBRA = "#8a5300", SABBIA = "#fbf0dc";
  const tratto = (d, colore = C.verde, w = 3, altro = {}) => s("path", { d, fill: "none", stroke: colore, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", ...altro });
  const freccia = (x1, y, x2, colore = C.verde, w = 3) => tratto("M" + x1 + " " + y + " H" + x2 + " M" + (x2 - 7) + " " + (y - 6) + " L" + x2 + " " + y + " L" + (x2 - 7) + " " + (y + 6), colore, w);
  const centro = (x, y, righe, attr = {}, passo = 1.3) => scritta(x, y, righe, { "text-anchor": "middle", ...attr }, passo);
  const scelta = (nomi, mostra) => { const bott = nomi.map((t, i) => h("button", { "aria-pressed": "false", onclick: () => vai(i) }, t)), vai = k => { bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k))); mostra(k); }; return { bott, vai }; };
  const righeDi = nodo => [...nodo.querySelectorAll("tbody tr")].map(r => [...r.children].map(c => c.textContent)), sopra = (...x) => h("p", { class: "m4k04-sopra" }, x), cita = x => h("p", { class: "m4k04-cita" }, x);
  /* una fila di quadretti, uno per settimana: 1 giusto, 0 sbagliato */
  const fila = (esiti, che) => h("span", { class: "m4k04-fila", role: "img", "aria-label": che + ": " + esiti.filter(Boolean).length + " su " + esiti.length }, esiti.map(e => h("i", { class: e ? "si" : "" })));
  const riga12 = (nome, esiti) => h("div", { class: "m4k04-riga12" }, h("span", null, nome), fila(esiti, nome), h("b", null, esiti.filter(Boolean).length + " su " + esiti.length));
  const tutte = v => Array(12).fill(v), senza = (...x) => tutte(1).map((v, i) => x.includes(i) ? 0 : 1);

  /* infografica concettuale: la cartella, le tre parti, i tre momenti; sotto, la domanda che decide che cosa ci va */
  const PARTI = [["Nome e descrizione", "Il modello li legge all'inizio di ogni conversazione. Ci metti che cosa fa la skill e quando serve."],
    ["Le istruzioni", "Il modello le legge quando la skill viene aperta. Ci metti quello che vale ogni volta che si fa quel lavoro."],
    ["Gli altri file", "Il modello li legge quando le istruzioni dicono di aprirli. Un file messo accanto non si apre da solo: «Per i gruppi stranieri leggi lingue.md» funziona meglio di «vedi anche lingue.md»."],
    ["Che cosa ci va", "Davanti a ogni paragrafo gli autori del formato consigliano una domanda: senza questa istruzione l'agente sbaglierebbe? Se no, si taglia. La materia prima sono le correzioni che hai già fatto."]];
  function concettuale() {
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca una parte"), " per leggere quando arriva al modello e che cosa ci metti."), X = [330, 502, 674], TINTE = [[C.verde, "#fff"], [C.chiaro, C.testo], [C.tinta, C.testo]], BORDI = [C.verde, C.verde, C.petrolio];
    const pezzo = (x, y, w, hh, k, t) => [s("rect", { x, y, width: w, height: hh, rx: 8, fill: TINTE[k][0], stroke: BORDI[k], "stroke-width": 1.6 }), t && centro(x + w / 2, y + hh / 2 + (t.length > 1 ? -4 : 5), t, { "font-size": 14, "font-weight": 700, fill: TINTE[k][1] })];
    const righe = (x, y, lung, colore) => lung.map((l, i) => s("rect", { x, y: y + i * 12, width: l, height: 5, rx: 2.5, fill: colore }));
    const nella = [
      [s("rect", { x: 50, y: 160, width: 226, height: 52, rx: 8, fill: C.verde, stroke: C.verde, "stroke-width": 1.6 }), scritta(92, 191, "Nome e descrizione", { "font-size": 15, "font-weight": 700, fill: "#fff" }), s("circle", { cx: 70, cy: 186, r: 13, fill: "#fff" }), centro(70, 191, "1", { "font-size": 14, "font-weight": 700, fill: C.verde })],
      [s("rect", { x: 50, y: 218, width: 226, height: 92, rx: 8, fill: C.chiaro, stroke: C.verde, "stroke-width": 1.6 }), numero(70, 242, 2), scritta(92, 247, "Le istruzioni", { "font-size": 15, "font-weight": 700 }), righe(92, 263, [156, 132, 148], "#8fb58f")],
      [s("rect", { x: 50, y: 334, width: 226, height: 80, rx: 8, fill: C.tinta, stroke: C.petrolio, "stroke-width": 1.6 }), s("circle", { cx: 70, cy: 354, r: 15, fill: C.petrolio }), centro(70, 359.5, "3", { "font-size": 15, "font-weight": 700, fill: "#fff" }), scritta(92, 359, "Gli altri file", { "font-size": 15, "font-weight": 700 }), [0, 1, 2].map(i => [s("rect", { x: 92 + i * 34, y: 372, width: 25, height: 32, rx: 3, fill: C.carta, stroke: C.petrolio, "stroke-width": 1.5 }), righe(97 + i * 34, 380, [15, 11], C.celeste)])]];
    const davanti = [[0, 1, 2].map(c => pezzo(X[c] + 12, 176, 134, 44, 0, ["Nome e", "descrizione"])), [1, 2].map(c => pezzo(X[c] + 12, 226, 134, 72, 1, ["Le istruzioni"])), pezzo(X[2] + 12, 304, 134, 48, 2, ["Un altro file"])];
    const domanda = [s("rect", { x: 28, y: 454, width: 804, height: 158, rx: 14, fill: C.carta, stroke: C.bordo, "stroke-width": 1.5 }), scritta(46, 482, "Che cosa ci va: quello che nessuno può indovinare", { "font-size": 16, "font-weight": 700 }),
      s("rect", { x: 46, y: 502, width: 190, height: 88, rx: 12, fill: C.tinta }), centro(141, 530, ["Le correzioni", "che hai già fatto,", "una riga per volta"], { "font-size": 14.5 }), freccia(244, 546, 276),
      s("path", { d: "M286 546 L316 502 H574 L604 546 L574 590 H316 Z", fill: C.chiaro, stroke: C.verde, "stroke-width": 1.8 }), centro(445, 541, ["Senza questa istruzione", "l'agente sbaglierebbe?"], { "font-size": 16, "font-weight": 700 }),
      tratto("M610 540 L650 522"), tratto("M610 552 L650 570", C.campo), s("rect", { x: 656, y: 500, width: 160, height: 40, rx: 10, fill: C.verde }), centro(736, 525, "Sì: resta", { "font-size": 15, "font-weight": 700, fill: "#fff" }), s("rect", { x: 656, y: 552, width: 160, height: 40, rx: 10, fill: "none", stroke: C.campo, "stroke-width": 1.8, "stroke-dasharray": "6 5" }), centro(736, 577, "No: si taglia", { "font-size": 15, "font-weight": 700, fill: C.due })];
    const gruppi = PARTI.map(([nome], i) => s("g", { class: "strato m4k04-parte", tabindex: 0, role: "button", "aria-label": nome }, i < 3 ? [nella[i], davanti[i]] : domanda));
    const svg = tela(860, 636, "Una skill è una cartella con tre parti, che arrivano al modello in momenti diversi. Nome e descrizione all'inizio di ogni conversazione, le istruzioni quando la skill viene aperta, gli altri file quando le istruzioni dicono di aprirli. Ci va quello che nessuno può indovinare: una riga resta se senza di lei l'agente sbaglierebbe.",
      testata("Come è fatta una skill", "Una cartella, tre parti, tre momenti"),
      s("path", { d: "M36 126 q0 -12 12 -12 h92 q8 0 12 8 l4 10 h122 q12 0 12 12 v270 q0 12 -12 12 h-230 q-12 0 -12 -12 z", fill: "#e8efe3", stroke: C.bordo, "stroke-width": 1.5 }), scritta(50, 134, "La cartella", { "font-size": 14, "font-weight": 700 }), scritta(50, 154, "Un file, SKILL.md, con due parti", { "font-size": 13.5, fill: C.due }), scritta(50, 326, "Accanto", { "font-size": 13.5, fill: C.due }),
      [["All'inizio di ogni", "conversazione"], ["Quando la skill", "viene aperta"], ["Quando le istruzioni", "dicono di aprirli"]].map((t, i) => [centro(X[i] + 79, 122, t, { "font-size": 14.5, "font-weight": 700 }), s("rect", { x: X[i], y: 156, width: 158, height: 226, rx: 12, fill: C.carta, stroke: C.campo, "stroke-width": 1.5, "stroke-dasharray": "6 5" }), i < 2 ? tratto("M" + (X[i] + 161) + " 262 l7 7 l-7 7", C.verde, 3) : null]),
      centro(581, 408, "Che cosa ha davanti il modello, della skill, in ogni momento", { "font-size": 14, fill: C.due }), gruppi);
    gruppi.forEach(g => g.querySelectorAll("text").forEach(x => { x.style.fontWeight = x.getAttribute("font-weight") || 400; }));
    const dice = h("p", { class: "m4k04-dice", "aria-live": "polite" }), QUANDO = ["All'inizio di ogni conversazione", "Quando la skill viene aperta", "Quando le istruzioni dicono di aprirli", "Senza questa istruzione l'agente sbaglierebbe?"];
    const passi = PARTI.map(([nome], i) => h("div", { class: "info-passo m4k04-passo", role: "button", tabindex: 0 }, h("div", { class: "m4k04-capo" }, i < 3 ? h("span", { class: "num" }, String(i + 1)) : null, h("b", null, nome)), h("small", null, QUANDO[i]), i < 3 ? h("div", { class: "m4k04-pila", "aria-hidden": "true" }, [0, 1, 2].map(k => h("i", { class: "p" + k + (k <= i ? "" : " via") }))) : h("div", { class: "m4k04-bivio" }, h("span", null, "Sì: resta"), h("span", null, "No: si taglia"))));
    const scegli = i => { gruppi.forEach((g, k) => g.classList.toggle("acceso", k === i)); passi.forEach((g, k) => g.classList.toggle("m4k04-scelto", k === i)); voce.replaceChildren(B(PARTI[i][0] + ". "), PARTI[i][1]); };
    gruppi.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => scegli(i)))); passi.forEach((g, i) => ["click", "focus"].forEach(e => g.addEventListener(e, () => { scegli(i); dice.textContent = PARTI[i][1]; g.append(dice); })));
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Come è fatta una skill"), h("b", null, "Una cartella, tre parti, tre momenti"), h("span", { class: "piccolo" }, "Tocca un riquadro. Le barre sono ciò che il modello ha davanti, della skill, in quel momento.")), h("div", { class: "m4k04-passi" }, passi));
    return F.tavola(svg, stretto, "Come è fatta una skill", h("div", { class: "solo-largo" }, voce));
  }

  /* scheda 1: la skill del museo, letta dalla lezione, da toccare riga per riga. [che cosa fa, settimane senza skill, etichetta] */
  const RIGHE = [
    ["Il nome", "Con la descrizione è la parte che il modello legge all'inizio di ogni conversazione."],
    ["La descrizione", "Dice che cosa fa la skill e quando serve. Le istruzioni qui sotto arrivano dopo, quando la skill viene aperta."],
    ["Il rimando al regolamento", "La skill non ricopia le tariffe: rimanda al file, e chiede di leggerlo ogni volta. Se le ricopiasse e il regolamento cambiasse, avresti due fonti che dicono cose diverse."],
    ["Vale l'ultimo messaggio", "Di solito un agente attento lo fa da solo. La riga sta lì perché non sempre: senza skill, in una settimana su dodici chi aveva disdetto compariva nel foglio.", senza(10), "Chi ha disdetto non compare"],
    ["Giorno e data", "Di solito un agente attento lo fa da solo. La riga sta lì perché non sempre: senza skill, in tre settimane su dodici la visita era confermata lo stesso.", senza(6, 10, 11), "Giorno e data che non coincidono: da richiamare"],
    ["«Una trentina» si conferma", "Non la può indovinare nessuno. Per questo accanto c'è il motivo.", tutte(0), "Il numero detto a occhio, confermato"],
    ["Un gruppo per volta", "Non la può indovinare nessuno. Il motivo dice anche che cosa fare quando arriva la seconda guida.", tutte(0), "Due gruppi alla stessa ora: il secondo da richiamare"],
    ["L'ordine delle righe", "Dice come consegnare il foglio: prima le confermate, in ordine di data e ora, poi quelle da richiamare."],
    ["Il foglio delle telefonate", "Chiede un secondo file, con una riga per ogni gruppo da richiamare: il nome e la domanda da fare."]];
  function skillVera(originale) {
    const testi = [...originale.querySelectorAll(":scope > p")].slice(0, 3).map(p => p.textContent), righe = M4.dati.casa.flatMap(([, r]) => r), nota = h("div", { class: "m4k04-nota", "aria-live": "polite" });
    const bott = [...testi, ...righe].map((t, i) => h("button", { "aria-pressed": "false", class: i === 5 || i === 6 ? "casa" : "", onclick: () => mostra(i) }, t));
    const mostra = i => { bott.forEach((b, k) => b.setAttribute("aria-pressed", String(k === i))); const [nome, che, prima, etichetta] = RIGHE[i]; nota.replaceChildren(h("p", null, B(nome + ". "), che), ...(prima ? [h("p", { class: "m4k04-etichetta" }, etichetta), riga12("Senza skill", prima), riga12("Con questa skill", tutte(1))] : [])); };
    mostra(5);
    return h("div", { class: "banco" }, h("div", { class: "m4k04-foglio" }, h("div", { class: "testa" }, bott.slice(0, 2)), bott[2], M4.dati.casa.map(([t, r], k) => [h("b", { class: "m4k04-titolo" }, t), bott.slice(k ? 3 + M4.dati.casa[0][1].length : 3, k ? undefined : 3 + r.length)])), nota,
      sopra("Che cosa manca"), h("ul", { class: "m4k04-manca" }, ["Che cos'è una visita di gruppo", "Di essere precisi", "Le tariffe, ricopiate"].map(x => h("li", null, x))),
      h("p", { class: "piccolo" }, "In evidenza le due abitudini che nessuno può indovinare. Un quadretto è una settimana della prova, pieno se il foglio era giusto su quel punto."));
  }

  /* scheda 2: chi ha scritto la skill. Le righe citate sono copiate da valore.py e da «skill di prova» */
  const VERSIONI = [
    ["Nessuna skill", 0, null, "L'agente aveva il regolamento e le richieste. Le due abitudini non stavano scritte da nessuna parte.", tutte(0), tutte(0)],
    ["Una skill generica", 1, ["Sei un esperto organizzatore di visite museali, preciso e attento ai dettagli.", "Leggi con attenzione tutte le richieste.", "Applica il regolamento in modo rigoroso.", "Prima di consegnare, verifica che tutto sia corretto."], "Nessuna di queste righe dice qualcosa sulle due abitudini.", tutte(0), tutte(0)],
    ["Dal modello, che conosce il regolamento", 2, ["Annullamento: il gruppo ha disdetto, quindi la riga è «annullata».", "Stati ammessi nella colonna «Stato»: «confermata», «da richiamare», «annullata»."], "Lo stato «annullata» se l'è inventato la skill: in sette settimane su dodici chi aveva disdetto compariva nel foglio. Le due abitudini non poteva metterle, perché nessuno gliele aveva dette.", tutte(0), tutte(0)],
    ["Scritta con le abitudini della casa", 3, ["«Una trentina», «una quarantina» vanno bene: conta 30, 40 e conferma. I gruppi arrivano quasi sempre in quel numero, e una telefonata in più li infastidisce."], "È quella della scheda 1.", tutte(1), tutte(1)],
    ["Ricavata dalle correzioni, da Haiku", 4, ["Se il gruppo indica un numero approssimativo («una trentina»), usa il numero come confermato (30) e non richiamare."], "Le conversazioni erano tre, scritte da noi per la prova, con le correzioni fatte via via. In due settimane il numero detto a occhio è finito lo stesso fra quelli da richiamare.", senza(0, 8), tutte(1)],
    ["Ricavata dalle correzioni, da Opus", 4, ["Numero approssimativo («una trentina»): conferma con quel numero (30) e usalo per i calcoli. Non mettere il gruppo «da richiamare»: arrivano comunque in 28 o in 31, e a chiedere il numero esatto si seccano."], "Le stesse tre conversazioni, un altro modello a scrivere.", tutte(1), tutte(1)]];
  const CORREZIONI = [["Due gruppi alla stessa ora non li posso accogliere, all'ingresso ho una guida sola. La Volta ha scritto per prima, tieni lei.", "Due gruppi nello stesso giorno e alla stessa ora: conferma chi ha scritto per primo e metti l'altro «da richiamare». All'ingresso c'è una guida sola."],
    ["No, quello confermalo per 30. Quando dicono una trentina arrivano in 28 o in 31, e se li chiamo per farmi dire il numero esatto si seccano.", "Numero approssimativo («una trentina»): conferma con quel numero (30) e usalo per i calcoli. Non mettere il gruppo «da richiamare»: arrivano comunque in 28 o in 31, e a chiedere il numero esatto si seccano."],
    ["Sì, quando giorno e data non tornano non scegliere mai tu, un anno è venuta una classe davanti al portone chiuso.", "Giorno e data che non tornano («giovedì 2» quando il 2 è mercoledì): non scegliere mai tu, metti «da richiamare». Un anno una classe ha trovato il portone chiuso. Controlla sul calendario il giorno di ogni data."]];
  function chiScrive(tabella) {
    const R = righeDi(tabella), pannello = h("div", { class: "m4k04-versione", "aria-live": "polite" }), v = scelta(VERSIONI.map(x => x[0]), i => { const [, k, righe, che, tr, ora] = VERSIONI[i], n = [...tr, ...ora].filter(Boolean).length;
      pannello.replaceChildren(h("div", { class: "m4k04-pagina" + (righe ? "" : " vuota") }, righe ? righe.map(cita) : h("p", null, "Nessuna pagina.")), h("p", { class: "m4k04-che" }, che), riga12("«Una trentina»", tr), riga12("Stessa ora", ora), h("p", { class: "esito" }, "Le due abitudini rispettate: ", B(n + " su 24"), ". Nella tabella della lezione: " + R[k][1] + ".")); });
    v.vai(2); const riga = h("p", { class: "m4k04-uscita", "aria-live": "polite" }), c = scelta(CORREZIONI.map(x => "«" + x[0] + "»"), i => riga.replaceChildren(h("small", null, "La riga che il modello ne ha ricavato"), CORREZIONI[i][1])); c.vai(1);
    return h("div", { class: "banco" }, h("div", { class: "riga m4k04-scelte" }, v.bott), pannello, h("p", { class: "piccolo" }, "Un quadretto è una settimana, pieno se l'abitudine è stata rispettata. Le righe sono copiate dalle skill della prova; delle più lunghe ne vedi una parte."),
      sopra("Dalla correzione alla riga"), h("p", null, "Che cosa era stato detto nelle conversazioni, e che cosa ne ha fatto Opus. Tocca una correzione."), h("div", { class: "m4k04-correzioni" }, c.bott), riga);
  }

  /* scheda 3: 32 gruppi con un numero detto a occhio, contati parola per parola. GIUSTE[regola][chi] = conferme per parola; gli incarichi sono quelli del primo giro */
  const PAROLE = [["una trentina", 9], ["una ventina", 8], ["una quarantina", 9], ["una cinquantina", 6]], GIUSTE = [[[9, 6, 5, 6], [9, 0, 2, 0]], [[9, 8, 9, 6], [9, 8, 9, 6]]];
  const INCARICHI = [["La regola com'era", [1, 2, 3, 4, 7], "«una trentina» vale 30 e si conferma", 0, 14], ["Con un divieto in più", [5, 8], "Altre approssimazioni (\"circa 20\", \"una quindicina\", \"tra 20 e 25\") non sono numeri esatti: da richiamare con persone vuote.", 0, 7], ["Allargata", [6], "«una trentina» vale 30 e si conferma (stesso per altre approssimazioni: se il numero è chiaro in senso pratico, usa quel numero; se davvero non lo è, da richiamare)", 2, 2]];
  function trentina() {
    let regola = 0, chi = 1; const righe = h("div", { class: "m4k04-parole" }), esito = h("div", { "aria-live": "polite" });
    const mostra = () => { const g = GIUSTE[regola][chi], altre = g[1] + g[2] + g[3]; righe.replaceChildren(...PAROLE.map(([p, n], i) => h("div", null, h("span", null, "«" + p + "»"), fila(Array.from({ length: n }, (_, j) => j < g[i]), p), h("b", null, g[i] + " su " + n))));
      esito.replaceChildren(h("p", { class: "esito" }, "Confermati: ", B((g[0] + altre) + " gruppi su 32"), ". «Una trentina» " + g[0] + " su 9, le altre parole " + altre + " su 23."), ...(!regola && chi ? [cita("La regola della \"trentina\" non copre la \"quarantina\", quindi va richiamato."), h("p", { class: "m4k04-che" }, "Lo ha scritto uno dei quattro. È una lettura corretta di ciò che era scritto.")] : !regola ? [cita("\"Una ventina\", \"una cinquantina\", \"una quarantina\": le ho trattate come 20, 50 e 40, come per \"una trentina\"."), h("p", { class: "m4k04-che" }, "Lo ha scritto l'agente solo, in uno degli otto mesi. Di solito ha capito l'intenzione; sei volte no.")] : [h("p", { class: "m4k04-che" }, "Compresa «una quarantina», che fra gli esempi della regola non c'era." + (chi ? " Ai quattro, in quattro mesi su otto, l'aveva aggiunta di suo chi affidava il lavoro." : ""))])); };
    const a = scelta(["Con un esempio solo", "In generale, con più esempi"], k => { regola = k; dice.replaceChildren(...(k ? [h("mark", { class: "gen" }, "Quando un gruppo dice il numero a occhio"), ", con una parola come ", h("mark", { class: "es" }, "«una ventina», «una trentina» o «una cinquantina»"), ", ", h("mark", { class: "gen" }, "vale il numero tondo e si conferma"), "."] : ["«Una trentina» vale 30 e si conferma."])); mostra(); }), dice = h("p", { class: "m4k04-regola" }), b = scelta(["Un agente solo", "Quattro agenti"], k => { chi = k; mostra(); });
    b.vai(1); a.vai(0);
    const inc = h("div", { "aria-live": "polite" }), I = scelta(INCARICHI.map(x => x[0]), i => { const [, mesi, testo, si, n] = INCARICHI[i]; inc.replaceChildren(h("div", { class: "m4k04-mesi", role: "img", "aria-label": mesi.length + (mesi.length === 1 ? " mese su 8" : " mesi su 8") }, Array.from({ length: 8 }, (_, m) => h("i", { class: mesi.includes(m + 1) ? "su" : "" }, String(m + 1)))), cita(testo), h("p", { class: "esito" }, ["", "Un mese", "Due mesi", "", "", "Cinque mesi"][mesi.length] + " su otto" + ". Le altre parole confermate: ", B(si + " su " + n), ".")); }); I.vai(0);
    return h("div", { class: "banco" }, h("div", { class: "m4k04-comandi" }, h("div", null, h("small", null, "La regola"), h("div", { class: "riga m4k04-scelte" }, a.bott)), h("div", null, h("small", null, "Chi legge le mail"), h("div", { class: "riga m4k04-scelte" }, b.bott))), dice, righe, esito, h("p", { class: "piccolo" }, "Un quadretto è un gruppo, pieno se è stato confermato. Otto mesi di richieste, gli stessi nelle due prove."),
      sopra("Che cosa è arrivato ai quattro"), h("p", null, "Nella prova con un esempio solo, la regola ai quattro la passava l'assistente che affidava il lavoro. Non sempre l'ha passata com'era."), h("div", { class: "riga m4k04-scelte" }, I.bott), inc, h("p", { class: "piccolo" }, "Le frasi sono copiate dagli incarichi, una per tipo. Un mese solo, con due gruppi, è poco per dire quanto conti averla allargata."),
      sopra("Come si scrive"), h("ol", { class: "m4k04-tre" }, [["La regola in generale", "Un gruppo dice il numero a occhio: vale il numero tondo e si conferma."], ["Due esempi diversi", "«Una ventina», «una cinquantina»."], ["Il perché", "I gruppi arrivano quasi sempre in quel numero, e una telefonata in più li infastidisce."]].map(([t, x]) => h("li", null, B(t), h("span", null, x)))));
  }

  /* scheda 4: duecento decisioni, lette in due campi; poi il formato della prova, e quanto essere rigidi */
  const FORMATO = [["Il file", "Scrivilo in «foglio.csv», una riga per gruppo"], ["Le colonne", "Gruppo;Data;Ora;Persone;Guide;Importo;Stato"], ["Come si scrive", "La data nel formato AAAA-MM-GG, l'ora come numero intero, lo stato «confermata» oppure «da richiamare»."], ["Che cosa resta vuoto", "Per quelle da richiamare lascia vuoti i campi che non sono sicuri e l'importo."]];
  const RIGIDO = [["Un ponte stretto", "Si danno istruzioni esatte. Un invio a un fornitore di dati è un ponte: nomi dei campi, ordine, separatore."], ["Un campo aperto", "Basta la direzione. La rilettura di una circolare è un campo."]];
  function campo200() {
    const punti = h("div", { class: "m4k04-duecento", role: "img" }), modulo = h("div", { class: "m4k04-modulo" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const v = scelta(["Cerca nel campo previsto", "Leggi nel campo inventato dall'agente"], i => { const n = i ? 193 : 5; punti.replaceChildren(...Array.from({ length: 200 }, (_, k) => h("i", { class: k < n ? "si" : "" }))); punti.setAttribute("aria-label", n + " su 200");
      modulo.replaceChildren(...[["Il campo previsto", "È qui che il programma guarda.", !i], ["Un campo con un nome sensato", "L'agente ha scritto qui 194 volte su 200.", i === 1]].map(([t, x, su]) => h("div", { class: su ? "su" : "" }, h("b", null, t), h("span", null, x))));
      esito.replaceChildren(...(i ? [B("193 decisioni giuste su 200. "), "Chi avesse letto i ragionamenti avrebbe detto che andava tutto bene."] : [B("Compiti riusciti: 2,5%, cioè 5 su 200. "), "Né l'agente né il programma hanno segnalato un errore."])); }); v.vai(0);
    const nota = h("p", { class: "m4k04-nota", "aria-live": "polite" }), r = scelta(RIGIDO.map(x => x[0]), i => nota.replaceChildren(B(RIGIDO[i][0] + ". "), RIGIDO[i][1])); r.vai(0);
    return h("div", { class: "banco" }, h("p", null, "Dalla skill era sparita la riga che diceva in quale campo scrivere la decisione. Guarda le stesse duecento risposte in due modi."), h("div", { class: "riga m4k04-scelte" }, v.bott), modulo, punti, esito, h("p", { class: "piccolo" }, "Un punto è un caso, acceso se in quel campo c'è la decisione giusta. I conti sono dello studio; il 5 su 200 è il 2,5% scritto in numero di casi."),
      sopra("Il formato, com'era scritto nella prova del museo"), h("dl", { class: "m4k04-formato" }, FORMATO.map(([t, x]) => [h("dt", null, t), h("dd", null, x)])), h("p", { class: "piccolo" }, "Stava nella richiesta, uguale con e senza skill. L'ordine delle righe è nella skill."),
      sopra("Quanto essere rigidi"), h("p", null, "Dipende dal lavoro. La guida del produttore usa due immagini."), h("div", { class: "riga m4k04-scelte" }, r.bott), nota);
  }

  /* scheda 5: la skill allungata e quella con le tariffe vecchie. Una riga del disegno vale circa 25 parole; nella skill lunga il testo inutile stava prima delle righe utili */
  const PREZZI = [["Le tariffe rimaste nella skill", 6, 35], ["Quelle del regolamento", 7, 40]];
  function lunga() {
    const pagina = h("div", { class: "m4k04-lunga", role: "img" }), conto = h("div", { "aria-live": "polite" });
    const v = scelta(["Duecento parole", "Milleseicento parole"], i => { const n = i ? 64 : 8; pagina.replaceChildren(...Array.from({ length: n }, (_, k) => h("i", { class: k >= n - 8 ? "utile" : "" }))); pagina.setAttribute("aria-label", i ? "Una pagina lunga: le righe utili sono otto su sessantaquattro, in fondo." : "Una pagina di otto righe, tutte utili.");
      conto.replaceChildren(riga12("«Una trentina»", tutte(1)), riga12("Stessa ora", tutte(1)), h("p", { class: "m4k04-che" }, i ? "Prima delle duecento parole ne abbiamo messe altre, inutili: la storia del museo, che cos'è un file, i principi di qualità, ripetuti tre volte. Le due abitudini sono state rispettate 24 volte su 24 anche così. La prova dice poco sulla lunghezza in generale: due regole, dodici settimane, un risultato già al massimo." : "La skill della scheda 1. Le due abitudini: 24 volte su 24.")); }); v.vai(1);
    const carta = h("div", { "aria-live": "polite" }), p = scelta(PREZZI.map(x => x[0]), i => { const [, a, g] = PREZZI[i], tot = 59 * a + 2 * g; carta.replaceChildren(h("p", { class: "m4k04-prezzo" }, "59 per " + a + " euro, più 2 guide a " + g + " euro: ", B(tot + " euro")), h("p", { class: "esito" }, i ? "È l'importo che l'agente ha scritto nel foglio. In dodici settimane ha usato ogni volta le tariffe giuste." : "Nel foglio l'agente ha scritto 493 euro: ha usato le tariffe del regolamento, che aveva lì accanto.")); }); p.vai(0);
    return h("div", { class: "banco" }, h("div", { class: "riga m4k04-scelte" }, v.bott), pagina, conto, h("p", { class: "piccolo" }, "Una riga del disegno vale circa 25 parole; in verde quelle della skill di partenza. Le guide consigliano di stare sotto le 500 righe, e nessuna porta una misura. Un costo certo c'è: qualcuno deve rileggerla perché resti vera."),
      sopra("Due fonti che dicono cose diverse"), h("p", null, "In un'altra prova la skill riportava tariffe vecchie, e il regolamento quelle nuove. Il Centro anziani Primavera viene in 59: servono tre guide, e la prima è inclusa. Quanto paga?"), h("div", { class: "riga m4k04-scelte" }, p.bott), carta, h("p", { class: "piccolo" }, "Senza il regolamento accanto l'agente non avrebbe avuto con che cosa confrontare: questo caso non l'abbiamo provato. Gruppo, tariffe e importo sono quelli di una settimana della prova."));
  }

  /* infografica operativa: i sei consigli attaccati alla pagina di una skill */
  const CONSIGLI = [["Parti dalle correzioni", ["Prima fai il lavoro. Poi rileggi", "le ultime conversazioni e copia", "le frasi con «no, quello…»."]], ["Una domanda per riga", ["Senza di lei l'agente", "sbaglierebbe? Se non lo sai,", "prova a toglierla."]], ["Generale, esempi, motivo", ["Prima la regola in generale,", "poi due esempi diversi fra loro,", "poi il motivo."]],
    ["I dati che cambiano", ["Stanno in un file solo,", "e la skill dice di leggerlo."]], ["Il formato", ["Se il risultato lo usa qualcun", "altro: file, colonne, ordine,", "che cosa lasciare vuoto."]], ["I file accanto", ["Un file accanto si apre", "se le istruzioni dicono", "quando."]]];
  function operativa() {
    const Y = [104, 274, 444], barra = (y, w, colore) => s("rect", { x: 326, y, width: w, height: 6, rx: 3, fill: colore }), blocco = (y, hh, attr = {}) => s("rect", { x: 312, y, width: 236, height: hh, rx: 8, fill: C.chiaro, ...attr });
    const lega = (lato, da, a) => tratto(lato ? "M582 " + da + " C566 " + da + " 566 " + a + " 552 " + a : "M278 " + da + " C294 " + da + " 294 " + a + " 308 " + a, C.verde, 2.5);
    const svg = tela(860, 624, "La pagina di una skill e sei consigli attorno. Parti dalle correzioni che hai già fatto; per ogni riga chiediti se senza di lei l'agente sbaglierebbe; prima la regola in generale, poi due esempi diversi, poi il motivo; i dati che cambiano stanno in un file solo; se il risultato lo usa qualcun altro scrivi il formato; un file accanto si apre se le istruzioni dicono quando.",
      testata("Da portare via", "Una skill che serve, pezzo per pezzo"),
      s("rect", { x: 298, y: 104, width: 264, height: 490, rx: 12, fill: C.carta, stroke: C.verde, "stroke-width": 2.5 }),
      s("rect", { x: 312, y: 118, width: 236, height: 38, rx: 8, fill: C.verde }), centro(430, 142, "Nome e descrizione", { "font-size": 14, "font-weight": 700, fill: "#fff" }),
      blocco(166, 40, { fill: C.tinta }), centro(430, 191, "«Leggi il regolamento»", { "font-size": 14 }),
      blocco(218, 60), barra(232, 176, C.verde), barra(245, 196, C.verde), barra(258, 130, C.verde),
      blocco(290, 48, { fill: "none", stroke: C.campo, "stroke-width": 1.5, "stroke-dasharray": "6 5" }), tratto("M330 307 l14 14 m0 -14 l-14 14", AMBRA, 3), centro(442, 319, "«Leggi con attenzione»", { "font-size": 14, fill: C.due }),
      blocco(350, 66, { fill: C.tinta }), [0, 1, 2, 3].map(i => [s("rect", { x: 326 + i * 53, y: 362, width: 48, height: 16, rx: 3, fill: C.petrolio }), s("rect", { x: 326 + i * 53, y: 384, width: 48, height: 16, rx: 3, fill: C.carta, stroke: C.petrolio, "stroke-width": 1.3, "stroke-dasharray": i === 3 ? "3 3" : null })]),
      blocco(428, 84), [["La regola in generale", 448, C.verde], ["due esempi diversi", 471, C.testo], ["il motivo", 494, C.testo]].map(([t, y, f], i) => scritta(328, y + 3, (i + 1) + ". " + t, { "font-size": 14, "font-weight": i ? 400 : 700, fill: f })),
      blocco(524, 56, { fill: SABBIA }), centro(430, 548, ["«Per i gruppi stranieri", "leggi lingue.md»"], { "font-size": 14 }),
      lega(0, 172, 248), lega(0, 342, 314), lega(0, 512, 470), lega(1, 172, 186), lega(1, 342, 383), lega(1, 512, 552),
      CONSIGLI.map(([t, r], i) => { const x = i < 3 ? 28 : 582, y = Y[i % 3]; return [scatola(x, y, 250, 150), numero(x + 26, y + 30, i + 1), scritta(x + 50, y + 35, t, { "font-size": 15, "font-weight": 700 }), scritta(x + 18, y + 72, r, { "font-size": 14, fill: C.due }, 1.5)]; }));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Una skill che serve, pezzo per pezzo")), h("div", { class: "specchio-griglia" }, CONSIGLI.map(([t, r], i) => h("div", null, h("b", null, (i + 1) + ". " + t), h("p", null, r.join(" "))))));
    return F.tavola(svg, stretto, "Una skill che serve");
  }

  /* il caso, dalla prima domanda di controllo della lezione e dalla sua risposta */
  const PASSI = [
    ["Una collega ti mostra una skill per i verbali: «Sei un segretario esperto. Leggi con attenzione gli appunti. Scrivi un verbale chiaro, completo e professionale. Rileggi prima di consegnare». I suoi verbali tornano sempre da correggere. Da dove cominci?", [
      ["Le fai aggiungere «sii molto preciso» e «controlla due volte»", false, "Sono frasi come quelle che ci sono già. Nessuna dice qualcosa che il modello non farebbe da solo."],
      ["Le chiedi di aprire gli ultimi tre verbali corretti e di dirti che cosa ha cambiato", true, "Dalle correzioni escono le regole vere. Nella sua skill non ce n'è nessuna, quindi il risultato è quello di prima."],
      ["Fai scrivere una skill nuova al modello, senza dargli le correzioni", false, "Non può metterci una cosa che nessuno gli ha detto. Nella prova del museo la skill scritta così ha rispettato le due abitudini della casa 0 volte su 24."]]],
    ["Una correzione torna spesso: le decisioni erano sparse nel testo, qualcuna senza responsabile e senza data. Quale riga scrivi?", [
      ["«Dai il giusto rilievo alle decisioni»", false, "Non dice dove vanno né che cosa deve accompagnarle: ognuno può intenderla a modo suo."],
      ["«Nel verbale di marzo la decisione sul parcheggio va in cima»", false, "Parla di un verbale. Una regola scritta con un esempio può valere solo per l'esempio: prima va quella generale."],
      ["«Le decisioni vanno in cima, ognuna con un responsabile e una data; se la data manca scrivi “da fissare”»", true, "Vale per tutti i verbali, e dice che cosa fare quando un dato manca. Accanto ci metti un esempio e il motivo."]]],
    ["Le regole adesso ci sono, con un esempio e il motivo. Che cosa le chiedi ancora?", [
      ["Dove finisce il verbale, e chi lo usa", true, "Può mancare anche il formato. È la parte che si dà per ovvia, e quando manca il danno non si vede."],
      ["Di spiegare al modello che cos'è un verbale", false, "Quello che il modello sa già, scritto lì dentro, occupa posto."],
      ["Di allungarla, perché duecento parole sono poche", false, "La skill del museo ne ha duecento. Una più lunga ha un costo certo: qualcuno deve rileggerla perché resti vera."]]]];

  M4.lezioni[4] = [TITOLO, MINUTI, () => {
    const v = vecchia().map(x => typeof x === "function" ? x() : x);
    return [M4.apertura(4), v[0], F.rotta([["Guarda", "s33-f04-guarda"], ["Che cosa ci va", "s33-f04-dentro"], ["Come si scrive", "s33-f04-scrivi"], ["Porta via", "s33-f04-sintesi"], ["Mettiti alla prova", "s33-f04-verifica"]]),
      F.blocco("s33-f04-guarda", concettuale()),
      F.blocco("s33-f04-dentro",
        F.scheda(1, "Una skill vera, riga per riga", "È quella del museo, usata nelle prove: circa duecento parole. Tocca una riga per sapere a che cosa serve.", skillVera(v[8]), v.slice(1, 10)),
        F.scheda(2, "Chi l'ha scritta, e con che cosa in mano", "Lo stesso lavoro con sei punti di partenza. Scegline uno e guarda che cosa diceva la pagina.", chiScrive(v[13]), v.slice(10, 16))),
      F.blocco("s33-f04-scrivi",
        F.scheda(3, "«Una trentina», e le altre parole", "La stessa abitudine, scritta con un esempio solo e poi in generale. Cambia la regola e chi la legge.", trentina(), v.slice(16, 22)),
        F.scheda(4, "Giusta, nel campo sbagliato", "Una skill peggiorata apposta, in uno studio di Amazon: mancava una riga sul formato.", campo200(), v.slice(22, 28)),
        F.scheda(5, "Quanto lunga, e che cosa non ricopiare", "Milleseicento parole al posto di duecento, poi una skill con dentro le tariffe vecchie.", lunga(), v.slice(28, 32))),
      F.blocco("s33-f04-sintesi", operativa()),
      F.blocco("s33-f04-verifica", F.scheda(6, "Mettiti alla prova: i verbali da correggere", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "Le regole vere escono dalle correzioni. Poi si guarda dove finisce il lavoro e chi lo usa, perché può mancare anche il formato.")), v[33][0], v[33][1][1])];
  }];
}

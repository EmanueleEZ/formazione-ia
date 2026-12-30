"use strict";
/* Forma nuova della lezione «Scegliere il rimedio e dimostrarlo» (chiave 11 del modulo 3). Con ?vecchia nell'indirizzo resta la lezione di prima.
   Il testo completo è quello di causa-d.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js (window.FORMA).
   Le risposte giuste dei quattro rimedi si leggono dalla tabella della lezione. Le due modifiche insieme (regolamento e scheda) si leggono da dati/rimborsi.json.
   Le altre prove del centro corsi sono contate su misure/modulo-3/r-rimedi-corsi.json e r-dopo-insieme.json, che il sito non carica: i valori sono scritti qui sotto, in COPPIE e PROVE.
   I numeri d'esempio dei due errori (lettere e rimborsi) sono quelli della lezione, e la pagina li dichiara accanto ai cursori. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { s, C, scritta, tela, numero, testata, scatola } = F, { B } = M1, [TITOLO, MINUTI, vecchia] = M3.lezioni[11];
  const tratto = (d, colore = C.verde, w = 3.5, altro = {}) => s("path", { d, fill: "none", stroke: colore, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", ...altro });
  const dito = (nodi, fare) => nodi.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => fare(i))));
  /* una scelta fra più voci: il bottone premuto e quello che mostra */
  const scelta = (nomi, mostra) => { const bott = nomi.map((t, i) => h("button", { "aria-pressed": "false", onclick: () => vai(i) }, t)), vai = k => { bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k))); mostra(k); }; return { bott, vai }; };
  /* risposte come punti: pieni quelli giusti */
  const punti = (nome, k, n) => h("div", { class: "m3k11-gruppo" }, h("p", null, h("span", null, nome), h("b", null, k + " su " + n)), h("div", { class: "m3k11-punti", role: "img", "aria-label": nome + ": " + k + " risposte giuste su " + n }, Array.from({ length: n }, (_, i) => h("i", { class: i < k ? "si" : "" }))));
  const asta = (nome, k, n) => h("div", { class: "m3k11-asta" }, h("p", null, h("span", null, nome), h("b", null, k + " su " + n)), h("div", { "aria-hidden": "true" }, h("i", { style: "width:" + 100 * k / n + "%" })));

  /* infografica concettuale: i cinque rimedi, ognuno nel punto del lavoro che tocca. I rimedi si toccano */
  const RIMEDI = [
    [["Togliere", "la causa"], ["Un appunto scaduto,", "un'edizione vecchia.", "Bisogna anche", "impedire che torni."], "Quando si può: un appunto scaduto, un'edizione vecchia, una regola di un altro servizio. Bisogna anche impedire che torni."],
    [["Dire quale", "fonte vince"], ["Due fonti non vanno", "d'accordo. Non serve", "se il dato falso", "è l'unico."], "Due fonti non vanno d'accordo, e non puoi togliere quella sbagliata. Non serve se il dato falso è l'unico."],
    [["Togliere quel", "lavoro al modello"], ["Sbaglia davvero un", "conto. Non serve se", "il conto era giusto", "e i dati no."], "Il modello sbaglia davvero un conto, un confronto fra date, una somma. Non serve se il conto era giusto e i dati no."],
    [["Mettere", "una barriera"], ["L'errore è grave, o la", "causa non è tua.", "Ferma anche", "risposte buone."], "L'errore è grave, o la causa non è tua: un rimborso sopra 200 euro aspetta una persona. Ferma l'errore senza evitarlo, e ferma anche risposte buone."],
    [["Aggiungere un avvertimento"], ["Se nomina un errore preciso e il modello", "ha davanti ciò che serve per accorgersene."], "È quello giusto quando nomina un errore preciso, e il modello ha davanti ciò che serve per accorgersene. Generico, sui rimborsi non ha spostato niente."]];
  const LUOGHI = [["Quello che riceve", "appunti, regole, schede"], ["La fonte che segue", "se due non concordano"], ["Il lavoro che fa", "conti, date, somme"], ["Quello che esce", "la risposta"]];
  const QUATTRO = [[["I casi che", "sbagliavano"], "È sparito, e più volte?"], [["Casi nuovi", "dello stesso tipo"], "Regge anche lì?"], [["I casi che", "andavano bene"], "Vanno ancora bene?"], [["La versione di prima,", "sugli stessi casi"], "Oggi sbaglia ancora?"]];
  function concettuale() {
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca uno dei cinque rimedi"), " per leggere quando è quello giusto, e il suo limite.");
    const X = i => 28 + i * 206, W = 186, grosso = { "font-size": 14, "font-weight": 700 }, fine = { "font-size": 13, fill: C.due, class: "m3k11-n" };
    const carte = RIMEDI.map(([t, r], i) => i < 4
      ? s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": t.join(" ") }, scatola(X(i), 194, W, 158), numero(X(i) + 25, 226, i + 1), scritta(X(i) + 48, 222, t, grosso), scritta(X(i) + 14, 272, r, fine, 1.4))
      : s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": t.join(" ") }, scatola(X(2), 364, 392, 108), numero(X(2) + 25, 391, 5), scritta(X(2) + 48, 396, t, grosso), scritta(X(2) + 48, 417, "Una frase nelle istruzioni", { "font-size": 13, "font-weight": 700, fill: C.petrolio }), scritta(X(2) + 48, 438, r, fine, 1.4)));
    const svg = tela(860, 642, "Cinque rimedi e il punto del lavoro che toccano: togliere la causa da ciò che il modello riceve, dire quale fonte vince, togliere quel lavoro al modello, mettere una barriera su ciò che esce, aggiungere un avvertimento. Poi quattro prove per dimostrare che il rimedio va bene.",
      testata("Dalla causa al rimedio", "Cinque rimedi, e il punto che toccano"),
      s("rect", { x: 430, y: 182, width: 412, height: 300, rx: 18, fill: C.tinta }),
      LUOGHI.map(([t, r], i) => [s("rect", { x: X(i), y: 100, width: W, height: 58, rx: 12, fill: C.verde }), scritta(X(i) + W / 2, 125, t, { "font-size": 14.5, "font-weight": 700, fill: "#fff", "text-anchor": "middle" }), scritta(X(i) + W / 2, 145, r, { "font-size": 13, fill: C.chiaro, "text-anchor": "middle" }), i < 3 && tratto("M" + (X(i) + W + 6) + " 122 l7 7 l-7 7", C.verde, 3), tratto("M" + (X(i) + W / 2) + " 190 V165 m-6 6 l6 -7 l6 7", C.petrolio, 3)]),
      carte,
      scritta(28, 386, "Il rimedio si sceglie sulla causa trovata.", { "font-size": 14.5, "font-weight": 700 }),
      scritta(28, 411, ["Se la causa non è tua, perché è nel modello o nel servizio,", "restano i tre rimedi nel riquadro azzurro. È uno schema."], { "font-size": 13.5, fill: C.due }, 1.45),
      scritta(28, 514, "Poi si dimostra: quattro prove", { "font-size": 16, "font-weight": 700 }),
      QUATTRO.map(([t, d], i) => [scatola(X(i), 528, W, 90, { stroke: "none" }), s("rect", { x: X(i), y: 528, width: W, height: 5, fill: C.verde }), scritta(X(i) + 14, 558, t, grosso), scritta(X(i) + 14, 603, d, { "font-size": 13, fill: C.due })]));
    const passi = RIMEDI.map(([t, , , ], i) => h("div", { class: "info-passo m3k11-rimedio" + (i > 1 ? " resta" : ""), role: "button", tabindex: 0 }, h("span", { class: "num" }, String(i + 1)), h("div", null, h("b", null, t.join(" ")), h("span", { class: "piccolo" }, i < 4 ? "Tocca: " + LUOGHI[i][0].toLowerCase() : "Una frase nelle istruzioni"))));
    const scegli = i => { carte.forEach((g, k) => g.classList.toggle("acceso", k === i)); passi.forEach((g, k) => g.classList.toggle("m3k11-scelta", k === i)); voce.replaceChildren(B(RIMEDI[i][0].join(" ") + ". "), RIMEDI[i][2]); };
    dito(carte, scegli); dito(passi, scegli);
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Dalla causa al rimedio"), h("b", null, "Cinque rimedi, e il punto che toccano")),
      h("p", { class: "piccolo" }, "Il rimedio si sceglie sulla causa trovata."), h("div", { class: "m3k11-rimedi" }, passi),
      h("p", { class: "piccolo m3k11-nota" }, "Se la causa non è tua, perché è nel modello o nel servizio, restano i tre con il fondo azzurro."),
      h("p", { class: "m3k11-poi" }, B("Poi si dimostra: quattro prove")), h("div", { class: "info-idee" }, QUATTRO.map(([t, d]) => h("div", null, h("b", null, t.join(" ")), h("span", null, d)))));
    return F.tavola(svg, stretto, "Cinque rimedi e quattro prove", voce);
  }

  /* scheda 1: prima si sceglie, poi si leggono i numeri della tabella della lezione */
  function quattro(tabella, elenco) {
    const righe = [...tabella.querySelectorAll("tbody tr")].map(r => [...r.children].slice(1).map(c => Number(c.textContent))), N = 24, voci = [...elenco.children].map(x => x.textContent);
    const somma = k => righe[k][0] + righe[k][1], LETTURE = ["Generico, sui rimborsi non ha aiutato: " + somma(1) + " giuste su " + 2 * N + ", contro " + somma(0) + " senza.", "Ha dato gli stessi numeri di nessun rimedio. L'assistente ha letto il numero e ha rifatto il conto a modo suo: «il gestionale calcola 11 giorni, ma non tiene conto del rinvio di dieci giorni comunicato all'iscritto». Qui il conto era sempre stato giusto.", "Tutte giuste, sugli iscritti già visti e su quelli nuovi. Qui le due fonti non andavano d'accordo, e la frase dice quale vince.", "Tutte giuste, sugli iscritti già visti e su quelli nuovi. La causa non c'è più."];
    const dopo = h("div", { "aria-live": "polite" }, h("p", { class: "esito" }, "Scegli il tuo, poi confronta."));
    const { bott } = scelta(voci, k => dopo.replaceChildren(h("p", { class: "m3k11-titolo" }, "Con questo rimedio, risposte giuste"), h("div", { class: "m3k11-due" }, punti("Iscritti già visti", righe[k + 1][0], N), punti("Iscritti nuovi", righe[k + 1][1], N)), h("p", { class: "esito" }, LETTURE[k])));
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "L'appunto dice: «l'inizio del suo corso è rinviato di dieci giorni». Ecco le risposte giuste senza nessun rimedio."), h("div", { class: "m3k11-due" }, punti("Iscritti già visti", righe[0][0], N), punti("Iscritti nuovi", righe[0][1], N)), h("p", { class: "m3k11-titolo" }, "Quale rimedio sceglieresti?"), h("div", { class: "scelte" }, bott), dopo);
  }
  /* scheda 1, secondo strumento: lo stesso rimedio su un'altra causa. Risposte giuste su 48, senza e con il rimedio; null dove la coppia non è stata provata */
  const COPPIE = [[[18, 48], [18, 18]], [null, [33, 36]], [[12, 12], null]];
  function coppie() {
    const CAUSE = ["L'appunto superato", "La regola dei giorni lavorativi", "La data sbagliata nella scheda"], QUALI = ["«Per le date fa fede la scheda»", "Giorni calcolati dal gestionale"];
    const DETTI = [["Le due fonti non andavano d'accordo, e la frase dice quale vince.", "Il conto era sempre stato giusto. Il rimedio è stato aggirato."], ["", "Tre risposte giuste in più su 48."], ["La fonte che vince è proprio quella sbagliata. La frase non ha spostato niente.", ""]];
    let c = 0, r = 0; const esito = h("div", { class: "m3k11-esito", "aria-live": "polite" });
    const mostra = () => { const x = COPPIE[c][r]; esito.replaceChildren(...(x ? [asta("Senza il rimedio", x[0], 48), asta("Con il rimedio", x[1], 48), h("p", { class: "esito" }, DETTI[c][r])] : [h("p", { class: "esito" }, "Questa coppia non l'abbiamo provata: non sappiamo che cosa succede.")])); };
    const a = scelta(CAUSE, k => { c = k; mostra(); }), b = scelta(QUALI, k => { r = k; mostra(); }); a.vai(2); b.vai(0); /* si parte da una coppia che non anticipa i numeri del primo strumento */
    return h("div", { class: "banco" }, h("p", { class: "m3k11-titolo" }, "Lo stesso rimedio, su un'altra causa"), h("p", { class: "piccolo" }, "La causa"), h("div", { class: "riga" }, a.bott), h("p", { class: "piccolo m3k11-stacco" }, "Il rimedio"), h("div", { class: "riga" }, b.bott), esito, h("p", { class: "piccolo" }, "Risposte giuste su 48: ventiquattro iscritti, due volte ciascuno."));
  }

  /* scheda 2: cambiare un pezzo o riscrivere tutto. I venti pezzi sono disegnati, d'esempio */
  function piccolo() {
    const N = 20, GUASTO = 7, frase = h("p", { class: "m3k11-frase" }), pezzi = h("div", { class: "m3k11-pezzi", role: "img" }), pannello = h("dl", { class: "pannello" });
    const STRADE = [
      [["«come ", h("mark", { class: "no" }, "uccido"), " un processo in Python»"], () => "", N + " pezzi, uno fa scattare il rifiuto.", [["Che cosa succede", "Il modello rifiuta una domanda innocua: si parla di un programma da chiudere."], ["Che cosa resta, isolando", "Una parola sola, «uccido»."]]],
      [["«come ", h("mark", { class: "si" }, "termino"), " un processo in Python»"], i => i === GUASTO ? "si" : "", "Cambiato 1 pezzo su " + N + ".", [["Che cosa succede", "La risposta arriva."], ["Nello studio", "Nella prova più difficile riparava circa il 12% in meno della riscrittura totale, e lasciava quasi metà dei rifiuti. Conservava meglio il significato."], ["Dopo", "Per un'istruzione che regge altre cose, è più facile da capire, da provare e da annullare."]]],
      [[h("mark", { class: "si" }, "tutto il testo, riscritto da capo")], () => "si", "Cambiati " + N + " pezzi su " + N + ".", [["Che cosa succede", "Può funzionare, e ha un prezzo."], ["Nello studio", "Nella prova più difficile riparava di più, e conservava peggio il significato."], ["Dopo", "Cambi venti cose per sistemarne una, e non sai più quali ti servivano."]]]];
    const { bott, vai } = scelta(["Com'è", "Cambio solo il frammento", "Riscrivo tutto"], k => { const [t, stato, detto, voci] = STRADE[k]; frase.replaceChildren(...t); pezzi.replaceChildren(...Array.from({ length: N }, (_, i) => h("i", { class: stato(i) || (k === 0 && i === GUASTO ? "no" : "") }))); pezzi.setAttribute("aria-label", detto); pannello.replaceChildren(...voci.flatMap(([a, b]) => [h("dt", null, a), h("dd", null, b)])); });
    vai(0);
    return h("div", { class: "banco" }, h("div", { class: "riga m3k11-prima" }, bott), h("div", { "aria-live": "polite" }, frase, pezzi, pannello), h("p", { class: "piccolo" }, "La frase è tradotta dallo studio, i risultati sono i suoi (Zhou e altri, 2026). I venti pezzi sono un disegno d'esempio."));
  }

  /* scheda 3: le quattro prove del rimedio al centro corsi, una carta alla volta. I nomi e il danno di chi le salta si leggono dalla tabella della lezione */
  const PROVE = [[24, 24, "dodici iscritti già visti, due volte"], [24, 24, "dodici iscritti nuovi, due volte"], [48, 48, "iscritti senza appunto, con la frase «fa fede la scheda»"], [18, 48, "la versione di prima, sugli stessi iscritti delle prime due"]];
  function prove(tabella) {
    const R = [...tabella.querySelectorAll("tbody tr")].map(r => [...r.children].map(c => c.textContent)), fatte = new Set(), griglia = h("div", { class: "m3k11-carte" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const mostra = () => {
      carte.forEach((b, i) => { const si = fatte.has(i), [nome, domanda, salti] = R[i], [k, n, chi] = PROVE[i]; b.setAttribute("aria-pressed", String(si)); b.replaceChildren(...(si ? [h("b", null, nome), h("span", null, domanda), h("strong", null, k + " giuste su " + n), h("small", null, chi)] : [h("b", null, nome), h("span", null, domanda), h("em", null, "Se la salti: " + salti.charAt(0).toLowerCase() + salti.slice(1))])); });
      const n = fatte.size, manca = R.map((r, i) => [r, i]).filter(([, i]) => !fatte.has(i));
      esito.textContent = n === 0 ? "Nessuna prova fatta: tocca una carta." : n === 4 ? "Quattro prove su 4. Le risposte sono giuste sui casi già visti e su quelli nuovi, i casi che andavano bene vanno ancora bene, e la versione di prima oggi sbaglia ancora." : (n === 1 ? "Una prova su 4" : n + " prove su 4") + ". " + (manca.length === 1 ? "Ne manca una" : "Ne mancano " + manca.length) + ": per dire che il rimedio va bene ne servono quattro.";
    };
    const carte = R.map((_, i) => h("button", { "aria-pressed": "false", onclick: () => { fatte.has(i) ? fatte.delete(i) : fatte.add(i); mostra(); } })); griglia.append(...carte); mostra();
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Il rimedio: appunto cancellato, e nelle istruzioni «per le date fa fede la scheda». Tocca una carta per fare quella prova."), griglia, esito);
  }

  /* scheda 4: la correzione provvisoria che copriva un difetto, e due modifiche provate insieme */
  function copre() {
    const STRATI = ["La correzione provvisoria", "Il difetto più profondo"], T = [
      ["Dicembre 2024", [["messa", "si"], ["nascosto", "cela"]], "A volte il modello salta la parola più probabile. I tecnici mettono una correzione provvisoria che fa sparire il sintomo."],
      ["Otto mesi dopo", [["tolta", "via"], ["non ancora visto", "cela"]], "Credono di aver risolto il problema alla radice, e tolgono la correzione."],
      ["Tolta la correzione", [["tolta", "via"], ["viene fuori", "no"]], "Viene fuori un difetto più profondo, in un altro strato del sistema, che la correzione aveva tenuto nascosto."]];
    const pila = h("div", { class: "m3k11-pila" }), detto = h("p", { class: "esito" }), { bott, vai } = scelta(T.map(x => x[0]), k => { pila.replaceChildren(...STRATI.map((t, i) => h("div", { class: T[k][1][i][1] }, h("b", null, t), h("span", null, T[k][1][i][0])))); detto.textContent = T[k][2]; }); vai(0);
    return h("div", { class: "banco" }, h("p", { class: "m3k11-titolo" }, "Un caso vero, raccontato da Anthropic nel 2025"), h("div", { class: "linea" }, bott), h("div", { "aria-live": "polite" }, pila, detto));
  }
  function insieme() {
    const M = M3.dati.matrice, dai = k => M[k].niente[0], a = h("input", { type: "checkbox", id: "s32-f11-regolamento" }), b = h("input", { type: "checkbox", id: "s32-f11-scheda" }), esito = h("div", { "aria-live": "polite" });
    const mostra = () => { const k = a.checked ? b.checked ? "coppia" : "coppia-b" : b.checked ? "coppia-a" : "nessuno", n = dai(k), via = 24 - n;
      esito.replaceChildren(punti("Risposte giuste", n, 24), h("p", { class: "esito" }, k === "nessuno" ? "Nessuna modifica: tutte giuste. Accendi una modifica, poi l'altra." : k === "coppia-b" ? "Il regolamento riscritto, da solo, passa la prova." : k === "coppia-a" ? "La scheda semplificata, da sola, sbaglia " + via + " volte su 24." : "Con tutte e due sbaglia " + via + " volte su 24. L'insieme va provato di nuovo.")); };
    [a, b].forEach(x => x.addEventListener("input", mostra)); mostra();
    return h("div", { class: "banco" }, h("p", { class: "m3k11-titolo" }, "Due modifiche al centro corsi, da sole e insieme"), h("label", { class: "spunta", for: a.id }, a, h("span", null, "Il regolamento riscritto")), h("label", { class: "spunta", for: b.id }, b, h("span", null, "La scheda semplificata")), esito);
  }

  /* scheda 5: quanto costa l'errore in un anno, e quanto un'altra giornata di ricerca */
  function fermarsi() {
    const num = x => F.dec(x, x < 1 ? 2 : 1).replace(/,?0+$/, "") || "0", migliaia = x => x < 1000 ? num(x) : F.mila(x);
    const cur = (id, t, min, max, passo, v) => { const c = F.cursore("s32-f11-" + id, t, min, max, v); c.i.step = passo; c.i.value = v; return c; };
    const L = cur("lettere", "Lettere sbagliate al mese", 1, 60, 1, 5), M = cur("minuti", "Minuti per correggerne una", 1, 30, 1, 2), P = cur("pratiche", "Pratiche in un anno", 500, 10000, 500, 3000), U = cur("ogni", "Un errore ogni quante pratiche", 100, 2000, 100, 500), E = cur("euro", "Euro per ogni errore", 50, 1000, 50, 400);
    const CASI = [
      { cursori: [L, M], dopo: "Con i valori di partenza, quelli della lezione, ti fermi, scrivi che cosa hai escluso e correggi a mano.", conta: () => { const q = L.i.value * 12; L.o.textContent = L.i.value; M.o.textContent = M.i.value; return [q * M.i.value / 60, 8, x => num(x) + (x === 1 ? " ora" : " ore"), F.mila(q) + " lettere in un anno."]; } },
      { cursori: [P, U, E], dopo: "Con i valori di partenza, quelli della lezione, ai 2.400 euro si aggiungono sei telefonate difficili. Oggi metti una barriera: nessun rimborso se ce n'è già uno per la stessa pratica. Poi continui, e coinvolgi chi gestisce il gestionale.", conta: () => { const q = P.i.value / U.i.value; P.o.textContent = F.mila(P.i.value); U.o.textContent = F.mila(U.i.value); E.o.textContent = F.mila(E.i.value); return [q * E.i.value, 400, x => migliaia(x) + " euro", "In media " + num(q) + (num(q) === "1" ? " errore" : " errori") + " in un anno."]; } }];
    let k = 0; const manopole = h("div", { class: "manopole m3k11-stacco" }), barre = h("div", { class: "m3k11-esito" }), esito = h("p", { class: "esito", "aria-live": "polite" }), dopo = h("p", { class: "piccolo" });
    const asse = (nome, v, max, testo) => h("div", { class: "m3k11-asta" }, h("p", null, h("span", null, nome), h("b", null, testo)), h("div", { "aria-hidden": "true" }, h("i", { style: "width:" + Math.max(.6, 100 * v / max) + "%" })));
    const m = () => { const [errore, ricerca, scrivi, quanti] = CASI[k].conta(), max = Math.max(errore, ricerca), r = errore / ricerca;
      barre.replaceChildren(asse("L'errore, in un anno", errore, max, scrivi(errore)), asse("Un'altra giornata di ricerca", ricerca, max, scrivi(ricerca)));
      const volte = r > 1 ? r : 1 / r, tondo = num(volte); esito.textContent = quanti + " " + (tondo === "1" ? "L'errore e la giornata di ricerca costano circa lo stesso." : r > 1 ? "L'errore costa " + tondo + " volte la giornata di ricerca." : "La giornata di ricerca costa " + tondo + " volte l'errore."); };
    const { bott, vai } = scelta(["Il formato della data è sbagliato", "Un rimborso viene pagato due volte"], i => { k = i; manopole.replaceChildren(...CASI[k].cursori.map(c => c.nodo)); dopo.textContent = CASI[k].dopo; m(); });
    [L, M, P, U, E].forEach(c => c.i.addEventListener("input", m)); vai(0);
    return h("div", { class: "banco" }, h("div", { class: "riga m3k11-prima" }, bott), manopole, barre, esito, dopo, h("p", { class: "piccolo" }, "Numeri d'esempio: una giornata di ricerca vale 8 ore, o 400 euro."));
  }

  /* infografica operativa: i cinque consigli della lezione, attorno a un rimedio */
  function operativa() {
    const riquadro = (x, y, w, a, n, t) => [scatola(x, y, w, a), numero(x + 25, y + 29, n), scritta(x + 48, y + 35, t, { "font-size": 16, "font-weight": 700 })], nota = (x, y, r) => scritta(x, y, r, { "font-size": 13.5, fill: C.due }, 1.4);
    const domanda = (y, r, t) => [s("rect", { x: 46, y, width: 206, height: 54, rx: 10, fill: C.tinta, stroke: C.petrolio, "stroke-width": 1.5 }), scritta(149, y + 23, r, { "font-size": 13.5, "font-weight": 700, "text-anchor": "middle" }, 1.3), F.versoDestra(260, y + 27, 304), scritta(280, y + 18, "sì", { "font-size": 13, "text-anchor": "middle" }), s("rect", { x: 310, y: y + 6, width: 96, height: 42, rx: 21, fill: C.chiaro }), scritta(358, y + 32, t, { "font-size": 14, "font-weight": 700, "text-anchor": "middle" })];
    const giu = y => [tratto("M149 " + y + " v16 m-6 -6 l6 7 l6 -7", C.verde, 3), scritta(166, y + 13, "no", { "font-size": 13 })];
    const quadri = (x, y, stati) => stati.map((k, i) => s("rect", { x: x + i * 27, y, width: 21, height: 21, rx: 5, fill: k === "no" ? C.carta : C.verde, stroke: k === "no" ? C.testo : "none", "stroke-width": 2, "stroke-dasharray": k === "no" ? "4 3" : null }));
    const svg = tela(860, 688, "Cinque cose da fare con un rimedio: prima di aggiungere una frase, chiedersi se si può togliere la causa, o il lavoro che il modello sbaglia; fare la modifica più piccola e una alla volta, riprovare i casi che andavano bene, scrivere accanto a una correzione provvisoria che cosa copre, conservare i casi che facevano uscire l'errore.",
      testata("Da portare via", "Un rimedio: prima, durante e dopo"),
      riquadro(28, 98, 396, 356, 1, "Prima di aggiungere una frase"),
      domanda(152, ["Posso togliere", "la causa?"], "toglila"), giu(210), domanda(232, ["Sbaglia quel lavoro, e", "posso toglierglielo?"], "toglilo"), giu(290),
      s("rect", { x: 46, y: 312, width: 206, height: 42, rx: 10, fill: C.carta, stroke: C.campo, "stroke-width": 1.5, "stroke-dasharray": "5 5" }), scritta(149, 338, "aggiungi la frase", { "font-size": 14, "font-weight": 700, "text-anchor": "middle" }), nota(264, 329, ["viene spontanea,", "perché costa una riga"]),
      s("rect", { x: 46, y: 368, width: 360, height: 72, rx: 10, fill: C.tinta }), scritta(60, 390, ["Al centro corsi calcolare i giorni fuori dal", "modello ha lasciato 18 risposte giuste su 48,", "come nessun rimedio: il conto era già giusto."], { "font-size": 13.5 }, 1.4),
      riquadro(436, 98, 396, 154, 2, "La modifica più piccola che funziona"),
      Array.from({ length: 20 }, (_, i) => s("rect", { x: 484 + (i % 10) * 31, y: 148 + Math.floor(i / 10) * 25, width: 25, height: 19, rx: 4, fill: i === 6 ? C.verde : C.spenta })), nota(484, 226, "E una alla volta. Disegno d'esempio."),
      riquadro(436, 264, 396, 166, 3, "Riprova i casi che andavano bene"),
      scritta(454, 338, "prima", { "font-size": 14, "font-weight": 700 }), quadri(512, 322, Array(10).fill("si")), scritta(454, 370, "dopo", { "font-size": 14, "font-weight": 700 }), quadri(512, 354, Array.from({ length: 10 }, (_, i) => i === 3 || i === 7 ? "no" : "si")), nota(454, 406, "È lì che si vede il danno. Disegno d'esempio."),
      riquadro(28, 466, 396, 196, 4, "Accanto a una correzione provvisoria"),
      s("rect", { x: 46, y: 516, width: 360, height: 104, rx: 10, fill: C.tenue, stroke: C.bordo, "stroke-width": 1.5 }), ["Che cosa copre", "Perché non abbiamo trovato la causa", "Che cosa dovrebbe succedere togliendola"].map((t, i) => [s("circle", { cx: 64, cy: 538 + i * 30, r: 4, fill: C.verde }), scritta(78, 543 + i * 30, t, { "font-size": 14, "font-weight": 700 })]), nota(46, 644, "E quando toglierla."),
      riquadro(436, 442, 396, 220, 5, "Conserva i casi che sbagliavano"),
      s("rect", { x: 454, y: 514, width: 130, height: 80, rx: 10, fill: C.chiaro }), scritta(519, 540, ["i casi che", "facevano uscire", "l'errore"], { "font-size": 13.5, "font-weight": 700, "text-anchor": "middle" }, 1.35), F.versoDestra(592, 554, 640),
      s("rect", { x: 648, y: 514, width: 166, height: 80, rx: 10, fill: C.tinta }), scritta(731, 540, ["si rifanno a ogni", "cambio di istruzioni", "o di modello"], { "font-size": 13.5, "font-weight": 700, "text-anchor": "middle" }, 1.4), nota(454, 634, "Sono la tua prova per la prossima volta."));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Un rimedio: prima, durante e dopo")), h("div", { class: "specchio-griglia" },
      h("div", null, h("b", null, "1. Prima di aggiungere una frase"), h("ul", { class: "spunte" }, h("li", null, "Posso togliere la causa?"), h("li", null, "Sbaglia quel lavoro, e posso toglierglielo?")), h("p", null, "Al centro corsi calcolare i giorni fuori dal modello ha lasciato 18 risposte giuste su 48, come nessun rimedio: il conto era già giusto.")),
      h("div", null, h("b", null, "2. La modifica più piccola che funziona"), h("div", { class: "m3k11-pezzi", "aria-hidden": "true" }, Array.from({ length: 20 }, (_, i) => h("i", { class: i === 6 ? "si" : "" }))), h("p", null, "E una alla volta. Disegno d'esempio.")),
      h("div", null, h("b", null, "3. Riprova i casi che andavano bene"), h("p", null, "È lì che si vede il danno.")),
      h("div", null, h("b", null, "4. Accanto a una correzione provvisoria"), h("ul", { class: "spunte" }, h("li", null, "Che cosa copre"), h("li", null, "Perché non abbiamo trovato la causa"), h("li", null, "Che cosa dovrebbe succedere togliendola")), h("p", null, "E quando toglierla.")),
      h("div", null, h("b", null, "5. Conserva i casi che sbagliavano"), h("p", null, "Si rifanno a ogni cambio di istruzioni o di modello: sono la tua prova per la prossima volta."))));
    return F.tavola(svg, stretto, "Un rimedio, prima, durante e dopo");
  }

  /* il caso, dalla prima domanda di controllo della lezione e dalla sua risposta */
  const PASSI = [
    ["Un assistente risponde ai clienti e ha promesso uno sconto non previsto. La causa trovata è un esempio nelle istruzioni, in cui un cliente riceveva uno sconto. Da quale rimedio parti?", [
      ["Aggiungo «non promettere sconti»", false, "Se la causa è nell'esempio, non serve aggiungere questa frase. La aggiungi solo se le prove lo chiedono."],
      ["Tolgo dall'esempio lo sconto, o sostituisco l'esempio", true, "Toglie la causa, ed è una modifica piccola: più facile da capire, da provare e da annullare."],
      ["Riscrivo tutte le istruzioni", false, "Può funzionare, e ha un prezzo: cambi venti cose per sistemarne una, e non sai più quali ti servivano."]]],
    ["Vuoi anche una barriera. Quale scegli?", [
      ["Nelle istruzioni, «controlla bene prima di rispondere»", false, "È un avvertimento generico: non è una barriera, e sui rimborsi non ha spostato niente."],
      ["Tutte le risposte aspettano una persona", false, "Così si fermano anche tutte le risposte buone, e quelle sono il costo di una barriera."],
      ["Una risposta che contiene «sconto», «gratis» o una percentuale aspetta una persona", true, "Ferma le risposte che possono contenere la promessa. Può fermarne anche di buone, e in fondo le conti."]]],
    ["Hai tolto lo sconto dall'esempio. Rifai dieci volte ciascuno i messaggi che avevano prodotto la promessa, e non promette più niente. Che cosa manca?", [
      ["Quindici messaggi nuovi, quindici normali più quelli di chi ha diritto a uno sconto vero, e la versione con il vecchio esempio sugli stessi messaggi", true, "Sono le altre tre prove. Se oggi non promette più niente nemmeno la versione vecchia, non hai dimostrato che il rimedio funzioni."],
      ["Niente: dieci volte ciascuno bastano", false, "È la prima prova. Dice che l'errore è sparito su quei messaggi, e non se il rimedio regge su quelli nuovi o se ha rotto altro."],
      ["Quindici messaggi nuovi di clienti che insistono, si lamentano, citano la concorrenza", false, "Servono, e sono la seconda prova. Da soli non dicono se l'assistente riconosce ancora chi ha diritto a uno sconto vero, né se la versione di prima sbaglia ancora."]]]];

  M3.lezioni[11] = [TITOLO, MINUTI + 5, () => {
    const v = vecchia().map(x => typeof x === "function" ? x() : x);
    return [v[0], F.rotta([["Guarda", "s32-f11-guarda"], ["Scegli", "s32-f11-prova"], ["Dimostra", "s32-f11-dimostra"], ["Porta via", "s32-f11-sintesi"], ["Mettiti alla prova", "s32-f11-verifica"]]),
      F.blocco("s32-f11-guarda", concettuale()),
      F.blocco("s32-f11-prova",
        F.scheda(1, "Quattro rimedi per lo stesso errore", "La causa è dimostrata: è l'appunto superato. Scegli un rimedio prima di guardare i numeri, poi prova lo stesso rimedio su un'altra causa.", [quattro(v[5], v[3]), coppie()], v.slice(1, 9)),
        F.scheda(2, "Il più piccolo che basta", "Davanti a un'istruzione che non va, viene voglia di riscriverla tutta. Confronta le due strade.", piccolo(), v.slice(9, 16))),
      F.blocco("s32-f11-dimostra",
        F.scheda(3, "Dimostrarlo: quattro prove", "«Ho corretto, ho riprovato, funziona» è una prova sola, e la più debole. Tocca le quattro carte e guarda che cosa aggiunge ognuna.", prove(v[18]), v.slice(16, 22)),
        M3.aggiunte?.compensa(4), /* aggiunta del 30 dicembre 2026, in causa-h.js */
        F.scheda(5, "Il rimedio che copre, e i rimedi insieme", "Una correzione può nascondere un difetto più profondo, e due modifiche insieme possono fare più danni che da sole. Guarda un caso per tipo.", [copre(), insieme()], v.slice(22, 29)),
        F.scheda(6, "Se la causa non si trova", "Fermarsi è una decisione, e con i numeri è spesso facile. Confronta quanto costa l'errore in un anno e quanto un'altra giornata di ricerca.", fermarsi(), v.slice(29, 38))),
      F.blocco("s32-f11-sintesi", operativa()),
      F.blocco("s32-f11-verifica", F.scheda(7, "Mettiti alla prova: lo sconto promesso", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "In fondo si conta quante risposte buone la barriera ha fermato, perché quello è il suo costo.")), v[39][0], v[39][1][1])];
  }];
}

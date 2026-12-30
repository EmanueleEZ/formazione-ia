"use strict";
/* Forma nuova della lezione «Decidere, e continuare a guardare» (chiave 11 del modulo 2). Con ?vecchia nell'indirizzo resta la lezione di prima.
   Il testo completo è quello di valutare-d.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js.
   I conteggi del cassetto, dei casi di lavoro e dei punteggi si leggono da dati/segnalazioni.json; gli altri numeri sono quelli scritti nella lezione. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { s, C, scritta, tela, numero, testata, scatola } = F, { B } = M1, [TITOLO, MINUTI, vecchia] = M2.lezioni[11];
  const freccia = (d, colore = C.verde, spessore = 3.5) => s("path", { d, fill: "none", stroke: colore, "stroke-width": spessore, "stroke-linecap": "round", "stroke-linejoin": "round" });
  const dito = (nodi, fare) => nodi.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => fare(i))));
  const uno = x => F.dec(x, 1).replace(/,0$/, "");
  const DA = 10, MESE = { urgenti: 50, ordinarie: 950 };
  /* i conteggi della versione con il criterio, su una raccolta: v2 è la sua risposta, p il punteggio */
  const conti = l => { const u = l.filter(M2.urgente), o = l.filter(c => !M2.urgente(c)); return { tutte: l.length, urgenze: u.length, ordinarie: o.length, trovate: u.filter(c => c.v2 === 1).length, falsi: o.filter(c => c.v2 === 1).length,
    perse: u.filter(c => c.v2 === 0).map(c => c.p), coda: o.filter(c => c.v2 === 0).map(c => c.p), rilette: da => l.filter(c => c.v2 === 0 && c.p >= da).length }; };

  /* infografica concettuale: le tre strade di una segnalazione, e chi vede gli errori su ognuna. Le strade si toccano */
  function concettuale() {
    const K = conti(M2.dati.nuovi), L = conti(M2.chiari()), segnate = K.trovate + K.falsi, rilette = K.rilette(DA), altre = K.tutte - segnate - rilette, perse = K.perse.length === 0 ? "nessuna" : String(K.perse.length);
    const STRADE = [
      ["Dice «urgente»: " + segnate, ["Le guarda un impiegato, poi esce la squadra."], ["L'errore di questa strada è il falso allarme:", K.falsi + " nel cassetto. Arriva sulla scrivania di qualcuno."], "si vede", "Il falso allarme si presenta da solo: arriva sulla scrivania di qualcuno. Quanti ne fermi lo sguardo dell'impiegato, e quante urgenze vere fermi per sbaglio, la prova non lo ha misurato."],
      ["«Ordinaria», punteggio da " + DA + " in su: " + rilette, ["L'impiegato le rilegge in giornata."], ["Nei casi di lavoro le " + L.perse.length + " urgenze perse erano qui."], "si rilegge", "Due controlli valgono più di uno quando sbagliano su casi diversi. Le " + L.perse.length + " urgenze perse dal criterio nei casi di lavoro avevano punteggio " + L.perse.join(" e ") + ": sono due casi in tutto, e l'idea va ancora provata su casi nuovi."],
      ["Le altre ordinarie: " + altre, ["In coda, e lette tutte entro due giorni."], ["L'errore di questa strada è l'urgenza persa:", perse + " nel cassetto. In uso sta zitta,", "e bisogna andarla a cercare."], "sta zitto", "Se controlli solo ciò che il sistema ti porta, vedrai un sistema che non perde mai niente. Si pesca anche fra gli scartati, e si guarda dove gli errori sono più probabili."]];
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca una delle tre strade"), " per leggere chi vede i suoi errori.");
    const PASSO = 2.5, Y0 = 146, quanti = [segnate, rilette, altre], tinte = [C.verde, C.petrolio, C.campo], quadri = [[104, 126], [242, 98], [352, 168]];
    let da = Y0; const nastri = quanti.map((n, i) => { const alto = n * PASSO, [y, a] = quadri[i], arrivo = y + (a - alto) / 2, x1 = 304, x2 = 408, m = (x1 + x2) / 2, d = "M" + x1 + " " + da + " C" + m + " " + da + " " + m + " " + arrivo + " " + x2 + " " + arrivo + " V" + (arrivo + alto) + " C" + m + " " + (arrivo + alto) + " " + m + " " + (da + alto) + " " + x1 + " " + (da + alto) + " Z"; da += alto; return s("path", { d, fill: tinte[i], class: "m2k11-parte" }); });
    const strade = STRADE.map(([t, chi, errore, segno], i) => { const [y, a] = quadri[i]; return s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": t + ". " + chi[0] },
      scatola(408, y, 424, a), s("rect", { x: 408, y, width: 8, height: a, rx: 4, fill: tinte[i] }), numero(438, y + 28, i + 1), scritta(460, y + 34, t, { "font-size": 15.5, "font-weight": 700 }),
      s("rect", { x: 742, y: y + a - 34, width: 80, height: 24, rx: 12, fill: i === 2 ? "none" : C.chiaro, stroke: i === 2 ? C.campo : "none", "stroke-width": 1.5, "stroke-dasharray": i === 2 ? "4 4" : null }), scritta(782, y + a - 17.5, segno, { "font-size": 13, "text-anchor": "middle", class: "m2k11-n" }),
      scritta(428, y + 62, chi, { "font-size": 14, class: "m2k11-n" }), scritta(428, y + 84, errore, { "font-size": 13.5, fill: C.due, class: "m2k11-n" }, 1.4)); });
    const idee = [["Prima: i requisiti", ["Scritti prima di aprire il cassetto,", "e uno, da solo, ferma tutto."]], ["In uso: un gradino", ["L'assistente ordina, non filtra:", "la coda si legge ancora per intero."]], ["Dopo: si riguarda", ["La decisione a fine marzo,", "la prova di regressione", "a ogni cambiamento."]]];
    const alte = K.urgenze * PASSO, basse = K.ordinarie * PASSO;
    const svg = tela(860, 680, "Le tre strade di una segnalazione con l'assistente dello sportello: le urgenti vanno a un impiegato e alla squadra, le ordinarie con punteggio da " + DA + " in su si rileggono in giornata, le altre vanno in coda e vengono lette tutte entro due giorni: un'urgenza persa lì sta zitta.",
      testata("Dalla prova all'uso", "Tre strade per una segnalazione, e chi vede gli errori"),
      scritta(28, 118, "Il cassetto:", { "font-size": 15, "font-weight": 700 }), scritta(28, 137, K.tutte + " segnalazioni", { "font-size": 13.5, fill: C.due }),
      s("rect", { x: 28, y: Y0, width: 110, height: alte, rx: 10, fill: C.verde }), scritta(83, Y0 + alte / 2 - 3, [String(K.urgenze), "urgenze"], { "font-size": 15, "font-weight": 700, fill: "#fff", "text-anchor": "middle" }),
      s("rect", { x: 28, y: Y0 + alte + 3, width: 110, height: basse - 3, rx: 10, fill: C.spenta }), scritta(83, Y0 + alte + basse / 2 - 3, [String(K.ordinarie), "ordinarie"], { "font-size": 15, "font-weight": 700, "text-anchor": "middle" }),
      F.versoDestra(148, Y0 + K.tutte * PASSO / 2, 176),
      s("rect", { x: 184, y: Y0, width: 120, height: K.tutte * PASSO, rx: 14, fill: C.tinta, stroke: C.petrolio, "stroke-width": 2 }), scritta(244, Y0 + K.tutte * PASSO / 2 - 14, ["L'assistente", "con il", "criterio"], { "font-size": 15, "font-weight": 700, "text-anchor": "middle" }),
      nastri, strade,
      scritta(28, 474, ["Le altezze sono in proporzione.", "Il cassetto lo abbiamo costruito noi,", "con " + K.urgenze + " urgenze e " + K.ordinarie + " ordinarie."], { "font-size": 13, fill: C.due }, 1.4),
      idee.map(([t, r], i) => { const x = 28 + i * 272; return [scatola(x, 542, 260, 108, { stroke: "none" }), s("rect", { x, y: 542, width: 260, height: 5, fill: C.verde }), scritta(x + 14, 574, t, { "font-size": 15.5, "font-weight": 700 }), scritta(x + 14, 600, r, { "font-size": 13, fill: C.due }, 1.45)]; }));
    const passi = STRADE.map(([t, chi, errore, segno], i) => h("div", { class: "info-passo m2k11-strada s" + i, role: "button", tabindex: 0 }, h("span", { class: "num" }, String(i + 1)), h("b", null, t), h("p", null, chi[0]), h("p", { class: "piccolo" }, errore.join(" ")), h("span", { class: "m2k11-segno" }, segno)));
    const scegli = i => { strade.forEach((g, k) => g.classList.toggle("acceso", k === i)); nastri.forEach((g, k) => g.classList.toggle("m2k11-fioco", k !== i)); passi.forEach((g, k) => g.classList.toggle("m2k11-scelta", k === i)); voce.replaceChildren(B(["Le urgenti. ", "Le ordinarie da rileggere. ", "La coda. "][i]), STRADE[i][4]); };
    dito(strade, scegli); dito(passi, scegli);
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Dalla prova all'uso"), h("b", null, "Tre strade per una segnalazione, e chi vede gli errori")),
      h("p", { class: "piccolo" }, "Le " + K.tutte + " segnalazioni del cassetto, che abbiamo costruito noi con " + K.urgenze + " urgenze e " + K.ordinarie + " ordinarie."),
      h("div", { class: "m2k11-quote", "aria-hidden": "true" }, quanti.map((n, i) => h("span", { class: "s" + i, style: "flex-grow:" + n }, String(n)))), h("div", { class: "m2k11-strade" }, passi),
      h("div", { class: "info-idee" }, idee.map(([t, r]) => h("div", null, h("b", null, t), h("span", null, r.join(" "))))));
    return F.tavola(svg, stretto, "Tre strade per una segnalazione", voce);
  }

  /* scheda 1: si scrivono i requisiti, si apre il cassetto, e da lì non si toccano più */
  function requisiti() {
    const K = conti(M2.dati.nuovi), a = F.cursore("s31-f11-trovate", "Urgenze trovate, almeno", 30, K.urgenze, 38), b = F.cursore("s31-f11-falsi", "Falsi allarmi, non più di", 0, 20, 8);
    const grave = h("input", { type: "checkbox", id: "s31-f11-grave", checked: true }), dopo = h("div", { "aria-live": "polite" }), fila = h("div", { class: "riga" }); let aperto = false;
    const etichette = () => { a.o.textContent = a.i.value + " su " + K.urgenze; b.o.textContent = b.i.value + " su " + K.ordinarie; };
    const apri = h("button", { class: "primo", onclick: () => { aperto = true; mostra(); } }, "Apri il cassetto"), rifai = h("button", { onclick: () => { aperto = false; mostra(); } }, "Ricomincia dai requisiti");
    const riga = (ok, t) => h("li", { class: ok ? "si" : "no" }, h("b", null, ok ? "Sì" : "No"), h("span", null, t));
    const mostra = () => {
      [a.i, b.i, grave].forEach(x => { x.disabled = aperto; }); fila.replaceChildren(aperto ? rifai : apri); if (!aperto) { dopo.replaceChildren(); return; }
      const r1 = K.trovate >= Number(a.i.value), r2 = K.falsi <= Number(b.i.value), r3 = !grave.checked || K.perse.length === 0, passa = r1 && r2 && r3;
      dopo.replaceChildren(h("div", { class: "m2k11-casi", role: "img", "aria-label": K.trovate + " urgenze trovate su " + K.urgenze + ", " + K.falsi + " falsi allarmi su " + K.ordinarie + " ordinarie." }, Array.from({ length: K.tutte }, (_, i) => h("i", { class: i < K.trovate ? "si" : i < K.urgenze ? "persa" : i < K.urgenze + K.falsi ? "falso" : "" }))),
        h("p", { class: "chiave" }, h("span", null, h("i", { class: "q nuova" }), "urgenza trovata"), h("span", null, h("i", { class: "q err" }), "falso allarme"), h("span", null, h("i", { class: "q passato" }), "ordinaria lasciata in coda")),
        h("div", { class: "barre" }, fascia("Urgenze trovate: " + K.trovate + " su " + K.urgenze, K.trovate, K.urgenze), fascia("Falsi allarmi: " + K.falsi + " su " + K.ordinarie, K.falsi, K.ordinarie)),
        h("ul", { class: "m2k11-esiti" }, riga(r1, "Urgenze: ne chiedevi almeno " + a.i.value + ", sono " + K.trovate + "."), riga(r2, "Falsi allarmi: ne ammettevi " + b.i.value + ", sono " + K.falsi + "."), grave.checked && riga(r3, "Una fuga di gas o un cavo scoperto in coda: " + (K.perse.length ? "da controllare, in coda c'è un'urgenza." : "nessuno."))),
        h("p", { class: passa ? "bene" : "avviso" }, passa ? "I requisiti che hai scritto sono rispettati. I cursori adesso sono fermi: le " + K.tutte + " segnalazioni si usano una volta sola." : "Un requisito non è rispettato. I cursori adesso sono fermi: se il numero visto cambia la regola, la regola non serviva."));
    };
    [a.i, b.i].forEach(x => x.addEventListener("input", etichette)); etichette(); mostra();
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Si parte dai requisiti della lezione. Cambiali come credi, poi apri."), h("div", { class: "manopole" }, a.nodo, b.nodo), h("label", { class: "spunta", for: grave.id }, grave, h("span", null, "Una fuga di gas o un cavo scoperto in coda ferma tutto")), fila, dopo);
  }

  /* scheda 2: il punteggio riguarda le segnalazioni che il criterio ha mandato in coda */
  function rilettura() {
    const L = conti(M2.chiari()), K = conti(M2.dati.nuovi), c = F.cursore("s31-f11-punteggio", "Si rilegge da questo punteggio in su", 1, 20, 20), MAX = Math.max(...L.coda, ...K.coda);
    const conta = (l, p) => l.filter(x => x === p).length, picco = Math.max(...[L.coda, K.coda].flatMap(l => Array.from({ length: MAX + 1 }, (_, p) => conta(l, p))));
    const palco = (nome, k) => { const col = Array.from({ length: MAX + 1 }, (_, p) => h("span", { class: conta(k.perse, p) ? "persa" : "" }, h("i", { style: "height:" + (conta(k.coda, p) ? Math.max(3, 100 * conta(k.coda, p) / picco) : 0) + "%" }))), nodo = h("div", { class: "m2k11-punti", role: "img" }, col); return { nodo: h("div", null, h("p", { class: "piccolo" }, nome), nodo), dipingi: da => { col.forEach((x, p) => x.classList.toggle("su", p >= da)); nodo.setAttribute("aria-label", nome + ": da " + da + " in su ce ne sono " + k.rilette(da) + "."); } }; };
    const g1 = palco("Casi di lavoro: " + (L.coda.length + L.perse.length) + " segnalazioni in coda, per punteggio", L), g2 = palco("Cassetto: " + (K.coda.length + K.perse.length) + " segnalazioni in coda, per punteggio", K), numeri = h("div", { class: "numeri" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const m = () => { const da = Number(c.i.value), rec = L.perse.filter(p => p >= da).length, l = L.coda.filter(p => p >= da).length, k = K.coda.filter(p => p >= da).length, mese = (n, t) => F.mila(MESE.ordinarie * n / t); c.o.textContent = String(da); g1.dipingi(da); g2.dipingi(da);
      numeri.replaceChildren(h("div", null, h("b", null, rec + " su " + L.perse.length), h("span", null, "urgenze perse, recuperate nei casi di lavoro")), h("div", null, h("b", null, l + " su " + L.ordinarie), h("span", null, "ordinarie rilette, casi di lavoro")), h("div", null, h("b", null, k + " su " + K.ordinarie), h("span", null, "ordinarie rilette, cassetto")));
      esito.textContent = (rec === 0 ? "Nessuna delle due urgenze perse viene riletta: abbassa ancora il punteggio. " : rec < L.perse.length ? "Una delle due urgenze perse è recuperata, l'altra ha un punteggio più basso. " : "Tutte e due le urgenze perse vengono rilette. ") + "In un mese d'esempio con " + MESE.ordinarie + " ordinarie le riletture sarebbero circa " + mese(l, L.ordinarie) + " con la prima quota e circa " + mese(k, K.ordinarie) + " con la seconda."; };
    c.i.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole" }, c.nodo), g1.nodo, g2.nodo, h("p", { class: "piccolo m2k11-assi", "aria-hidden": "true" }, h("span", null, "punteggio 0"), h("span", null, "punteggio " + MAX)),
      h("p", { class: "chiave" }, h("span", null, h("i", { class: "q nuova" }), "si rilegge"), h("span", null, h("i", { class: "q passato" }), "resta in coda"), h("span", null, h("i", { class: "q err" }), "punteggio di un'urgenza persa")), numeri, esito,
      h("p", { class: "piccolo" }, "Stai scegliendo il punteggio guardando proprio questi casi: va ancora provato su casi nuovi."));
  }

  /* scheda 3: quali errori si trovano, e la prova del controllo con dieci errori conosciuti */
  const trovati = () => h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Su cento errori, quanti ne sono stati corretti nell'esperimento (Beck e altri, 2025)"), h("div", { class: "m2k11-due" }, [[82, "Refusi"], [31, "Errori che richiedono di aver capito la regola"]].map(([n, t]) => h("div", null, h("div", { class: "m2k11-cento", role: "img", "aria-label": t + ": " + n + " su 100" }, Array.from({ length: 100 }, (_, i) => h("i", { class: i < n ? "si" : "" }))), h("p", null, h("b", null, n + " su 100"), h("span", null, t))))));
  function timbro() {
    const N = 10, c = F.cursore("s31-f11-fermati", "Errori conosciuti che il controllo ferma", 0, N, 3), fila = h("div", { class: "m2k11-dieci", role: "img" }), esito = h("div", { "aria-live": "polite" });
    const m = () => { const k = Number(c.i.value), via = N - k; c.o.textContent = k + " su " + N; fila.replaceChildren(...Array.from({ length: N }, (_, i) => h("i", { class: i < k ? "si" : "" }, i < k ? "fermato" : "passa"))); fila.setAttribute("aria-label", k + " errori fermati, " + via + " passati.");
      esito.replaceChildren(h("p", { class: "esito" }, (via === 0 ? "Non ne passa nessuno." : via === 1 ? "Ne passa 1 su " + N + "." : "Ne passano " + via + " su " + N + ".") + (via >= 7 ? " Hai un timbro." : "")), h("div", { class: "barre" }, fascia("Errori fermati: " + k + " su " + N, k, N))); };
    c.i.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Metti dieci errori conosciuti fra i casi da rivedere, dopo aver avvisato. Quanti ne vengono fermati?"), h("div", { class: "manopole" }, c.nodo), fila, esito, h("p", { class: "piccolo" }, "Numeri d'esempio: quanti ne ferma lo scegli tu con il cursore."));
  }

  /* scheda 4: i gradini, letti dalla tabella della lezione, e la pesca fra gli scartati */
  function gradini(tabella) {
    const G = [...tabella.querySelectorAll("tbody tr")].map(r => [...r.children].map(c => c.textContent)), NOTE = ["La persona ha visto il caso prima di leggere la proposta.", "È il gradino deciso per lo sportello, per tre mesi: la coda si legge ancora tutta.", "Il salto pericoloso. Di solito non lo annuncia nessuno: succede il giorno in cui le persone smettono di arrivare in fondo all'elenco.", "Serve tutto ciò che serve ai gradini più bassi, e in più un modo per fermarlo e per tornare indietro."];
    const pannello = h("dl", { class: "pannello" }), esito = h("p", { class: "esito" }), bott = G.map(([t], i) => h("button", { class: "g" + i, onclick: () => mostra(i) }, h("span", { class: "num" }, String(i + 1)), t));
    const mostra = k => { bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k))); pannello.replaceChildren(h("dt", null, "Che cosa fa"), h("dd", null, G[k][1]), h("dt", null, "Che cosa serve prima"), h("dd", null, G[k][2])); esito.textContent = NOTE[k]; };
    mostra(1); return h("div", { class: "banco" }, h("div", { class: "m2k11-scala" }, bott), h("div", { "aria-live": "polite" }, pannello, esito));
  }
  function pesca() {
    const TUTTE = MESE.ordinarie + 1, c = F.cursore("s31-f11-pesca", "Quante ne peschi, a caso", 50, MESE.ordinarie, 100), celle = Array.from({ length: TUTTE }, () => h("i")), griglia = h("div", { class: "m2k11-mare", role: "img" }, celle), detto = h("p", { class: "esito", "aria-live": "polite" }), attesa = h("p", { class: "piccolo" });
    c.i.step = 50; const persa = Math.floor(TUTTE * .63); celle[persa].className = "persa"; let volte = 0, prese = 0;
    const etichetta = () => { const n = Number(c.i.value); c.o.textContent = n + " su " + TUTTE; attesa.textContent = "A conti fatti la trovi " + uno(100 * n / TUTTE) + " volte su 100."; };
    const azzera = () => { volte = 0; prese = 0; celle.forEach((x, i) => { x.className = i === persa ? "persa" : ""; }); griglia.setAttribute("aria-label", TUTTE + " segnalazioni in coda, una è un'urgenza persa."); detto.textContent = "Non hai ancora pescato."; etichetta(); };
    const tira = quante => { const n = Number(c.i.value); let su, colpi = 0; for (let k = 0; k < quante; k++) { su = new Set(M2.pesca(celle.map((_, i) => i), n)); if (su.has(persa)) colpi++; } volte += quante; prese += colpi;
      celle.forEach((x, i) => { x.className = (su.has(i) ? "presa" : "") + (i === persa ? " persa" : ""); }); griglia.setAttribute("aria-label", n + " segnalazioni pescate su " + TUTTE + "; l'urgenza persa " + (su.has(persa) ? "è" : "non è") + " fra queste.");
      detto.textContent = (quante === 1 ? (colpi ? "Trovata." : "Non era fra queste.") + " " : "") + "Finora: trovata " + prese + (prese === 1 ? " volta" : " volte") + " su " + volte + "."; };
    c.i.addEventListener("input", azzera); azzera();
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Mese d'esempio: in coda ci sono " + MESE.ordinarie + " ordinarie e un'urgenza persa. Pesca a caso, e guarda quanto spesso la trovi."), h("div", { class: "manopole" }, c.nodo), griglia, h("div", { class: "riga" }, h("button", { class: "primo", onclick: () => tira(1) }, "Pesca una volta"), h("button", { onclick: () => tira(100) }, "Pesca cento volte")), detto, attesa,
      h("p", { class: "piccolo" }, "Per gli errori rari si guarda dove sono più probabili, come i punteggi appena sotto la soglia."));
  }

  /* scheda 5: che cosa fa scadere una prova, e il limite sulle uscite a vuoto */
  function scadenze() {
    const N = 50, COSE = [["Il mondo", "Arriva l'inverno, e con lui un tipo di segnalazione che in prova non c'era.", false], ["Il modello", "Il fornitore lo aggiorna, o lo cambi tu.", true], ["Le istruzioni", "Qualcuno aggiunge una frase per risolvere un caso.", true]];
    const celle = h("div", { class: "m2k11-casi", role: "img" }), esito = h("p", { class: "esito", "aria-live": "polite" }), sotto = h("p", { class: "piccolo" });
    const mostra = k => { bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k))); const rotto = COSE[k][2] ? 17 + 14 * (k - 1) : -1; celle.replaceChildren(...Array.from({ length: N }, (_, i) => h("i", { class: i === rotto ? "falso" : "si" }))); celle.setAttribute("aria-label", rotto < 0 ? N + " casi che oggi riescono." : N - 1 + " casi riescono ancora, 1 ha smesso.");
      esito.textContent = COSE[k][1]; sotto.textContent = rotto < 0 ? "Questi sono i " + N + " casi che oggi riescono: si rifanno a ogni cambiamento." : "Esempio: rifatti i " + N + " casi che riuscivano, uno smette. Si guarda che cosa è cambiato."; };
    const bott = COSE.map(([t], i) => h("button", { onclick: () => mostra(i) }, t)); mostra(1);
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Che cosa cambia, dopo la prova? Sotto, una prova di regressione con cinquanta casi"), h("div", { class: "riga" }, bott), esito, celle, sotto);
  }
  function uscite() {
    const K = conti(M2.dati.nuovi), L = conti(M2.chiari()), LIMITE = 15, QUOTE = [["Quote del cassetto", K.trovate / K.urgenze, K.falsi / K.ordinarie, K.falsi + " falsi allarmi su " + K.ordinarie], ["Quote dei casi di lavoro", L.trovate / L.urgenze, L.falsi / L.ordinarie, L.falsi + " falso allarme su " + L.ordinarie], ["Massimo ammesso dal requisito", 1, 8 / 80, "8 falsi allarmi su 80"]];
    const c = F.cursore("s31-f11-impiegato", "Falsi allarmi che l'impiegato ferma", 0, 100, 0), numeri = h("div", { class: "numeri" }), pieno = h("i"), barraV = h("div", { class: "m2k11-vuoto", "aria-hidden": "true" }, pieno, h("em", null, "limite, " + LIMITE)), esito = h("div", { "aria-live": "polite" }); c.i.step = 5; let k = 0;
    const m = () => { const [, trova, falsa, quale] = QUOTE[k], fermi = Number(c.i.value), u = MESE.urgenti * trova, f = MESE.ordinarie * falsa * (1 - fermi / 100), vuoto = 100 * f / (u + f), ok = vuoto <= LIMITE; bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k))); c.o.textContent = fermi + " su 100";
      numeri.replaceChildren(h("div", null, h("b", null, uno(u)), h("span", null, "uscite per un'urgenza")), h("div", null, h("b", null, uno(f)), h("span", null, "uscite per un falso allarme")), h("div", null, h("b", null, uno(vuoto) + "%"), h("span", null, "uscite a vuoto, su tutte le uscite")));
      pieno.style.width = vuoto + "%"; barraV.classList.toggle("oltre", !ok); esito.replaceChildren(h("p", { class: "esito" }, quale + ", " + (fermi ? "e l'impiegato ne ferma " + fermi + " su 100: " : "e la squadra esce a ogni allarme: ") + (ok ? "sei entro il limite di " : "sei sopra il limite di ") + LIMITE + " uscite a vuoto su cento.")); };
    const bott = QUOTE.map(([t], i) => h("button", { onclick: () => { k = i; m(); } }, t)); c.i.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Un limite che fa fermare: più di " + LIMITE + " uscite a vuoto su cento. Da quale raccolta parti?"), h("div", { class: "riga" }, bott), h("div", { class: "manopole m2k11-spazio" }, c.nodo), barraV, numeri, esito,
      h("p", { class: "piccolo" }, "Mese d'esempio: " + MESE.urgenti + " urgenti e " + MESE.ordinarie + " ordinarie. Quanti falsi allarmi ferma l'impiegato la prova non lo ha misurato: il valore lo scegli tu, e qui non ferma nessuna urgenza vera."));
  }

  /* infografica operativa: cinque cose da fare, prima e dopo il cassetto */
  function operativa() {
    const riquadro = (x, y, a, n, t) => [scatola(x, y, 396, a), numero(x + 25, y + 29, n), scritta(x + 48, y + 35, t, { "font-size": 16, "font-weight": 700 })], nota = (x, y, r) => scritta(x, y, r, { "font-size": 13.5, fill: C.due }, 1.4);
    const casella = (x, y, t) => [s("rect", { x, y: y - 12, width: 14, height: 14, rx: 3, fill: C.carta, stroke: C.campo, "stroke-width": 1.5 }), scritta(x + 20, y, t, { "font-size": 13 })];
    const righe = [["Il minimo richiesto", false], ["Gli errori che accetti", false], ["Uno che da solo ferma tutto", true]];
    const passi = ["affianca", "ordina", "filtra", "agisce"];
    const svg = tela(860, 612, "Cinque cose da fare: scrivere i requisiti prima di aprire il cassetto, misurare anche chi fa il lavoro oggi, decidere il gradino di autonomia, provare il controllo umano con errori conosciuti, mettere in calendario la prossima prova.",
      testata("Da portare via", "La scheda di una decisione, prima di mettere in uso"),
      riquadro(28, 98, 238, 1, "I requisiti, prima del cassetto"),
      righe.map(([t, ferma], i) => { const y = 152 + i * 46; return [s("rect", { x: 44, y, width: 364, height: 38, rx: 8, fill: ferma ? C.verde : C.tenue }), scritta(56, y + 24, t, { "font-size": 14, "font-weight": 700, fill: ferma ? "#fff" : C.testo }), ferma ? null : [casella(230, y + 24, "provvisorio"), casella(326, y + 24, "misurato")]]; }),
      nota(44, 312, "Accanto a ognuno segna da dove viene il numero."),
      riquadro(436, 98, 150, 2, "Misura anche chi lo fa oggi"),
      scritta(454, 162, "chi lo fa oggi", { "font-size": 14, "font-weight": 700 }), s("rect", { x: 560, y: 146, width: 250, height: 22, rx: 6, fill: "none", stroke: C.campo, "stroke-width": 1.5, "stroke-dasharray": "5 5" }), scritta(685, 162, "da misurare", { "font-size": 13, "text-anchor": "middle", fill: C.due }),
      scritta(454, 194, "lo strumento", { "font-size": 14, "font-weight": 700 }), s("rect", { x: 560, y: 178, width: 236, height: 22, rx: 6, fill: C.petrolio }), nota(454, 228, "Senza, non sai se migliori o se cambi errori."),
      riquadro(28, 348, 238, 3, "Scegli il gradino, e scrivi che cosa manca"),
      passi.map((t, i) => { const x = 44 + i * 92, a = 34 + i * 26, y = 540 - a; return [s("rect", { x, y, width: 88, height: a, rx: 6, fill: i === 1 ? C.verde : i === 0 ? C.chiaro : C.carta, stroke: i > 1 ? C.campo : "none", "stroke-width": 1.5, "stroke-dasharray": i > 1 ? "5 5" : null }), scritta(x + 44, y + 22, t, { "font-size": 14, "font-weight": 700, "text-anchor": "middle", fill: i === 1 ? "#fff" : i > 1 ? C.due : C.testo })]; }),
      freccia("M180 474 C190 440 210 430 232 442 M221 432 L233 443 L218 449"), nota(44, 432, ["Che cosa servirebbe", "per salire?"]), nota(44, 566, "Può bastare per un gradino e non per il successivo."),
      riquadro(436, 260, 150, 4, "Prova il controllo umano"),
      Array.from({ length: 12 }, (_, i) => { const noto = [2, 6, 9].includes(i), x = 466 + i * 30; return [s("circle", { cx: x, cy: 326, r: 11, fill: noto ? C.petrolio : C.spenta }), noto ? s("circle", { cx: x, cy: 326, r: 14.5, fill: "none", stroke: C.petrolio, "stroke-width": 2 }) : null]; }), nota(454, 366, ["Errori conosciuti fra i casi da rivedere:", "conta quanti ne ferma. Avvisa prima chi controlla."]),
      riquadro(436, 422, 164, 5, "La prossima prova ha una data"),
      s("rect", { x: 456, y: 474, width: 74, height: 66, rx: 8, fill: C.carta, stroke: C.verde, "stroke-width": 2.5 }), s("rect", { x: 456, y: 474, width: 74, height: 20, rx: 8, fill: C.verde }), [0, 1, 2, 3].map(i => [0, 1].map(j => s("rect", { x: 465 + i * 15, y: 502 + j * 16, width: 10, height: 10, rx: 2, fill: i === 2 && j === 1 ? C.verde : C.spenta }))),
      s("rect", { x: 556, y: 478, width: 116, height: 58, rx: 10, fill: C.tinta }), scritta(614, 503, ["a ogni", "cambiamento"], { "font-size": 13, "font-weight": 700, "text-anchor": "middle" }, 1.4), F.versoDestra(677, 507, 699), s("rect", { x: 704, y: 478, width: 112, height: 58, rx: 10, fill: C.chiaro }), scritta(760, 503, ["prova", "di regressione"], { "font-size": 13, "font-weight": 700, "text-anchor": "middle" }, 1.4),
      nota(454, 566, "La prossima prova va in calendario."));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "La scheda di una decisione, prima di mettere in uso")), h("div", { class: "specchio-griglia" },
      h("div", null, h("b", null, "1. I requisiti, prima del cassetto"), h("ul", { class: "spunte" }, righe.map(([t]) => h("li", null, t))), h("p", null, "Accanto a ognuno segna se è provvisorio o misurato.")),
      h("div", null, h("b", null, "2. Misura anche chi lo fa oggi"), h("p", null, "Senza, non sai se migliori o se cambi errori.")),
      h("div", null, h("b", null, "3. Scegli il gradino"), h("div", { class: "m2k11-passi" }, passi.map((t, i) => h("span", { class: "p" + i }, t))), h("p", null, "Scrivi che cosa servirebbe per salire al successivo.")),
      h("div", null, h("b", null, "4. Prova il controllo umano"), h("p", null, "Errori conosciuti fra i casi da rivedere: conta quanti ne ferma. Avvisa prima chi controlla.")),
      h("div", null, h("b", null, "5. La prossima prova ha una data"), h("p", null, "In calendario. E a ogni cambiamento, la prova di regressione."))));
    return F.tavola(svg, stretto, "La scheda di una decisione");
  }

  /* il caso, dalla seconda domanda di controllo della lezione e dalla sua risposta */
  const PASSI = [
    ["Il cassetto dà 45 su 50, il requisito scritto prima era 46. Il sistema farebbe risparmiare molte ore. Qual è la prima cosa che fai?", [
      ["Porto il requisito a 45: è un caso solo di differenza", false, "Se il numero visto cambia la regola, la regola non serviva. Il requisito resta 46, e non è raggiunto."],
      ["Lo metto in uso: 45 e 46 sono quasi uguali", false, "Sono vicinissimi, rispetto all'incertezza della prova. Però la prova non dice che lo strumento basta: dice che con cinquanta casi non si distingue."],
      ["Leggo i cinque errori", true, "Se uno è grave, la discussione sul requisito è finita. Se sono innocui, lo scrivi nella decisione."]]],
    ["I cinque errori sono innocui. Che cosa scrivi del risultato?", [
      ["Che il requisito non è raggiunto, e che cinquanta casi non bastano a distinguere", true, "La forchetta di 45 su 50 va da 79 a 96. Uno strumento appena sufficiente e uno appena insufficiente possono dare tutti e due questo voto."],
      ["Che lo strumento è insufficiente", false, "Il requisito non è raggiunto, questo è vero. Che lo strumento non basti la prova non lo dice: la forchetta arriva a 96, sopra i 46 su 50 richiesti."],
      ["Che il requisito è raggiunto, tenendo conto dell'incertezza", false, "L'incertezza vale nei due versi: la forchetta parte da 79. Il requisito scritto prima era 46, e il risultato è 45."]]],
    ["Le ore risparmiate interessano ancora. Quale strada è corretta?", [
      ["Rifare la prova sugli stessi cinquanta casi, finché ne riescono 46", false, "Il cassetto si usa una volta sola. Servono casi nuovi, e una prova sola anche su quelli."],
      ["Casi nuovi, decidendo prima quanti e con quale requisito, e una prova sola", true, "È una delle due strade. L'altra è un gradino di autonomia più basso, per cui 45 su 50 basta, per esempio «propone e decide una persona», e intanto si raccolgono casi."],
      ["Farlo partire al gradino «filtra», e raccogliere casi mentre lavora", false, "Raccogliere casi mentre lavora va bene, a un gradino più basso. «Filtra» decide che cosa una persona non vedrà, e prima vuole i casi mancati misurati su molti esempi rari."]]]];

  M2.lezioni[11] = [TITOLO, MINUTI + 20, () => {
    const v = vecchia().map(x => typeof x === "function" ? x() : x);
    return [v[0], F.rotta([["Guarda", "s31-f11-guarda"], ["Apri il cassetto", "s31-f11-prova"], ["In uso", "s31-f11-uso"], ["Porta via", "s31-f11-sintesi"], ["Mettiti alla prova", "s31-f11-verifica"]]),
      F.blocco("s31-f11-guarda", concettuale()),
      F.blocco("s31-f11-prova",
        F.scheda(1, "Prima i requisiti, poi il cassetto", "Il requisito è il risultato minimo che la prova deve dare perché lo strumento si usi, e si scrive prima. Scrivi i tuoi, poi apri.", requisiti(), v.slice(1, 11)),
        M2.aggiunte.requisito(2), M2.aggiunte.sfiora(3),
        F.scheda(4, "Due errori che non si somigliano", "Nei casi di lavoro il criterio aveva perso due urgenze, e il punteggio può recuperarle. Abbassa il cursore, e guarda quante segnalazioni in più si devono rileggere.", rilettura(), v.slice(11, 15))),
      F.blocco("s31-f11-uso",
        F.scheda(5, "Anche chi controlla si prova", "«Tanto c'è un controllo umano» è spesso la parte meno provata del sistema. Guarda quali errori si trovano, poi conta quanti ne ferma il controllo.", [trovati(), timbro()], v.slice(15, 19)),
        F.scheda(6, "Un gradino alla volta", "Una prova può bastare per un gradino di autonomia e non per il successivo. Tocca i gradini, poi prova a cercare un errore in una coda che nessuno legge.", [gradini(v[21]), pesca()], v.slice(19, 26)),
        F.scheda(7, "La decisione ha un limite e una data", "Cambiano il mondo, il modello, le istruzioni, e la prova invecchia. La decisione dice anche che cosa fa fermare, e quando si riguarda.", [scadenze(), uscite()], v.slice(26, 35))),
      F.blocco("s31-f11-sintesi", operativa()),
      F.blocco("s31-f11-verifica", F.scheda(8, "Mettiti alla prova: 45 su 50", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "Prima si leggono gli errori. Il requisito resta quello scritto, e per decidere servono casi nuovi o un gradino più basso.")), v[36][0], v[36][1][0])];
  }];
}

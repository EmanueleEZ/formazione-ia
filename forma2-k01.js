"use strict";
/* Forma nuova della lezione «Che cosa dice un nove su dieci» (chiave 1 del modulo 2).
   Il testo completo è quello di valutare-a.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js (window.FORMA).
   Le cinque cose che separano i due numeri si leggono dalla tabella della lezione. I conteggi e le segnalazioni vengono da dati/segnalazioni.json.
   I tre voti delle pescate disegnate (10, 9 e 7) sono quelli nominati nella lezione, e la pagina dice che sono pescate possibili. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { B } = M1, { s, C, scritta, numero, versoDestra, scatola } = F, [TITOLO, MINUTI, vecchia] = M2.lezioni[1];
  const centro = (x, y, righe, attr, passo) => scritta(x, y, righe, { "text-anchor": "middle", ...attr }, passo);
  const pallino = (x, y, r, giusto = true) => s("circle", { cx: x, cy: y, r: giusto ? r : r - 1.25, fill: giusto ? C.verde : C.carta, stroke: giusto ? null : C.petrolio, "stroke-width": giusto ? null : 2.5 });
  const tratto = (d, colore = C.verde, w = 3) => s("path", { d, fill: "none", stroke: colore, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" });
  const righe = nodo => [...nodo.querySelectorAll("tbody tr")].map(r => [...r.children].map(c => c.textContent));
  const chi = dove => (dove.startsWith("Lezioni") ? "Ne parlano le l" : "Ne parla la l") + dove.slice(1) + ".";
  const punti = (n, giusti) => Array.from({ length: n }, (_, i) => h("i", { class: i < giusti ? "" : "no" }));
  const giusta = c => M2.giusto(c, c.v1[0]), parola = u => u ? "urgente" : "ordinaria";

  /* infografica concettuale: dal voto che hai al numero che ti serve, e le cinque cose che li separano. Le cinque si toccano */
  function concettuale(difetti) {
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca una delle cinque cose"), " per leggere come si presenta.");
    const segni = [ /* un segno per ogni cosa che va storta, disegnato in una casella di 58 per 40 */
      (x, y) => [pallino(x + 10, y + 20, 7), s("path", { d: "M" + (x + 23) + " " + (y + 16) + " h11 M" + (x + 23) + " " + (y + 24) + " h11 M" + (x + 32) + " " + (y + 11) + " l-7 18", stroke: C.testo, "stroke-width": 2, "stroke-linecap": "round" }), s("rect", { x: x + 41, y: y + 13, width: 14, height: 14, rx: 2, fill: C.petrolio })],
      (x, y) => [tratto("M" + (x + 5) + " " + (y + 20) + " l6 7 l11 -15"), tratto("M" + (x + 38) + " " + (y + 13) + " l14 14 M" + (x + 52) + " " + (y + 13) + " l-14 14", C.petrolio)],
      (x, y) => [s("rect", { x: x + 3, y: y + 5, width: 52, height: 30, rx: 7, fill: "none", stroke: C.campo, "stroke-width": 1.5, "stroke-dasharray": "4 4" }), pallino(x + 15, y + 20, 5), pallino(x + 29, y + 20, 5)],
      (x, y) => [pallino(x + 10, y + 20, 6, false), pallino(x + 25, y + 20, 6, false), s("circle", { cx: x + 45, cy: y + 20, r: 11, fill: C.petrolio })],
      (x, y) => [pallino(x + 29, y + 20, 5.5), tratto("M" + (x + 42) + " " + (y + 13) + " A15 15 0 1 0 " + (x + 43) + " " + (y + 26), C.petrolio, 2.5), tratto("M" + (x + 34) + " " + (y + 12) + " l9 2 l1 -9", C.petrolio, 2.5)]];
    const pillole = difetti.map(([che, , dove], i) => { const y = 142 + i * 56; return s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": che },
      s("rect", { x: 236, y, width: 388, height: 48, rx: 12, fill: C.carta, stroke: C.bordo, "stroke-width": 1.5 }), segni[i](246, y + 4),
      scritta(316, y + 21, che, { "font-size": 14.5, "font-weight": 700 }), scritta(316, y + 39, dove, { "font-size": 13, fill: C.due })); });
    const dici = (g, i) => { pillole.forEach((x, k) => x.classList.toggle("acceso", k === i)); voce.replaceChildren(B(difetti[i][0] + ". "), "Si presenta così: «" + difetti[i][1] + "». " + chi(difetti[i][2])); };
    pillole.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => dici(g, i))));
    const filo = i => { const y = 166 + i * 56; return s("path", { d: "M206 " + y + " H232 M628 " + y + " H654", stroke: C.campo, "stroke-width": 2.5, "stroke-dasharray": "5 5" }); };
    const X = v => 330 + v * 300, riga = (y, nome, sotto, da, a, detto) => [scritta(48, y - 2, nome, { "font-size": 14.5, "font-weight": 700 }), sotto && scritta(48, y + 17, sotto, { "font-size": 13, fill: C.due }),
      s("line", { x1: X(0), y1: y, x2: X(1), y2: y, stroke: C.spenta, "stroke-width": 2 }), da != null && s("rect", { x: X(da), y: y - 9, width: X(a) - X(da), height: 18, rx: 9, fill: C.celeste }), pallino(X(.9), y, 7), scritta(650, y + 5, detto, { "font-size": 13.5, "font-weight": 700 })];
    const svg = F.tela(860, 676, "A sinistra il voto che hai: 9 su 10, su dieci casi provati. A destra il numero che ti serve: come andrà con i prossimi trecento. In mezzo cinque cose che possono separarli: casi diversi da quelli veri, risposta attesa discutibile, pochi casi, errori diversi in un voto solo, casi già usati per correggere. Sotto, le due domande dietro lo stesso voto: quanto farebbe su quegli stessi casi, e quanto su tutti i casi di quel tipo, con un margine più largo.",
      F.testata("Dal voto al numero che ti serve", "Che cosa sta fra dieci casi e i prossimi trecento"),
      numero(43, 116, 1), scritta(66, 122, "Il voto che hai", { "font-size": 16, "font-weight": 700 }),
      scatola(28, 142, 174, 272), Array.from({ length: 10 }, (_, i) => pallino(59 + (i % 5) * 28, 176 + Math.floor(i / 5) * 30, 10, i < 9)),
      centro(115, 272, "9 su 10", { "font-size": 32, "font-weight": 700 }), centro(115, 312, ["Riguarda", "quei dieci casi."], { "font-size": 14.5 }), centro(115, 370, ["Lo conosci", "con esattezza."], { "font-size": 14.5, "font-weight": 700, fill: C.verde }),
      numero(251, 116, 2), scritta(274, 122, "Che cosa può separarli", { "font-size": 16, "font-weight": 700 }), difetti.map((_, i) => filo(i)), pillole,
      numero(673, 116, 3), scritta(696, 122, "Quello che serve", { "font-size": 16, "font-weight": 700 }),
      scatola(658, 142, 174, 272, { "stroke-dasharray": "6 5", stroke: C.campo }), Array.from({ length: 300 }, (_, i) => s("circle", { cx: 674 + (i % 25) * 5.92, cy: 160 + Math.floor(i / 25) * 6, r: 2, fill: C.campo })),
      centro(745, 272, "? su 300", { "font-size": 32, "font-weight": 700 }), centro(745, 312, ["Come andrà con", "i prossimi casi."], { "font-size": 14.5 }), centro(745, 370, ["Si può", "solo stimare."], { "font-size": 14.5, "font-weight": 700, fill: C.petrolio }),
      numero(43, 452, 4), scritta(66, 458, "Dietro lo stesso voto ci sono due domande", { "font-size": 16, "font-weight": 700 }),
      scatola(28, 478, 804, 172), riga(508, "Il voto della prova", null, null, null, "lo conosci"),
      riga(549, "Su quegli stessi casi?", "in media, rifacendola molte volte", .8, .97, "lo stimi"),
      riga(599, "Su tutti i casi di quel tipo?", "anche quelli che non hai provato", .58, .99, ["lo stimi con un", "margine più largo"]),
      scritta(48, 638, "È uno schema: la larghezza delle due fasce non è una misura.", { "font-size": 13, fill: C.due }));
    const spiega = h("p", { class: "m2k01-dice", "aria-live": "polite" });
    const voci = difetti.map(([che, come, dove]) => { const li = h("li", { tabindex: 0, role: "button" }, che), apri = () => { spiega.textContent = "Si presenta così: «" + come + "». " + chi(dove); li.append(spiega); }; li.addEventListener("click", apri); li.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); apri(); } }); return li; });
    const giu = () => h("div", { class: "freccia", "aria-hidden": "true" }), fascia = (nome, sotto, da, a, detto) => h("div", { class: "m2k01-fascia" }, h("b", null, nome), sotto && h("span", null, sotto), h("div", { class: "m2k01-binario", "aria-hidden": "true" }, da != null && h("u", { style: "left:" + da * 100 + "%;right:" + (100 - a * 100) + "%" }), h("i")), h("em", null, detto));
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Dal voto al numero che ti serve"), h("b", null, "Che cosa sta fra dieci casi e i prossimi trecento")),
      h("div", { class: "info-flusso" }, h("div", { class: "info-passo" }, h("span", { class: "num" }, "1"), h("b", null, "Il voto che hai: 9 su 10"), h("div", { class: "m2k01-punti dieci", "aria-hidden": "true" }, punti(10, 9)), h("p", { class: "piccolo" }, "Riguarda quei dieci casi. Lo conosci con esattezza.")), giu(),
        h("div", { class: "info-passo" }, h("span", { class: "num" }, "2"), h("b", null, "Che cosa può separarli"), h("p", { class: "piccolo" }, "Tocca una voce per leggere come si presenta."), h("ol", { class: "pila m2k01-pila" }, voci)), giu(),
        h("div", { class: "info-passo" }, h("span", { class: "num" }, "3"), h("b", null, "Quello che serve: ? su 300"), h("p", { class: "piccolo" }, "Come andrà con i prossimi casi. Si può solo stimare."))),
      h("div", { class: "info-passo m2k01-domande" }, h("span", { class: "num" }, "4"), h("b", null, "Dietro lo stesso voto ci sono due domande"), fascia("Il voto della prova", null, null, null, "lo conosci"), fascia("Su quegli stessi casi?", "in media, rifacendola molte volte", .8, .97, "lo stimi"), fascia("Su tutti i casi di quel tipo?", "anche quelli che non hai provato", .58, .99, "lo stimi con un margine più largo"), h("p", { class: "piccolo" }, "È uno schema: la larghezza delle due fasce non è una misura.")));
    return F.tavola(svg, stretto, "Dal voto al numero che ti serve", h("div", { class: "solo-largo" }, voce));
  }

  /* scheda 1: quattro segnalazioni vere della prova. Prima decide chi studia, poi si vedono la risposta attesa e quella dell'assistente */
  const SCELTE = [[161, "Il vetro penzola sopra la panchina: se cade, qualcuno si taglia."], [18, "La palestra è già chiusa, e nessuno può farsi male. Il modello ha dato l'allarme lo stesso."], [14, "Fra le foglie c'è un tombino senza coperchio, sul marciapiede."], [86, "Foglie secche in un'aiuola, e il marciapiede è pulito."]];
  function smista() {
    const casi = SCELTE.map(([n, perche]) => ({ c: M2.dati.casi.find(x => x.n === n), perche })), corpo = h("div", { "aria-live": "polite" }), mie = []; let k = 0;
    const mostra = () => {
      if (k === casi.length) { const mio = casi.filter(({ c }, i) => mie[i] === M2.urgente(c)).length, suo = casi.filter(({ c }) => giusta(c)).length;
        corpo.replaceChildren(h("div", { class: "numeri" }, h("div", null, B(mio + " su " + casi.length), h("span", null, "le tue uguali alla risposta attesa")), h("div", null, B(suo + " su " + casi.length), h("span", null, "quelle dell'assistente"))),
          h("p", { class: "m2k01-nota" }, "Ora hai un voto. Racconta queste quattro segnalazioni."), h("div", { class: "riga" }, h("button", { onclick: () => { k = 0; mie.length = 0; mostra(); } }, "Ricomincia"))); return; }
      const { c, perche } = casi[k], esito = h("div"), casella = (t, x, forte) => h("div", { class: forte || null }, h("span", null, t), B(x));
      const decidi = u => { if (mie[k] != null) return; mie[k] = u; bott.forEach((b, i) => { b.disabled = true; b.setAttribute("aria-pressed", String((i === 0) === u)); }); const attesa = M2.urgente(c), data = c.v1[0] === 1;
        esito.append(h("div", { class: "m2k01-tre" }, casella("La tua", parola(u), u === attesa ? "si" : "no"), casella("Risposta attesa", parola(attesa)), casella("Risposta dell'assistente", parola(data), data === attesa ? "si" : "no")), h("p", { class: "m2k01-nota" }, perche),
          h("div", { class: "riga" }, h("button", { class: "primo", onclick: () => { k++; mostra(); } }, k === casi.length - 1 ? "Guarda i due voti" : "Prossima segnalazione"))); };
      const bott = [h("button", { "aria-pressed": "false", onclick: () => decidi(true) }, "Urgente"), h("button", { "aria-pressed": "false", onclick: () => decidi(false) }, "Ordinaria")];
      corpo.replaceChildren(h("p", { class: "passo-segnalazione" }, "Segnalazione " + (k + 1) + " di " + casi.length), h("blockquote", { class: "m2k01-lettera" }, "«" + c.x + "»"), h("div", { class: "riga" }, bott), esito);
    };
    mostra(); return h("div", { class: "banco" }, corpo, h("p", { class: "piccolo m2k01-fondo" }, "Sono quattro delle 320 segnalazioni della prova, scelte da noi, con i loro errori di battitura."));
  }

  /* scheda 2: i cinque pezzi di una prova, sul caso della palestra. Se ne toglie uno e si legge che cosa manca */
  function pezzi() {
    const PEZZI = [["Il caso", "la palestra già chiusa", "Il caso deve essere uguale a ciò che il sistema riceverà nell'uso. Se non lo è, puoi avere un voto ottimo in prova e mediocre dal primo giorno."],
      ["La risposta attesa", "ordinaria", "Non hai niente con cui confrontare la risposta dell'assistente. La risposta attesa la decide prima chi ha il diritto di decidere."],
      ["La risposta data", "urgente", "Se non la conservi, fra un mese non saprai perché un voto era basso."],
      ["Il voto", "sbagliata", "È la regola con cui si confrontano le due risposte. Con una parola sola è facile, con una lettera no."],
      ["La decisione", "«se ne risolve almeno tanti lo mettiamo in uso»", "È il pezzo che manca più spesso. Se qualunque risultato porta alla stessa scelta, conviene risparmiarsi la prova. La soglia si scrive prima di vedere il numero."]];
    const dice = h("p", { class: "m2k01-nota", "aria-live": "polite" }, "Tocca un pezzo per toglierlo."); let via = -1;
    const bott = PEZZI.map(([nome, che], i) => h("button", { class: "m2k01-pezzo", "aria-pressed": "false", onclick: () => { via = via === i ? -1 : i; mostra(); } }, h("span", { class: "num" }, String(i + 1)), h("b", null, nome), h("span", { class: "che" }, che)));
    const mostra = () => { bott.forEach((b, i) => { b.setAttribute("aria-pressed", String(i === via)); b.classList.toggle("via", i === via); b.querySelector(".che").textContent = i === via ? "manca" : i === 3 && via === 1 ? "?" : PEZZI[i][1]; });
      dice.replaceChildren(...(via < 0 ? ["Tocca un pezzo per toglierlo."] : [B("Senza «" + PEZZI[via][0].toLowerCase() + "». "), PEZZI[via][2]])); };
    return h("div", { class: "banco" }, h("div", { class: "m2k01-pezzi" }, bott), dice);
  }

  /* scheda 3: la raccolta intera e tre pescate possibili */
  function trePescate() {
    const tutti = M2.chiari(), ok = tutti.filter(giusta).length, riga = (n, detto) => h("div", null, h("b", null, n + " su 10"), h("span", { class: "m2k01-punti dieci", "aria-hidden": "true" }, punti(10, n)), h("span", { class: "detto" }, detto));
    return h("figure", { class: "m2k01-pescate" }, h("div", { class: "campo280" }, h("b", null, ok + " giuste su " + tutti.length), h("div", { class: "m2k01-punti", role: "img", "aria-label": "Le " + tutti.length + " segnalazioni con risposta chiara: " + ok + " giuste e " + (tutti.length - ok) + " sbagliate" }, tutti.map(c => h("i", { class: giusta(c) ? "" : "no" })))),
      h("div", { class: "freccia", "aria-hidden": "true" }), h("div", { class: "tre" }, h("b", null, "Tre pescate possibili, da dieci casi"), riga(10, "festeggia"), riga(9, "è il voto del titolo"), riga(7, "butta via tutto")),
      h("figcaption", null, "Un pallino è una segnalazione: pieno se l'assistente ha dato la risposta attesa, vuoto se ha sbagliato. Lo strumento è lo stesso in tutte e tre le pescate."));
  }

  /* scheda 4: le due domande con le risposte vere. Le 110 difficili sono state date cinque volte all'assistente */
  function dueDomande() {
    const ripetuti = M2.dati.casi.filter(c => c.v1.length === 5 && c.t !== "a"), A = h("div", { class: "m2k01-scala", role: "img" }), D = h("div", { class: "m2k01-scala", role: "img" }), esito = h("p", { class: "m2k01-nota", "aria-live": "polite" }), storia = [];
    const largo = v => Math.max(...v) - Math.min(...v), fra = v => largo(v) ? "va da " + Math.min(...v) + " a " + Math.max(...v) + " su 10" : "è sempre " + v[0] + " su 10";
    const disegna = (dove, voti) => { dove.replaceChildren(...Array.from({ length: 11 }, (_, k) => h("span", null, voti.filter(v => v === k).map(() => h("i")), h("small", null, String(k))))); dove.setAttribute("aria-label", "Voti: " + voti.join(", ") + " su 10"); };
    const pesca = () => { const p = M2.pesca(ripetuti, 50), stessi = [0, 1, 2, 3, 4].map(i => p.slice(0, 10).filter(c => M2.giusto(c, c.v1[i])).length), altri = [0, 1, 2, 3, 4].map(j => p.slice(j * 10, j * 10 + 10).filter(giusta).length);
      storia.push(Math.sign(largo(altri) - largo(stessi))); disegna(A, stessi); disegna(D, altri); const n = storia.length, q = storia.filter(x => x > 0).length;
      esito.textContent = "Sugli stessi dieci casi il voto " + fra(stessi) + ". Su dieci casi ogni volta diversi " + fra(altri) + "." + (n > 1 ? " In " + n + " pesche la seconda fila è stata più larga " + q + (q === 1 ? " volta" : " volte") + " su " + n + "." : ""); };
    pesca();
    return h("div", { class: "banco" }, h("p", null, B("Gli stessi dieci casi, provati cinque volte")), A, h("p", { class: "m2k01-secondo" }, B("Cinque volte dieci casi diversi")), D, esito, h("div", { class: "riga" }, h("button", { class: "primo", onclick: pesca }, "Pesca altri casi")),
      h("p", { class: "piccolo" }, "Ogni quadretto è una prova da dieci casi, messa sotto il suo voto. Le risposte sono vere: la pagina pesca dalle " + ripetuti.length + " segnalazioni che abbiamo dato cinque volte all'assistente. Sono quelle in cui il tono inganna: per questo i voti sono di solito più bassi che nella scheda 3."));
  }

  /* scheda 5: ogni segnale si abbina alla riga della tabella della lezione che lo descrive */
  function diagnosi(difetti) {
    const ORDINE = [2, 0, 4, 1, 3], corpo = h("div", { "aria-live": "polite" }); let k = 0;
    const mostra = () => { const giusto = ORDINE[k], esito = h("div"); let fatto = false;
      const bott = difetti.map(([che], i) => h("button", { "aria-pressed": "false", onclick: e => { if (fatto) return; const b = e.currentTarget; b.disabled = true; b.setAttribute("aria-pressed", "true"); b.classList.add(i === giusto ? "si" : "no");
        if (i !== giusto) { esito.replaceChildren(h("p", { class: "avviso" }, B("Non questa. "), "Si presenta in un altro modo: «" + difetti[i][1] + "».")); return; }
        fatto = true; bott.forEach(x => { x.disabled = true; }); esito.replaceChildren(h("p", { class: "bene" }, B("Sì. "), chi(difetti[i][2])), h("div", { class: "riga" }, h("button", { onclick: () => { k = (k + 1) % ORDINE.length; mostra(); } }, k === ORDINE.length - 1 ? "Ricomincia dal primo" : "Un altro segnale"))); } }, che));
      corpo.replaceChildren(h("p", { class: "passo-segnalazione" }, "Segnale " + (k + 1) + " di " + ORDINE.length), h("p", { class: "quesito" }, "«" + difetti[giusto][1] + "»"), h("p", { class: "piccolo" }, "Quale delle cinque cose si presenta così?"), h("div", { class: "m2k01-cause" }, bott), esito); };
    mostra(); return h("div", { class: "banco" }, corpo);
  }

  /* infografica operativa: la prova, prima e dopo */
  function operativa() {
    const titolo = (x, y, n, t) => [numero(x, y, n), scritta(x + 23, y + 6, t, { "font-size": 16, "font-weight": 700 })], casella = (x, y, w, a, attr, testo, colore = C.testo) => [s("rect", { x, y, width: w, height: a, rx: 10, ...attr }), centro(x + w / 2, y + a / 2 + 5, testo, { "font-size": 14.5, "font-weight": 700, fill: colore })];
    const col = [[456, 92, "caso"], [548, 80, "attesa"], [628, 100, "risposta"], [728, 84, "voto"]];
    const svg = F.tela(860, 668, "La prova, prima e dopo. Prima: scrivi la decisione e di' a quali casi futuri vuoi estendere il risultato. Dopo: conserva le risposte insieme ai voti e scrivi il conteggio accanto alla percentuale.",
      F.testata("Da portare via", "Una prova, prima e dopo"),
      scritta(28, 116, "Prima di provare", { "font-size": 15, "font-weight": 700, fill: C.verde }), s("line", { x1: 158, y1: 111, x2: 832, y2: 111, stroke: C.verde, "stroke-width": 2 }),
      scatola(28, 130, 396, 232), titolo(55, 160, 1, "Scrivi la decisione"),
      s("rect", { x: 48, y: 218, width: 148, height: 56, rx: 10, fill: C.tinta, stroke: C.petrolio, "stroke-width": 2 }), centro(122, 241, ["Ne risolve", "almeno tot?"], { "font-size": 14.5, "font-weight": 700 }, 1.3),
      tratto("M202 236 L252 212 M244 208 L253 211 L249 220"), tratto("M202 256 L252 280 M249 272 L253 281 L244 284", C.campo), scritta(212, 209, "sì", { "font-size": 14, "font-weight": 700 }), scritta(210, 292, "no", { "font-size": 14, "font-weight": 700 }),
      casella(260, 188, 146, 46, { fill: C.verde }, "lo uso per questo", "#fff"), casella(260, 258, 146, 46, { fill: C.carta, stroke: C.campo, "stroke-width": 1.5, "stroke-dasharray": "6 5" }, "non lo uso"),
      scritta(48, 340, "Il tot lo scrivi adesso, prima di vedere il numero.", { "font-size": 13.5, fill: C.due }),
      scatola(436, 130, 396, 232), titolo(463, 160, 2, "A quali casi estendi il risultato?"),
      scatola(456, 196, 112, 92, { fill: C.chiaro, stroke: "none" }), Array.from({ length: 10 }, (_, i) => pallino(472 + (i % 5) * 20, 220 + Math.floor(i / 5) * 22, 7, i < 9)), centro(512, 275, "i casi provati", { "font-size": 13 }), versoDestra(576, 242, 606),
      s("rect", { x: 614, y: 184, width: 198, height: 116, rx: 14, fill: "none", stroke: C.petrolio, "stroke-width": 2, "stroke-dasharray": "7 6" }), Array.from({ length: 60 }, (_, i) => s("circle", { cx: 630 + (i % 12) * 15.1, cy: 201 + Math.floor(i / 12) * 14.5, r: 4, fill: C.celeste })), centro(713, 287, "quali casi futuri?", { "font-size": 14.5, "font-weight": 700 }),
      scritta(456, 324, ["Dillo ad alta voce. Se non sai descriverli,", "non sei pronto a provare."], { "font-size": 13.5, fill: C.due }, 1.4),
      scritta(28, 400, "Quando hai il risultato", { "font-size": 15, "font-weight": 700, fill: C.verde }), s("line", { x1: 206, y1: 395, x2: 832, y2: 395, stroke: C.verde, "stroke-width": 2 }),
      scatola(28, 414, 396, 228), titolo(55, 444, 3, "Accanto alla percentuale, il conteggio"),
      centro(110, 504, "9 su 10", { "font-size": 17, "font-weight": 700 }), Array.from({ length: 10 }, (_, i) => pallino(74 + (i % 5) * 18, 536 + Math.floor(i / 5) * 18, 6.5, i < 9)), centro(110, 604, "90%", { "font-size": 15, "font-weight": 700, fill: C.due }),
      centro(302, 504, "900 su 1.000", { "font-size": 17, "font-weight": 700 }), Array.from({ length: 1000 }, (_, i) => s("rect", { x: 203 + Math.floor(i / 20) * 4, y: 516 + (i % 20) * 3.6, width: 3, height: 2.7, fill: i < 900 ? C.verde : C.celeste })), centro(302, 604, "90%", { "font-size": 15, "font-weight": 700, fill: C.due }),
      scritta(48, 628, "La stessa percentuale, e valgono in modo molto diverso.", { "font-size": 13.5, fill: C.due }),
      scatola(436, 414, 396, 228), titolo(463, 444, 4, "Conserva le risposte, insieme ai voti"),
      s("rect", { x: 628, y: 466, width: 100, height: 116, rx: 10, fill: C.chiaro }), col.map(([x, w, t]) => centro(x + w / 2, 486, t, { "font-size": 13.5, "font-weight": 700 })), [0, 1, 2].map(r => [s("line", { x1: 456, y1: 495 + r * 28, x2: 812, y2: 495 + r * 28, stroke: C.bordo, "stroke-width": 1.5 }), [0, 1, 2].map(c => s("rect", { x: col[c][0] + 12, y: 506 + r * 28, width: [[62, 48, 66], [48, 56, 48], [70, 56, 48]][r][c], height: 7, rx: 3.5, fill: c === 2 ? C.verde : C.spenta })), pallino(770, 509.5 + r * 28, 6.5, r !== 1)]),
      scritta(456, 606, ["Il voto dice che qualcosa non va,", "le risposte dicono che cosa."], { "font-size": 13.5, fill: C.due }, 1.4));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Una prova, prima e dopo")), h("div", { class: "specchio-griglia" },
      h("div", null, h("span", { class: "m2k01-quando" }, "Prima di provare"), h("b", null, "Scrivi la decisione"), h("ul", { class: "chip" }, ["Ne risolve almeno tot: lo uso per questo", "Altrimenti: non lo uso"].map(x => h("li", null, x))), h("p", null, "Il tot lo scrivi adesso, prima di vedere il numero.")),
      h("div", null, h("span", { class: "m2k01-quando" }, "Prima di provare"), h("b", null, "A quali casi estendi il risultato?"), h("p", null, "Dillo ad alta voce. Se non sai descriverli, non sei pronto a provare.")),
      h("div", null, h("span", { class: "m2k01-quando" }, "Quando hai il risultato"), h("b", null, "Accanto alla percentuale, il conteggio"), h("ul", { class: "chip" }, ["9 su 10", "900 su 1.000"].map(x => h("li", null, x))), h("p", null, "Sono entrambi 90%, e valgono in modo molto diverso.")),
      h("div", null, h("span", { class: "m2k01-quando" }, "Quando hai il risultato"), h("b", null, "Conserva le risposte, insieme ai voti"), h("p", null, "Il voto dice che qualcosa non va, le risposte dicono che cosa."))));
    return F.tavola(svg, stretto, "Una prova, prima e dopo");
  }

  /* il caso: dalla prima domanda di controllo della lezione e dalla sua risposta completa */
  const PASSI = [
    ["Un collega prova un assistente su dodici richieste arrivate la settimana scorsa: undici giuste. Scrive al capo: «L'assistente ha un'accuratezza del 92%». Che cosa c'è di vero nella frase?", [
      ["Nei prossimi mesi ne risolverà 92 su 100", false, "Questo è il secondo numero, e il collega non lo ha misurato: lo ha stimato su dodici casi di una sola settimana."],
      ["Su quelle dodici richieste ne ha risolte undici", true, "È il voto della prova. La frase però parla dell'assistente in generale, e quello è un altro numero."],
      ["Niente: dodici casi non dicono niente", false, "Il conteggio è vero, ed è un buon segnale. È ancora troppo piccolo per una percentuale."]]],
    ["Come riscrivi la frase per il capo?", [
      ["«Su dodici richieste della settimana scorsa ne ha risolte undici. Per sapere come andrà servono più casi, presi da periodi diversi»", true, "Dice quali casi sono stati provati, quanti ne ha risolti e che cosa serve per parlare dei prossimi mesi."],
      ["«L'assistente ha un'accuratezza del 91,7%»", false, "Il decimale in più non aggiunge casi: restano dodici richieste di una sola settimana, e la frase parla ancora dell'assistente in generale."],
      ["«L'assistente sbaglia una richiesta ogni dodici»", false, "È lo stesso salto, detto dalla parte degli errori: da dodici richieste a tutte quelle che arriveranno."]]],
    ["La frase adesso è onesta. Che cosa manca ancora al capo?", [
      ["La stessa prova, rifatta sulle stesse dodici richieste", false, "Rifatta molte volte, aiuterebbe a stimare quanto fa in media su quelle dodici. Di casi nuovi non ne porta."],
      ["Un voto più alto, per stare tranquillo", false, "Anche con un voto più alto, se qualunque risultato porta alla stessa scelta la prova è una cerimonia."],
      ["Quale decisione deve prendere, e quale risultato la cambierebbe", true, "È il pezzo che manca più spesso. Va scritto prima: dopo aver visto il numero, quasi ogni numero sembra sufficiente."]]]];

  M2.lezioni[1] = [TITOLO, MINUTI, () => { const v = vecchia().map(x => typeof x === "function" ? x() : x), difetti = righe(v[17]); return [
    h("p", { class: "apertura" }, "Una prova serve a sapere quanto ti puoi fidare di uno strumento prima di affidargli un lavoro. Gli dai alcuni casi di cui conosci già la risposta giusta, confronti, conti: il risultato è un voto. Questa lezione mostra i pezzi di una prova e spiega di che cosa parla quel voto."), v[0], F.rotta([["Guarda", "s31-f01-guarda"], ["Com'è fatta una prova", "s31-f01-prova"], ["I due numeri", "s31-f01-numeri"], ["Porta via", "s31-f01-sintesi"], ["Mettiti alla prova", "s31-f01-verifica"]]),
    F.blocco("s31-f01-guarda", concettuale(difetti)),
    F.blocco("s31-f01-prova",
      F.scheda(1, "Il lavoro dello sportello", "Un Comune vuole dividere le segnalazioni in due gruppi: le urgenti alla squadra reperibile, le ordinarie in coda. Decidi tu, poi guarda che cosa ha risposto l'assistente.", smista(), [v[1], v[2], v[3], v[4], v[5]]),
      F.scheda(2, "I cinque pezzi di una prova", "Ecco una prova intera, su una segnalazione sola. Togli un pezzo alla volta e leggi che cosa manca.", pezzi(), [v[6], v[7], v[8]])),
    F.blocco("s31-f01-numeri",
      F.scheda(3, "Lo stesso assistente, voti diversi", "Le risposte sono già scritte: cambia soltanto quali dieci casi capitano. Fai qualche prova da dieci, poi passa a cento.", [trePescate(), v[11]], [v[9], v[10], v[12]]),
      F.scheda(4, "Un voto, due domande", "Quanto farebbe su quegli stessi casi? E quanto su tutti i casi di quel tipo? Pesca, e guarda quale delle due file si allarga.", dueDomande(), [v[13], v[14]]),
      F.scheda(5, "Come si presenta ognuna", "Cinque cose possono separare i due numeri. Abbina ogni segnale alla riga della tabella che lo descrive.", diagnosi(difetti), [v[15], v[16], v[17], v[18]])),
    F.blocco("s31-f01-sintesi", operativa()),
    F.blocco("s31-f01-verifica", F.scheda(6, "Mettiti alla prova: undici su dodici", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "Quando qualcuno ti porta un numero, chiedi per prima cosa a quale domanda risponde: quella sui casi provati o quella su tutti.")), v[20][0], v[20][1][1])];
  }];
}

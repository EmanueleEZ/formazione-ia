"use strict";
/* Bozza, non caricata da index.html: forma nuova della lezione «Quanto sappiamo di quello che succede dentro» (chiave 9).
   Il testo completo è quello di modello-c.js: i suoi nodi vengono riusati, non copiati, e i giudizi della tabella si leggono dalla tabella. I pezzi comuni vengono da forma-a.js (window.FORMA).
   Le parole, le caselle e la fascia di dieci numeri sono esempi, e la pagina lo dice. */
{
  const F = window.FORMA, { B } = M1, { s, C, scritta, numero, versoDestra, scatola } = F, [TITOLO, MINUTI, vecchia] = M1.lezioni[9];
  const centro = (x, y, righe, attr, passo) => scritta(x, y, righe, { "text-anchor": "middle", ...attr }, passo);
  const chiudi = (passi, frase) => { const n = F.casoAPassi(passi); /* casoAPassi chiude con una frase scritta per la lezione 1: qui si mette quella di questo caso */
    n.addEventListener("click", () => { const p = n.querySelector(".bene"); if (p?.textContent.startsWith("Caso chiuso.")) p.lastChild.textContent = p.lastChild.textContent.replace(/ Il metodo è sempre lo stesso.*$/, " " + frase); }); return n; };

  /* infografica concettuale: dagli strumenti all'ipotesi, dall'ipotesi alla prova. Gli strumenti si toccano, e la spiegazione è quella dell'elenco della lezione */
  function concettuale(elenco) {
    const testi = [...elenco.children].map(li => { const t = li.textContent, k = t.indexOf(": "); return t.slice(k + 2, k + 3).toUpperCase() + t.slice(k + 3); });
    const VOCI = [["Le lenti", "che cosa si legge in un punto", testi[0]], ["I dizionari", "concetti a cui dare un nome", testi[1]], ["I grafi", "quale concetto ne attiva un altro", testi[2]],
      ["Il racconto del modello", "come dice di aver fatto", "Dà affermazioni da controllare, e non è un verbale. Su 36 più 59 ha descritto il riporto; dentro, i ricercatori hanno visto altro."], ["Gli interventi", "spegnere, scambiare, accendere a forza", testi[3]]];
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca un riquadro"), " per leggere che cosa dà e dove inganna.");
    const attiva = (elementi, evento, dici) => elementi.forEach((g, i) => { const scegli = () => { elementi.forEach((x, k) => x.classList.toggle("acceso", k === i)); dici(g, i); }; evento.forEach(e => g.addEventListener(e, scegli)); });
    const tratto = { fill: "none", stroke: C.verde, "stroke-width": 3.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, Y = [146, 206, 266, 344];
    const carte = VOCI.slice(0, 4).map(([nome, sotto], i) => s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": nome }, s("rect", { x: 214, y: Y[i], width: 230, height: 52, rx: 12, fill: C.carta, stroke: C.petrolio, "stroke-width": 1.5, "stroke-dasharray": i === 3 ? "6 5" : null }), scritta(228, Y[i] + 22, nome, { "font-size": 15, "font-weight": 700 }), s("g", { class: "k09-sotto" }, scritta(228, Y[i] + 41, sotto, { "font-size": 13, fill: C.due }))));
    const intervento = s("g", { class: "strato k09-scuro", tabindex: 0, role: "button", "aria-label": VOCI[4][0] }, s("rect", { x: 666, y: 146, width: 166, height: 104, rx: 14, fill: C.verde }), centro(749, 176, "Un intervento", { "font-size": 15.5, "font-weight": 700, fill: "#fff" }), s("g", { class: "k09-sotto" }, centro(749, 199, ["spegnere, scambiare,", "accendere a forza"], { "font-size": 13.5, fill: C.chiaro })));
    const zone = [...carte, intervento]; attiva(zone, ["click", "mouseenter", "focus"], (_, i) => voce.replaceChildren(B(VOCI[i][0] + ". "), VOCI[i][2]));
    const COPPIE = [C.petrolio, C.celeste, C.verde, C.campo, C.spenta], punti = Array.from({ length: 72 }, (_, i) => { const x = 43 + (i % 8) * 17, y = 163 + Math.floor(i / 8) * 17, a = (i * 7) % 5, b = (a + 1 + (i * 3) % 4) % 5; return [s("path", { d: "M" + x + " " + (y - 6) + " A6 6 0 0 0 " + x + " " + (y + 6) + "Z", fill: COPPIE[a] }), s("path", { d: "M" + x + " " + (y - 6) + " A6 6 0 0 1 " + x + " " + (y + 6) + "Z", fill: COPPIE[b] })]; });
    const capo = (x, n, t) => [numero(x, 116, n), scritta(x + 22, 122, t, { "font-size": 16, "font-weight": 700 })];
    const svg = F.tela(860, 612, "Dentro il modello ogni numero partecipa a tanti concetti. Lenti, dizionari, grafi e il racconto del modello danno un'ipotesi. Solo un intervento la trasforma in una prova, se il comportamento cambia. Quasi tutte le prove sono su modelli aperti, spesso piccoli; sui modelli che usi ogni giorno le hanno fatte, quando le hanno fatte, le aziende che li vendono.",
      F.testata("Dall'ipotesi alla prova", "Come si guarda dentro un modello"),
      capo(43, 1, "I numeri"), scatola(28, 146, 150, 166), punti, scritta(28, 336, ["Ogni numero partecipa", "a tanti concetti. Da solo,", "di solito, non dice niente."], { "font-size": 13, fill: C.due }), versoDestra(183, 232, 208),
      capo(229, 2, "Che cosa si guarda"), carte, s("path", { d: "M450 172 H464 V370 H450 M450 292 H464 M450 232 H464", ...tratto }), versoDestra(464, 232, 490),
      capo(513, 3, "L'ipotesi"), s("rect", { x: 498, y: 178, width: 134, height: 108, rx: 14, fill: C.tinta, stroke: C.petrolio, "stroke-width": 2 }), centro(565, 215, "Un'ipotesi", { "font-size": 16, "font-weight": 700 }), centro(565, 240, ["plausibile,", "non dimostrata"], { "font-size": 14, fill: C.due }), versoDestra(637, 232, 660),
      capo(681, 4, "La prova"), intervento, s("path", { d: "M749 256 V270 M742 265 L749 273 L756 265", ...tratto }), centro(749, 294, "Il comportamento cambia?", { "font-size": 13.5, "font-weight": 700 }),
      s("rect", { x: 666, y: 308, width: 79, height: 88, rx: 12, fill: C.chiaro, stroke: C.verde, "stroke-width": 2 }), centro(705.5, 334, "Sì", { "font-size": 16, "font-weight": 700 }), centro(705.5, 357, ["è una", "prova"], { "font-size": 14 }),
      s("rect", { x: 753, y: 308, width: 79, height: 88, rx: 12, fill: C.carta, stroke: C.campo, "stroke-width": 1.5, "stroke-dasharray": "6 5" }), centro(792.5, 334, "No", { "font-size": 16, "font-weight": 700 }), centro(792.5, 357, ["resta", "un'ipotesi"], { "font-size": 14, fill: C.due }),
      numero(43, 440, 5), scritta(65, 446, "Su quali modelli sono state fatte le prove", { "font-size": 16, "font-weight": 700 }),
      s("rect", { x: 28, y: 468, width: 520, height: 116, rx: 14, fill: C.chiaro }), scritta(48, 502, "Modelli aperti", { "font-size": 17, "font-weight": 700 }), scritta(48, 528, ["Quasi tutte le prove stanno qui: modelli spesso piccoli,", "di un anno o due fa, con frasi brevi."], { "font-size": 14.5 }, 1.45),
      scatola(560, 468, 272, 116, { stroke: C.campo, "stroke-dasharray": "6 5" }), scritta(576, 502, "I modelli che usi ogni giorno", { "font-size": 15.5, "font-weight": 700 }), scritta(576, 526, ["Le prove le hanno fatte, quando", "le hanno fatte, le aziende", "che li vendono."], { "font-size": 13.5, fill: C.due }));
    const voci = VOCI.map(([nome, sotto], i) => h("li", { class: i === 4 ? "tua" : "", tabindex: 0, role: "button" }, h("b", null, nome), h("span", null, sotto))); const dice = h("p", { class: "k09-dice", "aria-live": "polite" }); attiva(voci, ["click", "focus"], (li, i) => { dice.textContent = VOCI[i][2]; li.append(dice); }); /* sul telefono la spiegazione si apre dentro la riga toccata */
    const giu = () => h("div", { class: "freccia", "aria-hidden": "true" }), passo = (n, t, ...x) => h("div", { class: "info-passo" }, h("span", { class: "num" }, String(n)), h("b", null, t), x);
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Dall'ipotesi alla prova"), h("b", null, "Come si guarda dentro un modello")), h("div", { class: "info-flusso" },
      passo(1, "I numeri", h("p", { class: "piccolo" }, "Ogni numero partecipa a tanti concetti. Da solo, di solito, non dice niente.")), giu(),
      passo(2, "Che cosa si guarda", h("p", { class: "piccolo" }, "Tocca una riga per leggere che cosa dà e dove inganna."), h("ul", { class: "pila k09-pila" }, voci.slice(0, 4))), giu(),
      passo(3, "L'ipotesi", h("p", { class: "piccolo" }, "Plausibile, non dimostrata.")), giu(),
      passo(4, "La prova", h("ul", { class: "pila k09-pila" }, voci[4]), h("p", { class: "piccolo" }, "Il comportamento cambia? Se sì, è una prova. Se no, resta un'ipotesi.")), giu(),
      passo(5, "Su quali modelli sono state fatte le prove", h("p", { class: "piccolo" }, B("Modelli aperti: "), "quasi tutte le prove stanno qui. Modelli spesso piccoli, di un anno o due fa, con frasi brevi."), h("p", { class: "piccolo" }, B("I modelli che usi ogni giorno: "), "le prove le hanno fatte, quando le hanno fatte, le aziende che li vendono."))));
    return F.tavola(svg, stretto, "Dall'ipotesi alla prova", h("div", { class: "solo-largo" }, voce));
  }

  /* scheda 1: le parole fanno la parte dei concetti, le lettere quella dei numeri */
  function lettere() {
    const PAROLE = ["LIBRO", "CARTA", "VINO", "PONTE", "SALE", "MURO", "TRENO", "NAVE", "PANE", "RETE", "NOTA", "MARE"], ALFABETO = [...new Set(PAROLE.join(""))].sort(), accese = new Set(["LIBRO", "CARTA"]);
    const griglia = h("div", { class: "k09-lettere", role: "img" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const bott = PAROLE.map(p => h("button", { "aria-pressed": "false", onclick: () => { accese.has(p) ? accese.delete(p) : accese.add(p); m(); } }, p));
    const m = () => { const on = new Set([...accese].join("")), altre = PAROLE.filter(p => !accese.has(p) && [...p].every(l => on.has(l))), n = accese.size;
      bott.forEach((b, i) => b.setAttribute("aria-pressed", String(accese.has(PAROLE[i]))));
      griglia.replaceChildren(...ALFABETO.map(l => h("span", { class: on.has(l) ? "acceso" : "" }, h("b", null, l), h("small", null, "in " + PAROLE.filter(p => p.includes(l)).length)))); griglia.setAttribute("aria-label", on.size + " lettere accese su " + ALFABETO.length + (on.size ? ": " + [...on].sort().join(", ") : ""));
      esito.textContent = !n ? "Nessuna parola accesa. Accendine una." : (n === 1 ? "1 parola accesa" : n + " parole accese") + " su " + PAROLE.length + ". " + (altre.length ? "Con le stesse lettere si " + (altre.length === 1 ? "compone" : "compongono") + " anche " + altre.join(", ") + ": dalle sole lettere non capisci più quali parole siano accese." : "Dalle lettere si capisce ancora: nessun'altra parola dell'elenco si compone con quelle accese."); };
    m();
    return h("div", { class: "banco" }, h("p", { class: "k09-capo" }, "Le parole, cioè i concetti"), h("div", { class: "k09-parole" }, bott), h("p", { class: "k09-capo" }, "Le lettere, cioè i numeri"), griglia, esito,
      h("p", { class: "piccolo" }, "È un esempio con " + PAROLE.length + " parole. Sotto ogni lettera, in quante di queste parole compare."));
  }

  /* scheda 2: quanto ha spiegato lo studio più citato, in tre tocchi */
  function quarto() {
    const TOTALE = 40, UN_QUARTO = TOTALE / 4, PASSI = [["Le frasi provate", "Le ha scelte chi ha fatto lo studio, su un modello commerciale di Anthropic."], ["Una spiegazione soddisfacente", "In circa un quarto delle frasi provate. È una stima a occhio degli autori."], ["Quanto ne è stato ricostruito", "Anche nei casi riusciti, solo una piccola parte di ciò che succede. Vale per quel metodo su quel modello: non dice che le altre spiegazioni siano impossibili."]];
    const griglia = h("div", { class: "k09-frasi", role: "img" }), testo = h("p", { class: "esito", "aria-live": "polite" });
    const mostra = k => { bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k))); griglia.replaceChildren(...Array.from({ length: TOTALE }, (_, i) => h("i", { class: k && i < UN_QUARTO ? (k === 1 ? "piena" : "parte") : "" }))); griglia.setAttribute("aria-label", k === 0 ? TOTALE + " frasi provate" : UN_QUARTO + " frasi su " + TOTALE + (k === 1 ? " con una spiegazione soddisfacente" : ", ricostruite solo in piccola parte")); testo.textContent = PASSI[k][1]; };
    const bott = PASSI.map(([t], i) => h("button", { "aria-pressed": "false", onclick: () => mostra(i) }, t)); mostra(0);
    return h("div", { class: "banco" }, h("div", { class: "k09-tocchi" }, bott), griglia, testo, h("p", { class: "piccolo" }, "Le " + TOTALE + " caselle sono d'esempio: conta la proporzione, 1 su 4. La parte colorata nell'ultimo passo è indicativa, lo studio la dice a parole."));
  }

  /* scheda 3: il racconto e le due strade, sulla stessa somma */
  function dueStrade() {
    const a = F.cursore("s30-f09-primo", "Primo numero", 10, 89, 36), b = F.cursore("s30-f09-secondo", "Secondo numero", 10, 89, 59), racconto = h("div", { class: "k09-strada racconto" }), dentro = h("div", { class: "k09-strada" });
    const m = () => { const x = Number(a.i.value), y = Number(b.i.value), tot = x + y, ux = x % 10, uy = y % 10, u = ux + uy, r = u > 9 ? 1 : 0, dx = (x - ux) / 10, dy = (y - uy) / 10, ultima = tot % 10, da = tot - 7; a.o.textContent = x; b.o.textContent = y;
      racconto.replaceChildren(h("small", null, "Il racconto"), h("b", null, "Il metodo della scuola"), h("ol", null, h("li", null, ux + " + " + uy + " fa " + u + (r ? ": scrivo " + (u - 10) + ", riporto 1" : ": scrivo " + u + ", nessun riporto")), h("li", null, dx + " + " + dy + (r ? " + 1" : "") + " fa " + (dx + dy + r)), h("li", null, "Totale: ", B(String(tot)))));
      dentro.replaceChildren(h("small", null, "Che cosa si è visto dentro"), h("b", null, "Due strade, unite alla fine"), h("p", null, "Una stima quanto fa, più o meno: fra " + da + " e " + (da + 9) + "."), h("p", null, "Una calcola l'ultima cifra: " + ultima + "."),
        h("div", { class: "k09-fascia", role: "img", "aria-label": "Fra " + da + " e " + (da + 9) + " un solo numero finisce per " + ultima + ": " + tot }, Array.from({ length: 10 }, (_, i) => h("i", { class: da + i === tot ? "giusto" : "" }, String(da + i)))), h("p", null, "Nella fascia un solo numero finisce per " + ultima + ": ", B(String(tot)), "."));
    };
    [a.i, b.i].forEach(i => i.addEventListener("input", m)); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole" }, a.nodo, b.nodo), h("div", { class: "k09-due" }, racconto, dentro),
      h("p", { class: "piccolo" }, "36 + 59 è la somma provata dai ricercatori. Con altri numeri la pagina ripete lo schema, e la fascia di dieci numeri è d'esempio."));
  }

  /* scheda 4: otto affermazioni da mettere sullo scaffale giusto; i giudizi si leggono dalla tabella della lezione */
  function scaffale(tabella) {
    const RIPIANI = ["Molto solida, almeno nei modelli piccoli", "Buona o discreta, con un limite", "Dipende, o è discussa"], POSTO = [0, 1, 1, 0, 1, 2, 2, 2], ORDINE = [1, 6, 0, 4, 7, 3, 5, 2];
    const righe = [...tabella.querySelectorAll("tbody tr")].map(r => [r.children[0].textContent, r.children[1].textContent]), corpo = h("div", { "aria-live": "polite" }), ripiani = h("div", { class: "k09-ripiani" }); let k = 0, uguali = 0;
    const riempi = () => ripiani.replaceChildren(...RIPIANI.map((t, r) => { const qui = ORDINE.slice(0, k).filter(i => POSTO[i] === r); return h("div", null, h("b", null, t), qui.length ? h("ul", null, qui.map(i => h("li", null, righe[i][0], h("small", null, righe[i][1])))) : h("p", { class: "piccolo" }, "Ancora vuoto.")); }));
    const mostra = () => { riempi();
      if (k === ORDINE.length) { corpo.replaceChildren(h("p", { class: "bene" }, B("Lo scaffale è pieno. "), saltato ? "Sotto ogni affermazione trovi fin dove arriva la prova." : "Hai scelto lo stesso ripiano della lezione " + uguali + (uguali === 1 ? " volta" : " volte") + " su " + ORDINE.length + ". Sotto ogni affermazione trovi fin dove arriva la prova."), h("div", { class: "riga" }, h("button", { onclick: () => { k = 0; uguali = 0; saltato = false; mostra(); } }, "Ricomincia"))); return; }
      const i = ORDINE[k], esito = h("div"), bott = RIPIANI.map((t, r) => h("button", { "aria-pressed": "false", onclick: () => { const si = r === POSTO[i]; if (si) uguali++; bott.forEach((b, j) => { b.disabled = true; if (j === r) { b.setAttribute("aria-pressed", "true"); b.classList.add(si ? "si" : "no"); } });
        esito.append(h("p", { class: si ? "bene" : "avviso" }, B(si ? "Stesso ripiano. " : "Un altro ripiano: «" + RIPIANI[POSTO[i]] + "». "), "La lezione dice: «" + righe[i][1] + "»."), h("div", { class: "riga" }, h("button", { class: "primo", onclick: () => { k++; mostra(); } }, k === ORDINE.length - 1 ? "Guarda lo scaffale" : "La prossima"))); } }, t));
      corpo.replaceChildren(h("p", { class: "passo-capo" }, "Affermazione " + (k + 1) + " di " + ORDINE.length), h("p", { class: "quesito" }, righe[i][0]), h("div", { class: "opzioni" }, bott), esito, h("div", { class: "riga" }, h("button", { onclick: () => { saltato = true; k = ORDINE.length; mostra(); } }, "Mostra tutto lo scaffale"))); };
    let saltato = false; mostra();
    return h("div", { class: "banco" }, corpo, ripiani, h("p", { class: "piccolo" }, "Quasi tutte le prove sono su modelli aperti. I tre ripiani sono un riassunto: fa fede la frase sotto ogni affermazione, che è quella della lezione."));
  }

  /* infografica operativa: tre frasi che sentirai, la domanda da fare, che cosa conta come risposta. Ogni frase si apre (forma-mappa.js) */
  function operativa() {
    const RIGHE = [
      { chi: "Chi vende ti dice", frase: ["«Il nostro sistema", "è spiegabile»"], domanda: ["La spiegazione", "è stata verificata", "intervenendo?"], si: "Sì, intervenendo", no: ["No, l'ha generata", "il modello stesso"],
        prova: ["Chiedi a chi vende se la spiegazione è stata verificata intervenendo, o se la genera il modello stesso. Poi prendi un caso: cambia i dati uno alla volta e guarda se cambia l'esito.",
          "Se cambiando il dato indicato dalla spiegazione cambia anche l'esito, e succede ogni volta che ripeti, quel dato ha pesato.",
          "Se l'esito resta uguale, quel dato da solo non spiega la decisione. E un caso solo non dice niente sugli altri: chiedi su quali casi è stata fatta la prova, e che cosa non è stato misurato."],
        cosa: "«Spiegabile» può voler dire due cose. Qualcuno ha cambiato un pezzo e ha visto cambiare il comportamento, oppure il modello ha scritto una motivazione plausibile.",
        lezioni: [["s31", 10], ["s30", 9], ["s32", 10]],
        oltre: "Lo studio più citato del 2025 ha dato, secondo i suoi autori, una spiegazione soddisfacente in circa un quarto delle frasi provate. È una stima a occhio, su frasi scelte da loro, e anche nei casi riusciti hanno ricostruito solo una piccola parte di ciò che succede. Vale per quel metodo su quel modello." },
      { chi: "Il modello ti dice", frase: ["«Ho controllato»"], domanda: ["Qual è il risultato", "del controllo?"], si: "Il risultato, da guardare", no: ["Solo la frase,", "che è plausibile"],
        prova: ["Chiedi la prova insieme alla dichiarazione: il file, il conteggio, il risultato del controllo. Poi aprila.",
          "Il file c'è, contiene ciò che deve, e il resto è rimasto com'era.",
          "Un controllo può guardare solo ciò che l'agente sa già, come le quantità uguali a quelle che ha ordinato lui: così non scopre un errore fatto prima. Chiedi con che cosa ha confrontato."],
        cosa: "Una frase plausibile. Il modello può scriverla anche quando il controllo non c'è stato.",
        lezioni: [["s31", 9], ["s30", 9], ["s30", 8], ["s32", 4]],
        oltre: "Nell'esempio di laboratorio della lezione sugli agenti, in 11 tentativi su 24 l'agente ha dichiarato finito il lavoro senza aver prodotto il file. Se il controllo lo fa un programma, prova anche quello: una soluzione corretta deve passare, un foglio bianco deve essere bocciato." },
      { chi: "Una decisione su una persona", frase: ["«La spiegazione", "è convincente»"], domanda: ["Posso rifare la strada", "senza il modello?"], si: "Sì, passo per passo", no: ["No: convincente", "non basta"],
        prova: ["Prendi i criteri dichiarati prima della decisione e applicali tu allo stesso caso, senza il modello.",
          "Riesci a rifare la strada passo per passo, e ogni passo si può controllare.",
          "Arrivare allo stesso esito non dice che cosa ha pesato per il modello. Per saperlo si cambiano i dati uno alla volta e si guarda se cambia l'esito."],
        cosa: "Un testo scritto dopo la decisione. Non è dimostrato che corrisponda a ciò che l'ha determinata: può essere coerente e falso, e chi lo riceve contesterebbe la decisione su basi sbagliate.",
        lezioni: [["s32", 10], ["s30", 9], ["s31", 11]],
        oltre: "Anche il controllo di una persona va provato. In un esperimento i refusi venivano corretti 82 volte su 100, gli errori che richiedevano di aver capito la regola 31 su 100. Resta poi la domanda se le norme permettano una decisione automatica di quel tipo, e quella va posta a chi se ne occupa." }];
    const spunta = (x, y) => s("path", { d: "M" + x + " " + y + " l5 6 l10 -13", fill: "none", stroke: C.verde, "stroke-width": 3.2, "stroke-linecap": "round", "stroke-linejoin": "round" }), ramo = (x, y, dy) => s("path", { d: "M" + x + " " + y + " C" + (x + 18) + " " + y + " " + (x + 12) + " " + (y + dy) + " " + (x + 32) + " " + (y + dy), fill: "none", stroke: dy < 0 ? C.verde : C.campo, "stroke-width": 3, "stroke-linecap": "round", "stroke-dasharray": dy < 0 ? null : "6 6" });
    const figura = ({ chi, frase, domanda, si, no }, i) => { const y = 98 + i * 162, m = y + 82; return [scatola(28, y, 804, 150, { class: "mappa-forma" }), s("path", { class: "mappa-striscia", display: "none", d: "M28 " + (y + 43) + " v-29 a14 14 0 0 1 14 -14 h290 a14 14 0 0 1 14 14 v29 z", fill: C.verde }), s("g", { class: "mappa-testata" }, numero(55, y + 22, i + 1), scritta(78, y + 28, chi, { "font-size": 15, "font-weight": 700 })), F.mappaPiu(326, y + 22),
      s("path", { d: "M58 " + (y + 52) + " H238 a12 12 0 0 1 12 12 V" + (y + 114) + " a12 12 0 0 1 -12 12 H74 L56 " + (y + 138) + " V" + (y + 126) + " a12 12 0 0 1 -10 -12 V" + (y + 64) + " a12 12 0 0 1 12 -12Z", fill: C.chiaro }), scritta(62, y + 89 - (frase.length - 1) * 10 + 5, frase, { "font-size": 16, "font-weight": 700 }),
      versoDestra(258, m + 7, 288), s("rect", { x: 296, y: y + 48, width: 198, height: 88, rx: 14, fill: C.tinta, stroke: C.petrolio, "stroke-width": 2 }), centro(395, y + 97 - (domanda.length - 1) * 10, domanda, { "font-size": 15, "font-weight": 700 }),
      ramo(500, m + 7, -37), ramo(500, m + 7, 28), s("rect", { x: 540, y: y + 28, width: 274, height: 44, rx: 12, fill: C.chiaro, stroke: C.verde, "stroke-width": 2 }), spunta(554, y + 51), scritta(580, y + 55, si, { "font-size": 15, "font-weight": 700 }),
      s("rect", { x: 540, y: y + 84, width: 274, height: 54, rx: 12, fill: C.carta, stroke: C.campo, "stroke-width": 1.5, "stroke-dasharray": "6 5" }), scritta(580, y + 107, no, { "font-size": 14, fill: C.due }), s("line", { x1: 556, y1: y + 111, x2: 568, y2: y + 111, stroke: C.campo, "stroke-width": 3, "stroke-linecap": "round" })]; };
    return F.creaMappa({ uso: "k09", qui: "s30-l9", etichetta: "Da portare via", titolo: "Tre frasi, e la domanda da fare", alto: 600, invito: [832, 44, "Ogni frase si apre: tocca.", "end"],
      alt: "Tre frasi e la domanda da fare. Il nostro sistema è spiegabile: la spiegazione è stata verificata intervenendo o l'ha generata il modello stesso? Ho controllato: chiedi il risultato del controllo e guardalo. La spiegazione è convincente: per una decisione su una persona devi poter rifare la strada senza il modello.",
      voci: RIGHE.map((r, i) => ({ ...r, titolo: r.frase.join(" "), n: i + 1, ricca: true, sotto: r.chi + ". " + r.domanda.join(" "), figura: () => figura(r, i) })) });
  }

  /* il caso: dalla domanda di controllo della lezione e dalla sua risposta completa */
  const PASSI = [
    ["Una banca usa un modello per valutare le richieste di prestito e, a chi viene respinto, manda la motivazione scritta dal modello stesso. Che cos'è quella motivazione?", [
      ["Il verbale di come è stata presa la decisione", false, "Il racconto di un modello dà affermazioni da controllare, e non è un verbale. Qui non è dimostrato che corrisponda a ciò che ha determinato la decisione."],
      ["Un testo plausibile, scritto dopo la decisione", true, "Non è dimostrato che corrisponda a ciò che ha determinato la decisione. Può essere coerente e falsa, e chi la riceve la contesterebbe su basi sbagliate."],
      ["Una prova, se è coerente con i dati del cliente", false, "Una motivazione può essere coerente e falsa. La coerenza la rende convincente, e non dice che cosa ha pesato."]]],
    ["La banca vuole sapere che cosa ha pesato nella decisione. Che cosa fa?", [
      ["Chiede al modello una spiegazione più dettagliata", false, "Ottiene un altro racconto. Su 36 più 59 il modello descriveva il riporto, e dentro i ricercatori hanno visto altro."],
      ["Fa leggere la motivazione a una persona esperta di prestiti", false, "Può dire se è convincente. Per sapere se corrisponde a ciò che ha determinato la decisione serve un intervento."],
      ["Cambia i dati uno alla volta e guarda se cambia l'esito", true, "È un intervento: se un dato cambia e l'esito cambia, quel dato ha pesato. È il modo per passare da un'ipotesi a una prova."]]],
    ["Come si imposta la valutazione, perché chi viene respinto riceva una motivazione che regge?", [
      ["Criteri dichiarati prima, che una persona può applicare e controllare; il modello al massimo prepara il materiale", true, "Così la strada si può rifare senza il modello. Resta la domanda se le norme permettano una decisione automatica di quel tipo, e quella va posta a chi se ne occupa."],
      ["Il modello decide, e una persona firma la motivazione", false, "La firma non cambia il testo: resta scritto dopo, e nessuno ha rifatto la strada senza il modello."],
      ["Il modello scrive il ragionamento prima di decidere, e si manda quello", false, "Vale anche per il ragionamento scritto prima della risposta: quando i modelli usano un indizio nascosto nella domanda, lo ammettono spesso meno di una volta su cinque."]]]];

  M1.lezioni[9] = [TITOLO, MINUTI, () => { const v = vecchia(); return [
    v[0], F.rotta([["Guarda", "s30-f09-guarda"], ["Dentro i numeri", "s30-f09-dentro"], ["Il racconto", "s30-f09-racconto"], ["Che cosa è solido", "s30-f09-solido"], ["Mettiti alla prova", "s30-f09-verifica"]]),
    F.blocco("s30-f09-guarda", concettuale(v[4])),
    F.blocco("s30-f09-dentro",
      F.scheda(1, "Perché non basta un numero solo", "Lo stesso numero partecipa a tanti concetti, come una lettera che compare in tante parole. Accendi poche parole, poi tante, e guarda le lettere.", lettere(), [v[1], v[2]]),
      F.scheda(2, "Quanto si riesce a spiegare", "Gli strumenti sono quattro, e lo studio più citato del 2025 usa i grafi. Tocca i tre passi e guarda quanto ha spiegato.", quarto(), [v[3], v[4], v[5]])),
    F.blocco("s30-f09-racconto",
      F.scheda(3, "Una somma, raccontata e vista dentro", "Alla domanda su come ha sommato 36 e 59, il modello descrive il metodo della scuola. Confronta il racconto con ciò che i ricercatori hanno visto dentro.", dueStrade(), [v[6], v[7], v[8], v[9]])),
    F.blocco("s30-f09-solido",
      F.scheda(4, "Otto affermazioni, tre ripiani", "Otto affermazioni sui modelli e tre ripiani. Scegli dove metteresti ognuna, poi leggi che cosa dice la lezione.", scaffale(v[11]), [v[10], v[11], v[12]]), operativa()),
    F.blocco("s30-f09-verifica", v[14][0], F.scheda(5, "Mettiti alla prova: la banca e la motivazione", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", chiudi(PASSI, "Una spiegazione convincente è un'ipotesi: per sapere che cosa ha pesato si cambia un dato alla volta e si guarda l'esito.")))];
  }];
}

"use strict";
/* Forma nuova della lezione «Il voto che si gonfia da solo» (chiave 7 del modulo 2).
   Il testo completo è quello di valutare-c.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js (window.FORMA).
   I numeri degli studi e della scena d'apertura sono quelli scritti nella lezione; la soglia pesca dalle risposte di dati/segnalazioni.json; gli esempi di fuga si leggono dalla tabella della lezione.
   Solo il voto usato per mostrare la forchetta del cassetto è d'esempio, e la pagina lo dice. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { s, C, scritta, tela, numero, versoDestra, testata, scatola } = F, { B, it } = M1, [TITOLO, MINUTI, vecchia] = M2.lezioni[7];
  const freccia = d => s("path", { d, fill: "none", stroke: C.verde, "stroke-width": 3.5, "stroke-linecap": "round", "stroke-linejoin": "round" });
  const dito = (nodi, fare) => nodi.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => fare(i))));
  const premuto = (bott, k) => bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));
  const righe = (id, colore) => s("pattern", { id, width: 9, height: 9, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, s("rect", { width: 9, height: 9, fill: C.tinta }), s("line", { x1: 0, y1: 0, x2: 0, y2: 9, stroke: colore, "stroke-width": 3 }));

  /* infografica concettuale: i voti della scena d'apertura, e i quindici punti che restano sui casi di lavoro. Le quattro caselle si toccano */
  const VOTI = [70, 78, 86, 95], AL_LAVORO = 80;
  const PUNTI = [["Correggere", ["La frase aggiunta può", "essere un principio, o", "una toppa per quel caso."], "Guardi dove sbaglia, aggiungi una frase che sistema quel caso, riprovi. La frase può valere per tutti i casi simili o per quello e basta: sugli stessi casi i due esiti sono identici."],
    ["Scegliere", ["La prima in classifica", "è in parte brava", "e in parte fortunata."], "Vale anche senza correggere niente: basta scegliere, fra più versioni, quella con il voto più alto. È in parte brava e in parte fortunata, e la fortuna resta sui casi della scelta."],
    ["I punti in più", ["Toppe e fortuna restano", "sui casi con cui", "hai lavorato."], "Il voto è arrivato a 95, e al lavoro l'assistente si comporta come a 80. I quindici punti di distanza vengono dall'uso che hai fatto dei casi."],
    ["I casi mai visti", ["Solo lì un principio", "si distingue", "da una toppa."], "Un principio e una toppa si distinguono solo su casi che la correzione non ha mai visto. Per averne si dividono i casi prima di cominciare, e una parte si chiude in un cassetto."]];
  function concettuale() {
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca una delle quattro caselle"), " per vedere la sua parte del disegno.");
    const BASE = 366, su = v => BASE - 2.1 * v, X = [52, 164, 276, 388], L = 84, VISTI = [C.tinta, C.celeste, "#5a98ae", C.petrolio];
    const quadretti = (x, y, fill, stroke) => Array.from({ length: 16 }, (_, i) => s("rect", { x: x + (i % 8) * 10.7, y: y + Math.floor(i / 8) * 11, width: 8.6, height: 8.6, rx: 2, fill, stroke, "stroke-width": 1.2 }));
    const parti = [
      s("g", { class: "m2k07-parte" }, [0, 1, 2].map(i => versoDestra(X[i] + L + 3, 316, X[i + 1] - (i === 2 ? 9 : 3))), X.map((x, i) => quadretti(x, 376, VISTI[i], C.petrolio)), scritta(52, 422, "gli stessi casi, a ogni giro già visti una volta in più", { "font-size": 13, fill: C.due })),
      s("g", { class: "m2k07-parte" }, s("rect", { x: X[3] - 5, y: su(95) - 5, width: L + 10, height: BASE - su(95) + 5, rx: 9, fill: "none", stroke: C.verde, "stroke-width": 3 }), scritta(X[3] + L / 2, su(95) - 14, "95", { "font-size": 21, "font-weight": 700, "text-anchor": "middle" })),
      s("g", { class: "m2k07-parte" }, s("rect", { x: X[3], y: su(95), width: L, height: su(80) - su(95), fill: "url(#m2k07-righe)" }), scritta(486, su(95) + 13, "15 punti", { "font-size": 16, "font-weight": 700 }), scritta(486, su(80) + 20, ["che al lavoro", "non ci sono"], { "font-size": 13, fill: C.due })),
      s("g", { class: "m2k07-parte" }, s("rect", { x: 674, y: su(80), width: L, height: BASE - su(80), rx: 4, fill: C.verde }), scritta(716, su(80) - 10, "80", { "font-size": 21, "font-weight": 700, "text-anchor": "middle" }), quadretti(674, 376, C.carta, C.verde), scritta(716, 422, "casi mai visti", { "font-size": 13, fill: C.due, "text-anchor": "middle" }))];
    const caselle = PUNTI.map(([t, r], i) => { const x = 28 + i * 203; return s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": t }, scatola(x, 452, 195, 122), numero(x + 25, 480, i + 1), scritta(x + 48, 486, t, { "font-size": 15.5, "font-weight": 700 }), scritta(x + 14, 516, r, { "font-size": 13.5, fill: C.due }, 1.4)); });
    const svg = tela(860, 616, "Quattro prove sugli stessi casi di lavoro: il voto sale da 70 a 78, 86 e 95. Al lavoro, su casi mai visti, l'assistente si comporta come a 80. I quindici punti di differenza vengono dall'uso che hai fatto dei casi.",
      s("defs", null, righe("m2k07-righe", C.campo)), testata("Il voto che si gonfia", "Da dove vengono i quindici punti in più"),
      scatola(28, 98, 556, 340), scatola(600, 98, 232, 340), scritta(46, 126, "Le prove, sui casi di lavoro", { "font-size": 15.5, "font-weight": 700 }), scritta(716, 126, "Al lavoro", { "font-size": 15.5, "font-weight": 700, "text-anchor": "middle" }),
      VOTI.map((v, i) => [s("rect", { x: X[i], y: su(i === 3 ? AL_LAVORO : v), width: L, height: BASE - su(i === 3 ? AL_LAVORO : v), rx: i === 3 ? 0 : 4, fill: C.celeste }), i < 3 && scritta(X[i] + L / 2, su(v) - 10, v, { "font-size": 21, "font-weight": 700, "text-anchor": "middle" }), scritta(X[i] + L / 2, 346, (i + 1) + "ª prova", { "font-size": 13.5, "font-weight": 700, "text-anchor": "middle" })]),
      s("line", { x1: X[3] + L + 8, y1: su(80), x2: 674, y2: su(80), stroke: C.testo, "stroke-width": 2, "stroke-dasharray": "3 6", "stroke-linecap": "round" }),
      s("line", { x1: 46, y1: BASE, x2: 566, y2: BASE, stroke: C.campo, "stroke-width": 2 }), s("line", { x1: 618, y1: BASE, x2: 814, y2: BASE, stroke: C.campo, "stroke-width": 2 }),
      parti, caselle, scritta(28, 598, "I voti sono quelli della scena con cui si apre la lezione.", { "font-size": 13, fill: C.due }));
    const passi = PUNTI.map(([t, r], i) => h("div", { class: "info-passo m2k07-tocca", role: "button", tabindex: 0 }, h("b", null, h("span", { class: "num" }, String(i + 1)), t), h("p", { class: "piccolo" }, r.join(" "))));
    const barre = [...VOTI.map((v, i) => [(i + 1) + "ª prova", v]), ["Al lavoro", AL_LAVORO]].map(([t, v], i) => h("div", { class: "m2k07-voto" + (i === 4 ? " fuori" : "") }, h("span", null, t), h("span", { class: "traccia" }, h("i", { style: "width:" + Math.min(v, i === 3 ? AL_LAVORO : 100) + "%" }), i === 3 && h("i", { class: "finti", style: "width:" + (v - AL_LAVORO) + "%" })), h("b", null, String(v))));
    const scegli = i => { caselle.forEach((g, k) => g.classList.toggle("acceso", k === i)); parti.forEach((g, k) => g.classList.toggle("m2k07-fioco", k !== i)); passi.forEach((g, k) => g.classList.toggle("scelta", k === i)); voce.replaceChildren(B(PUNTI[i][0] + ". "), PUNTI[i][2]); };
    dito(caselle, scegli); dito(passi, scegli);
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Il voto che si gonfia"), h("b", null, "Da dove vengono i quindici punti in più")),
      h("div", { class: "m2k07-voti", role: "img", "aria-label": "Sugli stessi casi il voto sale da 70 a 78, 86 e 95. Al lavoro l'assistente si comporta come a 80." }, barre), h("p", { class: "chiave" }, h("span", null, h("i", { class: "q m2k07-q" }), "15 punti che al lavoro non ci sono")),
      h("div", { class: "m2k07-passi" }, passi), h("p", { class: "piccolo m2k07-coda" }, "I voti sono quelli della scena con cui si apre la lezione."));
    return F.tavola(svg, stretto, "Da dove vengono i punti in più", voce);
  }

  /* una riga con una barra che va da un punto all'altro di una scala */
  const tratto = (nome, valore, da, a, scala, classe = "") => h("div", { class: "m2k07-tratto " + classe }, h("span", null, nome), h("b", null, valore), h("span", { class: "traccia" }, h("i", { style: "left:" + 100 * da / scala + "%;width:" + 100 * (a - da) / scala + "%" })));
  const scala = (...x) => h("p", { class: "m2k07-scala", "aria-hidden": "true" }, x.map((y, i) => h("span", { style: "left:" + 100 * i / (x.length - 1) + "%" }, y)));

  /* scheda 2: quanto si gonfia, con i numeri dello studio citato */
  function gonfia() {
    const stima = F.cursore("s31-f07-stima", "Quanti di quei punti erano veri, secondo te?", 0, 18, 9), quadro = h("div"), esito = h("p", { class: "esito", "aria-live": "polite" }); let k = 0, visto = false;
    const domanda = h("div", { class: "m2k07-domanda" }, h("div", { class: "manopole" }, stima.nodo), h("div", { class: "riga" }, h("button", { class: "primo", onclick: () => { visto = true; mostra(); } }, "Guarda il guadagno vero")));
    stima.o.textContent = stima.i.value; stima.i.addEventListener("input", () => { stima.o.textContent = stima.i.value; });
    const mostra = () => { premuto(bott, k); const asse = scala("0", "10", "20", "30");
      if (k === 0) { quadro.replaceChildren(tratto("Con 16 casi, usati a ogni giro", "da 13 a 20 punti", 13, 20, 30), tratto("Con 256 casi", "da 1 a 5 punti", 1, 5, 30), asse); esito.textContent = "Di tanto il voto finale superava quello ottenuto su 600 casi mai visti."; }
      if (k === 1) { quadro.replaceChildren(tratto("Guadagno dichiarato, con 16 casi", "18,8 punti", 0, 18.8, 30, "gonfio"), ...(visto ? [tratto("Guadagno vero", "intorno a uno", 0, 1, 30, "vero")] : []), asse, ...(visto ? [] : [domanda])); esito.textContent = visto ? "Avevi stimato " + stima.i.value + ". In quel compito il guadagno vero era intorno a un punto." : "È uno dei programmi più usati per migliorare le istruzioni in automatico."; }
      if (k === 2) { quadro.replaceChildren(tratto("In un compito", "19 punti", 0, 19, 30, "gonfio"), tratto("Nell'altro", "27 punti", 0, 27, 30, "gonfio"), asse); esito.textContent = "È la distanza fra il guadagno dichiarato e quello vero. Le versioni erano 91, i casi sempre gli stessi 16."; } };
    const bott = ["16 casi o 256", "Un programma molto usato", "Lo stesso, a 91 versioni"].map((t, i) => h("button", { onclick: () => { k = i; visto = false; mostra(); } }, t)); mostra();
    return h("div", { class: "banco" }, h("div", { class: "riga m2k07-prima" }, bott), h("div", { class: "m2k07-tratti" }, quadro), esito);
  }

  /* scheda 3: quanto è grande il cassetto, e la soglia scelta su venti urgenze */
  function cassetto() {
    const c = F.cursore("s31-f07-cassetto", "Casi nel cassetto", 6, 100, 50), dentro = h("div", { class: "m2k07-casi", role: "img" }), barra = h("div", { class: "barre" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const m = () => { const n = Number(c.i.value), g = Math.round(.8 * n), [a, b] = intervallo(g, n).map(x => Math.round(100 * x)); c.o.textContent = String(n); dentro.replaceChildren(...Array.from({ length: n }, () => h("i"))); dentro.setAttribute("aria-label", n + " casi chiusi nel cassetto."); barra.replaceChildren(fascia(g + " su " + n, g, n));
      esito.textContent = n === 6 ? "Con sei casi la capacità vera può stare fra " + a + "% e " + b + "%: un cassetto così non misura niente." : "La capacità vera può stare fra " + a + "% e " + b + "%: una forchetta di " + (b - a) + " punti."; };
    c.i.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole m2k07-prima" }, c.nodo), h("div", { class: "m2k07-mobile" }, dentro, h("span", { class: "maniglia", "aria-hidden": "true" })), barra, esito,
      h("p", { class: "piccolo" }, "Numeri d'esempio: il voto mostrato è quello più vicino a 8 su 10, qualunque sia il numero di casi. La forchetta è il conto della lezione 4."));
  }
  function soglia() {
    const urgenze = () => M2.dati.casi.filter(c => M2.urgente(c)), quadro = h("div"), esito = h("p", { class: "esito", "aria-live": "polite" });
    const giro = () => { const u = urgenze(), l = M2.pesca(u, 20), scelti = new Set(l), t = Math.min(...l.map(c => c.p)), fuori = u.filter(c => !scelti.has(c)); return { t, l, fuori, perse: fuori.filter(c => c.p < t).length }; };
    const fila = (casi, t) => h("div", { class: "m2k07-casi", "aria-hidden": "true" }, [...casi].sort((a, b) => a.p - b.p).map(c => h("i", { class: c.p < t ? "persa" : "" })));
    const una = () => { const g = giro(); quadro.replaceChildren(h("p", { class: "piccolo" }, "Le 20 urgenze della scelta: ", B("perse 0 su 20")), fila(g.l, g.t), h("p", { class: "piccolo" }, "Le altre " + g.fuori.length + ": ", B("perse " + g.perse + " su " + g.fuori.length)), fila(g.fuori, g.t)); esito.textContent = "Soglia scelta: " + g.t + ", la più alta che non perde nessuna delle venti. Pesca ancora: può cambiare."; };
    const tante = () => { let q = 0, max = 0, fuori = 0; for (let i = 0; i < 2000; i++) { const g = giro(); q += g.perse; max = Math.max(max, g.perse); fuori = g.fuori.length; } una(); esito.replaceChildren("In 2.000 pesche, sulle altre " + fuori + " urgenze ne ha perse in media ", B(it(q / 2000, 1) + " su " + fuori + ", il " + Math.round(100 * q / 2000 / fuori) + "%"), ". La pesca peggiore ne ha perse " + max + "."); };
    una();
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Vale anche per una soglia. Con le 85 urgenze dello sportello: la si sceglie su venti, la si prova sulle altre"), h("div", { class: "riga" }, h("button", { class: "primo", onclick: una }, "Pesca venti urgenze"), h("button", { onclick: tante }, "Fallo duemila volte")), quadro,
      h("p", { class: "chiave" }, h("span", null, h("i", { class: "q m2k07-trovata" }), "urgenza trovata"), h("span", null, h("i", { class: "q m2k07-persa" }), "persa, sotto la soglia")), esito);
  }

  /* scheda 4: riconoscere la fuga, con gli esempi e le spiegazioni letti dalla tabella della lezione */
  function fughe(tabella) {
    const VOCI = [...tabella.querySelectorAll("tbody tr")].map(r => [...r.children].map(x => x.textContent)), GIRO = [1, 3, 0, 4, 2], corpo = h("div", { "aria-live": "polite" }); let k = 0;
    const mostra = () => { const giusta = GIRO[k], esiti = h("div"), avanti = h("div", { class: "riga" }); let fatto = false;
      const bott = VOCI.map(([tipo, come], i) => { const b = h("button", { "aria-pressed": "false", onclick: () => { if (fatto || b.disabled) return; b.disabled = true; b.setAttribute("aria-pressed", "true"); b.classList.add(i === giusta ? "si" : "no");
        esiti.append(h("p", { class: i === giusta ? "bene" : "avviso" }, B(i === giusta ? "Sì, " + tipo.toLowerCase() + ". " : "Non questa. «" + tipo + "» vuol dire: "), come + "."));
        if (i === giusta) { fatto = true; bott.forEach(x => { x.disabled = true; }); avanti.append(h("button", { class: "primo", onclick: () => { k = (k + 1) % GIRO.length; mostra(); } }, k === GIRO.length - 1 ? "Ricomincia dal primo" : "Un altro esempio")); } } }, tipo); return b; });
      corpo.replaceChildren(h("p", { class: "m2k07-capo" }, "Esempio " + (k + 1) + " di " + GIRO.length), h("p", { class: "m2k07-esempio" }, VOCI[giusta][2]), h("div", { class: "riga m2k07-tipi" }, bott), esiti, avanti); };
    mostra(); return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Di che fuga si tratta?"), corpo);
  }
  function guerre() {
    const VISTE = [["Con la fuga", [.94, .69, .90, .83], "Lo studio sosteneva che il metodo moderno fosse di gran lunga superiore. Nella parte usata per la prova mancava oltre il 95% dei valori, e quelli messi al loro posto si portavano dentro la soluzione."],
      ["Senza la fuga", [.64, .54, .57, .68], "Rifatto il lavoro, il metodo moderno scende da 0,94 a 0,64. Il vantaggio è sparito."]];
    const quadro = h("div"), esito = h("p", { class: "esito", "aria-live": "polite" }), n2 = x => F.dec(x, 2);
    const mostra = k => { premuto(bott, k); quadro.replaceChildren(...VISTE[k][1].map((v, i) => tratto(i ? "Metodo classico " + i : "Metodo moderno", n2(v), 0, v - .5, .5, i ? "" : "vero")), scala("0,5: a caso", "1: perfezione")); esito.textContent = VISTE[k][2]; };
    const bott = VISTE.map(([t], i) => h("button", { onclick: () => mostra(i) }, t)); mostra(0);
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Uno studio vero: prevedere le guerre civili"), h("div", { class: "riga" }, bott), h("div", { class: "m2k07-tratti m2k07-distanza" }, quadro), esito);
  }

  /* scheda 5: che cosa si può dire di un test pubblico */
  function pubblico() {
    const VISTE = [["Il voto cala sul test gemello", ["Nel 2024: 1.205 problemi nuovi, gemelli di un test di matematica elementare famoso.", "Il calo non prova che il modello avesse visto le domande.", "Il gemello può essere un po' più difficile. O la versione può essere stata scelta proprio perché andava bene su quel test."]],
      ["«Non risulta contaminato»", ["Una rassegna di 55 studi, del 2026: nessun metodo scopre la contaminazione in modo affidabile.", "Vuol dire che non la si è vista."]],
      ["Un test grande, rifatto da zero", ["Nel 2019, due raccolte di immagini con almeno 10.000 casi: i voti scesero, la classifica rimase quasi uguale.", "Un test grande può reggere meglio. I tuoi casi sono qualche decina."]]];
    const quadro = h("div"), pannello = h("dl", { class: "pannello", "aria-live": "polite" });
    const mostra = k => { premuto(bott, k); const [visto, dire, altre] = VISTE[k][1];
      quadro.replaceChildren(...(k ? [] : [tratto("Calo di alcuni modelli piccoli", "fino a 8 punti", 0, 8, 10, "gonfio"), tratto("Nei più forti di allora", "piccolo o nullo", 0, 0, 10), scala("0", "10 punti")]));
      pannello.replaceChildren(h("dt", null, "Che cosa si è visto"), h("dd", null, visto), h("dt", null, "Che cosa ne puoi dire"), h("dd", null, dire), ...(altre ? [h("dt", null, "Altre spiegazioni"), h("dd", null, altre)] : [])); };
    const bott = VISTE.map(([t], i) => h("button", { onclick: () => mostra(i) }, t)); mostra(0);
    return h("div", { class: "banco" }, h("div", { class: "riga m2k07-prima" }, bott), h("div", { class: "m2k07-tratti" }, quadro), pannello);
  }

  /* infografica operativa: la strada dei casi, dalla divisione al voto che vale */
  function operativa() {
    const q = (x, y, fill, stroke = "none") => s("rect", { x, y, width: 18, height: 18, rx: 4, fill, stroke, "stroke-width": 1.5 }), fila = (x, y, n, fill, stroke) => Array.from({ length: n }, (_, i) => q(x + i * 23, y, fill, stroke)), nota = (x, y, r, attr) => scritta(x, y, r, { "font-size": 13.5, fill: C.due, ...attr }, 1.4), forte = (x, y, r, attr) => scritta(x, y, r, { "font-size": 16, "font-weight": 700, ...attr });
    const persona = (x, n, fill) => [s("rect", { x, y: 152, width: n * 23 + 11, height: 34, rx: 10, fill: "none", stroke: C.campo, "stroke-width": 1.5, "stroke-dasharray": "4 4" }), fila(x + 8, 160, n, fill)];
    const pillola = (x, t) => [s("rect", { x, y: 346, width: 112, height: 36, rx: 18, fill: C.carta, stroke: C.petrolio, "stroke-width": 2 }), scritta(x + 56, 369, t, { "font-size": 14.5, "font-weight": 700, "text-anchor": "middle" })];
    const svg = tela(860, 596, "La strada dei casi: si cercano doppioni e parenti, si dividono i casi a sorte prima di scrivere la prima istruzione. Sui casi di lavoro si prova, si corregge e si sceglie, contando le versioni. Il cassetto resta chiuso, dove un agente non può leggerlo, e si apre una volta sulla versione finale.",
      testata("Da portare via", "La strada dei casi, dalla divisione al voto che vale"),
      scatola(28, 98, 384, 158), numero(53, 126, 1), forte(76, 132, "Cerca doppioni e parenti"), persona(46, 4, C.petrolio), persona(158, 2, C.celeste), persona(224, 6, C.campo), nota(46, 214, ["Le pratiche della stessa persona", "stanno tutte dalla stessa parte."]),
      versoDestra(417, 177, 443),
      scatola(448, 98, 384, 158), numero(473, 126, 2), forte(496, 132, "Dividi i casi, a sorte"), fila(466, 160, 6, C.celeste, C.petrolio), s("line", { x1: 640, y1: 150, x2: 640, y2: 188, stroke: C.testo, "stroke-width": 2, "stroke-dasharray": "3 5", "stroke-linecap": "round" }), fila(662, 160, 6, C.chiaro, C.verde), nota(466, 214, ["Prima di scrivere la prima istruzione.", "Dopo è tardi, perché li hai letti."]),
      freccia("M535 262 V276 H263 V291 M256 285 L263 293 L270 285"), freccia("M731 262 V291 M724 285 L731 293 L738 285"),
      s("rect", { x: 28, y: 300, width: 470, height: 268, rx: 14, fill: C.tinta }), forte(46, 330, "I casi di lavoro"), nota(480, 330, "quante volte vuoi", { "text-anchor": "end" }),
      pillola(46, "provi"), versoDestra(162, 364, 192), pillola(196, "correggi"), versoDestra(312, 364, 342), pillola(346, "scegli"), freccia("M402 388 V404 H102 V391 M95 397 L102 389 L109 397"),
      numero(61, 444, 3), forte(84, 450, "Conta le versioni e scrivilo accanto al voto", { "font-size": 15 }), s("rect", { x: 84, y: 464, width: 330, height: 34, rx: 17, fill: C.carta }), scritta(249, 486, "«17 su 20, la migliore di dodici»", { "font-size": 14.5, "text-anchor": "middle" }),
      numero(61, 534, 4), forte(84, 540, "Questo voto non esce dalla tua scrivania", { "font-size": 15 }),
      versoDestra(503, 364, 531),
      s("rect", { x: 536, y: 300, width: 296, height: 268, rx: 14, fill: C.verde }), forte(554, 330, "Il cassetto", { fill: "#fff" }), s("rect", { x: 554, y: 344, width: 260, height: 58, rx: 8, fill: C.chiaro }), s("rect", { x: 562, y: 352, width: 244, height: 42, rx: 6, fill: "none", stroke: C.verde, "stroke-width": 1.5 }), s("rect", { x: 654, y: 368, width: 60, height: 11, rx: 5.5, fill: C.verde }),
      s("circle", { cx: 569, cy: 430, r: 15, fill: "#fff" }), scritta(569, 435.5, "5", { "font-size": 15, "font-weight": 700, "text-anchor": "middle", fill: C.verde }), forte(592, 436, "Fuori dalla vista dell'agente", { "font-size": 15, fill: "#fff" }), nota(554, 464, ["Se è un agente a migliorare le istruzioni,", "il cassetto glielo fai provare tu."], { fill: C.chiaro, "font-size": 13 }),
      s("rect", { x: 554, y: 500, width: 260, height: 52, rx: 12, fill: C.carta }), scritta(684, 521, "Si apre una volta, sulla finale:", { "font-size": 13.5, "text-anchor": "middle" }), scritta(684, 541, "quel voto è quello che vale", { "font-size": 14.5, "font-weight": 700, "text-anchor": "middle" }));
    const cella = (n, t, ...x) => h("div", null, h("b", { class: "m2k07-titolo" }, h("span", { class: "num" }, String(n)), t), x);
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "La strada dei casi, dalla divisione al voto che vale")), h("div", { class: "specchio-griglia" },
      cella(1, "Cerca doppioni e parenti", h("p", null, "Le pratiche della stessa persona stanno tutte dalla stessa parte.")),
      cella(2, "Dividi i casi, a sorte", h("p", { class: "m2k07-due" }, h("span", null, "casi di lavoro"), h("span", null, "cassetto")), h("p", null, "Prima di scrivere la prima istruzione. Dopo è tardi, perché li hai letti.")),
      cella(3, "Conta le versioni e scrivilo accanto al voto", h("p", { class: "fumetto" }, "«17 su 20, la migliore di dodici»")),
      cella(4, "Il voto dei casi di lavoro non esce dalla tua scrivania"),
      cella(5, "Il cassetto fuori dalla vista dell'agente", h("p", null, "Se è un agente a migliorare le istruzioni, il cassetto glielo fai provare tu. Si apre una volta, sulla versione finale: quel voto è quello che vale."))));
    return F.tavola(svg, stretto, "La strada dei casi");
  }

  /* il caso, dalla prima domanda di controllo della lezione e dalla sua risposta */
  const PASSI = [
    ["Hai 60 casi. Hai corretto le istruzioni quattro volte guardando gli errori, e ora l'assistente ne risolve 57. Domani lo presenti. Con quello che hai in mano, che cosa puoi dire?", [
      ["«Risolve il 95% delle richieste»", false, "Il conto è giusto, 57 su 60, e riguarda i casi con cui l'hai messo a punto. Sulle richieste che arriveranno quel numero di solito è più alto di quello che si vede nell'uso."],
      ["«Sui casi con cui l'ho messo a punto ne risolve 57 su 60. Nell'uso di solito va peggio, e non so di quanto»", true, "Dici da dove viene il numero e perché non va preso per buono. Di quanto si sia gonfiato, da questi sessanta casi non si ricava."],
      ["«Nell'uso ne risolverà 52 su 60: ho tolto qualche punto per prudenza»", false, "Che il numero sia gonfiato è probabile. Di quanto non lo sai, e il 52 lo hai inventato."]]],
    ["Hai tempo fino a stasera. Che cosa fai per poter dire di più?", [
      ["Prendo trenta casi nuovi, li giudico prima di vedere le risposte, e faccio girare la versione attuale una volta sola", true, "Sono casi che le istruzioni non conoscono, giudicati prima di vedere le risposte e provati una volta sola."],
      ["Metto da parte venti dei sessanta e provo su quelli", false, "Li hai già letti, e le istruzioni li conoscono: metterli da parte adesso non li rende nuovi."],
      ["Correggo i tre che sbaglia e riprovo sui sessanta", false, "Il voto può salire ancora, sugli stessi casi. Se la correzione è un principio o una toppa, lì non si vede."]]],
    ["Sui trenta casi nuovi ne risolve 27. Uno dei tre errori è grave. Che cosa porti domani?", [
      ["Correggo l'errore stanotte, riprovo sui trenta e porto il voto nuovo", false, "Così consumi anche questi trenta: diventano casi di lavoro, e per un voto che vale te ne servono altri."],
      ["«84 su 90», mettendo insieme le due prove", false, "Il conto torna, 57 più 27, e mescola casi su cui hai corretto con casi mai visti. Il voto dei primi serve a te."],
      ["«27 su 30 su casi mai visti: la capacità vera può stare fra il 74 e il 97%», e racconto l'errore grave", true, "È un numero preso su casi nuovi, con la sua forchetta. L'errore grave lo racconti e stanotte non lo correggi."]]]];

  M2.lezioni[7] = [TITOLO, MINUTI, () => {
    const v = vecchia().map(x => typeof x === "function" ? x() : x);
    return [h("p", { class: "apertura" }, "I casi con cui correggi uno strumento non possono anche dirti quanto vale: a ogni ritocco le istruzioni si adattano a quelli. Per questo se ne tiene da parte un gruppo che nessuno guarda fino alla fine, e qui lo chiamiamo cassetto. La lezione spiega come si riempie, come si tiene chiuso e che cosa succede quando non lo si fa."), v[0], F.rotta([["Guarda", "s31-f07-guarda"], ["Prova", "s31-f07-prova"], ["Le fughe", "s31-f07-fughe"], ["Porta via", "s31-f07-sintesi"], ["Mettiti alla prova", "s31-f07-verifica"]]),
      F.blocco("s31-f07-guarda", concettuale()),
      F.blocco("s31-f07-prova",
        F.scheda(1, "Basta scegliere", "Otto versioni della domanda per lo sportello, tutte provate sui 110 casi difficili. Scegli la migliore su 16 casi, poi premi «Fallo duecento volte» e confronta le due barre.", v[5], [v[1], v[2], v[3], v[4], v[6]]),
        F.scheda(2, "Quanto può gonfiarsi", "Quando a correggere è un programma i giri sono tanti, e i casi restano quelli. Ecco quanti punti in più ha misurato uno studio dell'ottobre 2026.", gonfia(), [v[7], v[8], v[9]]),
        F.scheda(3, "Il cassetto", "Prima di cominciare dividi i casi a sorte: su una parte lavori, l'altra la apri una volta sola. Scegli quanto è grande, poi guarda quanto perde una soglia scelta su venti casi quando la provi sugli altri.", [cassetto(), soglia()], v.slice(10, 16))),
      F.blocco("s31-f07-fughe",
        F.scheda(4, "Le fughe", "Tenere due gruppi non basta se l'informazione passa dall'uno all'altro. Leggi l'esempio e riconosci la fuga, poi guarda che cosa ha fatto a uno studio vero.", [fughe(v[18]), guerre()], v.slice(16, 21)),
        F.scheda(5, "Quando il cassetto è pubblico", "I test famosi stanno in rete, e i modelli imparano dalla rete: il voto può misurare anche la memoria. Tocca una situazione e leggi fin dove puoi arrivare.", pubblico(), v.slice(21, 25))),
      F.blocco("s31-f07-sintesi", operativa()),
      F.blocco("s31-f07-verifica", F.scheda(6, "Mettiti alla prova: 57 su 60, e domani lo presenti", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "Prima si dice su quali casi è preso il voto, poi si cercano casi nuovi, e quelli si aprono una volta sola.")), v[26][0], v[26][1][1])];
  }];
}

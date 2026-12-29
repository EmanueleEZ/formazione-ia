"use strict";
/* Forma nuova della lezione «Le prove fatte da altri» (chiave 10 del modulo 2). Con ?vecchia nell'indirizzo resta la lezione di prima.
   Il testo completo è quello di valutare-d.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js (window.FORMA).
   I numeri degli studi sono quelli scritti nella lezione: i tre conti di Londra si leggono dalla sua tabella, le dodici domande dal suo elenco.
   Sono d'esempio, e la pagina lo dice: le versioni tutte uguali della classifica, i punteggi dei tre programmi, lo studio del caso finale. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { s, C, scritta, tela, numero, versoDestra, testata, scatola } = F, { B } = M1, [TITOLO, MINUTI, vecchia] = M2.lezioni[10];
  const premuto = (bott, k) => bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));
  /* una scelta fra più voci: il bottone premuto e quello che mostra */
  const scelta = (nomi, mostra) => { const bott = nomi.map((t, i) => h("button", { "aria-pressed": "false", onclick: () => vai(i) }, t)), vai = k => { premuto(bott, k); mostra(k); }; return { bott, vai }; };
  const righeFondo = (id, colore) => s("pattern", { id, width: 9, height: 9, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, s("rect", { width: 9, height: 9, fill: C.carta }), s("line", { x1: 0, y1: 0, x2: 0, y2: 9, stroke: colore, "stroke-width": 2.5 }));
  const TEST = 500, RIVISTI = 138, DIFETTOSI = Math.round(.594 * RIVISTI), PROVATE = 27, PUNTINI = 215;

  /* infografica concettuale: cinque affermazioni come arrivano, la domanda, e che cosa c'era sotto. Le righe si toccano.
     Ogni disegno sta in un riquadro largo 290 e alto 44, e serve anche alla versione per il telefono */
  const L = 290, sulla = v => (v - .5) / .5 * L;
  const SOTTO = [
    () => [s("line", { x1: 0, y1: 32, x2: L, y2: 32, stroke: C.campo, "stroke-width": 2 }), [0, L].map(x => s("line", { x1: x, y1: 26, x2: x, y2: 38, stroke: C.campo, "stroke-width": 2 })), s("rect", { x: sulla(.76), y: 24, width: sulla(.83) - sulla(.76), height: 16, rx: 5, fill: C.spenta, stroke: C.campo, "stroke-width": 1.5 }), s("circle", { cx: sulla(.63), cy: 32, r: 9, fill: C.verde })],
    () => Array.from({ length: PUNTINI }, (_, i) => s("circle", { cx: 4 + (i % 43) * 6.7, cy: 5 + Math.floor(i / 43) * 8.2, r: i === 108 ? 4.6 : 2.4, fill: i === 108 ? C.verde : C.spenta })),
    id => [s("defs", null, righeFondo(id, C.campo)), s("rect", { x: 0, y: 8, width: L * DIFETTOSI / TEST, height: 28, fill: C.verde }), s("rect", { x: L * DIFETTOSI / TEST, y: 8, width: L * (RIVISTI - DIFETTOSI) / TEST, height: 28, fill: C.celeste }), s("rect", { x: L * RIVISTI / TEST, y: 8, width: L * (TEST - RIVISTI) / TEST, height: 28, fill: "url(#" + id + ")", stroke: C.campo, "stroke-width": 1.5 })],
    () => Array.from({ length: PROVATE }, (_, i) => s("rect", { x: (i % 14) * 20.9, y: 3 + Math.floor(i / 14) * 21, width: 16, height: 16, rx: 4, fill: C.petrolio })),
    () => [s("line", { x1: 9, y1: 22, x2: L - 9, y2: 22, stroke: C.celeste, "stroke-width": 12, "stroke-linecap": "round" }), s("circle", { cx: 9, cy: 22, r: 9, fill: C.verde }), s("circle", { cx: L - 9, cy: 22, r: 9, fill: C.verde })]];
  const ARRIVI = [
    { n: "0,76-0,83", dice: ["il voto di un allarme,", "secondo il produttore"], chiedi: ["Chi ha misurato,", "e contando come?"], sotto: ["Verde: 0,63, il gruppo indipendente.", "Grigio: il dichiarato. A sinistra 0,5: a caso."], voce: ["Chi ha misurato", "Non serve pensare a una bugia. Contando istante per istante invece che ricovero per ricovero, anche i ricercatori ottenevano 0,72-0,76. Tu devi chiedere su quale unità hanno contato, e in quale momento."] },
    { n: "0,0003%", dice: ["segnalati per errore, fra", "tutti i volti passati"], chiedi: ["Quale totale", "c'è sotto?"], sotto: ["16 sbagliate su 3.446 segnalazioni:", "una su " + PUNTINI + "."], voce: ["Il totale sotto la frazione", "Il rapporto della polizia mette in evidenza il conto su tutti i volti passati, che risponde alla domanda del passante. Il conto sulle segnalazioni interessa all'agente che ferma la persona. Quanti ricercati non vengono visti, il rapporto non lo dice."] },
    { n: "59,4%", dice: ["di problemi difettosi,", "ripetuto per tutto il test"], chiedi: ["Quali casi", "hanno guardato?"], sotto: ["Circa " + DIFETTOSI + " su " + RIVISTI + " riesaminati, di " + TEST + ".", "Degli altri " + (TEST - RIVISTI) + " non sappiamo niente."], voce: ["Quali casi", "Il 59,4% riguarda i " + RIVISTI + " problemi che un modello non risolveva in modo costante. Sono circa " + DIFETTOSI + ", il 16% dei " + TEST + ". Cercando i difetti solo fra i problemi falliti si trovano i lavori buoni bocciati, mai quelli cattivi promossi."] },
    { n: "1 versione", dice: ["pubblicata su una", "classifica molto seguita"], chiedi: ["La migliore", "di quante?"], sotto: [PROVATE + " provate in privato da Meta,", "nel mese prima di un lancio."], voce: ["La migliore di quante", "Uno studio del 2025 ha contato quante versioni provavano in privato le aziende prima di pubblicarne una su una classifica molto seguita. L'argomento regge, i numeri dello studio vanno presi con cautela."] },
    { n: "«Artificiale»", dice: ["lo dice un programma,", "di un testo"], chiedi: ["Quale programma,", "con quale soglia,", "su quali testi?"], sotto: ["Testi umani scambiati per artificiali:", "da circa 0 a 100%, secondo il programma."], voce: ["Uno strumento, tredici risposte", "«Il rilevatore dice che è artificiale» non significa niente finché non si sa quale rilevatore, con quale soglia, provato su quali testi."] }];
  function concettuale() {
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca una delle cinque righe"), " per leggere che cosa cambia con la domanda giusta.");
    const strati = ARRIVI.map((a, i) => { const y = 128 + i * 108; return s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": a.n + ", " + a.dice.join(" ") + ". " + a.chiedi.join(" ") },
      scatola(28, y, 804, 100), s("rect", { x: 38, y: y + 10, width: 206, height: 80, rx: 10, fill: C.verde }), scritta(54, y + 40, a.n, { "font-size": 22, "font-weight": 700, fill: "#fff" }), scritta(54, y + 61, a.dice, { "font-size": 13, fill: C.chiaro, class: "m2k10-n" }),
      numero(276, y + 50, i + 1), scritta(302, y + 55 - (a.chiedi.length - 1) * 10, a.chiedi, { "font-size": 15.5, "font-weight": 700 }), versoDestra(474, y + 50, 502),
      s("g", { transform: "translate(524 " + (y + 9) + ")" }, SOTTO[i]("m2k10-righe-a")), scritta(524, y + 69, a.sotto, { "font-size": 13.5, class: "m2k10-n" }, 1.35)); });
    const capo = (x, t) => scritta(x, 114, t, { "font-size": 14, "font-weight": 700, fill: C.due });
    const svg = tela(860, 690, "Cinque affermazioni come arrivano a chi le riceve, la domanda da fare per ognuno e che cosa c'era sotto: chi ha misurato e come, quale totale, quali casi, la migliore di quante versioni, quale programma con quale soglia.",
      testata("Le prove fatte da altri", "Cinque affermazioni che arrivano, e che cosa c'era sotto"), capo(38, "L'affermazione che ti arriva"), capo(302, "La domanda"), capo(524, "Che cosa c'era sotto"), strati);
    const dice = h("p", { class: "m2k10-dice", "aria-live": "polite" }); /* sul telefono la spiegazione si apre dentro il riquadro toccato */
    const passi = ARRIVI.map((a, i) => h("div", { class: "info-passo m2k10-tappa", role: "button", tabindex: 0 }, h("p", { class: "m2k10-arrivo" }, h("b", null, a.n), h("span", null, a.dice.join(" "))), h("p", { class: "m2k10-chiedi" }, h("span", { class: "num" }, String(i + 1)), h("b", null, a.chiedi.join(" "))),
      s("svg", { viewBox: "-2 0 " + (L + 4) + " 44", "aria-hidden": "true" }, SOTTO[i]("m2k10-righe-b")), h("p", { class: "piccolo" }, a.sotto.join(" "))));
    const scegli = i => { strati.forEach((g, k) => g.classList.toggle("acceso", k === i)); passi.forEach((g, k) => g.classList.toggle("m2k10-scelta", k === i)); voce.replaceChildren(B(ARRIVI[i].voce[0] + ". "), ARRIVI[i].voce[1]); };
    strati.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => scegli(i))));
    passi.forEach((g, i) => ["click", "focus"].forEach(e => g.addEventListener(e, () => { scegli(i); dice.textContent = ARRIVI[i].voce[1]; g.append(dice); })));
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Le prove fatte da altri"), h("b", null, "Cinque affermazioni che arrivano, e che cosa c'era sotto"), h("span", { class: "piccolo" }, "Tocca un riquadro per saperne di più.")), h("div", { class: "m2k10-tappe" }, passi));
    return F.tavola(svg, stretto, "Che cosa c'era sotto cinque affermazioni", h("div", { class: "solo-largo" }, voce));
  }

  /* scheda 1: lo stesso allarme, contato in altri modi */
  function conteggi() {
    const MODI = [["Il produttore, nella propria documentazione interna", .76, .83, "0,76-0,83"], ["I ricercatori, ricovero per ricovero", .63, .63, "0,63"], ["I ricercatori, istante per istante", .72, .76, "0,72-0,76"], ["I ricercatori, con le previsioni fino a tre ore dopo l'inizio", .8, .8, "0,80"]];
    const DETTI = ["Il produttore dichiara un voto fra 0,76 e 0,83. Adesso conta tu.", "0,63, su 38.455 ricoveri. Per chi lavora in ospedale l'unità è il malato, e il momento è prima.", "0,72-0,76. Lo strumento è lo stesso: è cambiato il modo di contare.", "0,80, includendo le previsioni fatte fino a tre ore dopo l'inizio della sepsi."];
    const visti = [true, false, false, false], quadro = h("div", { class: "m2k10-scala" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const mostra = k => { bott.forEach((b, i) => b.setAttribute("aria-pressed", String(visti[i + 1])));
      quadro.replaceChildren(...MODI.map((m, i) => [m, i]).filter(([, i]) => visti[i]).map(([[nome, da, a, v], i]) => h("div", { class: "m2k10-modo" + (i ? "" : " fuori") }, h("span", null, nome), h("b", null, v), h("span", { class: "traccia" }, h("i", { class: da === a ? "punto" : "", style: "left:" + (da - .5) * 200 + "%" + (da === a ? "" : ";width:" + (a - da) * 200 + "%") })))), h("p", { class: "m2k10-assi", "aria-hidden": "true" }, h("span", null, "0,5: tirare a caso"), h("span", null, "1")));
      esito.textContent = visti.every(Boolean) && k ? DETTI[k] + " In tutto, lo stesso strumento va da 0,63 a 0,80 secondo il modo di contare. Gli autori pensano che una parte del divario con il produttore venga da lì." : DETTI[k]; };
    const bott = ["Conta per ricovero", "Conta istante per istante", "Aggiungi le tre ore dopo"].map((t, i) => h("button", { onclick: () => { visti[i + 1] = !visti[i + 1]; mostra(visti[i + 1] ? i + 1 : 0); } }, t)); mostra(0);
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Il voto dell'allarme per la sepsi. Premi, e confronta con quello dichiarato."), h("div", { class: "riga m2k10-prima" }, bott), quadro, esito);
  }

  /* scheda 2: la frazione di Londra, dalla tabella della lezione, e il 25% di che cosa */
  function frazione(tabella) {
    const RIGHE = [...tabella.querySelectorAll("tbody tr")].map(r => [...r.children].map(x => x.textContent)), CHI = ["Il passante", "L'agente che ferma", "Chi ha pagato"], PEZZI = [["segnalazioni sbagliate", "volti passati"], ["segnalazioni sbagliate", "persone segnalate"], ["ricercati non visti", "ricercati passati"]];
    const quadro = h("div", { "aria-live": "polite" });
    const { bott, vai } = scelta(CHI, k => { const [domanda, conto, risultato] = RIGHE[k], n = conto.split(" su "), noto = n.length === 2, ogni = noto && Number(n[1].replaceAll(".", "")) / Number(n[0]);
      quadro.replaceChildren(h("p", { class: "m2k10-domanda" }, domanda), h("div", { class: "m2k10-conto" }, h("div", { class: "m2k10-frazione" }, [0, 1].map(i => h("p", null, h("b", null, noto ? n[i] : "?"), h("span", null, PEZZI[k][i])))), h("p", { class: "m2k10-risultato" }, h("b", null, noto ? risultato.split(", ")[0] : conto), noto ? null : h("span", null, risultato))),
        h("div", { class: "m2k10-punti" + (noto ? "" : " vuoti"), role: "img", "aria-label": noto ? PUNTINI + " puntini, " + (ogni < PUNTINI + 1 ? "uno" : "nessuno") + " sbagliato." : PUNTINI + " puntini vuoti: il dato manca." }, Array.from({ length: PUNTINI }, (_, i) => h("i", { class: noto && ogni < PUNTINI + 1 && i === 108 ? "si" : "" }))),
        h("p", { class: "esito" }, ["Un puntino è un volto. Il rapporto della polizia mette in evidenza la percentuale, " + risultato + ". Il conto di una segnalazione sbagliata ogni " + F.mila(ogni || 0) + " volti circa è nostro, e qui i volti sono " + PUNTINI + ".", "Un puntino è una segnalazione: una sbagliata ogni " + F.mila(ogni || 0) + ".", "Il conto non si può fare: un errore non misurato in un rapporto sembra un errore che non esiste."][k])); });
    vai(0); return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Le telecamere di Londra, fra settembre 2025 e settembre 2026. Chi fa la domanda?"), h("div", { class: "riga" }, bott), quadro);
  }
  function venticinque() {
    const SU = 83, TOTALI = [329, 1570], quadro = h("div", { "aria-live": "polite" }, h("p", { class: "esito" }, "Quale dei due totali dà il 25%?"));
    const { bott } = scelta(["329 segnalazioni fatte", "Circa 1.570 domande rimaste uguali"], k => { const q = SU / TOTALI[k]; quadro.replaceChildren(h("div", { class: "barre" }, barra(SU + " su " + (k ? "circa " : "") + F.mila(TOTALI[k]), q, k ? "coda" : "", Math.round(100 * q) + "%")),
      h("p", { class: "esito" }, k ? "È la quota delle domande rimaste uguali che la prova ha segnalato per errore: quella di cui parla il riassunto. È il 5%." : "Il 25% esce da qui: è la quota delle segnalazioni che erano sbagliate. Il riassunto però parla delle domande rimaste uguali.")); });
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Un articolo del 2026 che insegna a confrontare due versioni di un modello. Il riassunto dice che la prova con una sola risposta per domanda avrebbe segnalato per errore il 25% delle domande rimaste uguali. Le segnalazioni sbagliate sono " + SU + ": su quante?"), h("div", { class: "riga" }, bott), quadro);
  }

  /* scheda 3: i cinquecento problemi, la migliore di quante, e lo studio letto con la stessa severità */
  function cinquecento() {
    const griglia = h("div", { class: "m2k10-test", role: "img" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const PASSI = [["I 500 problemi", "Per due anni è stato il test più citato per dire quanto un modello sa programmare."], ["Quelli riesaminati", RIVISTI + ": un modello di OpenAI non li risolveva in modo costante."], ["Quelli con difetti", "Il 59,4% dei " + RIVISTI + ", circa " + DIFETTOSI + ": il controllo o la descrizione avevano difetti rilevanti. Sono il " + Math.round(100 * DIFETTOSI / TEST) + "% dei " + TEST + "."], ["Gli altri", "Sugli altri " + (TEST - RIVISTI) + " non sappiamo niente. E cercando solo fra i problemi falliti si trovano i lavori buoni bocciati, mai quelli cattivi promossi."]];
    const { bott, vai } = scelta(PASSI.map(p => p[0]), k => { griglia.replaceChildren(...Array.from({ length: TEST }, (_, i) => h("i", { class: k >= 2 && i < DIFETTOSI ? "si" : k >= 1 && i < RIVISTI ? "visto" : k === 3 ? "ignoto" : "" }))); griglia.setAttribute("aria-label", TEST + " problemi" + (k >= 1 ? ", " + RIVISTI + " riesaminati" : "") + (k >= 2 ? ", circa " + DIFETTOSI + " con difetti" : "") + (k === 3 ? ", " + (TEST - RIVISTI) + " di cui non si sa niente" : "") + "."); esito.textContent = PASSI[k][1]; });
    vai(0); return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Un test di 500 problemi, un quadretto per problema. Scopri a chi si riferisce il 59,4%."), h("div", { class: "riga" }, bott), griglia, esito);
  }
  /* il voto medio della migliore di n versioni uguali: conto esatto sulla binomiale */
  const CASI = 100, VERA = .7;
  const mediaMigliore = n => { let p = (1 - VERA) ** CASI, prima = 0, somma = 0, attesa = 0; for (let k = 0; k <= CASI; k++) { if (k) p *= (CASI - k + 1) / k * VERA / (1 - VERA); somma = Math.min(1, somma + p); const f = somma ** n; attesa += k * (f - prima); prima = f; } return attesa; };
  function migliore() {
    const c = F.cursore("s31-f10-versioni", "Versioni provate in privato", 1, PROVATE, 1), fila = h("div", { class: "m2k10-versioni", role: "img" }), quadro = h("div", { class: "barre" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const m = () => { const n = Number(c.i.value), v = mediaMigliore(n); c.o.textContent = String(n); fila.replaceChildren(...Array.from({ length: PROVATE }, (_, i) => h("i", { class: i < n ? "si" : "" }))); fila.setAttribute("aria-label", n + " versioni su " + PROVATE + ".");
      quadro.replaceChildren(barra("Quanto vale ogni versione", VERA, "coda", 100 * VERA + " su 100"), barra(n === 1 ? "Il voto dell'unica provata, in media" : "Il voto della migliore di " + n + ", in media", v / CASI, "", F.dec(v, 0) + " su 100"));
      esito.textContent = n === 1 ? "Con una versione sola, in media, il voto è quello che vale. Aggiungi versioni." : "Pubblichi la migliore di " + n + ": in media " + F.dec(v, 0) + " su 100, " + F.dec(v - 100 * VERA, 0) + (F.dec(v - 100 * VERA, 0) === "1" ? " punto" : " punti") + " in più di quanto vale."; };
    c.i.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole m2k10-prima" }, c.nodo), fila, quadro, esito, h("p", { class: "piccolo" }, "Numeri d'esempio: versioni tutte uguali, che valgono 70 su 100, provate su cento casi, ognuna con la sua fortuna, indipendente dalle altre. Sulla classifica votano gli utenti, e questo conto non la descrive. Il " + PROVATE + " è quello dello studio: le versioni di Meta nel mese prima di un lancio."));
  }
  function severita() {
    const VISTE = [["Chi lo ha scritto", "Otto dei tredici autori lavorano per un'azienda che ha modelli in quella classifica, e lo dichiarano."], ["La simulazione", "Serve a quantificare il vantaggio, e in due punti dell'articolo ne danno due risultati diversi."], ["Le prove reali", "Sono due coppie di versioni, con margini che si sovrappongono."]], figura = h("div"), esito = h("p", { class: "esito", "aria-live": "polite" });
    const { bott, vai } = scelta(VISTE.map(v => v[0]), k => { figura.replaceChildren(...(k ? [] : [h("div", { class: "m2k10-autori", role: "img", "aria-label": "Tredici autori, otto pieni." }, Array.from({ length: 13 }, (_, i) => h("i", { class: i < 8 ? "si" : "" })))])); esito.textContent = VISTE[k][1]; }); vai(0);
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Adesso applica la stessa severità allo studio che ha contato le versioni."), h("div", { class: "riga" }, bott), figura, esito, h("p", { class: "piccolo" }, "Che cosa resta: l'argomento regge, i numeri vanno presi con cautela."));
  }

  /* scheda 4: tre programmi d'esempio sugli stessi cento testi umani, e la soglia che decide */
  const PROGRAMMI = [["Programma A", 15, 5], ["Programma B", 55, 6], ["Programma C", 96, 4]].map(([nome, centro, largo]) => ({ nome, punti: Array.from({ length: 100 }, (_, i) => { const p = (i + .5) / 100; return Math.round(Math.max(0, Math.min(100, centro + largo * Math.log(p / (1 - p))))); }).reverse() }));
  function soglie() {
    const c = F.cursore("s31-f10-soglia", "Soglia: da qui in su dice «artificiale»", 1, 99, 50), quadro = h("div", { class: "m2k10-tre" }), esito = h("p", { class: "esito", "aria-live": "polite" }); let propria = false;
    const sopra = (p, t) => p.punti.filter(x => x >= t).length, sua = p => { let t = 1; while (t < 99 && sopra(p, t) > 5) t++; return t; };
    const m = () => { const t = Number(c.i.value), q = PROGRAMMI.map(p => { const x = propria ? sua(p) : t; return [p, x, sopra(p, x)]; }); c.o.textContent = propria ? "varia" : String(t); c.i.disabled = propria; premuto(bott, propria ? 1 : 0);
      quadro.replaceChildren(...q.map(([p, x, n]) => h("div", null, h("b", null, p.nome), h("div", { class: "m2k10-cento", role: "img", "aria-label": p.nome + ", soglia " + x + ": " + n + " testi umani su 100 scambiati per artificiali." }, p.punti.map(y => h("i", { class: y >= x ? "si" : "" }))), h("p", null, h("b", null, n + " su 100"), h("span", null, "soglia " + x)))));
      const elenco = l => l.join(", ").replace(/, (\d+)$/, " e $1");
      esito.textContent = propria ? "In questo esempio, con una soglia per ciascuno ne scambiano " + elenco(q.map(x => x[2])) + " su cento. Con la stessa soglia per tutti, " + t + ", erano " + elenco(PROGRAMMI.map(p => sopra(p, t))) + "." : "Stessa soglia, stessi testi: ne scambiano " + elenco(q.map(x => x[2])) + " su cento."; };
    const bott = ["Una soglia per tutti", "Una soglia per ciascuno"].map((t, i) => h("button", { onclick: () => { propria = i === 1; m(); } }, t)); c.i.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Tre programmi d'esempio, con punteggi inventati, sugli stessi cento testi scritti da persone. Pieno: scambiato per artificiale."), h("div", { class: "riga" }, bott), h("div", { class: "manopole m2k10-prima" }, c.nodo), quadro, esito,
      h("p", { class: "piccolo" }, "La soglia per ciascuno è la più bassa che ne scambia al massimo 5 su 100, o 99 se non ci riesce. Qui i testi sono tutti umani, come nello studio: quanti artificiali scoprirebbe ogni programma non si sa."));
  }
  const misurato = () => h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Lo studio dell'agosto 2026"), h("dl", { class: "pannello m2k10-studio" }, h("dt", null, "Che cosa ha provato"), h("dd", null, "Tredici programmi scaricabili da chiunque, su oltre centomila testi accademici scritti da persone prima che ChatGPT esistesse, con la stessa soglia per tutti."), h("dt", null, "Che cosa ha trovato"), h("dd", null, "Testi umani scambiati per artificiali: da circa zero a cento per cento, secondo il programma."),
    h("dt", null, "Che cosa non ha provato"), h("dd", null, h("ul", { class: "chip" }, ["I prodotti a pagamento", "I testi artificiali", "Una soglia regolata per ciascuno"].map(x => h("li", null, x))))));

  /* scheda 5: le dodici domande della lezione, da segnare davanti a un numero ricevuto */
  function dodici(elenco) {
    const DOMANDE = [...elenco.children].map(x => x.textContent), PRIME = 4, si = DOMANDE.map(() => false), esito = h("p", { class: "esito", "aria-live": "polite" });
    const caselle = DOMANDE.map((t, i) => { const x = h("input", { type: "checkbox", id: "s31-f10-domanda-" + (i + 1) }); x.addEventListener("input", () => { si[i] = x.checked; mostra(); }); return h("label", { class: "m2k10-voce", for: x.id }, x, h("span", { class: "num", "aria-hidden": "true" }, String(i + 1)), h("span", null, t)); });
    const mostra = () => { const prime = si.slice(0, PRIME).filter(Boolean).length, altre = si.slice(PRIME).filter(Boolean).length; esito.className = "esito" + (prime === PRIME ? " m2k10-pronto" : "");
      esito.replaceChildren(prime === PRIME ? "Alle prime quattro sa rispondere, e di solito bastano. " : "Prime quattro domande: " + prime + (prime === 1 ? " risposta su " : " risposte su ") + PRIME + ". " + (prime + altre ? "Se non sa rispondere, il numero non è pronto. " : ""), altre > 0 ? "Fra le altre otto, " + altre + (altre === 1 ? " ha" : " hanno") + " una risposta." : ""); };
    mostra();
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Le prime quattro"), h("div", { class: "m2k10-voci prime" }, caselle.slice(0, PRIME)), h("p", { class: "piccolo m2k10-altre" }, "Le altre otto"), h("div", { class: "m2k10-voci" }, caselle.slice(PRIME)), esito,
      h("div", { class: "riga" }, copiatore("Copia quelle senza risposta", () => DOMANDE.filter((_, i) => !si[i]).map(t => "- " + t).join("\n")), h("span", { class: "piccolo" }, "Da mandare a chi ti ha portato il numero.")));
  }

  /* infografica operativa: quattro mosse davanti a un numero, e le prime quattro domande */
  const QUATTRO = [["Quanti casi, e quanti", "erano diversi fra loro?"], ["Da dove vengono?", "Somigliano ai miei?"], ["Chi ha deciso la risposta", "giusta, prima o dopo aver", "visto quella del sistema?"], ["Quanti errori di ciascun", "tipo, con i conteggi?"]];
  function operativa() {
    const riquadro = (x, y, a, n, t) => [scatola(x, y, 396, a), numero(x + 25, y + 29, n), scritta(x + 48, y + 35, t, { "font-size": 16, "font-weight": 700 })], nota = (x, y, r, a) => scritta(x, y, r, { "font-size": 13.5, fill: C.due, ...a }, 1.4), centro = (x, y, r, a) => scritta(x, y, r, { "font-size": 14, "font-weight": 700, "text-anchor": "middle", ...a });
    const forma = (x, y, w, a, fill, tratteggio) => s("rect", { x, y, width: w, height: a, rx: 10, fill, stroke: tratteggio ? C.campo : "none", "stroke-width": 1.8, "stroke-dasharray": tratteggio ? "5 5" : null });
    const svg = tela(860, 676, "Quattro mosse davanti a un numero: scrivere la frazione, cercare la prova fatta da chi non ci guadagna, chiedere che cosa non è stato misurato prima di quanto è venuto, non passare avanti il numero senza le sue condizioni. In basso, le prime quattro domande da fare.",
      testata("Da portare via", "Ti arriva un numero: quattro mosse"),
      riquadro(28, 98, 190, 1, "Scrivi la frazione"), forma(46, 166, 88, 60, C.verde), centro(90, 203, "30%", { "font-size": 22, fill: "#fff" }), versoDestra(144, 196, 176), forma(188, 150, 216, 36, C.chiaro), centro(296, 173, "che cosa c'è sopra"), s("line", { x1: 188, y1: 196, x2: 404, y2: 196, stroke: C.testo, "stroke-width": 3, "stroke-linecap": "round" }), forma(188, 206, 216, 36, C.tinta), centro(296, 229, "che cosa c'è sotto"), nota(46, 270, "Se non riesci, chiedila."),
      riquadro(436, 98, 190, 2, "Cerca la prova di chi non ci guadagna"), forma(454, 154, 150, 66, C.carta, true), centro(529, 182, ["quella prova", "non esiste?"]), versoDestra(612, 187, 642), forma(652, 154, 162, 66, C.verde), centro(733, 182, ["chiedi di provare tu,", "sui tuoi casi"], { "font-size": 14, fill: "#fff" }), nota(454, 258, "E considera il numero una dichiarazione."),
      riquadro(28, 300, 170, 3, "Chiedi prima che cosa manca"), forma(46, 354, 214, 58, C.verde), centro(153, 378, ["che cosa non è stato", "misurato?"], { "font-size": 14, fill: "#fff" }), versoDestra(268, 383, 296), forma(304, 354, 102, 58, C.tenue, true), centro(355, 378, ["quanto", "è venuto?"]), nota(46, 444, "In quest'ordine."),
      riquadro(436, 300, 170, 4, "Passalo avanti con le sue condizioni"), forma(454, 354, 186, 44, C.chiaro), centro(547, 381, "«30% su quei compiti»"), versoDestra(648, 376, 676), forma(686, 354, 78, 44, C.carta, true), centro(725, 381, "«30%»", { fill: C.due }), s("path", { d: "M780 368 l16 16 M796 368 l-16 16", stroke: C.testo, "stroke-width": 3, "stroke-linecap": "round" }), nota(454, 428, ["Al secondo passaggio le condizioni si perdono,", "anche fra gli addetti ai lavori."]),
      s("rect", { x: 28, y: 486, width: 804, height: 162, rx: 14, fill: C.verde }), scritta(46, 516, "Le prime quattro delle dodici domande: di solito bastano", { "font-size": 16, "font-weight": 700, fill: "#fff" }),
      QUATTRO.map((r, i) => { const x = 44 + i * 194; return [s("rect", { x, y: 532, width: 190, height: 100, rx: 10, fill: C.carta }), scritta(x + 12, 558, String(i + 1), { "font-size": 18, "font-weight": 700, fill: C.verde }), scritta(x + 12, 580, r, { "font-size": 13.5 }, 1.35)]; }));
    const cella = (n, t, ...x) => h("div", null, h("b", { class: "m2k10-titolo" }, h("span", { class: "num" }, String(n)), t), x);
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Ti arriva un numero: quattro mosse")), h("div", { class: "specchio-griglia" },
      cella(1, "Scrivi la frazione", h("div", { class: "m2k10-mini" }, h("span", null, "che cosa c'è sopra"), h("span", null, "che cosa c'è sotto")), h("p", null, "Se non riesci, chiedila.")),
      cella(2, "Cerca la prova di chi non ci guadagna", h("p", null, "Se non esiste, considera il numero una dichiarazione e chiedi di provare tu, sui tuoi casi.")),
      cella(3, "Chiedi prima che cosa manca", h("p", null, "Prima «che cosa non è stato misurato?», poi «quanto è venuto?».")),
      cella(4, "Passalo avanti con le sue condizioni", h("p", null, "«30% su quei compiti» diventa «30%» al secondo passaggio, anche fra gli addetti ai lavori.")),
      h("div", null, h("b", null, "Le prime quattro delle dodici domande: di solito bastano"), h("ol", { class: "m2k10-quattro" }, QUATTRO.map(r => h("li", null, r.join(" ")))))));
    return F.tavola(svg, stretto, "Quattro mosse davanti a un numero");
  }

  /* il caso, dalla seconda domanda di controllo della lezione e dalla sua risposta. Le due forchette le calcola lo strumento della lezione 4 */
  const forchetta = (k, n) => { const [a, b] = intervallo(k, n).map(x => Math.round(100 * x)); return "da " + a + " a " + b; }, SESSANTA = 60, IA = Math.round(.87 * SESSANTA), MEDICI = Math.round(.79 * SESSANTA);
  const PASSI = [
    ["Un articolo titola: «La IA batte i medici: 87% contro 79%». Nello studio trovi che i casi venivano da quiz d'esame, con una risposta sola e tutte le informazioni già scritte. Che cosa misurano i due voti?", [
      ["Quanto sono bravi, la IA e i medici, in una visita", false, "Nella visita metà del lavoro è scoprire che cosa chiedere. Qui le informazioni erano tutte già scritte."],
      ["Niente: con i quiz non si misura niente", false, "Un'abilità la misurano. È diversa da quella della visita, e il titolo non lo dice."],
      ["Un'abilità diversa dalla visita", true, "Nella visita metà del lavoro è scoprire che cosa chiedere. In un quiz con una risposta sola e tutte le informazioni quella metà non c'è."]]],
    ["Guardi quanti erano: " + SESSANTA + " casi, e cinque medici. Che cosa dici di 87 contro 79?", [
      ["Si sovrappongono: il titolo dice più di quanto la prova mostri", true, "Con lo strumento della lezione 4, " + IA + " giuste su " + SESSANTA + " danno una forchetta " + forchetta(IA, SESSANTA) + ", e " + MEDICI + " su " + SESSANTA + " una " + forchetta(MEDICI, SESSANTA) + ": si sovrappongono. Il voto dei medici è contato una volta per caso."],
      ["Otto punti bastano: la IA è più brava", false, "Con " + SESSANTA + " casi e cinque medici, 87 e 79 si sovrappongono."],
      ["La IA e i medici sono bravi uguale", false, "87 e 79 si sovrappongono: la prova non li distingue. Che siano uguali è un'altra affermazione, e la prova non la fa."]]],
    ["Ultima cosa: le condizioni. I medici avevano due minuti per caso e non potevano consultare niente. Con chi è il confronto?", [
      ["Con i medici, come lavorano nella realtà", false, "Due minuti per caso e niente da consultare: un medico così nella realtà non esiste."],
      ["Con un medico che nella realtà non esiste", true, "Il voto dei medici è stato preso in quelle condizioni, e il titolo non le riporta."],
      ["Con medici poco bravi", false, "Quanto siano bravi da qui non si ricava: il loro voto è stato preso con due minuti per caso e niente da consultare."]]]];

  M2.lezioni[10] = [TITOLO, MINUTI, () => {
    const v = vecchia().map(x => typeof x === "function" ? x() : x);
    return [v[0], F.rotta([["Guarda", "s31-f10-guarda"], ["Rifai il conto", "s31-f10-conta"], ["Test e programmi", "s31-f10-test"], ["Porta via", "s31-f10-sintesi"], ["Mettiti alla prova", "s31-f10-verifica"]]),
      F.blocco("s31-f10-guarda", concettuale()),
      F.blocco("s31-f10-conta",
        F.scheda(1, "Chi ha misurato", "Il produttore di un allarme per la sepsi dichiarava un voto, un gruppo indipendente ne ha trovato un altro. Conta in tre modi, e guarda quanto si sposta.", conteggi(), v.slice(1, 4)),
        F.scheda(2, "Il totale sotto la frazione", "Con 16 segnalazioni sbagliate la percentuale cambia, secondo che cosa metti sotto. Scegli chi fa la domanda, poi trova il totale nascosto sotto un 25%.", [frazione(v[6]), venticinque()], v.slice(4, 9))),
      F.blocco("s31-f10-test",
        F.scheda(3, "Test e classifiche", "I test pubblici scadono, e in una classifica può comparire la migliore di molte versioni provate in privato. Guarda quali casi hanno controllato, e quante versioni c'erano prima.", [cinquecento(), migliore(), severita()], v.slice(9, 17)),
        F.scheda(4, "Uno strumento, tredici risposte", "Un programma dice che un testo è stato scritto da una IA. Sposta la soglia, e guarda quanti testi umani finiscono dalla parte sbagliata.", [soglie(), misurato()], v.slice(17, 20))),
      F.blocco("s31-f10-sintesi",
        F.scheda(5, "Le dodici domande", "Pensa a un numero che ti hanno portato, e segna le domande a cui chi te lo ha portato sa rispondere. L'undicesima è quella che imbarazza di più, e la risposta onesta esiste sempre.", dodici(v[22]), v.slice(20, 24)), operativa()),
      F.blocco("s31-f10-verifica", F.scheda(6, "Mettiti alla prova: «La IA batte i medici»", "Uno studio d'esempio da controllare in tre passi, prima di raccontarlo a qualcuno. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "Poi si guardano gli errori: due sistemi con lo stesso voto possono sbagliare su cose molto diverse, e un errore strano e grave pesa più di tre errori prevedibili.")), v[25][0], v[25][1][0])];
  }];
}

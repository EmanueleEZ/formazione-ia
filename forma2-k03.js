"use strict";
/* Forma nuova della lezione «Chi decide che cosa è giusto» (chiave 3 del modulo 2).
   Il testo completo è quello di valutare-b.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js (window.FORMA).
   Le classificazioni delle segnalazioni vengono da dati/segnalazioni.json (v2: criterio «può»; pr: criterio «è probabile»); gli altri numeri sono quelli scritti nella lezione.
   I numeri d'esempio (accordo fra due impiegati, disaccordi su trenta casi) sono dichiarati nella pagina. Con ?vecchia nell'indirizzo resta la lezione di prima. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { B } = M1, { s, C, scritta, numero, versoDestra, scatola } = F, [TITOLO, MINUTI, vecchia] = M2.lezioni[3];
  const centro = (x, y, righe, attr, passo) => scritta(x, y, righe, { "text-anchor": "middle", ...attr }, passo);
  const premuti = (bott, k) => bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));
  const PUO = "«una persona può farsi male entro 24 ore»", PROB = "«è probabile che una persona si faccia male entro 24 ore»", detta = v => v === 1 ? "urgente" : "ordinaria";

  /* infografica concettuale: le stesse 40 segnalazioni sotto due criteri. Ogni tessera si tocca e fa leggere la segnalazione */
  function concettuale() {
    const amb = M2.dati.casi.filter(c => c.t === "a"), gruppi = [amb.filter(c => c.v2 === 1 && c.pr === 1), amb.filter(c => c.v2 !== c.pr), amb.filter(c => c.v2 === 0 && c.pr === 0)], l = gruppi.flat(), N = l.length;
    const uno = l.filter(c => c.v2 === 1).length, due = l.filter(c => c.pr === 1).length, mossi = gruppi[1].length, passo = 804 / N, X = i => 28 + i * passo, da = X(gruppi[0].length), a = X(gruppi[0].length + mossi);
    const invito = () => [B("Tocca una tessera"), " per leggere la segnalazione e le due risposte del modello."], vociL = [h("p", { class: "voce-strato", "aria-live": "polite" }, invito()), h("p", { class: "voce-strato", "aria-live": "polite" }, invito())];
    const tessera = (x, y, u) => s("rect", { x, y, width: passo - 3, height: 46, rx: 4, fill: u ? C.verde : C.carta, stroke: u ? C.verde : C.campo, "stroke-width": 1.5 });
    const casi = l.map((c, i) => s("g", { class: "m2k03-caso", role: "button", tabindex: i ? -1 : 0, "aria-label": "Segnalazione " + (i + 1) + " di " + N + ": con «può» " + detta(c.v2) + ", con «è probabile» " + detta(c.pr) }, tessera(X(i), 164, c.v2 === 1), tessera(X(i), 268, c.pr === 1)));
    const frase = (y, prima, parola, dopo) => s("text", { x: 66, y, "font-size": 17, fill: C.testo }, prima, s("tspan", { "font-weight": 700, fill: C.petrolio, "text-decoration": "underline" }, parola), dopo);
    const conto = (y, n) => scritta(832, y, n + " urgenti su " + N, { "font-size": 17, "font-weight": 700, "text-anchor": "end", fill: C.verde });
    const carta = (i, t, grande, r) => { const x = 28 + i * 272; return [scatola(x, 500, 260, 142, { stroke: "none" }), s("rect", { x, y: 500, width: 260, height: 5, fill: C.petrolio }), scritta(x + 16, 530, t, { "font-size": 15, "font-weight": 700 }), scritta(x + 16, 565, grande, { "font-size": 25, "font-weight": 700, fill: C.petrolio }), scritta(x + 16, 590, r, { "font-size": 13, fill: C.due }, 1.4)]; };
    const svg = F.tela(860, 668, "Le stesse " + N + " segnalazioni discutibili sotto due criteri: con la parola «può» il modello ne dichiara urgenti " + uno + ", con «è probabile» " + due + ". Una parola ne sposta " + mossi + ". Il metro può ingannare anche in chi giudica, nel foglio delle soluzioni e nella regola del voto.",
      F.testata("Il metro oscilla", "Una parola del criterio sposta " + (mossi === 12 ? "dodici" : mossi) + " casi"), scritta(28, 103, "Le stesse " + N + " segnalazioni discutibili, lo stesso modello. Ogni tessera è una segnalazione.", { "font-size": 14.5, fill: C.due }),
      numero(43, 138, 1), frase(144, "«una persona ", "può", " farsi male entro 24 ore»"), conto(144, uno),
      s("path", { d: "M" + da + " 212 H" + (a - 3) + " V266 H" + da + " Z", fill: C.tinta }), centro((da + a - 3) / 2, 244, "queste " + mossi + " cambiano", { "font-size": 14.5, "font-weight": 700, fill: C.petrolio }), casi,
      numero(43, 340, 2), frase(346, "«è ", "probabile", " che una persona si faccia male entro 24 ore»"), conto(346, due),
      s("rect", { x: 28, y: 372, width: 16, height: 16, rx: 4, fill: C.verde }), scritta(52, 385, "urgente: esce la squadra reperibile", { "font-size": 13.5, fill: C.due }), s("rect", { x: 312, y: 372, width: 16, height: 16, rx: 4, fill: C.carta, stroke: C.campo, "stroke-width": 1.5 }), scritta(336, 385, "ordinaria: va in coda", { "font-size": 13.5, fill: C.due }),
      s("rect", { x: 28, y: 404, width: 804, height: 44, rx: 12, fill: C.verde }), centro(430, 431, "Quale dei due è giusto lo dice chi risponde della squadra e di chi si fa male.", { "font-size": 15.5, "font-weight": 700, fill: "#fff" }),
      numero(43, 474, 3), scritta(66, 480, "Il metro può ingannare anche altrove", { "font-size": 17, "font-weight": 700 }),
      carta(0, "Chi giudica", "22,5%", ["dei casi: i medici che li", "giudicavano non erano d'accordo."]), carta(1, "Il foglio delle soluzioni", "almeno 3,3%", ["di risposte ufficiali sbagliate, in", "media, secondo la stima su", "dieci raccolte famose."]), carta(2, "La regola del voto", "80,2% o 95,5%", ["lo stesso modello e lo stesso test,", "corretto da un programma", "o da persone."]));
    const cella = (c, i, u) => h("button", { class: u ? "si" : "", "aria-label": "Segnalazione " + (i + 1) + " di " + N + ", " + detta(u ? 1 : 0), onclick: e => { scegli(i); e.currentTarget.closest(".info-passo").append(vociL[1]); /* sul telefono la voce si apre nel riquadro toccato */ } }), righe = ["v2", "pr"].map(k => l.map((c, i) => cella(c, i, c[k] === 1)));
    const scegli = i => { const c = l[i]; casi.forEach((g, k) => { g.classList.toggle("acceso", k === i); g.setAttribute("tabindex", k === i ? 0 : -1); }); righe.forEach(r => r.forEach((b, k) => b.classList.toggle("scelta", k === i)));
      vociL.forEach(v => v.replaceChildren(B("Con «può» " + detta(c.v2) + ", con «è probabile» " + detta(c.pr) + "."), " «" + c.x + "»")); };
    casi.forEach((g, i) => { ["click", "focus"].forEach(e => g.addEventListener(e, () => scegli(i))); g.addEventListener("keydown", e => { const j = i + ({ ArrowRight: 1, ArrowLeft: -1 }[e.key] || 0); if (j !== i && casi[j]) { e.preventDefault(); casi[j].focus(); } }); });
    const altrove = (t, g, r) => h("div", null, h("b", null, t), h("b", { class: "m2k03-grande" }, g), h("span", null, r));
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Il metro oscilla"), h("b", null, "Una parola del criterio sposta dodici casi"), h("span", { class: "piccolo" }, "Le stesse " + N + " segnalazioni discutibili, lo stesso modello. Ogni tessera è una segnalazione: toccane una.")),
      h("div", { class: "info-flusso" }, h("div", { class: "info-passo" }, h("span", { class: "num" }, "1"), h("p", null, "«una persona ", h("b", { class: "m2k03-parola" }, "può"), " farsi male entro 24 ore»"), h("div", { class: "m2k03-griglia" }, righe[0]), h("b", null, uno + " urgenti su " + N)), h("div", { class: "freccia", "aria-hidden": "true" }),
        h("div", { class: "info-passo" }, h("span", { class: "num" }, "2"), h("p", null, "«è ", h("b", { class: "m2k03-parola" }, "probabile"), " che una persona si faccia male entro 24 ore»"), h("div", { class: "m2k03-griglia" }, righe[1]), h("b", null, due + " urgenti su " + N))),
      h("p", { class: "chiave" }, h("span", null, h("i", { class: "q nuova" }), "urgente: esce la squadra"), h("span", null, h("i", { class: "q m2k03-vuota" }), "ordinaria: va in coda")), vociL[1],
      h("p", { class: "m2k03-chi" }, "Quale dei due è giusto lo dice chi risponde della squadra e di chi si fa male."),
      h("div", { class: "info-idee" }, altrove("Chi giudica", "22,5%", "dei casi: i medici che li giudicavano non erano d'accordo."), altrove("Il foglio delle soluzioni", "almeno 3,3%", "di risposte ufficiali sbagliate, in media, secondo la stima su dieci raccolte famose."), altrove("La regola del voto", "80,2% o 95,5%", "lo stesso modello e lo stesso test, corretto da un programma o da persone.")));
    return F.tavola(svg, stretto, "Una parola del criterio", h("div", { class: "solo-largo" }, vociL[0]));
  }

  /* scheda 1: la stessa parola su due gruppi di segnalazioni, e le urgenze chiare che restano in coda */
  function dueConti() {
    const amb = M2.dati.casi.filter(c => c.t === "a"), urg = M2.chiari().filter(M2.urgente), VOCI = [["«può»", "v2", PUO], ["«è probabile»", "pr", PROB]], corpo = h("div", { "aria-live": "polite" });
    const mostra = k => { const [, campoDati, frase] = VOCI[k], d = amb.filter(c => c[campoDati] === 1).length, perse = urg.filter(c => c[campoDati] !== 1), t = urg.length - perse.length; premuti(bott, k);
      corpo.replaceChildren(h("p", null, "Il criterio: ", B(frase), "."), h("div", { class: "barre" }, barra("Segnalazioni discutibili trattate come urgenti", d / amb.length, "coda", d + " su " + amb.length), barra("Urgenze chiare trovate", t / urg.length, "", t + " su " + urg.length)),
        h("details", null, h("summary", null, "Leggi le " + perse.length + " urgenze chiare rimaste in coda"), h("ol", { class: "m2k03-perse" }, perse.map(c => h("li", null, c.x))))); };
    const bott = VOCI.map(([t], i) => h("button", { onclick: () => mostra(i) }, t)); mostra(0);
    return h("div", { class: "banco m2k03-conti" }, h("div", { class: "riga" }, bott), corpo);
  }

  /* scheda 2: da dove nasce il disaccordo fra i medici, su cento casi per tipo */
  const medici = () => { const cento = (n, t, r) => h("div", null, h("div", { class: "m2k03-cento", role: "img", "aria-label": n + " casi su 100" }, Array.from({ length: 100 }, (_, i) => h("i", { class: i < n ? "si" : "" }))), h("b", null, n + " su 100"), h("span", null, B(t), " ", r));
    return h("div", { class: "banco" }, h("p", null, B("Quante volte i medici si dividevano, su 100 casi")), h("div", { class: "m2k03-tre" }, cento(28, "La domanda del paziente", "era incompleta o posta male."), cento(13, "Dubbio della medicina:", "era incerta la medicina stessa."), cento(13, "Nessun dubbio:", "il caso non conteneva incertezze.")),
      h("p", { class: "piccolo" }, "Sono circa 8.500 casi, quelli di cui si conosce il tipo di incertezza. Su tutti i 29.511 casi il disaccordo era al 22,5%.")); };

  /* scheda 3: accordo osservato, accordo dovuto al caso, kappa */
  function accordo() {
    const q = F.cursore("s31-f03-urgenti", "Urgenti trovate da ciascuno", 1, 50, 10), c = F.cursore("s31-f03-comuni", "Di queste, in comune", 0, 10, 2), griglia = h("div", { class: "m2k03-accordo", role: "img" }), numeri = h("div", { class: "numeri" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const n1 = x => F.dec(x, 1).replace(/,0$/, "").replace("-", "−");
    const m = () => { const u = Number(q.i.value); c.i.max = u; const k = Math.min(u, Number(c.i.value)); c.i.value = k; q.o.textContent = u + " su 100"; c.o.textContent = k + " su " + u;
      const solo = u - k, si = 100 - 2 * solo, acaso = (u * u + (100 - u) * (100 - u)) / 100, kappa = (si - acaso) / (100 - acaso);
      griglia.replaceChildren(...Array.from({ length: 100 }, (_, i) => h("i", { class: i < k ? "due" : i < u ? "primo" : i < u + solo ? "secondo" : "" }))); griglia.setAttribute("aria-label", "Su 100 segnalazioni: " + k + " urgenti per tutti e due, " + solo + " solo per il primo, " + solo + " solo per il secondo, " + (100 - k - 2 * solo) + " ordinarie per tutti e due.");
      numeri.replaceChildren(...[[si + " su 100", "sono d'accordo"], [n1(acaso) + " su 100", "lo sarebbero a caso, con le stesse proporzioni"], [F.dec(kappa, 2).replace("-", "−").replace("−0,00", "0,00"), "kappa: 0 come a caso, 1 sempre d'accordo, sotto zero meno che a caso"]].map(([a, b]) => h("div", null, h("b", null, a), h("span", null, b))));
      esito.textContent = si < acaso ? "Sono d'accordo meno di quanto lo sarebbero decidendo a caso." : "Potevano aggiungere accordo su " + n1(100 - acaso) + " casi, lo hanno aggiunto su " + n1(si - acaso) + "."; };
    [q.i, c.i].forEach(x => x.addEventListener("input", m)); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole" }, q.nodo, c.nodo), griglia,
      h("p", { class: "chiave" }, h("span", null, h("i", { class: "q nuova" }), "urgente per tutti e due"), h("span", null, h("i", { class: "q m2k03-primo" }), "solo per il primo"), h("span", null, h("i", { class: "q m2k03-secondo" }), "solo per il secondo"), h("span", null, h("i", { class: "q passato" }), "ordinaria per tutti e due")),
      numeri, esito, h("p", { class: "piccolo" }, "I numeri sono d'esempio, anche quelli di partenza, che sono gli stessi della spiegazione completa. Qui i due impiegati trovano sempre lo stesso numero di urgenti."));
  }

  /* scheda 4: tre numeri, e che cosa si scopre aprendo i casi */
  function treNumeri() {
    const classifica = () => { const y = p => 34 + (p - 1) * 6, riga = (da, a, colore) => [s("line", { x1: 74, y1: y(da), x2: 226, y2: y(a), style: "stroke:var(" + colore + ")", "stroke-width": 3 }), [[74, da], [226, a]].map(([x, p]) => s("circle", { cx: x, cy: y(p), r: 5.5, style: "fill:var(" + colore + ")" })), [[60, da, "end"], [240, a, "start"]].map(([x, p, dove]) => s("text", { x, y: y(p) + 5, "text-anchor": dove }, p + "°"))];
      return s("svg", { viewBox: "0 0 300 246", role: "img", class: "m2k03-scala", "aria-label": "Fra 34 programmi, il primo in classifica scendeva al ventinovesimo posto sui casi con la soluzione sbagliata, l'ultimo saliva al primo." }, [74, 226].map(x => s("line", { x1: x, y1: y(1), x2: x, y2: y(34), style: "stroke:var(--spenta)", "stroke-width": 2 })), s("text", { x: 74, y: 16, "text-anchor": "middle" }, "in classifica"), s("text", { x: 226, y: 16, "text-anchor": "middle" }, "sui casi sbagliati"), riga(1, 29, "--petrolio"), riga(34, 1, "--verde")); };
    const pezzo = (x, k) => h("span", { class: "m2k03-scritto " + k }, x), blocchi = (a, b, titolo = "Aprendo i casi") => h("div", { class: "m2k03-aperto" }, h("div", null, h("small", null, "Il numero"), a), h("div", null, h("small", null, titolo), b));
    const VISTE = [["Il foglio delle soluzioni", () => blocchi([barra("Soluzioni ufficiali sbagliate, stima media su dieci raccolte", .033, "coda", "almeno 3,3%"), barra("La stessa stima, nella più usata per le immagini", .06, "coda", "almeno 6%")], classifica(), "Solo sui casi con la soluzione sbagliata"), "Sul totale conta poco: tolti gli errori, la classifica dei 34 programmi restava la stessa. Sui casi con la soluzione sbagliata si rovesciava. Quei casi però sono pochi, e su pochi casi le classifiche ballano comunque."],
      ["Una maiuscola", () => blocchi([barra("Marzo", .995, "", "99,5%"), barra("Giugno", .005, "", "0,5%")], [h("p", null, "La regola voleva ", pezzo("[yes]", "si")), h("p", null, "A giugno il modello scriveva ", pezzo("[Yes]", "no"))]), "Le parentesi quadre richieste c'erano. La regola bocciava la maiuscola."],
      ["Un formato", () => blocchi([barra("Con la correzione automatica", .802, "", "80,2%")], [barra("Con la correzione fatta da persone", .955, "", "95,5%")]), "Risposte giuste, scritte in un modo che il programma non riconosceva."]];
    const corpo = h("div", { "aria-live": "polite" }), mostra = k => { premuti(bott, k); corpo.replaceChildren(VISTE[k][1](), h("p", { class: "esito" }, VISTE[k][2])); }, bott = VISTE.map(([t], i) => h("button", { onclick: () => mostra(i) }, t)); mostra(0);
    return h("div", { class: "banco" }, h("div", { class: "riga m2k03-prima" }, bott), corpo);
  }

  /* scheda 5: i sei passi, con che cosa succede ai casi e al criterio; poi il voto unico scomposto */
  function ordine() {
    const DIVERSI = [3, 8, 11, 17, 22, 28], PASSI6 = [["Leggi i casi senza dare voti.", "Una trentina.", "Non c'è ancora: prendi appunti su che cosa ti farebbe dire sì o no.", "letti"],
      ["Scrivi il criterio.", "Usi gli appunti che hai preso leggendoli.", "Due righe, un esempio per parte, un caso al limite già deciso.", ""],
      ["Decidete in due, separati.", "Gli stessi trenta casi. Vi confrontate solo sui disaccordi.", "Quello scritto, uguale per tutti e due.", "letti"],
      ["Per ogni disaccordo scegliete la causa.", "Quelli su cui non siete d'accordo.", "Si corregge il testo se manca un'informazione o se il criterio è ambiguo. Se uno dei due ha letto male, il testo resta.", "diversi"],
      ["Congela il criterio e scrivi la data.", "Se più avanti cambi il criterio, ricontrolla anche i casi già giudicati.", "Fermo, con la data.", ""],
      ["Fai la prova che conta.", "Altri casi, mai visti nei passaggi prima.", "Fermo, con la data.", "nuovi"]];
    const pannello = h("dl", { class: "pannello", "aria-live": "polite" }), trenta = Array.from({ length: 30 }, () => h("i")), nuovi = h("div", { class: "m2k03-nuovi" }, "altri casi, mai visti");
    const mostra = k => { premuti(bott, k); const [fai, casi, criterio, quali] = PASSI6[k]; trenta.forEach((x, i) => { x.className = quali === "letti" || quali === "diversi" && DIVERSI.includes(i) ? "si" : ""; }); nuovi.classList.toggle("si", quali === "nuovi");
      pannello.replaceChildren(h("dt", null, "Che cosa fai"), h("dd", null, B(fai)), h("dt", null, "I casi"), h("dd", null, casi), h("dt", null, "Il criterio"), h("dd", null, criterio)); };
    const bott = PASSI6.map((p, i) => h("button", { onclick: () => mostra(i), "aria-label": "Passo " + (i + 1) + ": " + p[0] }, String(i + 1))); mostra(0);
    const DOMANDE = ["cita la regola giusta?", "l'importo è corretto?", "il tono va bene?"];
    return [h("div", { class: "banco" }, h("div", { class: "m2k03-passi" }, bott), h("div", { class: "m2k03-casi", "aria-hidden": "true" }, h("div", { class: "m2k03-trenta" }, trenta), nuovi), pannello, h("p", { class: "piccolo" }, "Le tessere accese sono i casi al lavoro in quel passo. Al quarto i disaccordi, qui " + DIVERSI.length + " su 30, sono un numero d'esempio.")),
      h("div", { class: "banco" }, h("p", null, B("Al posto di un voto da 1 a 5, un sì o no. Se ti serve più finezza, più domande a\u00a0sì\u00a0o\u00a0no")), h("div", { class: "m2k03-voto" }, h("div", { class: "m2k03-cinque", role: "img", "aria-label": "Una scala da 1 a 5: fra 3 e 4 nessuno sa tracciare il confine." }, [1, 2, 3, "?", 4, 5].map(x => h("i", { class: x === "?" ? "dubbio" : "" }, String(x)))), h("div", { class: "freccia", "aria-hidden": "true" }),
        h("ul", null, DOMANDE.map(d => h("li", null, h("span", null, "«" + d + "»"), h("span", { class: "m2k03-caselle" }, ["sì", "no", "non si può decidere"].map(x => h("i", null, x))))))), h("p", { class: "piccolo" }, "Quante volte serve la terza casella dice quanto è buono il materiale."))];
  }

  /* infografica operativa: prima, durante il confronto, davanti al voto */
  function operativa() {
    const X = [28, 302, 576], L = 256, titolo = (x, y, r) => scritta(x + 16, y, r, { "font-size": 15, "font-weight": 700 }, 1.3), nota = (x, y, r) => scritta(x + 16, y, r, { "font-size": 13, fill: C.due }, 1.4), riga = (x, y) => s("line", { x1: x + 16, y1: y, x2: x + L - 16, y2: y, stroke: C.bordo, "stroke-width": 1.5 });
    const file = (x, y, quante, piene, colore, lato = 17, perRiga = 10) => Array.from({ length: quante }, (_, i) => s("rect", { x: x + (i % perRiga) * (lato + 5.6), y: y + Math.floor(i / perRiga) * (lato + 5), width: lato, height: lato, rx: 4, fill: i < piene ? colore : C.carta, stroke: i < piene ? colore : C.campo, "stroke-width": 1.5 }));
    const pillola = (x, y, w, t) => [s("rect", { x, y, width: w, height: 30, rx: 15, fill: C.chiaro, stroke: C.verde, "stroke-width": 1.5 }), centro(x + w / 2, y + 20, t, { "font-size": 14, "font-weight": 700 })];
    const giu = (x, y) => [s("line", { x1: x, y1: y, x2: x, y2: y + 12, stroke: C.verde, "stroke-width": 3, "stroke-linecap": "round" }), s("path", { d: "M" + (x - 6) + " " + (y + 8) + " L" + x + " " + (y + 15) + " L" + (x + 6) + " " + (y + 8), fill: "none", stroke: C.verde, "stroke-width": 3, "stroke-linecap": "round", "stroke-linejoin": "round" })];
    const svg = F.tela(860, 584, "Che cosa fare prima della prova, quando si confrontano i giudizi e davanti al voto: rileggere le parole del criterio, far giudicare gli stessi trenta casi a due persone separate, cercare l'informazione che manca, guardare l'accordo sui casi rari, leggere almeno venti risposte bocciate e venti promosse.",
      F.testata("Da portare via", "Prima di misurare l'assistente, misura le persone"),
      ["Prima della prova", "Quando confronti", "Davanti al voto"].map((t, i) => [scatola(X[i], 146, L, 410), numero(X[i] + 15, 118, i + 1), scritta(X[i] + 38, 124, t, { "font-size": 17, "font-weight": 700 }), i < 2 ? versoDestra(X[i] + 214, 118, X[i + 1] - 8) : null]),
      titolo(28, 176, "Rileggi le parole del criterio"), pillola(44, 192, 86, "«può»"), pillola(138, 192, 96, "«grave»"), pillola(44, 230, 112, "«completo»"), pillola(164, 230, 108, "«adeguato»"), nota(28, 284, "Sono decisioni travestite."), riga(28, 304),
      titolo(28, 332, ["Due persone, separate,", "sugli stessi trenta casi"]), nota(28, 378, "Se fra loro concordano 8 su 10"), file(44, 388, 10, 8, C.verde), nota(28, 430, "e l'assistente con te 9 su 10"), file(44, 440, 10, 9, C.petrolio), nota(28, 486, ["l'assistente non è per forza", "migliore di un collega."]),
      titolo(302, 176, "Due giudizi divergono?"), s("rect", { x: 318, y: 194, width: 224, height: 50, rx: 10, fill: C.tinta }), centro(430, 215, ["Manca un'informazione", "nel caso?"], { "font-size": 14, "font-weight": 700 }, 1.25), nota(302, 270, "Cercala prima di tutto il resto."), riga(302, 304),
      titolo(302, 332, ["Una risposta è molto più", "frequente dell'altra?"]), Array.from({ length: 30 }, (_, i) => s("rect", { x: 318 + (i % 15) * 15, y: 370 + Math.floor(i / 15) * 15, width: 12, height: 12, rx: 3, fill: i < 3 ? C.verde : C.spenta })), giu(323, 402), scritta(340, 414, "3 su 30: numeri d'esempio", { "font-size": 13, fill: C.due }), s("rect", { x: 318, y: 424, width: 224, height: 50, rx: 10, fill: C.chiaro }), centro(430, 445, ["Siete d'accordo", "su quelli rari?"], { "font-size": 14, "font-weight": 700 }, 1.25), nota(302, 500, ["Chiedi anche l'accordo oltre il", "caso: è la misura che si", "chiama kappa."]),
      titolo(576, 176, "Il voto è basso?"), file(592, 194, 20, 20, C.petrolio), nota(576, 262, ["Leggi almeno venti risposte", "bocciate prima di crederci."]), riga(576, 304),
      titolo(576, 332, "Il voto è alto?"), file(592, 350, 20, 20, C.verde), nota(576, 418, ["Leggi almeno venti risposte", "promosse prima di crederci."]));
    const chip = (...x) => h("ul", { class: "chip" }, x.map(t => h("li", null, t)));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Prima di misurare l'assistente, misura le persone")), h("div", { class: "specchio-griglia" },
      h("div", null, h("small", { class: "m2k03-quando" }, "1 · Prima della prova"), h("b", null, "Rileggi le parole del criterio"), chip("«può»", "«grave»", "«completo»", "«adeguato»"), h("p", null, "Sono decisioni travestite."), h("b", null, "Due persone, separate, sugli stessi trenta casi"), h("p", null, "Se fra loro concordano 8 su 10, un assistente che concorda con te 9 su 10 non è per forza migliore di un collega.")),
      h("div", null, h("small", { class: "m2k03-quando" }, "2 · Quando confronti"), h("b", null, "Due giudizi divergono?"), h("p", null, "Cerca prima l'informazione che manca nel caso."), h("b", null, "Una risposta è molto più frequente dell'altra?"), h("p", null, "Chiedi l'accordo oltre il caso, cioè il kappa, e guarda se siete d'accordo sui casi rari.")),
      h("div", null, h("small", { class: "m2k03-quando" }, "3 · Davanti al voto"), h("b", null, "Il voto è basso?"), h("p", null, "Leggi almeno venti risposte bocciate prima di crederci."), h("b", null, "Il voto è alto?"), h("p", null, "Leggi almeno venti risposte promosse prima di crederci."))));
    return F.tavola(svg, stretto, "Prima di misurare l'assistente");
  }

  /* il caso, dalla prima domanda di controllo della lezione e dalla sua risposta completa */
  const PASSI = [
    ["Tu e una collega giudicate cinquanta bozze di risposta ai clienti. Siete d'accordo su quarantaquattro, l'88%. Tu ne hai bocciate tre, lei cinque. Che cosa ti dice l'88%?", [
      ["Che avete in testa quasi lo stesso criterio", false, "Quasi tutte le bozze vengono promosse da te e da lei. L'accordo sarebbe alto anche promuovendo a occhi chiusi."],
      ["Poco: le bozze promosse sono quasi tutte", true, "Con così poche bocciature l'accordo sarebbe alto anche promuovendo a occhi chiusi. La prova deve misurare le bozze da fermare, e quelle vanno contate a parte."],
      ["Che su sei bozze qualcuno ha sbagliato", false, "Le sei bozze dicono che non siete d'accordo, non chi ha ragione. Può darsi che abbiate in testa due criteri diversi."]]],
    ["Guardi solo le bocciature: tre tue, cinque sue, e sei bozze su cui non siete d'accordo. Fra le bozze bocciate almeno una volta, quante lo sono state sia da te sia da lei?", [
      ["Una su sette", true, "Tre più cinque fa otto bocciature. Sei sono in disaccordo, ne restano due: la stessa bozza, bocciata da te e da lei. Le bozze bocciate almeno una volta sono sette."],
      ["Tre su cinque", false, "Vorrebbe dire che lei ha bocciato tutte e tre le tue. I disaccordi sarebbero due, e invece sono sei."],
      ["Nessuna", false, "Senza bozze in comune i disaccordi sarebbero otto, tre più cinque. Sono sei: una bozza è stata bocciata da te e da lei."]]],
    ["Volete usare queste bozze per provare un assistente. Da dove cominciate?", [
      ["Dalla prova: con l'88% di accordo si può partire", false, "Sulle bozze da fermare siete d'accordo una volta su sette. Il voto dell'assistente dipenderebbe da chi di voi due lo corregge."],
      ["Da altre cinquanta bozze, per avere una percentuale più solida", false, "Se anche quelle fossero quasi tutte da promuovere, la percentuale resterebbe alta per lo stesso motivo. Per capire perché vi dividete vanno guardate le sei bozze che avete già."],
      ["Dalle sei bozze su cui non siete d'accordo", true, "Per esempio lei può bocciare il tono e tu le informazioni sbagliate. Finché non lo chiarite, provare un assistente non ha senso."]]]];

  M2.lezioni[3] = [TITOLO, MINUTI + 20, () => { const v = vecchia().map(x => typeof x === "function" ? x() : x); return [
    v[0], F.rotta([["Guarda", "s31-f03-guarda"], ["Decidi tu", "s31-f03-decidi"], ["Controlla il voto", "s31-f03-voto"], ["Porta via", "s31-f03-sintesi"], ["Mettiti alla prova", "s31-f03-verifica"]]),
    F.blocco("s31-f03-guarda", concettuale()),
    F.blocco("s31-f03-decidi",
      F.scheda(1, "Una parola, due conti", "Il modello è lo stesso e i fatti sono gli stessi. Cambia la parola e guarda due conti: i casi discutibili e le urgenze chiare.", dueConti(), v.slice(1, 8)),
      F.scheda(2, "Da dove nasce il disaccordo", "In uno studio i medici si dividevano di più quando la domanda del paziente era incompleta o posta male. Decidi tu dieci segnalazioni, poi confrontati con altre tre letture.", [medici(), v[14]], [...v.slice(8, 14), v[15]])),
    F.blocco("s31-f03-voto",
      F.scheda(3, "Quanto accordo viene dal caso", "Due impiegati leggono le stesse 100 segnalazioni, ognuno per conto suo. Sposta le urgenti trovate da ciascuno e guarda quanto accordo ci sarebbe anche senza leggere. Poi sposta quelle in comune e guarda quanto accordo si aggiunge.", accordo(), v.slice(16, 23)),
      F.scheda(4, "Apri i casi dietro il numero", "A volte è sbagliata la soluzione, a volte la regola del voto boccia una risposta giusta. Tocca i tre esempi.", treNumeri(), v.slice(23, 30)),
      F.scheda(5, "Scrivere il criterio in sei passi", "Il criterio cambia mentre lo usi, e quello perfetto scritto a tavolino non esiste. Tocca i sei passi dell'ordine che limita i danni.", ordine(), v.slice(30, 36)),
      M2.aggiunte.fermarsi(6), M2.aggiunte.testo(7)),
    F.blocco("s31-f03-sintesi", operativa()),
    F.blocco("s31-f03-verifica", F.scheda(8, "Mettiti alla prova: l'88% di accordo", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "Quando quasi tutto viene promosso, guarda l'accordo sui casi bocciati e leggi quelli su cui non siete d'accordo.")), v[37][0], v[37][1][1])];
  }];
}

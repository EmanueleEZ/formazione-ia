"use strict";
/* Forma nuova della lezione «Quanto conta la fortuna» (chiave 4 del modulo 2).
   Il testo completo è quello di valutare-b.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js (window.FORMA).
   Le forchette sono calcolate con intervallo() di strumenti-prove.js, il metodo di Wilson della lezione. I cinque giri e le cento prove usano le risposte vere di dati/segnalazioni.json (v1).
   I numeri d'esempio sono dichiarati nella pagina. Con ?vecchia nell'indirizzo resta la lezione di prima. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { B } = M1, { s, C, scritta, numero, versoDestra, scatola } = F, [TITOLO, MINUTI, vecchia] = M2.lezioni[4];
  const centro = (x, y, righe, attr, passo) => scritta(x, y, righe, { "text-anchor": "middle", ...attr }, passo);
  const premuti = (bott, k) => bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k))), cento = p => Math.round(100 * p), quadretti = (n, classe) => Array.from({ length: n }, (_, i) => h("i", { class: classe(i) }));

  /* infografica concettuale: cinque capacità, il voto che ne esce, la forchetta, e la stessa percentuale con più casi. Colonne e forchette si toccano */
  function concettuale() {
    const noveOdieci = p => cento(10 * p ** 9 * (1 - p) + p ** 10), prove = n => "in " + n + (n === 1 ? " prova" : " prove") + " su 100";
    const CAPACITA = [[.5, "quasi da scartare", "possibile, e poco credibile. Un assistente così si può quasi scartare."], [.6, "strano", "un risultato strano."], [.7, "normale", "un risultato normale."], [.8, "normale", "un risultato normale."], [.9, "normale", "un risultato normale."]].map(([p, breve, testo]) => ({ p, breve, n: noveOdieci(p), testo }));
    const FORCHETTE = [[9, 10, "Funziona più spesso di quanto sbagli."], [27, 30, "Sbaglia fra una volta su quattro e una su trenta."], [90, 100, "Circa un errore ogni dieci."], [900, 1000, "Un errore ogni dieci, con un margine di due punti."]].map(([g, n, testo]) => ({ nome: g + " su " + F.mila(n), g, n, testo, da: intervallo(g, n)[0], a: intervallo(g, n)[1] }));
    const x = p => 190 + (p - .4) / .6 * 620, base = 316, tinta = b => b === "normale" ? C.verde : b === "strano" ? C.celeste : C.spenta, detto = f => cento(f.da) + " – " + cento(f.a) + "%";
    const voci = [0, 1].map(() => h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca una colonna o una forchetta"), " per leggere che cosa dice."));
    const colonne = CAPACITA.map(c => { const cx = x(c.p), alta = Math.max(4, c.n * 1.85); return s("g", { class: "m2k04-tocca", role: "button", tabindex: 0, "aria-label": "Capacità " + cento(c.p) + "%: fa 9 o 10 " + prove(c.n) },
      s("rect", { x: cx - 32, y: base - alta, width: 64, height: alta, rx: Math.min(6, alta / 2), fill: tinta(c.breve) }), centro(cx, base - alta - 9, String(c.n), { "font-size": 17, "font-weight": 700 }), centro(cx, base + 22, cento(c.p) + "%", { "font-size": 15, "font-weight": 700 }), centro(cx, base + 42, c.breve, { "font-size": 13.5, fill: C.due }), s("rect", { x: cx - 48, y: 160, width: 96, height: 206, fill: "transparent" })); });
    const strisce = FORCHETTE.map((f, i) => { const y = i ? 502 + (i - 1) * 40 : 412; return s("g", { class: "m2k04-tocca", role: "button", tabindex: 0, "aria-label": f.nome + ": forchetta da " + cento(f.da) + " a " + cento(f.a) + "%" },
      s("rect", { x: x(f.da), y, width: x(f.a) - x(f.da), height: 28, rx: 8, fill: C.petrolio }), scritta(66, y + 20, f.nome, { "font-size": 15.5, "font-weight": 700 }), scritta(x(f.da) - 10, y + 20, detto(f), { "font-size": 15, "text-anchor": "end" }), s("rect", { x: 60, y: y - 5, width: 772, height: 38, fill: "transparent" })); });
    const svg = F.tela(860, 688, "Hai visto 9 su 10 e non conosci la capacità dell'assistente. Un assistente da 50% fa 9 o 10 una volta su cento, uno da 60% cinque, uno da 70% quindici, uno da 80% trentotto, uno da 90% settantaquattro. Tenendo le capacità che non rendono il risultato troppo strano si ottiene una forchetta dal 60 al 98%. Con più casi e la stessa percentuale la forchetta si stringe.",
      F.testata("Dal voto alla forchetta", "Hai visto 9 su 10. Quale capacità c'è dietro?"),
      [.5, .6, .7, .8, .9, 1].map(p => [s("line", { x1: x(p), y1: 402, x2: x(p), y2: 622, stroke: C.bordo, "stroke-width": 1.5 }), centro(x(p), 642, cento(p) + "%", { "font-size": 13.5, fill: C.due })]), s("line", { x1: 180, y1: base, x2: 832, y2: base, stroke: C.campo, "stroke-width": 1.5 }),
      numero(43, 114, 1), scritta(66, 120, "Cinque assistenti, ognuno con cento prove da dieci casi: quante volte fanno 9 o 10", { "font-size": 17, "font-weight": 700 }), scritta(66, 262, ["volte su 100", "con 9 o 10"], { "font-size": 13.5, fill: C.due }), scritta(66, base + 22, "capacità vera", { "font-size": 13.5, fill: C.due }), colonne,
      numero(43, 384, 2), scritta(66, 390, "Tieni le capacità che non rendono il risultato troppo strano: è la forchetta", { "font-size": 17, "font-weight": 700 }),
      numero(43, 474, 3), scritta(66, 480, "La percentuale è sempre 90: con più casi la forchetta si stringe", { "font-size": 17, "font-weight": 700 }), strisce,
      s("line", { x1: x(.9), y1: 402, x2: x(.9), y2: 622, stroke: C.testo, "stroke-width": 2.5, "stroke-dasharray": "6 5", "pointer-events": "none" }), scritta(66, 642, "capacità vera", { "font-size": 13.5, fill: C.due }), scritta(66, 668, "Le colonne e le forchette hanno la stessa scala. La linea tratteggiata è il 90%.", { "font-size": 13.5, fill: C.due }));
    const righeC = CAPACITA.map(c => { const i = h("i"); i.style.width = c.n + "%"; return h("div", { class: "m2k04-riga", role: "button", tabindex: 0 }, h("b", null, cento(c.p) + "%"), h("span", { class: "m2k04-pista " + (c.breve === "normale" ? "" : c.breve === "strano" ? "strano" : "via") }, i), h("b", null, String(c.n)), h("small", null, c.breve)); });
    const righeF = FORCHETTE.map(f => h("div", { class: "m2k04-striscia", role: "button", tabindex: 0 }, fascia(f.nome, f.g, f.n)));
    const TESTI = [...CAPACITA.map(c => ["Capacità " + cento(c.p) + "%. ", "Arriva a 9 o 10 " + prove(c.n) + ": " + c.testo]), ...FORCHETTE.map(f => [f.nome + ", forchetta " + detto(f) + ". ", f.testo])];
    const scegli = i => { [[...colonne, ...strisce], [...righeC, ...righeF]].forEach(l => l.forEach((g, k) => g.classList.toggle("acceso", k === i))); voci.forEach(v => v.replaceChildren(B(TESTI[i][0]), TESTI[i][1])); [...righeC, ...righeF][i].closest(".info-passo").append(voci[1]); /* sul telefono la voce si apre nel riquadro toccato */ };
    [[...colonne, ...strisce], [...righeC, ...righeF]].forEach(l => l.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => scegli(i)))));
    const passo = (n, t, ...y) => h("div", { class: "info-passo" }, h("span", { class: "num" }, String(n)), h("b", null, t), y), giu = () => h("div", { class: "freccia", "aria-hidden": "true" });
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Dal voto alla forchetta"), h("b", null, "Hai visto 9 su 10. Quale capacità c'è dietro?")),
      h("div", { class: "info-flusso" }, passo(1, "Cinque assistenti, ognuno con cento prove da dieci casi", h("p", { class: "piccolo" }, "A sinistra la capacità vera, a destra quante volte su 100 fanno 9 o 10."), righeC), giu(), passo(2, "Tieni le capacità che non rendono il risultato troppo strano: è la forchetta", righeF[0]), giu(), passo(3, "La percentuale è sempre 90: con più casi la forchetta si stringe", righeF.slice(1), h("p", { class: "piccolo" }, "Ogni striscia va da 0 a 100%. La tacca nera è il 90%."))), voci[1]);
    return F.tavola(svg, stretto, "Dal voto alla forchetta", h("div", { class: "solo-largo" }, voci[0]));
  }

  /* scheda 1: il doppio e il quadruplo dei casi, a parità di percentuale */
  function quadruplica() {
    const c = F.cursore("s31-f04-partenza", "Casi di partenza", 20, 250, 100), corpo = h("div", { "aria-live": "polite" }), punti = x => F.dec(100 * x, 1); c.i.step = 10; c.i.value = 100;
    const m = () => { const n = Number(c.i.value), r = [["I casi di partenza", 1], ["Il doppio", 2], ["Il quadruplo", 4]].map(([t, k]) => { const g = Math.round(.9 * n * k), [a, b] = intervallo(g, n * k); return { t, g, n: n * k, a, b, w: b - a }; }); c.o.textContent = String(n);
      corpo.replaceChildren(h("div", { class: "m2k04-tre" }, r.map(x => { const i = h("i"); i.style.left = (x.a - .6) / .4 * 100 + "%"; i.style.width = x.w / .4 * 100 + "%"; return h("div", null, h("span", null, B(x.t), " ", x.g + " su " + F.mila(x.n)), h("span", { class: "v" }, punti(x.a) + " – " + punti(x.b) + "%"), h("span", { class: "traccia" }, i), h("span", { class: "larga" }, "larga " + punti(x.w) + " punti")); })),
        h("p", { class: "esito" }, "Da " + punti(r[0].w) + " punti si scende a " + punti(r[1].w) + " con il doppio dei casi, a " + punti(r[2].w) + " con il quadruplo: circa la metà.")); };
    c.i.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("p", null, B("Quanto costa una forchetta più stretta")), h("div", { class: "manopole" }, c.nodo), corpo, h("p", { class: "piccolo" }, "I numeri sono d'esempio, anche quelli di partenza: tre prove in cui le risposte giuste sono sempre il 90%. Le strisce vanno dal 60 al 100%."));
  }

  /* scheda 2: tre diviso il numero di casi, su mille lavori */
  function zero() {
    const N = [10, 20, 30, 50, 100, 200, 300, 500, 1000, 3000], c = F.cursore("s31-f04-puliti", "Casi provati, tutti senza errori", 0, N.length - 1, 0), griglia = h("div", { class: "m2k04-mille", role: "img" }), celle = quadretti(1000, () => ""), numeri = h("div", { class: "numeri" }), esito = h("p", { class: "esito", "aria-live": "polite" }); griglia.append(...celle);
    const m = () => { const n = N[Number(c.i.value)], e = Math.round(3000 / n); c.o.textContent = F.mila(n); celle.forEach((x, i) => { x.className = i < e ? "err" : ""; }); griglia.setAttribute("aria-label", "Su 1.000 risposte future, fino a circa " + e + " sbagliate.");
      numeri.replaceChildren(h("div", null, h("b", null, "3 diviso " + F.mila(n)), h("span", null, "la regola a mente")), h("div", null, h("b", null, "fino a circa " + e), h("span", null, e === 1 ? "errore su 1.000 risposte future" : "errori su 1.000 risposte future")));
      esito.textContent = n < 30 ? "Zero errori, finora. Con così pochi casi la regola è grossolana, e il limite resta alto." : n === 3000 ? "Per poter dire che un errore capita meno di una volta su mille servono circa tremila casi puliti. Nessuno li raccoglierà: se l'errore è grave e raro serve un controllo mentre il sistema lavora." : "Zero errori su " + F.mila(n) + " casi: può ancora sbagliare, all'incirca, fino a " + e + " volte su 1.000."; };
    c.i.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole" }, c.nodo), griglia, h("p", { class: "chiave" }, h("span", null, h("i", { class: "q m2k04-err" }), "gli errori che la prova non può escludere"), h("span", null, h("i", { class: "q passato" }), "le altre risposte")), numeri, esito,
      h("p", { class: "piccolo" }, "È un limite prudente, con la fiducia del 95%, non una garanzia. I numeri di casi, compreso quello di partenza, sono d'esempio: li scegli tu."));
  }

  /* scheda 3: la domanda decide quanti casi servono */
  function quanti() {
    const file = (n, pieni, detto) => h("div", { class: "m2k04-casi" + (n > 100 ? " fitti" : ""), role: "img", "aria-label": detto }, quadretti(n, i => i < pieni ? "si" : ""));
    const PRIMI = (a, b) => h("p", { class: "piccolo" }, "In verde i primi " + a + ", in grigio fino a " + b + ".");
    const SCELTE = [["Se vale la pena continuare", "10 – 20 casi", "letti uno per uno", () => [file(20, 10, "Da 10 a 20 casi"), PRIMI(10, 20)], "Cerchi difetti grossi: un voto qui non serve, e sotto i 15 casi è meglio non calcolarlo."],
      ["Quali tipi di errore fa", "almeno 100 risposte", "lette, finché ne compaiono di nuovi", () => file(100, 100, "Almeno 100 risposte"), "Conta la varietà degli errori, non la percentuale."],
      ["Se raggiunge il minimo, con circa dieci punti di margine", "50 – 100 casi", "pescati a sorte", () => [file(100, 50, "Da 50 a 100 casi"), PRIMI(50, 100), fascia("45 su 50", 45, 50)], "Attorno al 90% il margine è di circa dieci punti."],
      ["Lo stesso, con circa tre punti di margine", "400 casi", "pescati a sorte", () => [file(400, 400, "400 casi"), fascia("360 su 400", 360, 400)], "La percentuale è la stessa di 45 su 50, il margine scende a circa tre punti."],
      ["Quanto spesso manca un caso raro", "almeno 50\u00a0–\u00a0100 casi rari", "di quel tipo, cercati apposta", () => [file(100, 5, "100 segnalazioni pescate a sorte, 5 urgenti"), h("p", { class: "piccolo" }, "Se le urgenze sono 5 su 100, pescando 100 segnalazioni ne avrai in media cinque. Anche trovandole tutte:"), fascia("5 su 5", 5, 5)], "Il totale non conta: conta quanti sono i rari."]];
    const corpo = h("div", { "aria-live": "polite" }), mostra = k => { premuti(bott, k); const [, grande, come, disegno, perche] = SCELTE[k]; corpo.replaceChildren(h("div", { class: "numeri" }, h("div", null, h("b", null, grande), h("span", null, come))), ...[disegno()].flat(), h("p", { class: "esito" }, perche)); };
    const bott = SCELTE.map(([t], i) => h("button", { onclick: () => mostra(i) }, t)); mostra(0);
    return h("div", { class: "banco" }, h("p", null, B("Che cosa devi decidere?")), h("div", { class: "m2k04-scelte" }, bott), corpo, h("p", { class: "piccolo" }, "Ordini di grandezza, non leggi. I margini valgono per risultati intorno al 90%: verso il 50% si allargano."));
  }

  /* scheda 4: due sistemi al 60%, poi i cinque giri veri sulle 110 segnalazioni difficili */
  const tessera = esiti => h("span", { class: "m2k04-tessera" }, esiti.map(x => h("i", { class: x === true ? "si" : x === false ? "no" : "" })));
  const dueSistemi = () => { const primo = ["10110", "01101", "11010", "10011", "01110", "11001", "10101", "01011", "11100", "00111"].map(t => [...t].map(x => x === "1")), secondo = Array.from({ length: 10 }, (_, i) => Array(5).fill(i < 6));
    const uno = (t, d, r) => h("div", null, h("b", null, t), h("div", { class: "m2k04-dieci", role: "img", "aria-label": t + ": " + r }, d.map(tessera)), h("span", null, r));
    return h("div", { class: "banco" }, h("p", null, B("Due sistemi d'esempio, tutti e due al 60%")), h("div", { class: "m2k04-due" }, uno("Il primo", primo, "Risolve ogni caso tre volte su cinque. Ripetere aiuta."), uno("Il secondo", secondo, "Risolve sempre gli stessi sei. Ripetendo rileggi le stesse risposte.")), h("p", { class: "piccolo" }, "Ogni tessera è un caso, ripetuto cinque volte dall'alto in basso.")); };
  function giri() {
    const d = M2.dati.casi.filter(c => c.t[0] === "d").map(c => c.v1.map(r => M2.giusto(c, r))), giuste = v => v.filter(Boolean).length, ord = [...d.filter(v => giuste(v) === 5), ...d.filter(v => giuste(v) > 0 && giuste(v) < 5).sort((a, b) => giuste(b) - giuste(a)), ...d.filter(v => !giuste(v))], n = ord.length;
    const c = F.cursore("s31-f04-giri", "Giri fatti", 1, 5, 1), griglia = h("div", { class: "m2k04-giri", role: "img" }), numeri = h("div", { class: "numeri" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const m = () => { const k = Number(c.i.value), diversi = ord.filter(v => v.slice(0, k).some(x => x !== v[0])).length; c.o.textContent = k + " su 5"; griglia.replaceChildren(...ord.map(v => tessera(v.map((x, i) => i < k ? x : null)))); griglia.setAttribute("aria-label", n + " segnalazioni, " + k + (k === 1 ? " giro" : " giri") + ": " + diversi + " hanno cambiato risposta.");
      numeri.replaceChildren(h("div", null, h("b", null, String(n * k)), h("span", null, "risposte raccolte")), h("div", null, h("b", null, diversi + " su " + n), h("span", null, "casi in cui la risposta è cambiata almeno una volta")));
      esito.textContent = k === 1 ? "Un giro, " + n + " risposte. Aggiungi gli altri e guarda quante tessere cambiano colore." : k < 5 ? "Le risposte sono " + n * k + ", i casi sempre " + n + ": " + (n - diversi) + " hanno ripetuto ogni volta la prima risposta." : ord.filter(v => giuste(v) === 5).length + " casi li indovina sempre, " + ord.filter(v => !giuste(v)).length + " mai, " + diversi + " cambiano da un giro all'altro. La forchetta si calcola sui " + n + " casi. Il nostro sportello somiglia al secondo."; };
    c.i.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("p", null, B("Il nostro sportello, sulle " + n + " segnalazioni difficili")), h("div", { class: "manopole" }, c.nodo), griglia, h("p", { class: "chiave" }, h("span", null, h("i", { class: "q nuova" }), "risposta giusta"), h("span", null, h("i", { class: "q m2k04-err" }), "risposta sbagliata"), h("span", null, h("i", { class: "q m2k04-vuota" }), "giro non ancora fatto")), numeri, esito);
  }

  /* scheda 5: cento prove, cento forchette, e un campione scelto male */
  function centoForchette() {
    const ch = M2.chiari(), ok = x => M2.giusto(x, x.v1[0]), facili = ch.filter(x => x.t[0] === "f"), vero = ch.filter(ok).length / ch.length, N = [10, 30, 100], DA = [["A sorte fra tutte le " + ch.length, ch], ["Solo fra le " + facili.length + " facili", facili]]; let n = 10, k = 0;
    const palco = h("div", { class: "m2k04-palco" }), esito = h("p", { class: "esito", "aria-live": "polite" }), bn = N.map(x => h("button", { onclick: () => { n = x; rifai(); } }, x + " casi")), bk = DA.map(([t], i) => h("button", { onclick: () => { k = i; rifai(); } }, t)), y = p => (1 - Math.max(.2, p)) / .8 * 240;
    const rifai = () => { premuti(bn, N.indexOf(n)); premuti(bk, k); const l = DA[k][1], prove = Array.from({ length: 100 }, () => { let g = 0; for (let i = 0; i < n; i++) if (ok(l[Math.floor(Math.random() * l.length)])) g++; return intervallo(g, n); }), dentro = ([a, b]) => a <= vero && vero <= b, q = prove.filter(dentro).length;
      palco.replaceChildren(s("svg", { viewBox: "0 0 600 240", role: "img", preserveAspectRatio: "none", "aria-label": "Cento forchette da " + n + " casi: " + q + " contengono il valore vero, " + cento(vero) + "%." }, prove.map((f, i) => s("line", { class: dentro(f) ? "si" : "no", x1: 3 + i * 6, x2: 3 + i * 6, y1: y(f[1]), y2: y(f[0]) })), s("line", { class: "vero", x1: 0, x2: 600, y1: y(vero), y2: y(vero) })));
      esito.textContent = q + " forchette su 100 contengono il valore vero, " + cento(vero) + "%." + (k ? n === 10 ? " Il campione è distorto, e la forchetta non lo sa." : " Con più casi le forchette si stringono attorno al numero sbagliato." : ""); };
    rifai();
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Da dove peschi i casi"), h("div", { class: "riga m2k04-vicina" }, bk), h("p", { class: "piccolo m2k04-stacco" }, "Quanti casi per ogni prova"), h("div", { class: "riga m2k04-vicina" }, bn), h("div", { class: "m2k04-grafico" }, h("div", { class: "m2k04-assi", "aria-hidden": "true" }, h("span", null, "100%"), h("span", null, "60%"), h("span", null, "20%")), palco),
      h("p", { class: "chiave" }, h("span", null, h("i", { class: "m2k04-linea" }), "il valore vero"), h("span", null, h("i", { class: "q" }), "forchetta che lo contiene"), h("span", null, h("i", { class: "q m2k04-err" }), "forchetta che lo manca")), esito, h("div", { class: "riga" }, h("button", { class: "primo", onclick: rifai }, "Rifai cento prove")),
      h("p", { class: "piccolo" }, "Le risposte sono quelle vere della prima versione dello sportello: ne indovina " + ch.filter(ok).length + " su " + ch.length + ", quindi qui il valore vero si conosce. Ogni caso pescato torna nel mucchio prima del successivo."));
  }

  /* infografica operativa: i cinque consigli della lezione, ognuno accanto a un esempio */
  function operativa() {
    const [a, b] = intervallo(27, 30), Y = i => 156 + i * 98, forc = cento(a) + " – " + cento(b) + "%";
    const file = (x, y, n, perRiga, lato, passo, fill) => Array.from({ length: n }, (_, i) => s("rect", { x: x + (i % perRiga) * passo, y: y + Math.floor(i / perRiga) * passo, width: lato, height: lato, rx: Math.min(3, lato / 3), fill: fill(i) }));
    const xf = p => 236 + (p - .5) / .5 * 144;
    const RIGHE = [["Casi diversi", "30", file(236, 26, 30, 10, 11, 14.8, () => C.petrolio), "Conta i casi, non le prove", ["Trenta casi ripetuti cinque volte sono 150 prove,", "e la forchetta si calcola su 30."]],
      ["Risposte giuste", "27 su 30", file(236, 26, 30, 10, 11, 14.8, i => i < 27 ? C.verde : C.spenta), "Mai la percentuale senza il conteggio", ["Se i casi sono meno di 15, racconta i casi", "e lascia stare le percentuali."]],
      ["Forchetta", forc, [s("line", { x1: 236, y1: 46, x2: 380, y2: 46, stroke: C.spenta, "stroke-width": 14, "stroke-linecap": "round" }), s("rect", { x: xf(a), y: 39, width: xf(b) - xf(a), height: 14, rx: 7, fill: C.petrolio }), s("rect", { x: xf(.9) - 2, y: 34, width: 4, height: 24, rx: 2, fill: C.testo }), scritta(230, 76, "50%", { "font-size": 13, fill: C.due }), scritta(386, 76, "100%", { "font-size": 13, fill: C.due, "text-anchor": "end" })], "Quale forchetta ti basta per decidere?", ["Chiedilo prima di raccogliere: da lì ricavi quanti", "casi servono, e a volte bastano trenta."]],
      ["Se gli errori sono 0", "3 : 30", file(268, 14, 100, 10, 5.4, 7.2, i => i < 10 ? "#8a5300" : C.spenta), "Dopo zero errori, 3 diviso i casi", ["Qui fa 10 su 100: chiediti se è accettabile.", "Vicino a una soglia chiedi il conto esatto."]],
      ["Casi rari", "contati a parte", file(236, 26, 30, 10, 11, 14.8, i => i < 2 ? C.verde : C.spenta), "Quanti casi rari hai messo nella prova?", ["Per sapere quanti ne perde il sistema conta quelli,", "non il totale della raccolta."]]];
    const svg = F.tela(860, 666, "Cinque consigli della lezione, ognuno accanto a un esempio. Conta i casi, non le prove: 30 casi diversi. Mai la percentuale senza il conteggio: 27 su 30. Chiediti quale forchetta ti basta per decidere: qui " + forc + ". Dopo zero errori fai 3 diviso il numero di casi: 3 diviso 30. Conta a parte quanti casi rari hai messo nella prova.",
      F.testata("Da portare via", "Che cosa ne ricavi, su un esempio"), scritta(28, 103, "Il cartellino a sinistra è un esempio, con tutti i suoi numeri.", { "font-size": 14.5, fill: C.due }),
      scatola(28, 128, 372, 510, { stroke: C.verde, "stroke-width": 2 }),
      RIGHE.map(([t, val, disegno, titolo, note], i) => [i ? s("line", { x1: 46, y1: Y(i) - 14, x2: 382, y2: Y(i) - 14, stroke: C.bordo, "stroke-width": 1.5 }) : null, scritta(48, Y(i) + 14, t, { "font-size": 14, fill: C.due }), scritta(48, Y(i) + 46, val, { "font-size": i === 4 ? 18 : 23, "font-weight": 700 }), s("g", { transform: "translate(0 " + (Y(i) - 14) + ")" }, disegno),
        versoDestra(408, Y(i) + 30, 438), numero(463, Y(i) + 8, i + 1), scritta(486, Y(i) + 14, titolo, { "font-size": 16, "font-weight": 700 }), scritta(486, Y(i) + 38, note, { "font-size": 13.5, fill: C.due }, 1.4)]));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Che cosa ne ricavi, su un esempio")), h("div", { class: "specchio-griglia" }, RIGHE.map(([t, val, , titolo, note], i) => h("div", null, h("span", { class: "m2k04-cartellino" }, h("small", null, t), h("b", null, val)), h("b", null, (i + 1) + ". " + titolo), h("p", null, note.join(" "))))), h("p", { class: "m2k04-coda" }, "I numeri nei riquadri verdi sono un esempio: 27 risposte giuste su 30 casi."));
    return F.tavola(svg, stretto, "Che cosa ne ricavi, su un esempio");
  }

  /* il caso, dalla prima domanda di controllo della lezione e dalla sua risposta completa */
  const PASSI = [
    ["Un fornitore scrive: «Testato 1.000 volte senza un solo errore». Che cosa gli chiedi per prima cosa?", [
      ["Di rifare le mille prove davanti a te", false, "Se dentro ci sono pochi documenti ripetuti, rifarle non aggiunge casi nuovi. Prima serve sapere che cosa è stato contato."],
      ["Quanti documenti diversi ci sono nelle mille prove", true, "La domanda riguarda documenti nuovi, e la forchetta si calcola sui casi. Mille prove possono venire da pochi documenti."],
      ["Niente: mille prove senza errori bastano", false, "Con la regola del tre farebbero pensare a meno di 3 errori su mille. Vale solo se sono mille documenti diversi, e questo non lo ha scritto."]]],
    ["Sono 20 documenti, elaborati 50 volte ciascuno. Che limite metti alla quota di documenti che sbaglierà da te?", [
      ["Fino a circa 3 su mille", false, "È 3 diviso mille, cioè il conto sulle prove. I documenti diversi sono 20: le ripetizioni sono un'altra informazione."],
      ["Zero: sui venti documenti non ha mai sbagliato", false, "Zero errori finora non vuol dire zero errori. Con venti casi il limite prudente resta alto."],
      ["Fino a circa 15 su cento", true, "È 3 diviso 20, un limite prudente con la fiducia del 95%. Può essere tutto diverso se i tuoi documenti non somigliano ai loro."]]],
    ["Che cosa chiedi al fornitore per poter decidere?", [
      ["Qualche centinaio di documenti diversi, presi a sorte, meglio se i tuoi", true, "Più casi diversi stringono la forchetta, pescarli a sorte evita che siano scelti a mano, e se sono i tuoi la prova parla del tuo lavoro."],
      ["Altre cinquanta ripetizioni sugli stessi venti documenti", false, "Le ripetizioni dicono già che su quei venti il risultato è stabile. Sui documenti nuovi non aggiungono niente."],
      ["Trecento documenti scelti da lui fra quelli riusciti meglio", false, "La forchetta tiene conto solo della fortuna nel pescare. Se i casi sono scelti a mano si stringe attorno al numero sbagliato."]]]];

  M2.lezioni[4] = [TITOLO, MINUTI, () => { const v = vecchia().map(x => typeof x === "function" ? x() : x); return [
    h("p", { class: "apertura" }, "Un voto preso su pochi casi contiene una parte di fortuna: con altri casi, altrettanto adatti, sarebbe venuto diverso. La forchetta è l'insieme dei valori fra cui può stare la capacità vera dello strumento, dato il voto che hai in mano. Qui vedi come si ricava, come si legge e quanti casi servono per stringerla."), v[0], F.rotta([["Guarda", "s31-f04-guarda"], ["Calcola", "s31-f04-calcola"], ["Quanti casi", "s31-f04-quanti"], ["Porta via", "s31-f04-sintesi"], ["Mettiti alla prova", "s31-f04-verifica"]]),
    F.blocco("s31-f04-guarda", concettuale()),
    F.blocco("s31-f04-calcola",
      F.scheda(1, "Dal voto alla forchetta", "Hai un voto e non conosci la capacità. Scrivi quante risposte giuste su quanti casi, poi guarda quanto costa stringere la forchetta.", [v[6], quadruplica()], [...v.slice(1, 6), ...v.slice(7, 10)]),
      F.scheda(2, "Zero errori, finora", "Dieci casi e nessun errore: viene da pensare che non sbagli mai. Aumenta i casi puliti e guarda quanti errori restano possibili.", zero(), v.slice(10, 14))),
    F.blocco("s31-f04-quanti",
      F.scheda(3, "Quanti casi, per decidere che cosa", "Il numero di casi dipende dalla decisione. Scegli la tua.", quanti(), v.slice(14, 19)),
      F.scheda(4, "Cinque giri sugli stessi casi", "Ripetere serve quando le risposte cambiano spesso da una volta all'altra. Aggiungi un giro alla volta e guarda quante cambiano.", [dueSistemi(), giri()], v.slice(19, 25)),
      F.scheda(5, "Che cosa resta fuori dal calcolo", "La forchetta tiene conto di una cosa sola, la fortuna nel pescare. Rifai cento prove, poi pesca solo fra i casi facili.", centoForchette(), v.slice(25, 27))),
    F.blocco("s31-f04-sintesi", operativa()),
    F.blocco("s31-f04-verifica", F.scheda(6, "Mettiti alla prova: mille prove senza errori", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "Davanti a un conteggio perfetto chiedi quanti sono i casi diversi, perché il limite si calcola su quelli, e se sono stati presi a sorte.")), v[28][0], v[28][1][1])];
  }];
}

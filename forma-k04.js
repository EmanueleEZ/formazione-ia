"use strict"; /* Bozza, non caricata da index.html: forma nuova della lezione «Leggere un milione di token» (modulo 1, chiave 4).
   Il testo completo è quello di modello-a.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js (window.FORMA).
   Le 24 fette dell'infografica sono un disegno d'esempio, dichiarato nella pagina; gli altri numeri sono della lezione o si calcolano dai suoi. */
{
  const F = window.FORMA, { s, C, scritta } = F, { B } = M1, [TITOLO, MINUTI, vecchia] = M1.lezioni[4];
  const quale = (bottoni, k) => bottoni.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));

  /* infografica concettuale: lo stesso documento letto in quattro modi, e che fine fa un dettaglio secondo il punto in cui sta */
  const FETTE = 24, RECENTI = 6, SCELTE = [2, 9, 10, 17, 22];
  const MODI = [["Legge tutto", ["Il più preciso e il più caro:", "circa 86 GB di appunti in un", "modello medio come Qwen4."], () => true, "Ce l'ha davanti", "Ce l'ha davanti"],
    ["Stringe gli appunti", ["Tiene note più corte su ogni", "token. La fila resta lunga", "quanto il testo."], () => true, "Ce l'ha davanti", "Ce l'ha davanti"],
    ["Riassume il passato", ["Una tabella che occupa", "sempre lo stesso spazio:", "tiene il recente."], i => i >= FETTE - RECENTI, "È nella tabella", "L'ha perso"],
    ["Sceglie che cosa leggere", ["Un voto rapido a tutto il", "testo, poi legge i promossi:", "di solito 2.048 token."], i => SCELTE.includes(i), "L'ha scelto", "Non l'ha guardato"]];
  const racconto = i => { const r = MODI[2][2](i), c = MODI[3][2](i);
    return r && c ? "Qui il dettaglio lo trovano tutti e quattro." : r ? "È recente, e la tabella lo conserva. La lettura scelta non l'ha guardato, e il modello non ha modo di accorgersene."
      : c ? "È lontano, e la tabella l'ha perso. La lettura scelta lo ritrova, perché il voto rapido lo ha giudicato interessante." : "La tabella l'ha perso, perché è lontano. La lettura scelta non l'ha guardato, e il modello non ha modo di accorgersene."; };
  function concettuale() {
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }), X = i => 252 + i * 16.8, L = 14.3, celle = [], esiti = [], mini = []; let qui = 5;
    const colonna = s("rect", { y: 116, width: L + 6, height: 482, rx: 6, fill: C.chiaro }), documento = Array.from({ length: FETTE }, (_, i) => s("rect", { x: X(i), y: 122, width: L, height: 30, rx: 3 }));
    const righe = MODI.map(([nome, sotto, tiene], k) => { const y = 176 + k * 106, bassa = k === 1;
      celle.push(Array.from({ length: FETTE }, (_, i) => s("rect", { x: X(i), y: bassa ? y + 43 : y + 32, width: L, height: bassa ? 12 : 34, rx: 3, "stroke-width": 1.5 })));
      const fondo = s("rect", { x: 668, y: y + 31, width: 152, height: 36, rx: 18, "stroke-width": 2 }), testo = scritta(744, y + 54, "", { "font-size": 14, "font-weight": 700, "text-anchor": "middle" }); esiti.push([fondo, testo]);
      return [s("path", { d: "M44 " + (y - 1) + " H816", stroke: C.bordo, "stroke-width": 1.5 }), scritta(44, y + 28, nome, { "font-size": 15, "font-weight": 700 }), scritta(44, y + 49, sotto, { "font-size": 13, fill: C.due }), celle[k], fondo, testo]; });
    const cursoreStretto = F.cursore("s30-f04-fetta", "Dove sta il dettaglio", 1, FETTE, qui + 1);
    const strisce = MODI.map(([nome, sotto, tiene], k) => { const fila = h("div", { class: "k04-fila" + (k === 1 ? " k04-bassa" : ""), "aria-hidden": "true" }, Array.from({ length: FETTE }, (_, i) => h("i", { class: tiene(i) ? "" : "k04-no" }))), esito = h("span", { class: "k04-esito" }); mini.push([fila, esito]);
      return h("div", { class: "info-passo" }, h("div", { class: "k04-capo" }, h("b", null, nome), esito), fila, h("p", { class: "piccolo" }, sotto.join(" "))); });
    const metti = i => { qui = Math.max(0, Math.min(FETTE - 1, i)); colonna.setAttribute("x", X(qui) - 3); cursoreStretto.i.value = qui + 1; cursoreStretto.o.textContent = "fetta " + (qui + 1) + " su " + FETTE;
      documento.forEach((c, j) => c.setAttribute("fill", j === qui ? C.verde : C.campo));
      MODI.forEach(([, , tiene, si, no], k) => { const ok = tiene(qui);
        celle[k].forEach((c, j) => { const t = tiene(j); c.setAttribute("fill", j === qui && t ? C.verde : t ? C.petrolio : C.carta); c.setAttribute("stroke", j === qui ? C.verde : t ? C.petrolio : C.bordo); });
        const [fondo, testo] = esiti[k]; fondo.setAttribute("fill", ok ? C.verde : C.carta); fondo.setAttribute("stroke", ok ? C.verde : C.campo); testo.setAttribute("fill", ok ? "#ffffff" : C.testo); testo.firstChild.textContent = ok ? si : no;
        const [fila, esito] = mini[k]; [...fila.children].forEach((c, j) => c.classList.toggle("k04-qui", j === qui)); esito.textContent = ok ? si : no; esito.classList.toggle("k04-si", ok); });
      presa.setAttribute("aria-valuenow", qui + 1); presa.setAttribute("aria-valuetext", "fetta " + (qui + 1) + " su " + FETTE);
      voce.replaceChildren(B("Il dettaglio è nella fetta " + (qui + 1) + " su " + FETTE + ". "), racconto(qui)); };
    const presa = s("g", { class: "k04-presa", tabindex: 0, role: "slider", "aria-label": "Dove sta il dettaglio nel documento", "aria-valuemin": 1, "aria-valuemax": FETTE }, documento, Array.from({ length: FETTE }, (_, i) => { const r = s("rect", { x: X(i) - 1.2, y: 114, width: 16.8, height: 484, fill: "transparent" }); r.addEventListener("click", () => metti(i)); return r; }));
    presa.addEventListener("keydown", e => { const passo = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key], salto = { Home: 0, End: FETTE - 1 }[e.key]; if (passo === undefined && salto === undefined) return; e.preventDefault(); metti(salto ?? qui + passo); });
    cursoreStretto.i.addEventListener("input", () => metti(Number(cursoreStretto.i.value) - 1));
    const NOTA = "Disegno d'esempio: 24 fette per il documento, 6 tenute dalla tabella, 5 scelte dal voto.";
    const svg = F.tela(860, 640, "Lo stesso documento letto in quattro modi: tutto, con appunti stretti, con una tabella che tiene il recente, con una scelta di passaggi. Un dettaglio lontano può andare perso negli ultimi due.",
      F.testata("Un documento, quattro letture", "Che fine fa un dettaglio in un milione di token"), colonna,
      scritta(44, 134, "Il documento", { "font-size": 15, "font-weight": 700 }), scritta(44, 153, "più di duemila pagine", { "font-size": 13, fill: C.due }), scritta(252, 108, "inizio", { "font-size": 13, fill: C.due }), scritta(653, 108, "fine", { "font-size": 13, fill: C.due, "text-anchor": "end" }),
      s("rect", { x: 676, y: 130, width: 14, height: 14, rx: 3, fill: C.verde }), scritta(698, 142, "il dettaglio cercato", { "font-size": 13 }),
      righe, presa, scritta(44, 620, NOTA, { "font-size": 13, fill: C.due }));
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Un documento, quattro letture"), h("b", null, "Che fine fa un dettaglio in un milione di token")), cursoreStretto.nodo, h("div", { class: "k04-quattro" }, strisce), h("p", { class: "piccolo k04-nota" }, NOTA));
    metti(qui); voce.replaceChildren(B([h("span", { class: "solo-largo" }, "Tocca una fetta del documento"), h("span", { class: "solo-stretto" }, "Muovi il cursore")]), " per spostare il dettaglio. Ora è nella fetta " + (qui + 1) + " su " + FETTE + ". ", racconto(qui)); return F.tavola(svg, stretto, "Quattro modi di leggere un documento", voce);
  }

  /* scheda 1: il testo cresce in fila, i confronti in quadrato */
  function costo() {
    const c = F.cursore("s30-f04-testo", "Testo", 1, 10, 3), stretti = h("input", { type: "checkbox", id: "s30-f04-stretti" });
    const fila = h("div", { class: "k04-dieci" }, Array.from({ length: 10 }, () => h("i"))), quadro = h("div", { class: "k04-dieci k04-quadro", role: "img" }, Array.from({ length: 100 }, () => h("i"))), numeri = h("div", { class: "numeri" }), riga = h("div", { class: "finestra" }, h("i")), esito = h("p", { class: "esito", "aria-live": "polite" });
    const m = () => { const k = Number(c.i.value); c.o.textContent = F.mila(k * 1000) + " token";
      [...fila.children].forEach((x, i) => x.classList.toggle("k04-acceso", i < k)); [...quadro.children].forEach((x, i) => x.classList.toggle("k04-acceso", i % 10 < k && i < k * 10));
      quadro.setAttribute("aria-label", k * k + " quadretti accesi su 100, ognuno vale mezzo milione di confronti.");
      numeri.replaceChildren(h("div", null, h("b", null, F.mila(k * 1000)), h("span", null, k === 1 ? "token di testo: si parte da qui" : "token di testo, " + k + " volte quelli di partenza")), h("div", null, h("b", null, k === 1 ? "mezzo milione" : F.dec(k * k / 2, k % 2 ? 1 : 0) + " milioni"), h("span", null, k === 1 ? "di confronti, circa" : "di confronti, circa: " + k * k + " volte quelli di partenza")));
      riga.firstChild.style.width = k * 10 / (stretti.checked ? 8 : 1) + "%";
      esito.textContent = stretti.checked ? "Stretti, gli appunti occupano un ottavo. La fila però resta lunga quanto il testo, e continua a crescere con lui." : "Gli appunti crescono in proporzione al testo, i confronti molto di più."; };
    [c.i, stretti].forEach(x => x.addEventListener("input", m)); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole" }, c.nodo), h("div", { class: "k04-costo" }, h("div", null, h("p", { class: "piccolo" }, "il testo"), fila, h("p", { class: "piccolo" }, "i confronti"), quadro), h("div", null, numeri, h("p", { class: "piccolo k04-stacco" }, "gli appunti da tenere e rileggere"), riga, h("label", { class: "spunta", for: stretti.id }, stretti, "Stringi gli appunti"), esito)),
      h("p", { class: "piccolo k04-stacco" }, "Ogni quadretto vale mezzo milione di confronti. L'ottavo è quello di Qwen4: 16 teste di attenzione e 2 soli gruppi di appunti."));
  }

  /* scheda 2: tre agende leggono le stesse tre frasi */
  const FRASI = [["la riunione è alle 5", "riunione", 5], ["il treno alle 3", "treno", 3], ["la riunione è spostata alle 7", "riunione", 7]];
  function agende() {
    let n = 0; const griglia = h("div", { class: "agenda k04-agende" }), esito = h("p", { class: "esito", "aria-live": "polite" }), avanti = h("button", { class: "primo", onclick: () => { n = n === FRASI.length ? 0 : n + 1; m(); } });
    const DETTI = ["Le tre agende sono vuote. Leggi la prima frase.", "Una frase sola: le tre agende dicono la stessa cosa.", "Il treno è un altro argomento, e prende una riga sua. Per ora nessuna sbaglia."];
    const m = () => { const lette = FRASI.slice(0, n), somma = {}, corretta = {}; for (const [, k, v] of lette) { somma[k] = (somma[k] || 0) + v; corretta[k] = v; }
      const righe = o => h("ul", { class: "k04-righe" }, ["riunione", "treno"].map(k => h("li", null, h("span", null, k), h("b", null, k in o ? "alle " + o[k] : "–"))));
      griglia.replaceChildren(h("div", null, B("Chi rilegge tutto"), h("ul", { class: "k04-righe k04-frasi" }, lette.length ? lette.map(([t]) => h("li", null, "«" + t + "»")) : h("li", null, "–"))), h("div", null, B("L'agenda che somma"), righe(somma)), h("div", null, B("L'agenda che corregge"), righe(corretta)));
      esito.textContent = DETTI[n] || "A che ora è la riunione? Chi rilegge trova le 5 e le 7, e deve capire quale vale. Chi somma dice le " + somma.riunione + ". Chi corregge dice le " + corretta.riunione + ".";
      avanti.textContent = n === FRASI.length ? "Ricomincia" : "Leggi: «" + FRASI[n][0] + "»"; };
    m(); return h("div", { class: "banco" }, h("div", { class: "riga k04-prima" }, avanti), griglia, esito,
      h("div", { class: "numeri" }, h("div", null, h("b", null, "99%"), h("span", null, "di risposte giuste sulle ultime 16 associazioni lette")), h("div", null, h("b", null, "a caso"), h("span", null, "le risposte sulle prime 16"))),
      h("p", { class: "piccolo k04-stacco" }, "I due numeri vengono da una tabella simulata, senza addestramento, dopo 512 associazioni: è il caso peggiore."));
  }

  /* scheda 4: gli strati dei modelli di fine 2026, contati dalla tabella della lezione */
  const TIPI = { tabella: "tabella fissa", scelta: "lettura scelta", vicino: "solo gli ultimi 1.024 token", tutto: "vedono tutto" };
  const MODELLI = [["Qwen4-35B", [[30, "tabella"], [10, "scelta"]], "20 KB"], ["Kimi K3.1 Pro", [[69, "tabella"], [24, "scelta"]], "28 KB"], ["DeepSeek V4.1 Flash", null, "non dichiarato"], ["GLM-5.4", [[78, "scelta"]], "almeno 90 KB"], ["Gemma 4 31B", [[50, "vicino"], [10, "tutto"]], "41 o 82 KB"]];
  function strati() {
    const bott = MODELLI.map(([t], i) => h("button", { onclick: () => mostra(i) }, t)), griglia = h("div", { class: "k04-strati", role: "img" }), chiave = h("p", { class: "chiave" }), numeri = h("div", { class: "numeri", "aria-live": "polite" }), nota = h("p", { class: "piccolo k04-stacco" });
    const mostra = k => { const [nome, parti, appunti] = MODELLI[k], tot = parti ? parti.reduce((a, [n]) => a + n, 0) : 0; quale(bott, k);
      griglia.hidden = chiave.hidden = !parti; nota.textContent = parti ? "I quadretti contano gli strati, non dicono in che ordine stanno." : "Quanti strati ha non lo riporta nemmeno la tabella della spiegazione completa.";
      if (parti) { griglia.replaceChildren(...parti.flatMap(([n, t]) => Array.from({ length: n }, () => h("i", { class: "k04-" + t })))); griglia.setAttribute("aria-label", nome + ", " + tot + " strati: " + parti.map(([n, t]) => n + " " + TIPI[t]).join(", ") + "."); chiave.replaceChildren(...parti.map(([n, t]) => h("span", null, h("i", { class: "q k04-" + t }), TIPI[t] + ": " + n + " su " + tot))); }
      numeri.replaceChildren(h("div", null, h("b", null, appunti), h("span", null, "appunti per ogni token")), h("div", null, h("b", null, parti ? String(tot) : "lettura scelta"), h("span", null, parti ? "strati, un quadretto ciascuno" : "su appunti in parte compressi, condivisi fra gli strati"))); };
    mostra(0); return h("div", { class: "banco" }, h("div", { class: "riga k04-prima" }, bott), griglia, chiave, numeri, nota);
  }

  /* scheda 5: i punteggi della prova dei passaggi simili, e la prova delle due regole */
  const PROVE = [["Un modello sperimentale di Qwen", [["Attenzione completa, 256 mila token", .94, "94 su 100"], ["Attenzione completa, 512 mila token", .31, "31 su 100"], ["Lettura scelta, 512 mila token", .41, "41 su 100"]]], ["DeepSeek V4 Pro", [["128 mila token", .92, "0,92"], ["Un milione di token", .59, "0,59"]]]];
  const punteggi = () => { const corpo = h("div", { class: "barre", "aria-live": "polite" }), bott = PROVE.map(([t], i) => h("button", { onclick: () => mostra(i) }, t)), mostra = k => { quale(bott, k); corpo.replaceChildren(...PROVE[k][1].map(([t, p, v]) => barra(t, p, "", v))); };
    mostra(0); return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Otto richieste quasi uguali nascoste in una lunga conversazione: il punteggio dice quanto ritrova quella giusta."), h("div", { class: "riga" }, bott), corpo); };
  function dueRegole() {
    const ARTICOLI = [["Inizio", "«entro 20 giorni»"], ["Fine", "«entro 30 giorni»"]], CASI = [["Le due versioni", [0, 1], "I due articoli sono in conflitto: chiedi quale è in vigore.", "Ha segnalato il conflitto 40 volte su 40."], ["Solo la vecchia", [0], "20 giorni.", "Risponde con la stessa sicurezza: non può segnalare ciò che non ha davanti."]];
    const carte = ARTICOLI.map(([dove, t]) => h("div", null, h("small", null, dove + " del regolamento"), h("b", null, t))), risposta = h("p", { class: "fumetto" }), esito = h("p", { class: "esito" }), bott = CASI.map(([t], i) => h("button", { onclick: () => mostra(i) }, t));
    const mostra = k => { quale(bott, k); const [, dentro, r, e] = CASI[k]; carte.forEach((c, i) => c.classList.toggle("k04-assente", !dentro.includes(i))); risposta.textContent = r; esito.textContent = e; };
    mostra(0); return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Che cosa gli dai da leggere"), h("div", { class: "riga k04-poco" }, bott), h("div", { class: "k04-articoli" }, carte), h("p", { class: "piccolo k04-stacco" }, "Domanda: entro quanti giorni si restituiscono i libri? La risposta, in sintesi:"), h("div", { "aria-live": "polite" }, risposta, esito));
  }

  /* infografica operativa: prima di allegare, quando chiedi, prima di fidarti; e tre casi quando la risposta non torna. Ogni riquadro si apre (forma-mappa.js) */
  function operativa() {
    const giu = (x, y1, y2) => s("path", { d: "M" + x + " " + y1 + " V" + y2 + " M" + (x - 6) + " " + (y2 - 6) + " L" + x + " " + y2 + " L" + (x + 6) + " " + (y2 - 6), fill: "none", stroke: C.verde, "stroke-width": 3, "stroke-linecap": "round", "stroke-linejoin": "round" });
    const colonna = (i, titolo, ...dentro) => { const x = 28 + i * 276; return [F.scatola(x, 96, 252, 392, { class: "mappa-forma" }), s("path", { class: "mappa-striscia", display: "none", d: "M" + x + " 146 v-36 a14 14 0 0 1 14 -14 h224 a14 14 0 0 1 14 14 v36 z", fill: C.verde }), s("g", { class: "mappa-testata" }, F.numero(x + 28, 121, i + 1), scritta(x + 52, 127, titolo, { "font-size": 16, "font-weight": 700 })), dentro, F.mappaPiu(x + 230, 121)]; };
    const foglio = (x, titolo, vale) => [s("rect", { x, y: 158, width: 102, height: 158, rx: 8, fill: vale ? C.chiaro : C.carta, stroke: vale ? C.verde : C.campo, "stroke-width": 2, "stroke-dasharray": vale ? null : "5 4" }), scritta(x + 51, 182, titolo, { "font-size": 13.5, "font-weight": 700, "text-anchor": "middle" }), [204, 222, 240].map((y, i) => s("line", { x1: x + 14, y1: y, x2: x + (i === 2 ? 60 : 88), y2: y, stroke: vale ? C.verde : C.spenta, "stroke-width": 3, "stroke-linecap": "round" }))];
    const casella = (x, y, w, a, righe, fill, testo = C.testo, attr = {}) => [s("rect", { x, y, width: w, height: a, rx: 10, fill, ...attr }), scritta(x + w / 2, y + a / 2 + 5 - (righe.length - 1) * 9.5, righe, { "font-size": 14, "font-weight": 700, "text-anchor": "middle", fill: testo }, 1.36)];
    const tratti = { stroke: C.campo, "stroke-width": 2, "stroke-dasharray": "5 4" }, FASCIA = "«Accetta un milione di token» descrive il prodotto: non misura quanti ne usa bene.";
    const voci = [
      { titolo: "Prima di allegare", n: 1, ricca: true, sotto: "Dichiara tu quale versione vale, e togli le altre.",
        figura: () => colonna(0, "Prima di allegare", foglio(42, "Superata"), s("path", { d: "M80 268 L106 294 M106 268 L80 294", stroke: C.campo, "stroke-width": 4, "stroke-linecap": "round" }), foglio(164, "In vigore", true), s("path", { d: "M202 281 l9 10 l17 -21", fill: "none", stroke: C.verde, "stroke-width": 4.5, "stroke-linecap": "round", "stroke-linejoin": "round" }),
          scritta(44, 352, ["Dichiara tu quale versione", "vale, e togli le altre."], { "font-size": 15, "font-weight": 700 }), scritta(44, 412, ["Se devono restare, scrivi accanto", "a ognuna la data e se è in vigore."], { "font-size": 13.5, fill: C.due }, 1.45)),
        prova: ["Guarda quante versioni dello stesso documento stai per dare. Dichiara quale vale e togli le altre; se devono restare, scrivi accanto a ognuna la data e se è in vigore. Dopo la risposta, chiedi quali documenti ha usato e apri quelli.",
          "I documenti usati sono quelli in vigore. Se sono rimaste due versioni in conflitto può segnalarlo: nella prova della lezione lo ha fatto 40 volte su 40.",
          "Quella prova riguarda un solo modello, un testo ordinato e una domanda diretta: non è una garanzia. E se riceve soltanto la versione vecchia non può segnalare niente."],
        cosa: "Il momento in cui decidi che cosa il modello avrà davanti. Ciò che non ha davanti non lo può segnalare.",
        lezioni: [["s32", 8], ["s30", 4]],
        oltre: "Allegare «per sicurezza» un testo che non contiene la risposta può essere peggio di non allegare niente. In uno studio, senza nessun documento un modello rispondeva sempre «non lo so». Con un documento che non bastava lo diceva 1 volta su 10, e 4 volte su 10 dava una risposta sbagliata." },
      { titolo: "Quando chiedi", n: 2, ricca: true, sotto: "Fai elencare i punti, poi fai la domanda. Sul documento intero, lavora per parti.",
        figura: () => colonna(1, "Quando chiedi", scritta(320, 168, "Domanda su un punto preciso", { "font-size": 13.5, "font-weight": 700, fill: C.petrolio }), casella(318, 180, 224, 52, ["Elenca tutti i punti, con il", "numero dell'articolo"], C.tinta), giu(430, 236, 254), casella(318, 258, 224, 34, ["Poi fai la domanda"], C.tinta), scritta(320, 314, ["Può farne emergere di più, ma", "non garantisce di averli tutti."], { "font-size": 13.5, fill: C.due }),
          s("path", { d: "M318 348 H542", stroke: C.bordo, "stroke-width": 1.5 }), scritta(320, 374, "Domanda sul documento intero", { "font-size": 13.5, "font-weight": 700, fill: C.petrolio }), [0, 1, 2, 3].map(i => s("rect", { x: 318 + i * 58, y: 388, width: 50, height: 36, rx: 7, fill: C.celeste })), scritta(320, 448, ["«C'è qualche contraddizione?»", "Lavora per parti."], { "font-size": 14 }, 1.4)),
        prova: ["Se la domanda è su un punto preciso, chiedi prima l'elenco di tutti i punti in cui se ne parla, con il numero dell'articolo, e poi fai la domanda. Se riguarda il documento intero, lavora per parti.",
          "L'elenco può far emergere passaggi che una domanda diretta salterebbe, e si può confrontare con il testo.",
          "L'elenco non garantisce che ci siano tutti. Se il dato conta, cerca anche tu le parole nel documento, provando le varianti."],
        cosa: "Il modo di dividere il lavoro quando il documento è lungo e la stessa cosa compare più volte in forme simili: contratti con allegati, regolamenti con modifiche, catene di posta.",
        lezioni: [["s32", 8], ["s30", 4]],
        oltre: "Una prova molto usata nasconde in una lunga conversazione otto richieste quasi uguali e chiede di ritrovarne una precisa. Un modello sperimentale che leggeva tutto il testo prendeva 94 su 100 con 256 mila token e 31 su 100 con 512 mila. Trovare un'informazione unica e ben riconoscibile è molto più facile." },
      { titolo: "Prima di fidarti", n: 3, ricca: true, sotto: "Chiedi il punto esatto da cui viene la risposta, e aprilo.",
        figura: () => colonna(2, "Prima di fidarti", casella(594, 158, 224, 44, ["La risposta"], C.chiaro), giu(706, 207, 232), casella(594, 238, 224, 62, ["Chiedi il punto esatto", "da cui viene, e aprilo"], C.tinta), giu(648, 305, 334), giu(764, 305, 334),
          casella(594, 340, 108, 42, ["Esiste"], C.verde, "#fff"), casella(710, 340, 108, 42, ["Non esiste"], C.carta, C.testo, tratti), scritta(648, 412, ["Leggi che", "cosa dice."], { "font-size": 13.5, fill: C.due, "text-anchor": "middle" }, 1.45), scritta(764, 412, ["La risposta", "non vale."], { "font-size": 13.5, "font-weight": 700, "text-anchor": "middle" }, 1.45)),
        prova: ["Chiedi il punto esatto da cui viene la risposta, con la frase copiata, e aprilo nel documento.",
          "Se il punto esiste, leggi che cosa dice: può non essere ciò che ha risposto. Se non esiste, la risposta non vale.",
          "Una frase copiata che non trovi può venire da un'altra versione del documento, oppure essere stata riscritta dal modello. Per separare i due casi apri il file che era allegato a quella conversazione."],
        cosa: "Il controllo sulla risposta, prima di usarla. La frase copiata nel documento c'è o non c'è: questo si può verificare.",
        lezioni: [["s32", 10], ["s30", 4], ["s30", 7]],
        oltre: "Permetti in modo esplicito di non rispondere: «se non trovi il passaggio, scrivi \"non l'ho trovato\" e dimmi che cosa hai controllato». Non chiedere di scrivere «non c'è»: il modello può non aver visto una cosa che c'è, e per concludere che manca serve un altro controllo." },
      { titolo: "La fonte manca", gruppo: "La risposta non torna? Tre casi da distinguere", sotto: "Non è arrivata al modello, o non è scritta.", figura: () => F.mappaPillola(154, 551, 252, "La fonte manca"),
        prova: ["Leggi solo il testo che il modello ha ricevuto e prova a rispondere tu. Se non ci riesci, cerca se l'informazione esiste da qualche altra parte.",
          "Se esiste, non è stata trovata o consegnata: il problema è la ricerca, o chi ha allegato. Se non esiste, il problema è il documento.",
          "La risposta del modello, da sola. «Non l'ho trovato» e «non c'è» sono frasi diverse: «il regolamento non lo prevede» può voler dire soltanto che la ricerca non glielo ha portato."],
        cosa: "Nel testo che il modello ha ricevuto la risposta non c'è, anche se il documento parla proprio di quell'argomento.",
        lezioni: [["s32", 8], ["s32", 3], ["s30", 4]],
        oltre: "Aggiungi alle istruzioni una formula fissa per dire che l'informazione manca. Nella prova del centro corsi la riga era «se il regolamento non copre il caso, scrivi: il regolamento non lo dice»: 18 risposte su 18 hanno chiuso con quella frase. Con il regolamento intero i falsi allarmi sono stati 0 su 18." },
      { titolo: "La fonte è superata", sotto: "È completa e leggibile, e non vale più.", figura: () => F.mappaPillola(430, 551, 252, "La fonte è superata"),
        prova: ["Guarda la data e lo stato in testa al documento che il modello ha ricevuto. Poi rifai la domanda dando l'edizione in vigore al posto di quella, con tutto il resto uguale, più di una volta.",
          "Se la risposta cambia con regolarità, l'edizione contava.",
          "Se sul tuo caso le due edizioni danno lo stesso risultato, la prova non le distingue: provane un altro. E la citazione esatta non aiuta, perché può venire dalla versione vecchia."],
        cosa: "Il documento è completo e leggibile, e un'edizione più recente lo ha sostituito. Un documento senza data va trattato come sospetto.",
        lezioni: [["s32", 8], ["s30", 4], ["s32", 3]],
        oltre: "Nella prova del centro corsi, con il regolamento precedente, le risposte giuste sono state 12 su 24: quelle in cui le due edizioni davano lo stesso risultato. Un modello più capace ha fatto lo stesso, 12 su 24. Se due edizioni restano nello stesso archivio, prima o poi arriverà quella sbagliata." },
      { titolo: "La fonte non è stata guardata", sotto: "Il passaggio c'è, e il modello non l'ha usato.", figura: () => F.mappaPillola(706, 551, 252, "Non è stata guardata"),
        prova: ["Cerca le parole nel documento con la ricerca del lettore, provando anche le varianti. Se il passaggio c'è, incollalo da solo nella richiesta e rifai la domanda.",
          "Se con il passaggio da solo risponde bene, e nel testo ricevuto quel passaggio c'era già, è probabile che non lo avesse scelto, o che il resto lo coprisse.",
          "Isolare un passaggio cambia due cose insieme: lo fai arrivare, e togli tutto il resto. Per separarle rimetti il testo intorno un pezzo per volta."],
        cosa: "Il passaggio è nel documento e il modello non lo ha usato. Quando legge solo una scelta del testo, un passaggio non scelto riceve zero, e il modello non ha modo di accorgersi di non averlo guardato.",
        lezioni: [["s32", 8], ["s30", 4]],
        oltre: "Un'assenza è la risposta più fragile: il modello non distingue ciò che non c'è da ciò che non ha guardato. Dividi il testo in parti e chiedi un elenco, per esempio di tutti i fornitori citati. Un elenco si può confrontare con il testo, un'assenza no." }];
    return F.creaMappa({ uso: "k04", qui: "s30-l4", etichetta: "Da portare via", titolo: "Fare una domanda a un documento lungo", alto: 666, voci, coda: FASCIA, invito: [832, 44, "Ogni riquadro e ogni caso si apre: tocca.", "end"],
      alt: "Come fare una domanda a un documento lungo: dichiarare la versione che vale, dividere il lavoro, aprire il punto da cui viene la risposta. Se la risposta non torna, tre casi: la fonte manca, è superata, non è stata guardata.",
      fondo: [scritta(28, 516, "La risposta non torna? Tre casi da distinguere", { "font-size": 16, "font-weight": 700 }), s("rect", { x: 28, y: 590, width: 804, height: 52, rx: 14, fill: C.verde }), scritta(430, 621, FASCIA, { "font-size": 15.5, "font-weight": 700, fill: "#fff", "text-anchor": "middle" })] });
  }

  /* il caso: dalla prima domanda di controllo e dalla sua risposta completa */
  const PASSI = [
    ["Un modello legge un verbale di 600 pagine e risponde che di un certo fornitore «non si parla mai». Quanto ti fidi?", [
      ["Molto: il verbale ci stava tutto", false, "Che ci stia dice quanto testo accetta. Un passaggio non scelto riceve zero, e il modello non ha modo di accorgersi di non averlo guardato."],
      ["Poco: un'assenza è la risposta più fragile", true, "Può voler dire che il nome non c'è, oppure che il passaggio non è stato scelto, o che era lontano e la tabella non lo conservava. Il modello non distingue i tre casi."],
      ["Molto, se lo dice senza esitare", false, "La sicurezza è la stessa anche quando gli manca un pezzo: non può segnalare ciò che non ha davanti."]]],
    ["Vuoi controllare. Da dove cominci?", [
      ["Dalla ricerca per parole del lettore di documenti, provando anche varianti del nome", true, "Passa su tutto il testo, qualunque cosa il modello abbia scelto di leggere. Le varianti trovano il nome anche dove è scritto in un altro modo."],
      ["Da una domanda al modello: «sei sicuro?»", false, "Se non ha guardato un passaggio non ha modo di accorgersene, e una conferma non aggiunge niente."],
      ["Da un altro modello, che dichiara un contesto più lungo", false, "Il contesto dichiarato dice quanto testo accetta. Anche quello può saltare un passaggio o perdere i dettagli lontani."]]],
    ["La ricerca per parole non trova niente. Vuoi rifare la domanda al modello: come?", [
      ["La stessa domanda, sul verbale intero", false, "Se risponde di no hai un'altra assenza, fragile come la prima."],
      ["Una parte alla volta: «si parla di questo fornitore?»", false, "Dividere il testo è giusto. La domanda però può darti ancora un'assenza, che con il testo non si può confrontare."],
      ["Una parte alla volta: «elenca tutti i fornitori citati»", true, "Un elenco si può confrontare con il testo, un'assenza no. Se il dato conta, la conclusione la firma chi ha guardato il documento."]]]];
  const CHIUSURA = "Un'assenza si controlla in due modi: cercando le parole nel testo, e chiedendo un elenco parte per parte.";
  /* la frase di chiusura di casoAPassi parla di ipotesi e prove, cioè del caso della lezione 1: qui se ne mette una su questo caso */
  const caso = () => { const c = F.casoAPassi(PASSI); c.addEventListener("click", () => { const p = c.querySelector(".quesito") ? null : c.querySelector(".bene"); if (p) p.lastChild.data = p.lastChild.data.replace(/Il metodo è sempre lo stesso.*$/, CHIUSURA); }); return c; };

  M1.lezioni[4] = [TITOLO, MINUTI, () => { const v = vecchia(); return [v[0],
    F.rotta([["Guarda", "s30-f04-guarda"], ["Prova", "s30-f04-prova"], ["Il caso vero", "s30-f04-caso"], ["Porta via", "s30-f04-sintesi"], ["Mettiti alla prova", "s30-f04-verifica"]]),
    F.blocco("s30-f04-guarda", concettuale()),
    F.blocco("s30-f04-prova",
      F.scheda(1, "Allunga il testo", "Se ogni token guarda tutti quelli che lo precedono, i confronti crescono molto più del testo. Sposta il cursore, poi stringi gli appunti.", costo(), [v[1], v[2], v[3], v[4], v[5], v[6], v[7]]),
      F.scheda(2, "Tieni un'agenda con poche righe", "La seconda strada non conserva i token: aggiorna una tabella mentre legge. Leggi tre frasi e guarda che cosa scrivono tre agende.", agende(), [v[8], v[9], v[10], v[11], v[12], v[13]]),
      F.scheda(3, "Scegli che cosa leggere", "La terza strada dà un voto rapido a tutto il testo e legge davvero solo i promossi. Confronta tre modi di leggere.", v[16], [v[14], v[15], v[17]]),
      F.scheda(4, "Guarda dentro i modelli di fine 2026", "Quasi nessuno usa più una sola soluzione. Scegli un modello e guarda come sono divisi i suoi strati.", strati(), [v[18], v[19], v[20], v[21], v[22]])),
    F.blocco("s30-f04-caso", F.scheda(5, "Ritrova il passaggio giusto", "Un testo che ci sta può essere letto male, soprattutto se la stessa cosa compare più volte in forme simili. Guarda i punteggi, poi la nostra prova con due regole in conflitto.", [punteggi(), dueRegole()], [v[23], v[24], v[25], v[26]])),
    F.blocco("s30-f04-sintesi", operativa()),
    F.blocco("s30-f04-verifica", F.scheda(6, "Mettiti alla prova: il fornitore che non c'è", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", caso()), v[28][0], v[28][1][1])]; }];
}

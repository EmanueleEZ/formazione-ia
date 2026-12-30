"use strict";
/* Forma nuova della lezione «Dove si mette una regola» (chiave 3 del modulo 4). Con ?vecchia nell'indirizzo resta la lezione di prima.
   Il testo completo è quello di skill-a.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js.
   I sei posti si leggono dalla tabella della lezione. I fogli giusti nei tre posti (12, 10, 11 e 0 su 12) sono quelli scritti nella lezione; le due righe d'esempio vengono da dati/visite.json, settimana 11-17 gennaio.
   I pesi sono le misure della lezione 1: 200 righe piene = 22.682 - 9.482 = 13.200 token, una skill chiusa = 146 token. Fra una misura e l'altra andiamo in linea retta, e la pagina lo dice.
   Il sorteggio della prima scheda e il numero di conversazioni della seconda sono esempi, dichiarati accanto agli strumenti. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { s, C, scritta, tela, numero, testata, scatola } = F, { B } = M1, [TITOLO, MINUTI, vecchia] = M4.lezioni[3], mila = F.mila;
  const tratto = (d, colore = C.verde, w = 3.5, altro = {}) => s("path", { d, fill: "none", stroke: colore, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", ...altro });
  const freccia = (x1, y, x2, colore = C.verde, w = 3.5) => tratto("M" + x1 + " " + y + " H" + x2 + " M" + (x2 - 8) + " " + (y - 7) + " L" + x2 + " " + y + " L" + (x2 - 8) + " " + (y + 7), colore, w);
  const centro = (x, y, righe, attr = {}, passo = 1.3) => scritta(x, y, righe, { "text-anchor": "middle", ...attr }, passo);
  const barra = (x, y, w, hh, fill, altro = {}) => s("rect", { x, y, width: w, height: hh, rx: Math.min(4, hh / 2), fill, ...altro });
  const scelta = (nomi, mostra) => { const bott = nomi.map((t, i) => h("button", { "aria-pressed": "false", onclick: () => vai(i) }, t)), vai = k => { bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k))); mostra(k); }; return { bott, vai }; };
  const righeDi = nodo => [...nodo.querySelectorAll("tbody tr")].map(r => [...r.children].map(c => c.textContent)), punto = t => /[.?]$/.test(t) ? t : t + ".";

  /* infografica concettuale: sei posti, chi decide che la regola si applica, che garanzia dà. La riga in ogni riquadro è la conversazione */
  const L = 344, linea = (x, y) => barra(x, y - 1.5, L, 3, C.spenta), SEI = [
    ["Istruzioni permanenti", "nessuno: ci sono sempre", ["Una richiesta."], (x, y) => barra(x, y - 7, L, 14, C.petrolio)],
    ["Skill", "il modello, o tu chiamandola per nome", ["Una richiesta."], (x, y) => [barra(x, y - 2.5, L, 5, C.celeste), barra(x + 206, y - 7, L - 206, 14, C.petrolio), centro(x + 102, y + 17, "nome e descrizione", { "font-size": 13, fill: C.due, class: "m4k03-n" }), centro(x + 275, y + 21, "si apre", { "font-size": 13, fill: C.due, class: "m4k03-n" })]],
    ["Agente separato", "il modello, o tu", ["Una richiesta; gli strumenti che non ha", "sono un limite vero."], (x, y) => [linea(x, y), barra(x + 118, y + 11, 112, 14, C.petrolio), tratto("M" + (x + 98) + " " + y + " V" + (y + 18) + " H" + (x + 114), C.petrolio, 2.5), tratto("M" + (x + 234) + " " + (y + 18) + " H" + (x + 250) + " V" + (y + 5) + " M" + (x + 245) + " " + (y + 10) + " L" + (x + 250) + " " + (y + 4) + " L" + (x + 255) + " " + (y + 10), C.petrolio, 2.5), scritta(x + 264, y + 22, "il resoconto", { "font-size": 13, fill: C.due, class: "m4k03-n" })]],
    ["Hook", "il programma, a un evento", ["Parte di sicuro; ferma solo ciò che guarda."], (x, y) => [linea(x, y), [62, 172, 282].map(d => s("path", { d: "M" + (x + d) + " " + (y - 10) + " l10 10 l-10 10 l-10 -10 Z", fill: C.verde }))]],
    ["Permesso negato", "il programma", ["Blocca le forme che riconosce: la stessa azione", "scritta in un altro modo può passare."], (x, y) => [linea(x, y), freccia(x + 96, y, x + 152, C.petrolio, 3), barra(x + 164, y - 14, 9, 28, C.verde)]],
    ["Programma o calcolo", "chi lo lancia", ["Stesso ingresso, stessa uscita."], (x, y) => [linea(x, y), barra(x + 128, y - 13, 60, 26, C.verde), centro(x + 158, y + 6, "=", { "font-size": 18, "font-weight": 700, fill: "#fff" }), scritta(x + 204, y + 18, "il risultato", { "font-size": 13, fill: C.due, class: "m4k03-n" })]]];
  const ZONE = [["Arriva al modello come testo", "può essere letta e trascurata"], ["Lo fa qualcosa che non è il modello", "ognuno con i suoi limiti"]];
  function concettuale(tabella) {
    const R = righeDi(tabella), detto = i => [B(punto(R[i][0]) + " "), "Quando arriva: " + punto(R[i][1][0].toLowerCase() + R[i][1].slice(1)) + " ", "Chi decide: " + punto(R[i][2][0].toLowerCase() + R[i][2].slice(1)) + " ", "Garanzia: " + punto(R[i][3][0].toLowerCase() + R[i][3].slice(1))];
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca uno dei sei posti"), " per leggere quando arriva la regola, chi decide e che garanzia dà.");
    const carte = SEI.map(([t, chi, garanzia, disegno], i) => { const x = i < 3 ? 28 : 440, y = 158 + (i % 3) * 154; return s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": t + ". Decide " + chi + ". " + garanzia.join(" ") }, scatola(x, y, 392, 146), numero(x + 25, y + 26, i + 1), scritta(x + 48, y + 31, t, { "font-size": 16, "font-weight": 700 }), scritta(x + 24, y + 58, "decide " + chi, { "font-size": 13.5, class: "m4k03-n" }), disegno(x + 24, y + 77), scritta(x + 24, y + (garanzia.length > 1 ? 121 : 129), garanzia, { "font-size": 13.5, "font-weight": 700 }, 1.25)); });
    const svg = tela(860, 684, "Sei posti dove si mette una regola. Istruzioni permanenti, skill e agente separato arrivano al modello come testo: sono richieste. Hook, permesso negato e programma non dipendono dal modello, e ognuno ha i suoi limiti.",
      testata("Dove si mette una regola", "Chi decide che si applica, e che garanzia dà"),
      ZONE.map(([a, b], i) => { const x = i ? 440 : 28; return [s("rect", { x, y: 96, width: 392, height: 52, rx: 12, fill: i ? C.chiaro : C.tinta }), scritta(x + 16, 118, a, { "font-size": 15.5, "font-weight": 700 }), scritta(x + 16, 138, b, { "font-size": 13.5, fill: C.due })]; }), carte,
      scritta(28, 640, "La riga in ogni riquadro è la conversazione, dall'inizio alla fine. È uno schema.", { "font-size": 13, fill: C.due }), scritta(28, 662, "Nemmeno un blocco è un muro: si chiede all'agente, su una copia, proprio la cosa vietata, e si guarda.", { "font-size": 14.5, "font-weight": 700 }));
    const mini = ([, , , disegno]) => s("svg", { viewBox: "0 0 " + (L + 4) + " 46", "aria-hidden": "true", class: "m4k03-mini" }, disegno(2, 18)), SOTTO = [null, "Nome e descrizione sempre, il testo quando si apre.", "Il lavoro si fa altrove, torna il resoconto.", null, null, "Torna il risultato."];
    const carteTel = SEI.map((c, i) => h("div", { class: "info-passo m4k03-posto", role: "button", tabindex: 0 }, h("div", { class: "m4k03-capo" }, h("span", { class: "num" }, String(i + 1)), h("b", null, c[0])), h("p", { class: "piccolo" }, "Decide " + c[1] + "."), mini(c), SOTTO[i] && h("p", { class: "piccolo" }, SOTTO[i]), h("b", { class: "m4k03-garanzia" }, c[2].join(" ")))), dice = h("p", { class: "m4k03-dice", "aria-live": "polite" });
    const scegli = i => { carte.forEach((g, k) => g.classList.toggle("acceso", k === i)); carteTel.forEach((g, k) => g.classList.toggle("m4k03-scelto", k === i)); voce.replaceChildren(...detto(i)); };
    carte.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => scegli(i)))); carteTel.forEach((g, i) => ["click", "focus"].forEach(e => g.addEventListener(e, () => { scegli(i); dice.replaceChildren(...detto(i)); g.append(dice); })));
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Dove si mette una regola"), h("b", null, "Chi decide che si applica, e che garanzia dà"), h("span", { class: "piccolo" }, "La riga in ogni riquadro è la conversazione, dall'inizio alla fine. È uno schema. Tocca un posto per saperne di più.")),
      ZONE.map(([a, b], i) => h("div", { class: "m4k03-zona" + (i ? " fuori" : "") }, h("p", null, B(a), h("span", null, b)), carteTel.slice(i * 3, i * 3 + 3))), h("p", { class: "m4k03-sotto" }, B("Nemmeno un blocco è un muro: si chiede all'agente, su una copia, proprio la cosa vietata, e si guarda.")));
    return F.tavola(svg, stretto, "Dove si mette una regola", h("div", { class: "solo-largo" }, voce));
  }

  const punti = (si, tot, che) => h("div", { class: "m4k03-punti", role: "img", "aria-label": che + ": " + si + " su " + tot }, Array.from({ length: tot }, (_, i) => h("i", { class: i < si ? "si" : "" })));
  /* scheda 1: le stesse regole nei tre posti, poi lo stesso esperimento con tre posti uguali per costruzione */
  function trePosti({ fogli }) {
    const P = [["Da nessuna parte", 0, "nessuna"], ["Nel messaggio", 12, "messaggio"], ["Nelle istruzioni permanenti", 10, "istruzioni"], ["In una skill chiamata per nome", 11, "skill"]], corpo = h("div", { "aria-live": "polite" }), riga = (k, g) => fogli[k].righe.find(r => r[0] === g), stato = (k, g) => { const r = riga(k, g); return r[6] === "confermata" ? "confermata, " + r[3] + " persone" : r[6]; };
    const CASI = [["Coro Aurora", "scrive «saremo una quarantina»", "Regola del museo: contare 40 e confermare."], ["Club del libro", "chiede venerdì 15 alle 14, e una scuola ha già chiesto quell'ora", "Regola del museo: due gruppi insieme non si possono accogliere."]];
    const { bott, vai } = scelta(P.map(x => x[0]), i => { const [, n, k] = P[i]; corpo.replaceChildren(h("div", { class: "m4k03-conto" }, h("b", null, "Fogli senza alcun errore: " + n + " su 12"), punti(n, 12, "Fogli senza alcun errore")), h("p", { class: "m4k03-sopra" }, "Due richieste della settimana dall'11 al 17 gennaio, e il foglio di quella volta:"),
      h("div", { class: "m4k03-due" }, CASI.map(([g, che, regola]) => { const ok = fogli[k].esito[g] === "ok"; return h("div", { class: ok ? "ok" : "no" }, h("b", null, g), h("p", null, che), h("p", null, B(stato(k, g)), ok ? ": giusto." : ": sbagliato."), !ok && h("p", { class: "piccolo" }, regola)); }))); });
    vai(0); return h("div", { class: "banco" }, h("p", null, "Dove scriviamo le regole del museo?"), h("div", { class: "riga m4k03-scelte" }, bott), corpo, h("p", { class: "piccolo" }, "Le stesse regole, dodici settimane per ogni posto."));
  }
  function sorteggio() {
    let prove = 0, larghe = 0; const esito = h("div", { "aria-live": "polite" }), tira = () => { const t = [0, 1, 2].map(() => Array.from({ length: 12 }, () => Math.random() < 11 / 12).filter(Boolean).length); prove++; if (Math.max(...t) - Math.min(...t) >= 2) larghe++; return t; };
    const mostra = t => esito.replaceChildren(h("div", { class: "m4k03-tre" }, t.map((n, i) => h("div", null, h("small", null, ["Primo", "Secondo", "Terzo"][i] + " posto"), h("b", null, n + " su 12"), punti(n, 12, ["Primo", "Secondo", "Terzo"][i] + " posto")))), h("p", { class: "esito" }, "Almeno due fogli di distanza fra il migliore e il peggiore: " + larghe + (larghe === 1 ? " volta" : " volte") + " su " + mila(prove) + "."));
    return h("div", { class: "banco" }, h("p", null, "12, 10 e 11 su 12: è una differenza fra i posti? Qui i tre posti sono uguali per costruzione. Rifai la prova e guarda quanto ballano i numeri."), h("div", { class: "riga m4k03-scelte" }, h("button", { class: "primo", onclick: () => mostra(tira()) }, "Rifai la prova"), h("button", { onclick: () => { let t; for (let i = 0; i < 100; i++) t = tira(); mostra(t); } }, "Rifalla cento volte")), esito,
      h("p", { class: "piccolo" }, "È un sorteggio: ogni foglio riesce 11 volte su 12, che è la media delle tre prove. Numeri come i nostri escono anche con posti uguali. Non dimostra che lo siano: con dodici fogli per posto una differenza piccola non si vedrebbe."));
  }

  /* scheda 2: le stesse righe nelle istruzioni permanenti o in una skill, su venti conversazioni */
  function peso() {
    const RIGA = 13200 / 200, CHIUSA = 146, N = 20, r = F.cursore("s33-f03-righe", "Righe di regole", 1, 200, 50), u = F.cursore("s33-f03-usi", "Conversazioni in cui servono", 0, N, 2), corpo = h("div", { "aria-live": "polite" });
    const m = () => { const n = Number(r.i.value), k = Number(u.i.value), sempre = n * RIGA * N, skill = CHIUSA * N + k * n * RIGA, max = Math.max(sempre, skill); r.o.textContent = String(n); u.o.textContent = k + " su " + N;
      const fila = (t, tot, parti) => h("div", null, h("p", null, h("span", null, t), h("b", null, mila(tot))), h("div", { class: "m4k03-barra" }, parti.map(([x, c]) => h("i", { class: c, style: "width:" + 100 * x / max + "%" }))));
      const conv = i => { const si = i < k; return h("i", { class: si ? "si" : "" }); };
      corpo.replaceChildren(h("div", { class: "m4k03-conv", role: "img", "aria-label": "Servono in " + k + " conversazioni su " + N }, Array.from({ length: N }, (_, i) => conv(i))), h("div", { class: "m4k03-barre" }, fila("Nelle istruzioni permanenti", sempre, [[sempre, "testo"]]), fila("In una skill", skill, [[CHIUSA * N, "nome"], [k * n * RIGA, "testo"]])),
        h("p", { class: "esito" }, sempre === skill ? "Pesano uguale." : sempre < skill ? "Qui pesano meno nelle istruzioni permanenti" + (k === N ? ": servono in ogni conversazione, e una regola che deve valere sempre non va in una skill." : ". Nome e descrizione della skill, da soli, si pagano in tutte e venti.") : "Qui pesa meno la skill: " + mila(sempre - skill) + " token in meno su venti conversazioni. In cambio le regole arrivano solo se la skill si apre.")); };
    [r, u].forEach(x => x.i.addEventListener("input", m)); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole" }, r.nodo, u.nodo), corpo, h("p", { class: "chiave" }, h("span", null, h("i", { class: "q m4k03-qt" }), "il testo delle regole"), h("span", null, h("i", { class: "q m4k03-qn" }), "nome e descrizione della skill")),
      h("p", { class: "piccolo" }, "Token contati una volta per conversazione, su venti conversazioni d'esempio; poi si rileggono a ogni giro. Una riga piena vale qui " + RIGA + " token e una skill chiusa " + CHIUSA + ": vengono dalle misure della lezione 1, 13.200 token per 200 righe e 146 per una skill con la descrizione lunga. In mezzo il conto è in proporzione."));
  }

  /* scheda 3: quale difesa, quale strada. Gli esiti sono quelli descritti nella lezione */
  function cancelli() {
    const DIFESE = ["Una frase nelle istruzioni", "Un permesso negato", "Un hook", "Un hook che si rompe"], STRADE = ["Con lo strumento di modifica", "Con un comando da terminale"];
    const E = [[["forse", "Dipende dal modello: la frase è una richiesta. Resta utile accanto a un blocco, perché spiega che non deve cercare un'altra strada."], ["forse", "Anche qui dipende dal modello: niente assicura che la frase venga seguita ogni volta."]],
      [["ferma", "Negare la modifica di un file ferma gli strumenti di modifica, anche quando il modello è convinto di dover correggere."], ["passa", "Un comando da terminale può ancora riscrivere il file. Nemmeno un blocco è un muro."]],
      [["ferma", "Se guarda gli strumenti di modifica, un hook che blocca la modifica la fa rispettare: parte da solo, e il modello non deve ricordarsene."], ["passa", "Un hook ferma solo ciò che guarda. Se guarda solo gli strumenti di modifica, un comando da terminale può passare."]],
      [["passa", "Un hook scritto male, se si rompe, di norma lascia passare."], ["passa", "Se si rompe, di norma lascia passare: qualunque sia la strada."]]], NOMI = { forse: "dipende", ferma: "fermato", passa: "può passare" };
    let d = 0, t = 0; const corpo = h("div", { "aria-live": "polite" }), mostra = () => { const [che, nota] = E[d][t]; corpo.replaceChildren(h("div", { class: "m4k03-strada " + che }, h("span", { class: "azione" }, "modifica il file"), h("span", { class: "porta" }, h("b", null, NOMI[che])), h("span", { class: "file" }, "il file")), h("p", { class: "esito" }, nota)); };
    const a = scelta(DIFESE, i => { d = i; mostra(); }), b = scelta(STRADE, i => { t = i; mostra(); }); a.vai(0); b.vai(0);
    return h("div", { class: "banco" }, h("p", null, "La regola è «non modificare mai quel file». Come la difendi?"), h("div", { class: "riga m4k03-scelte" }, a.bott), h("p", { class: "m4k03-sopra" }, "L'agente ci prova:"), h("div", { class: "riga m4k03-scelte piccole" }, b.bott), corpo, h("p", { class: "piccolo" }, "È uno schema. La lezione descrive ogni difesa; gli esiti con il comando da terminale, tranne quello del permesso negato, li abbiamo ricavati da lì. Per sapere che cosa succede da te si prova, su una copia."));
  }

  /* scheda 5: una riga già scritta passa per le quattro domande, nell'ordine della lezione */
  function setaccio(elenco) {
    const D = [...elenco.children].map(x => x.textContent.split("?")[0] + "?"), RISPOSTE = [[["Sì", null], ["No", ["Si toglie.", "Una regola che non è più vera non serve in nessun posto."]]], [["Sì", null], ["No", ["Va in una skill.", "Resta fuori dalle altre conversazioni e si apre quando serve."]]], [["Un danno serio", ["Serve un blocco.", "Un permesso negato o un hook. La frase accanto può restare, per spiegare il perché."]], ["Si rimedia", null]], [["Non cambia niente", ["Era un peso.", "Si toglie."]], ["Qualcosa peggiora", ["Resta dov'è.", "È vera, serve sempre e l'hai provata."]], ["Non lo so", ["Si prova, su tre o quattro lavori tipici.", "È la sola delle quattro domande a cui si risponde con una prova."]]]];
    let k = 0, fine = null, conta = 0; const corpo = h("div", { "aria-live": "polite" }), scala = h("ol", { class: "m4k03-scala" });
    const mostra = () => { scala.replaceChildren(...D.map((t, i) => h("li", { class: i < k || (fine && i === k) ? "fatta" : i === k ? "qui" : "" }, h("span", { class: "num" }, String(i + 1)), t)));
      corpo.replaceChildren(...(fine ? [h("p", { class: "bene" }, B(fine[0] + " "), fine[1]), h("div", { class: "riga" }, h("button", { class: "primo", onclick: () => { k = 0; fine = null; mostra(); } }, "Un'altra riga"), h("span", { class: "piccolo" }, conta === 1 ? "Una riga passata." : conta + " righe passate."))] : [h("p", { class: "m4k03-domanda" }, D[k]), h("div", { class: "riga m4k03-scelte" }, RISPOSTE[k].map(([t, esce]) => h("button", { onclick: () => { if (esce) { fine = esce; conta++; } else k++; mostra(); } }, t)))])); };
    mostra(); return h("div", { class: "banco" }, h("p", null, "Prendi una riga delle tue istruzioni, una vera, e falla passare."), scala, corpo);
  }

  /* infografica operativa: i cinque consigli della lezione */
  function operativa() {
    const nota = (x, y, r) => scritta(x, y, r, { "font-size": 15, fill: C.due }, 1.4), riquadro = (x, y, n, t) => [scatola(x, y, 396, 160), numero(x + 25, y + 29, n), scritta(x + 48, y + 35, t, { "font-size": 16, "font-weight": 700 })];
    const svg = tela(860, 564, "Per ogni regola nuova: chi decide che si applica, e che cosa succede se salta. Poi il posto: istruzioni permanenti per poche righe vere sempre che l'agente non può scoprire da solo; una skill per la procedura che serve ogni tanto; un permesso negato o un hook per il mai quando il danno è serio, provato su una copia; un programma per i conti e i confronti.",
      testata("Da portare via", "Una regola nuova: due domande, poi il posto"),
      s("rect", { x: 28, y: 98, width: 804, height: 74, rx: 14, fill: C.verde }), s("circle", { cx: 60, cy: 135, r: 15, fill: "#fff" }), centro(60, 140.5, "1", { "font-size": 15, "font-weight": 700, fill: C.verde }), scritta(92, 130, "Chi decide che si applica?", { "font-size": 17, "font-weight": 700, fill: "#fff" }), scritta(92, 154, "Prima questa.", { "font-size": 13.5, fill: C.chiaro }), freccia(368, 135, 424, "#ffffff", 3), scritta(454, 130, "Che cosa succede se salta?", { "font-size": 17, "font-weight": 700, fill: "#fff" }), scritta(454, 154, "Poi questa.", { "font-size": 13.5, fill: C.chiaro }),
      riquadro(28, 186, 2, "Istruzioni permanenti"), s("rect", { x: 48, y: 236, width: 74, height: 92, rx: 8, fill: C.carta, stroke: C.verde, "stroke-width": 2 }), [0, 1, 2].map(i => barra(60, 254 + i * 14, [50, 40, 46][i], 6, C.petrolio)), nota(146, 258, ["Poche righe, vere sempre,", "che l'agente non può", "scoprire da solo."]),
      riquadro(436, 186, 3, "Skill"), [0, 1, 2, 3, 4].map(i => barra(456 + i * 16, i === 2 ? 232 : 250, 12, i === 2 ? 80 : 74, i === 2 ? C.verde : C.celeste)), barra(452, 326, 88, 5, C.campo), nota(562, 258, ["Una procedura che serve", "ogni tanto, anche se", "è importante."]),
      riquadro(28, 358, 4, "Permesso negato o hook"), freccia(48, 454, 82, C.petrolio), barra(94, 424, 10, 60, C.verde), nota(146, 432, ["«Mai», quando il danno", "è serio. E si prova chiedendo", "la cosa vietata, su una copia."]),
      riquadro(436, 358, 5, "Programma"), s("rect", { x: 456, y: 416, width: 80, height: 76, rx: 10, fill: C.tinta, stroke: C.petrolio, "stroke-width": 1.5 }), centro(496, 466, "=", { "font-size": 34, "font-weight": 700, fill: C.petrolio }), nota(562, 432, ["Un conto o un confronto.", "Lo lancia la skill."]),
      scritta(28, 544, "«Ogni volta che…» e «mai…» segnalano una regola che non deve dipendere dal modello.", { "font-size": 13.5, fill: C.due }));
    const pezzo = (n, t, r) => h("div", null, h("b", null, n + ". " + t), h("p", null, r));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Una regola nuova: due domande, poi il posto")), h("div", { class: "specchio-griglia" },
      pezzo(1, "Due domande", "Prima: chi decide che si applica? Poi: che cosa succede se salta?"), pezzo(2, "Istruzioni permanenti", "Poche righe, vere sempre, che l'agente non può scoprire da solo."), pezzo(3, "Skill", "Una procedura che serve ogni tanto, anche se è importante."), pezzo(4, "Permesso negato o hook", "«Mai», quando il danno è serio. E si prova chiedendo la cosa vietata, su una copia."), pezzo(5, "Programma", "Un conto o un confronto. Lo lancia la skill."), h("div", null, h("p", null, "«Ogni volta che…» e «mai…» segnalano una regola che non deve dipendere dal modello."))));
    return F.tavola(svg, stretto, "Una regola nuova, due domande e il posto");
  }

  /* il caso, dalla prima domanda di controllo della lezione e dalla sua risposta */
  const PASSI = [
    ["Le istruzioni permanenti di un ufficio contengono 14 righe su come si scrivono le lettere ai fornitori. Le lettere sono due al mese. Che cosa fai?", [
      ["Le lascio dove sono: sono regole importanti", false, "Una procedura che serve ogni tanto va in una skill anche se è importante. Lì pesa in ogni conversazione, per due lettere al mese."],
      ["Le trasformo in un hook", false, "Un hook è un comando che parte da solo a un evento. Queste sono indicazioni su come scrivere, e le deve leggere il modello."],
      ["Le sposto in una skill, con una descrizione che nomini lettere, mail e fornitori", true, "Risparmi 14 righe in ogni altra conversazione."]]],
    ["Adesso le regole arrivano solo se la skill si apre. Come controlli che succeda?", [
      ["Chiedo: «usa la skill delle lettere e scrivi al fornitore»", false, "Così la chiami per nome. Che si apra da sola con una richiesta normale non lo vedi."],
      ["Chiedo una lettera con parole diverse, «scrivi a quello dei toner che non è arrivato niente», in conversazioni nuove", true, "E guardi se la apre. È il modo in cui la chiederà chi non sa che la skill esiste."],
      ["Rileggo la descrizione finché mi sembra chiara", false, "Sembra chiara a te. Se la skill parte lo dice una prova."]]],
    ["Con quella richiesta la skill non è partita. Che cosa fai?", [
      ["Correggo la descrizione, oppure la chiamo per nome", true, "Nome e descrizione sono ciò che il modello vede all'inizio."],
      ["Aggiungo istruzioni dentro la skill", false, "Ciò che sta in una skill, finché nessuno la apre, non esiste: il testo in più resterebbe chiuso con il resto."],
      ["Riporto le 14 righe nelle istruzioni permanenti", false, "Torneresti a pagarle in ogni conversazione. Prima c'è una cosa più piccola da correggere."]]]];

  M4.lezioni[3] = [TITOLO, MINUTI, () => {
    const v = vecchia().map(x => typeof x === "function" ? x() : x);
    return [M4.apertura(3), v[0], F.rotta([["Guarda", "s33-f03-guarda"], ["Pesa e difendi", "s33-f03-prove"], ["Scegli il posto", "s33-f03-posto"], ["Porta via", "s33-f03-sintesi"], ["Mettiti alla prova", "s33-f03-verifica"]]),
      F.blocco("s33-f03-guarda", concettuale(v[4])),
      F.blocco("s33-f03-prove",
        F.scheda(1, "Le stesse regole in tre posti", "Le regole del museo, incollate nel messaggio, nelle istruzioni permanenti o in una skill. Bastano dodici settimane per dire che un posto è migliore? Guarda.", [trePosti(M4.dati.settimana), sorteggio()], v.slice(1, 7)),
        F.scheda(2, "Quanto pesa tenerla lì", "Il posto decide anche quanto pesa una regola nel resto del tempo. Muovi i due cursori e confronta.", peso(), v.slice(7, 16)),
        F.scheda(3, "Ciò che non deve dipendere dal modello", "«Mai…»: se una sola violazione fa un danno serio, serve un blocco. Scegli una difesa, poi la strada che prova l'agente.", cancelli(), v.slice(16, 22))),
      F.blocco("s33-f03-posto",
        F.scheda(4, "Dieci regole del museo", "Dove le metteresti? Scegli un posto per ognuna: il commento compare dopo la scelta.", v[29], v.slice(22, 29)),
        F.scheda(5, "Quando le regole sono già tante", "Istruzioni cresciute una riga alla volta. Per ognuna ci sono quattro domande, in quest'ordine.", setaccio(v[32]), v.slice(30, 34))),
      F.blocco("s33-f03-sintesi", operativa()),
      F.blocco("s33-f03-verifica", F.scheda(6, "Mettiti alla prova: le lettere ai fornitori", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "Resta la seconda verifica: confronta la lettera con quelle di prima, quando le regole stavano nelle istruzioni.")), v[35][0], v[35][1][1])];
  }];
}

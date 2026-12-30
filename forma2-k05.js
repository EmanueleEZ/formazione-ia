"use strict";
/* Modulo 2, forma nuova della lezione «Due errori, due prezzi» (chiave 5).
   Il testo completo è quello di valutare-b.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js (window.FORMA).
   I conteggi dello sportello si calcolano da dati/segnalazioni.json; quelli della sepsi e i due costi di partenza sono scritti nella lezione. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { B } = M1, { s, C, scritta, numero, scatola, versoDestra } = F, [TITOLO, MINUTI, vecchia] = M2.lezioni[5];
  const dito = (nodi, fare) => nodi.forEach((g, i) => { ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => fare(i))); g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fare(i); } }); });
  const centro = (x, y, r, a, passo) => scritta(x, y, r, { "text-anchor": "middle", ...a }, passo), perc = (a, b) => Math.round(100 * a / b) + "%", bianco = { fill: "#fff" };
  const quadri = parti => h("div", { class: "m2k05-quadri" }, parti.flatMap(([n, c]) => Array.from({ length: n }, () => h("i", { class: c }))));
  const premuto = (bott, k) => bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));
  /* u e o: urgenti e ordinarie della prova; t: urgenti trovate; f: ordinarie segnalate per errore */
  const conti = scelta => { const ch = M2.chiari(), U = ch.filter(M2.urgente), O = ch.filter(c => !M2.urgente(c)); return { u: U.length, o: O.length, t: U.filter(scelta).length, f: O.filter(scelta).length }; };
  const prima = () => conti(c => c.v1[0] === 1), criterio = () => conti(c => c.v2 === 1), MILLE = 1000, RARE = 50;
  const mese = c => ({ u: RARE, o: MILLE - RARE, t: Math.round(RARE * c.t / c.u), f: Math.round((MILLE - RARE) * c.f / c.o) });

  /* infografica concettuale: la larghezza delle colonne è quanto sono frequenti, l'altezza piena è la quota segnalata. Le altezze restano, le larghezze cambiano */
  function concettuale() {
    const a = prima(), m = mese(a), quota = F.dec(100 * a.f / a.o, 1) + "%", W = 354, H = 200, Y = 158, X = [28, 478];
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca una delle tre letture"), " per vedere quale parte del disegno guarda.");
    const LETTURE = [["Urgenti trovate", [a.t + " su " + a.u + ", poi " + m.t + " su " + m.u + ".", "La quota resta il " + perc(a.t, a.u) + "."], "Si legge in colonna: delle urgenti, quante ne trova? " + a.t + " su " + a.u + " nella prova, " + m.t + " su " + m.u + " nel mese: il " + perc(a.t, a.u) + " tutte e due le volte. Si chiama recall, o sensibilità."],
      ["Falsi allarmi", [a.f + " su " + a.o + ", poi " + m.f + " su " + m.o + ".", "La quota resta il " + quota + "."], "Anche questa quota si legge in colonna: delle ordinarie, quante ne segnala per errore? Resta il " + quota + ". Nel mese da mille le ordinarie sono " + m.o + ": a quella quota i falsi allarmi sono " + m.f + "."],
      ["Allarmi veri", [a.t + " su " + (a.t + a.f) + ", poi " + m.t + " su " + (m.t + m.f) + ".", "Dal " + perc(a.t, a.t + a.f) + " al " + perc(m.t, m.t + m.f) + "."], "Si legge in riga: quando dà l'allarme, quante volte ha ragione? " + a.t + " su " + (a.t + a.f) + " nella prova, " + m.t + " su " + (m.t + m.f) + " nel mese. Si chiama precisione, e vale solo per la frequenza su cui è stata misurata."]];
    const parti = [0, 1, 2].map(() => s("g", { class: "m2k05-parte" })), fondo = [];
    [a, m].forEach((c, k) => { const x = X[k], n = c.u + c.o, wu = W * c.u / n - 1.5, xo = x + wu + 3, wo = W - wu - 3, hu = H * c.t / c.u, ho = H * c.f / c.o, tot = c.t + c.f, wt = W * c.t / tot;
      fondo.push(s("rect", { x: xo, y: Y, width: wo, height: H, rx: 4, fill: C.carta, stroke: C.bordo }), s("rect", { x, y: Y + hu, width: wu, height: H - hu, fill: C.campo }),
        centro(xo + wo / 2, Y + H - 22, (c.o - c.f) + " ordinarie in coda", { "font-size": 14, fill: C.due }), scritta(x, Y + H + 20, (c.u - c.t) + " mancate", { "font-size": 13.5, fill: C.due }));
      parti[0].append(s("rect", { x, y: Y, width: wu, height: hu, rx: 3, fill: C.verde }), ...(k ? [s("line", { x1: x + wu / 2, y1: Y + 104, x2: x + 38, y2: Y + 104, stroke: C.verde, "stroke-width": 2 }), scritta(x + 44, Y + 109, c.t + " trovate", { "font-size": 15.5, "font-weight": 700, fill: C.verde })] : [centro(x + wu / 2, Y + 104, String(c.t), { "font-size": 26, "font-weight": 700, ...bianco }), centro(x + wu / 2, Y + 126, "trovate", { "font-size": 15, ...bianco })]));
      parti[1].append(s("rect", { x: xo, y: Y, width: wo, height: ho, rx: 3, fill: C.petrolio }), centro(xo + wo / 2, Y + 25, c.f + " falsi allarmi", { "font-size": 15.5, "font-weight": 700, ...bianco }));
      parti[2].append(scritta(x, 422, "Tutti gli allarmi: " + tot, { "font-size": 15, "font-weight": 700 }), s("text", { x: x + W, y: 424, "text-anchor": "end", "font-size": 24, "font-weight": 700, fill: C.verde }, perc(c.t, tot) + " veri"),
        s("rect", { x, y: 434, width: wt - 1.5, height: 36, rx: 4, fill: C.verde }), s("rect", { x: x + wt + 1.5, y: 434, width: W - wt - 1.5, height: 36, rx: 4, fill: C.petrolio }),
        centro(x + wt / 2, 457, c.t + " veri", { "font-size": 14.5, "font-weight": 700, ...bianco }), centro(x + wt + (W - wt) / 2, 457, c.f + " falsi", { "font-size": 14.5, "font-weight": 700, ...bianco })); });
    const tratto = (y, colore) => s("line", { x1: 386, y1: y, x2: 474, y2: y, stroke: colore, "stroke-width": 2, "stroke-dasharray": "5 5" });
    const carte = LETTURE.map(([t, r], i) => { const x = 28 + i * 272; return s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": t }, scatola(x, 496, 260, 100), numero(x + 27, 524, i + 1), scritta(x + 52, 530, t, { "font-size": 16, "font-weight": 700 }), scritta(x + 14, 562, r, { "font-size": 14, fill: C.due }, 1.45)); });
    const svg = F.tela(860, 652, "Lo stesso assistente in due situazioni. Nella prova le urgenti sono " + a.u + " su " + (a.u + a.o) + " e " + a.t + " allarmi su " + (a.t + a.f) + " sono veri. In un mese da mille con 50 urgenti trova la stessa quota di urgenti e segnala per errore la stessa quota di ordinarie, ma gli allarmi veri sono " + m.t + " su " + (m.t + m.f) + ".",
      F.testata("Lo stesso assistente, due frequenze", "Con 5 urgenze su 100, quattro allarmi su cinque sono falsi"),
      scritta(X[0], 118, "Nella prova", { "font-size": 17, "font-weight": 700 }), scritta(X[0], 142, a.u + " urgenti e " + a.o + " ordinarie: 30 urgenti su 100", { "font-size": 13.5, fill: C.due }),
      scritta(X[1], 118, "In un mese da mille", { "font-size": 17, "font-weight": 700 }), scritta(X[1], 142, m.u + " urgenti e " + m.o + " ordinarie: 5 urgenti su 100", { "font-size": 13.5, fill: C.due }),
      fondo, parti, tratto(Y + H * a.f / a.o, C.petrolio), centro(430, Y + H * a.f / a.o - 9, quota, { "font-size": 15, "font-weight": 700, fill: C.petrolio }), tratto(Y + H * a.t / a.u, C.verde), centro(430, Y + H * a.t / a.u - 9, perc(a.t, a.u), { "font-size": 15, "font-weight": 700, fill: C.verde }),
      centro(430, Y + 92, ["le altezze", "restano"], { "font-size": 13.5, fill: C.due }), carte,
      scritta(28, 630, "Due ipotesi: che le urgenti siano 5 su 100, e che i casi del mese somiglino a quelli della prova, ognuno nel suo gruppo.", { "font-size": 13, fill: C.due }));
    const mosaico = (t, c) => { const tot = c.t + c.f; return h("div", { class: "info-passo" }, h("b", null, t), h("p", { class: "piccolo" }, c.u + " urgenti e " + c.o + " ordinarie"),
      h("div", { class: "m2k05-mosaico", role: "img", "aria-label": "Segnalate " + c.t + " urgenti su " + c.u + " e " + c.f + " ordinarie su " + c.o + "." }, h("div", { class: "p0", style: "flex-grow:" + c.u }, h("i", { style: "height:" + 100 * c.t / c.u + "%" })), h("div", { class: "p1", style: "flex-grow:" + c.o }, h("i", { style: "height:" + 100 * c.f / c.o + "%" }))),
      h("p", { class: "m2k05-chiavi" }, h("span", { class: "p0" }, c.t + " urgenti trovate"), h("span", { class: "p1" }, c.f + " falsi allarmi")),
      h("p", { class: "p2" }, "Tutti gli allarmi: " + tot + ", ", B(perc(c.t, tot) + " veri")), h("div", { class: "m2k05-striscia p2", "aria-hidden": "true" }, h("i", { style: "flex-grow:" + c.t }), h("i", { class: "f", style: "flex-grow:" + c.f }))); };
    const mosaici = [mosaico("Nella prova", a), mosaico("In un mese da mille", m)], tasti = LETTURE.map(([t, r], i) => h("div", { class: "info-passo m2k05-tasto", role: "button", tabindex: 0 }, h("b", null, h("span", { class: "num" }, String(i + 1)), t), h("p", { class: "piccolo" }, r.join(" "))));
    const scegli = i => { carte.forEach((g, k) => g.classList.toggle("acceso", k === i)); parti.forEach((g, k) => g.classList.toggle("m2k05-fioco", k !== i)); tasti.forEach((g, k) => g.classList.toggle("scelto", k === i)); mosaici.forEach(x => { x.dataset.guarda = i; }); voce.replaceChildren(B(LETTURE[i][0] + ". "), LETTURE[i][2]); };
    dito(carte, scegli); dito(tasti, scegli);
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Lo stesso assistente, due frequenze"), h("b", null, "Con 5 urgenze su 100, quattro allarmi su cinque sono falsi")),
      h("div", { class: "m2k05-pila" }, mosaici, h("p", { class: "piccolo" }, "Le due altezze restano: " + perc(a.t, a.u) + " delle urgenti e " + quota + " delle ordinarie. Cambia la larghezza, cioè quante ne arrivano di ogni tipo."), tasti,
        h("p", { class: "piccolo" }, "Due ipotesi: che le urgenti siano 5 su 100, e che i casi del mese somiglino a quelli della prova, ognuno nel suo gruppo.")));
    return F.tavola(svg, stretto, "Lo stesso assistente, due frequenze", voce);
  }

  /* scheda 1: le quattro caselle, un quadretto per segnalazione, lette in tre modi */
  function caselle() {
    const { u, o, t, f } = prima(), n = u + o, giuste = t + o - f;
    const cella = (q, testo, classe) => h("div", { class: "m2k05-cella " + classe }, h("p", null, B(String(q)), " " + testo), quadri([[q, ""]]));
    const celle = [cella(t, "urgenti trovate", "ok"), cella(f, "falsi allarmi", "ko"), cella(u - t, "urgenti mancate", "ko"), cella(o - f, "ordinarie in coda", "ok")];
    /* per ogni lettura: le caselle contate e quelle che completano il totale */
    const LETTURE = [["Delle urgenti, quante ne trova?", [0], [2], t, u, "Si legge in colonna. È il recall, o sensibilità."], ["Quando dà l'allarme, quante volte ha ragione?", [0], [1], t, t + f, "Si legge in riga. È la precisione."], ["Quante ne indovina in tutto?", [0, 3], [1, 2], giuste, n, "È il voto unico: somma " + t + " e " + (o - f) + ", e mette insieme due errori diversi."]];
    const conto = h("div", { class: "numeri", "aria-live": "polite" });
    const mostra = k => { const [, si, resto, x, y, testo] = LETTURE[k]; premuto(bott, k); celle.forEach((c, i) => { c.classList.toggle("m2k05-conta", si.includes(i)); c.classList.toggle("m2k05-spenta", !si.includes(i) && !resto.includes(i)); });
      conto.replaceChildren(h("div", null, h("b", null, x + " su " + y), h("span", null, "cioè " + (perc(x, y)[0] === "8" ? "l'" : "il ") + perc(x, y))), h("p", { class: "m2k05-detto" }, testo)); };
    const bott = LETTURE.map(([x], i) => h("button", { onclick: () => mostra(i) }, x)); mostra(0);
    return h("div", { class: "banco" }, h("div", { class: "riga" }, bott), h("div", { class: "m2k05-caselle" }, h("span"), h("em", null, "Era urgente"), h("em", null, "Era ordinaria"), h("em", null, "Ha detto «urgente»"), celle[0], celle[1], h("em", null, "Ha detto «ordinaria»"), celle[2], celle[3]), conto,
      h("p", { class: "piccolo" }, "Ogni quadretto è una delle " + n + " segnalazioni chiare, con la risposta della prima versione."));
  }

  /* scheda 2: sotto lo strumento della lezione, gli allarmi del mese uno per uno; i numeri si leggono dalle sue caselle */
  function conAllarmi(banco) {
    const detto = h("p", { class: "esito" }), palco = h("div");
    const m = () => { const [t, , f] = [...banco.querySelectorAll(".quattro b")].map(x => Number(x.textContent.replace(/[^0-9]/g, ""))); palco.replaceChildren(quadri([[t, "v"], [f, "e"]])); detto.textContent = "Su mille segnalazioni suona " + (t + f) + " volte: " + t + " allarmi veri, " + f + (f === 1 ? " falso." : " falsi."); };
    ["input", "click"].forEach(e => banco.addEventListener(e, m)); m();
    banco.append(detto, palco, h("p", { class: "chiave" }, h("span", null, h("i", { class: "q m2k05-v" }), "allarme vero"), h("span", null, h("i", { class: "q m2k05-e" }), "falso allarme"))); return banco;
  }

  /* scheda 3: l'allarme per la sepsi, una domanda alla volta; ogni griglia ha cento quadretti */
  function sepsi() {
    const T = 843, FALSI = 6128, PERSE = 1709, TACE = 29775, GIA = 660, ALL = T + FALSI, SEPSI = T + PERSE, RIC = ALL + PERSE + TACE, it = F.mila, su = (a, b) => Math.round(100 * a / b);
    const griglia = (titolo, parti, tot) => { const n = parti.reduce((x, [k]) => x + k, 0); return h("div", { class: "m2k05-cento" }, h("p", null, titolo), h("div", { role: "img", "aria-label": titolo + ": " + tot }, quadri([...parti, [100 - n, "z"]])), h("p", null, B(tot))); };
    const VISTE = [["Quante sepsi trova?", () => [griglia("Le sepsi", [[su(T, SEPSI), "v"]], it(T) + " su " + it(SEPSI))], "Si legge in colonna: ne trova una su tre."],
      ["Quando suona, ha ragione?", () => [griglia("Gli allarmi", [[su(T, ALL), "v"]], it(T) + " su " + it(ALL))], "Si legge in riga: ha ragione il " + perc(T, ALL) + " delle volte."],
      ["E quando tace?", () => [griglia("Quando tace, ha ragione", [[su(TACE, TACE + PERSE), "v"]], it(TACE) + " su " + it(TACE + PERSE) + ", il " + perc(TACE, TACE + PERSE)), griglia("Se tacesse sempre", [[su(RIC - SEPSI, RIC), "g"]], it(RIC - SEPSI) + " su " + it(RIC) + ", il " + perc(RIC - SEPSI, RIC))], "Il " + perc(TACE, TACE + PERSE) + " è vero e vale poco: la sepsi c'è nel " + perc(SEPSI, RIC) + " dei ricoveri, quindi tacere sempre dà ragione nel " + perc(RIC - SEPSI, RIC) + "."],
      ["Quante ne trova in più?", () => [griglia("Gli allarmi", [[su(T - GIA, ALL), "v"], [su(T, ALL) - su(T - GIA, ALL), "g"]], (T - GIA) + " su " + it(ALL))], "Fra le " + T + " sepsi segnalate, " + GIA + " avevano ricevuto l'antibiotico in tempo: sono i quadretti grigi. Restano " + (T - GIA) + " ricoveri in cui l'allarme poteva aggiungere qualcosa."]];
    const palco = h("div", { class: "m2k05-palco" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const mostra = k => { premuto(bott, k); palco.replaceChildren(...VISTE[k][1]()); esito.textContent = VISTE[k][2]; };
    const bott = VISTE.map(([t], i) => h("button", { onclick: () => mostra(i) }, t)); mostra(0);
    return h("div", { class: "banco" }, h("div", { class: "riga" }, bott), palco, esito, h("p", { class: "piccolo" }, "Ogni griglia ha cento quadretti: uno vale l'1% del suo totale. In tutto i ricoveri sono " + it(RIC) + "."));
  }

  /* scheda 4: i 280 casi per punteggio, con la soglia dello strumento della lezione; le classi da 5 punti coincidono con le sue soglie */
  function conPunteggi(banco) {
    const ch = M2.chiari(), PASSO = 19, X0 = 10, R = 4.4, classe = c => Math.min(19, Math.floor(c.p / 5)), posti = { true: {}, false: {} }, uscita = banco.querySelector("output");
    const righe = v => Math.ceil(Math.max(...Array.from({ length: 20 }, (_, k) => ch.filter(c => M2.urgente(c) === v && classe(c) === k).length)) / 4), su = righe(true) * R + 10, H = su + righe(false) * R + 10;
    const punti = ch.map(c => { const u = M2.urgente(c), k = classe(c), l = posti[u], i = l[k] = (l[k] ?? -1) + 1, r = Math.floor(i / 4), g = s("circle", { cx: X0 + k * PASSO + 2.9 + (i % 4) * R, cy: u ? su - 5 - r * R : su + 5 + r * R, r: 1.85 }); return [c, u, g]; });
    const zona = s("rect", { y: 0, height: H, class: "zona" }), linea = s("line", { y1: 0, y2: H, class: "soglia" });
    const svg = s("svg", { viewBox: "0 0 400 " + H, class: "m2k05-punteggi", role: "img" }, zona, s("line", { x1: X0, x2: X0 + 20 * PASSO, y1: su, y2: su, class: "asse-p" }), punti.map(([, , g]) => g), linea);
    const m = () => { const t = parseInt(uscita.textContent, 10), x = X0 + t / 5 * PASSO; zona.setAttribute("x", x); zona.setAttribute("width", X0 + 20 * PASSO - x); linea.setAttribute("x1", x); linea.setAttribute("x2", x); let perse = 0, falsi = 0;
      punti.forEach(([c, u, g]) => { const dentro = c.p >= t, male = u !== dentro; if (male) { if (u) perse++; else falsi++; } g.setAttribute("class", male ? "male" : u ? "urg" : "ord"); });
      svg.setAttribute("aria-label", "I " + ch.length + " casi disposti per punteggio, urgenti sopra e ordinarie sotto. Con la soglia a " + t + ": " + perse + " urgenti restano sotto la soglia, " + falsi + " ordinarie la raggiungono."); };
    banco.addEventListener("input", m); m();
    banco.querySelector(".manopole").after(h("div", { class: "m2k05-riquadro" }, h("p", null, B("Sopra la linea le urgenti, sotto le ordinarie"), ", da sinistra a destra secondo il punteggio"), svg, h("p", { class: "m2k05-scala", "aria-hidden": "true" }, h("span", null, "0"), h("span", null, "50"), h("span", null, "100")),
      h("p", { class: "chiave" }, h("span", null, h("i", { class: "q m2k05-v" }), "urgente trovata"), h("span", null, h("i", { class: "q m2k05-g" }), "ordinaria in coda"), h("span", null, h("i", { class: "q m2k05-e" }), "errore: urgente mancata o falso allarme"))));
    return banco;
  }

  /* scheda 5: i due prezzi li mette chi studia; le quote vengono dai 280 casi */
  function prezzi() {
    const USCITA = [10, 20, 40, 80, 160, 320, 640], CODA = [100, 500, 1000, 2500, 5000, 10000, 25000, 50000, 100000], O = MILLE - RARE;
    const a = F.cursore("s31-f05-uscita", "Un'uscita a vuoto costa", 0, USCITA.length - 1, 3), b = F.cursore("s31-f05-coda", "Un'urgenza in coda costa", 0, CODA.length - 1, 4), corpo = h("div", { class: "m2k05-costi" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const p = prima(), c = criterio(), VIE = [["Prima versione", O * p.f / p.o, RARE * (p.u - p.t) / p.u], ["Con il criterio", O * c.f / c.o, RARE * (c.u - c.t) / c.u], ["Sempre ordinaria", 0, RARE], ["Sempre urgente", O, 0]];
    const euro = x => F.mila(Math.round(x / 100) * 100) + " euro";
    /* il conto più basso cambia, se le urgenze mancate di una delle due versioni si spostano dentro la loro forchetta? */
    const forchetta = v => intervallo(v.u - v.t, v.u), incerto = (x, y, k) => [p, c].some((v, i) => forchetta(v).some(q => { const tot = VIE.map(([, f, u], j) => f * x + (j === i ? RARE * q : u) * y); return tot.indexOf(Math.min(...tot)) !== k; }));
    const m = () => { const x = USCITA[a.i.value], y = CODA[b.i.value], costi = VIE.map(([, f, u]) => [f * x, u * y]), tot = costi.map(([f, u]) => f + u), max = Math.max(...tot), min = Math.min(...tot), k = tot.indexOf(min), r = y / x;
      [[a, x], [b, y]].forEach(([z, v]) => { z.o.textContent = F.mila(v) + " euro"; z.i.setAttribute("aria-valuetext", F.mila(v) + " euro"); });
      corpo.replaceChildren(...VIE.map(([t], i) => h("div", { class: i === k ? "vince" : "" }, h("span", null, t), h("b", null, euro(tot[i])), h("span", { class: "traccia" }, h("i", { style: "width:" + 100 * costi[i][0] / max + "%" }), h("i", { class: "m", style: "width:" + 100 * costi[i][1] / max + "%" })))));
      esito.textContent = "Un'urgenza in coda pesa quanto " + (r >= 1000 ? F.mila(r) : r.toLocaleString("it", { maximumFractionDigits: 1 })) + " uscite a vuoto: con questi costi e queste quote il conto più basso è «" + VIE[k][0] + "»." + (incerto(x, y, k) ? " Qui il risultato dipende da 2 o 3 urgenze mancate su " + p.u + ": può cambiare." : ""); };
    [a.i, b.i].forEach(z => z.addEventListener("input", m)); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole" }, a.nodo, b.nodo), corpo, h("p", { class: "chiave" }, h("span", null, h("i", { class: "q m2k05-f" }), "uscite a vuoto"), h("span", null, h("i", { class: "q m2k05-e" }), "urgenze mancate")), esito,
      h("p", { class: "piccolo" }, "Tutti i costi sono inventati, compresi gli 80 e i 5.000 euro di partenza. Il conto è su mille segnalazioni al mese con 50 urgenti, per ipotesi, e gli euro sono arrotondati al centinaio. Le urgenze mancate delle due versioni vengono da " + (p.u - p.t) + " e " + (c.u - c.t) + " casi su " + p.u + ": troppo pochi per dire quale ne perda meno."));
  }

  /* infografica operativa: le cinque cose da chiedere, con il conto dei mille casi al centro */
  function operativa() {
    const a = prima(), m = mese(a), quota = F.dec(100 * a.f / a.o, 1) + "%", nota = (x, y, r) => scritta(x, y, r, { "font-size": 13.5, fill: C.due }, 1.4), capo = (x, y, n, t) => [numero(x + 27, y + 30, n), scritta(x + 52, y + 36, t, { "font-size": 16, "font-weight": 700 })];
    const casella = (x, y, w, hh, fill, t, attr = {}, r = {}) => [s("rect", { x, y, width: w, height: hh, rx: 9, fill, ...r }), centro(x + w / 2, y + hh / 2 + 5 - (Array.isArray(t) ? 9 : 0), t, { "font-size": 14.5, "font-weight": 700, ...attr }, 1.25)];
    const ramo = (x1, y1, x2, y2) => s("path", { d: "M" + x1 + " " + y1 + " C" + (x1 + 16) + " " + y1 + " " + (x2 - 16) + " " + y2 + " " + x2 + " " + y2, fill: "none", stroke: C.verde, "stroke-width": 3, "stroke-linecap": "round" });
    const fisse = [["sempre no", MILLE - RARE, C.spenta], ["prima versione", m.t + m.o - m.f, C.petrolio], ["sempre sì", RARE, C.spenta]];
    const svg = F.tela(860, 602, "Cinque cose da fare davanti al voto di un sistema: chiedere le quattro caselle, ricalcolare la precisione su mille casi con la frequenza vera, confrontare con sempre no e sempre sì, chiedere quanti casi trova in più, controllare che cosa vale un punteggio.",
      F.testata("Da portare via", "Ti danno una percentuale: che cosa chiedere"),
      scatola(28, 96, 250, 226), capo(28, 96, 1, "Le quattro caselle"),
      casella(46, 146, 104, 44, C.verde, String(a.t), bianco), casella(156, 146, 104, 44, C.petrolio, String(a.f), bianco), casella(46, 196, 104, 44, C.campo, String(a.u - a.t), bianco), casella(156, 196, 104, 44, C.tenue, String(a.o - a.f), {}, { stroke: C.bordo }),
      nota(46, 266, ["Chiedile sempre, con i conteggi.", "Da una percentuale sola", "non ricavi niente."]),
      scatola(290, 96, 542, 226), capo(290, 96, 2, "Ricalcola la precisione con la frequenza vera"),
      casella(306, 184, 96, 48, C.tinta, "1.000 casi"), ramo(404, 208, 432, 170), ramo(404, 208, 432, 246), casella(434, 148, 116, 44, C.carta, m.u + " urgenti", {}, { stroke: C.verde, "stroke-width": 2 }), casella(434, 224, 116, 44, C.carta, m.o + " ordinarie", {}, { stroke: C.verde, "stroke-width": 2 }),
      versoDestra(556, 170, 600), versoDestra(556, 246, 600), centro(577, 158, perc(a.t, a.u), { "font-size": 13, "font-weight": 700, fill: C.due }), centro(577, 234, quota, { "font-size": 13, "font-weight": 700, fill: C.due }),
      casella(606, 148, 104, 44, C.verde, m.t + " trovate", bianco), casella(606, 224, 104, 44, C.petrolio, m.f + " falsi", bianco), ramo(712, 170, 736, 208), ramo(712, 246, 736, 208),
      casella(738, 178, 80, 60, C.chiaro, [m.t + " su " + (m.t + m.f), "il " + perc(m.t, m.t + m.f)]), nota(306, 290, ["Immagina mille casi, dividili, conta.", "Qui i numeri dello sportello, con 5 urgenti su 100."]),
      scatola(28, 334, 260, 242), capo(28, 334, 3, "Confronta le due regole"),
      fisse.map(([t, q, f], i) => { const y = 390 + i * 32; return [scritta(46, y + 16, t, { "font-size": 14 }), s("rect", { x: 148, y, width: 90 * q / MILLE, height: 22, rx: 4, fill: f }), scritta(154 + 90 * q / MILLE, y + 16, perc(q, MILLE), { "font-size": 14, "font-weight": 700 })]; }),
      nota(46, 502, ["Con 5 urgenti su 100 la prima", "versione prende " + perc(fisse[1][1], MILLE) + ", «sempre no»", perc(fisse[0][1], MILLE) + ": il voto unico premia la", "regola che non ne trova una."]),
      scatola(300, 334, 260, 242), capo(300, 334, 4, "Quanti ne trova in più?"),
      s("rect", { x: 318, y: 402, width: 224 * 660 / 843 - 1.5, height: 44, rx: 6, fill: C.spenta }), s("rect", { x: 319.5 + 224 * 660 / 843, y: 402, width: 224 * 183 / 843 - 1.5, height: 44, rx: 6, fill: C.verde }), centro(318 + 112 * 660 / 843, 429, "660 curate in tempo", { "font-size": 14.5, "font-weight": 700 }), centro(542 - 112 * 183 / 843, 429, "183", { "font-size": 14.5, "font-weight": 700, ...bianco }),
      scritta(318, 474, "843 sepsi segnalate", { "font-size": 14 }), nota(318, 502, ["Chiedi quanti casi trova", "rispetto a ciò che già fate."]),
      scatola(572, 334, 260, 242), capo(572, 334, 5, "Che cosa vale un «80»?"),
      Array.from({ length: 10 }, (_, i) => s("rect", { x: 590 + (i % 5) * 45, y: 390 + Math.floor(i / 5) * 45, width: 39, height: 39, rx: 7, fill: i < 8 ? C.verde : C.carta, stroke: i < 8 ? C.verde : C.campo, "stroke-width": 1.5, "stroke-dasharray": i < 8 ? null : "5 4" })),
      nota(590, 502, ["Prendi tutti i casi con «80»: ha", "ragione otto volte su dieci? Prima", "di saperlo, non leggerlo come", "una probabilità."]));
    const voce = (t, testo, ...x) => h("div", null, h("b", null, t), x, h("p", null, testo));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Ti danno una percentuale: che cosa chiedere")), h("div", { class: "specchio-griglia" },
      voce("1. Le quattro caselle", "Chiedile sempre, con i conteggi. Da una percentuale sola non ricavi niente.", h("div", { class: "m2k05-mini" }, h("i", { class: "v" }, String(a.t)), h("i", { class: "f" }, String(a.f)), h("i", { class: "g" }, String(a.u - a.t)), h("i", null, String(a.o - a.f)))),
      voce("2. Ricalcola la precisione con la frequenza vera", "Qui i numeri dello sportello, con 5 urgenti su 100.", h("ol", { class: "m2k05-conto" }, h("li", null, "Immagina mille casi."), h("li", null, "Dividili: " + m.u + " urgenti, " + m.o + " ordinarie."), h("li", null, "Conta: " + m.t + " trovate, " + m.f + " falsi allarmi."), h("li", null, B(m.t + " veri su " + (m.t + m.f) + ", il " + perc(m.t, m.t + m.f)), "."))),
      voce("3. Confronta le due regole", "Con 5 urgenti su 100 la prima versione prende " + perc(fisse[1][1], MILLE) + " e «sempre no» " + perc(fisse[0][1], MILLE) + ": il voto unico premia la regola che non ne trova nemmeno una.", h("div", { class: "m2k05-fisse" }, fisse.map(([t, q]) => [h("span", null, t), h("span", { class: "traccia" }, h("i", { class: t === "prima versione" ? "s" : "", style: "width:" + 100 * q / MILLE + "%" })), h("b", null, perc(q, MILLE))]))),
      voce("4. Quanti ne trova in più?", "Chiedi quanti casi trova rispetto a ciò che già fate. Delle 843 sepsi segnalate, 660 avevano avuto l'antibiotico in tempo.", h("div", { class: "m2k05-striscia" }, h("i", { class: "g", style: "flex-grow:660" }), h("i", { style: "flex-grow:183" }))),
      voce("5. Che cosa vale un «80»?", "Prendi tutti i casi con «80»: ha ragione otto volte su dieci? Prima di saperlo, non leggerlo come una probabilità.", quadri([[8, "v"], [2, "z"]]))));
    return F.tavola(svg, stretto, "Ti danno una percentuale");
  }

  /* il caso, dalla prima domanda di controllo della lezione e dalla sua risposta */
  const PASSI = [
    ["Un programma segnala le note spese irregolari. Trova 9 irregolarità su 10 e segnala per errore 4 note regolari su 100. Da voi le irregolari sono circa 1 su 100. Su 2.000 note, quante segnalazioni ricevi?", [
      ["18, cioè 9 irregolari su 10", false, "18 sono le irregolari trovate, su 20. Mancano i falsi allarmi: le note regolari sono 1.980, e il programma ne segnala 4 su 100."],
      ["Circa 97", true, "Le irregolari sono 20, e ne trova 18. Le regolari sono 1.980, e il 4% fa circa 79. In tutto 97."],
      ["80, cioè il 4% di 2.000", false, "Il 4% si applica alle note regolari, che sono 1.980, e fa circa 79. Restano da aggiungere le irregolari trovate."]]],
    ["Di quelle 97 segnalazioni, quante sono vere?", [
      ["Circa 87, perché ne trova 9 su 10", false, "«9 su 10» ha per totale le note irregolari, che sono 20. Qui il totale sono le segnalazioni."],
      ["Circa 93, perché sbaglia il 4% delle volte", false, "Il 4% ha per totale le note regolari. Qui il totale sono le segnalazioni."],
      ["18, meno di una su cinque", true, "18 segnalazioni vere e circa 79 a vuoto. Succederebbe anche alla prima versione dello sportello, con 5 urgenti su 100."]]],
    ["Un collega dice: «Sbaglia solo il 4% delle volte». Che cosa rispondi?", [
      ["Che è corretto se il totale sono le note regolari: fra le segnalazioni sbaglia l'81% delle volte", true, "Chi riceve le segnalazioni guarda un altro totale. Può andare bene lo stesso, purché sappia che la maggior parte è in regola e non tratti i colleghi da sospetti."],
      ["Che la frase è falsa e il programma non serve", false, "La frase è corretta, con il suo totale. E 97 note da rileggere sono molte meno di 2.000."],
      ["Che allora una nota segnalata è quasi di sicuro irregolare", false, "Circa 79 segnalazioni su 97 riguardano note in regola: chi le legge così tratta i colleghi da sospetti."]]]];

  M2.lezioni[5] = [TITOLO, MINUTI + 20, () => {
    const v = vecchia().map(x => typeof x === "function" ? x() : x), tra = (a, b) => v.slice(a, b + 1);
    return [h("p", { class: "apertura" }, "Uno strumento che deve trovare qualcosa può sbagliare in due modi: non vede una cosa che c'è, oppure ne segnala una che non c'è. I due errori hanno conseguenze diverse, e un voto solo li mescola. In questa lezione impari a contarli separati, a dare un prezzo a ciascuno e a fare lo stesso conto quando lo strumento estrae dati o sceglie fra più categorie."), v[0], F.rotta([["Guarda", "s31-f05-guarda"], ["Conta", "s31-f05-conta"], ["Decidi", "s31-f05-decidi"], ["Oltre il sì o no", "s31-f05-altri"], ["Porta via", "s31-f05-sintesi"], ["Mettiti alla prova", "s31-f05-verifica"]]),
      F.blocco("s31-f05-guarda", concettuale()),
      F.blocco("s31-f05-conta",
        F.scheda(1, "Quattro caselle, due domande", "Ogni risposta finisce in una di quattro caselle. Scegli una domanda e guarda quali caselle conta.", caselle(), tra(1, 6)),
        F.scheda(2, "Quando la cosa che cerchi è rara", "Nella prova le urgenti sono 30 su 100; in un Comune saranno forse 5. Sposta il cursore da 30 a 5 e guarda gli allarmi veri.", conAllarmi(v[12]), [tra(7, 11), tra(13, 15)])),
      F.blocco("s31-f05-decidi",
        F.scheda(3, "Un caso vero: l'allarme per la sepsi", "Centinaia di ospedali americani usavano un allarme automatico per prevedere la sepsi. Ecco che cosa avrebbe segnalato su 38.455 ricoveri: scegli una domanda.", sepsi(), tra(16, 21)),
        F.scheda(4, "Sposta la soglia", "Al posto della parola il modello dà un punteggio da 0 a 100, e tu decidi da che punto in su intervenire. Parti da 50 e scendi a 10.", conPunteggi(v[25]), [tra(22, 24), tra(26, 28)]),
        F.scheda(5, "Il prezzo lo metti tu", "Dove fissare la soglia dipende da quanto costa ciascun errore. Sposta i due prezzi e guarda quale conto è più basso.", prezzi(), tra(29, 33))),
      F.blocco("s31-f05-altri", M2.aggiunte.estrazione(6), M2.aggiunte.categorie(7)),
      F.blocco("s31-f05-sintesi", operativa()),
      F.blocco("s31-f05-verifica", F.scheda(8, "Mettiti alla prova: le note spese", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "Davanti a una percentuale chiedi su quale totale è calcolata: le note regolari, le irregolari o le segnalazioni.")), v[35][0], v[35][1][1])];
  }];
}

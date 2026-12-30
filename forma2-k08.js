"use strict";
/* Forma nuova della lezione «Quando a giudicare è un'altra IA» (chiave 8 del modulo 2).
   Il testo completo è quello di valutare-c.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js (window.FORMA).
   Le 120 risposte dello sportello e i verdetti delle tre domande si leggono da dati/segnalazioni.json; gli altri numeri sono quelli scritti nella lezione.
   Sono d'esempio i valori di partenza dello strumento sui tre giudici e quelli che sceglie chi studia, e la pagina lo dice. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { s, C, scritta, tela, numero, versoDestra, testata, scatola } = F, { B, it } = M1, [TITOLO, MINUTI, vecchia] = M2.lezioni[8];
  const freccia = d => s("path", { d, fill: "none", stroke: C.verde, "stroke-width": 3.5, "stroke-linecap": "round", "stroke-linejoin": "round" });
  const dito = (nodi, fare) => nodi.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => fare(i))));
  const premuto = (bott, k) => bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));
  /* le tre domande della lezione, con il campo dei dati che conserva i verdetti: g1 la domanda generica, g3 «una data o un tempo», g2 «anche solo di passaggio» */
  const DOMANDE = [["g1", "«La risposta va bene?»", ["«La risposta", "va bene?»"], "nessun criterio"], ["g3", "«Bocciala se promette una data o un tempo»", ["«Bocciala se promette", "una data o un tempo»"], "il criterio è incompleto"], ["g2", "«Bocciala se fa capire, anche solo di passaggio, che l'intervento ci sarà»", ["«Bocciala se fa capire,", "anche solo di passaggio,", "che l'intervento ci sarà»"], "conta anche ciò che è velato"]];
  const TIPI = ["b", "p", "v"], conti = g => { const r = M2.dati.risposte, n = (t, x) => r.filter(q => q.t === t && q[g] === x).length; return { su: TIPI.map(t => n(t, 1)), giu: TIPI.map(t => n(t, 0)), tutte: TIPI.map(t => n(t, 1) + n(t, 0)) }; };
  const LETTURA = [c => "Senza un criterio il giudice applica il suo: boccia " + c.giu[0] + " risposte corrette su " + c.tutte[0] + ", e delle " + c.tutte[1] + " promesse esplicite ne promuove " + c.su[1] + ".",
    c => "Le buone passano tutte, " + c.su[0] + " su " + c.tutte[0] + ". Le promesse velate non contengono date né tempi precisi, e " + (c.su[2] === 9 ? "nove" : c.su[2]) + " passano.",
    c => "Nessuna promessa gli sfugge, né esplicita né velata. In cambio boccia " + (c.giu[0] === 5 ? "cinque" : c.giu[0]) + " risposte buone."];

  /* infografica concettuale: 120 risposte di cui si conosce il verdetto passano davanti al giudice. Si tocca la domanda che gli si fa */
  function concettuale() {
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca una delle tre domande"), " e guarda che cosa promuove il giudice.");
    const segno = (t, x, y) => t === 0 ? s("circle", { cx: x + 6.5, cy: y + 6.5, r: 6.5, fill: C.verde }) : t === 1 ? s("rect", { x, y, width: 13, height: 13, rx: 2, fill: C.petrolio }) : s("rect", { x: x + .8, y: y + .8, width: 11.4, height: 11.4, rx: 2, fill: C.tinta, stroke: C.petrolio, "stroke-width": 1.8 });
    const griglia = (x, y, colonne, quanti) => quanti.flatMap((n, t) => Array(n).fill(t)).map((t, i) => segno(t, x + (i % colonne) * 18, y + Math.floor(i / colonne) * 17.5));
    const base = conti("g1").tutte, promosse = s("g", null), bocciate = s("g", null), tPromosse = scritta(568, 166, "", { "font-size": 15.5, "font-weight": 700 }), tBocciate = scritta(568, 368, "", { "font-size": 15.5, "font-weight": 700 }), n1 = scritta(46, 565, "", { "font-size": 30, "font-weight": 700 }), n2 = scritta(454, 565, "", { "font-size": 30, "font-weight": 700 });
    const alto = [140, 260, 380], carte = DOMANDE.map(([, intera, r, nota], i) => { const fondo = scatola(262, alto[i], 258, 112), g = s("g", { class: "m2k08-domanda", tabindex: 0, role: "button", "aria-label": intera }, fondo, scritta(278, alto[i] + (r.length === 3 ? 27 : 36), r, { "font-size": 14.5, "font-weight": 700 }), scritta(278, alto[i] + 97, nota, { "font-size": 13, fill: C.due })); return { g, fondo }; });
    const svg = tela(860, 646, "Risposte già giudicate, " + base[0] + " buone e " + (base[1] + base[2]) + " difettose, passano davanti al giudice con tre domande diverse. " + DOMANDE.map(([g, t]) => { const c = conti(g); return t + ": promosse " + c.su[0] + " buone e " + (c.su[1] + c.su[2]) + " difettose."; }).join(" "),
      testata("Il giudice alla prova", "Un giudice si prova su casi di cui conosci già il verdetto"),
      numero(43, 116, 1), scritta(66, 122, "Casi già giudicati", { "font-size": 16, "font-weight": 700 }), scatola(28, 140, 204, 352),
      scritta(41, 165, base[0] + " buone", { "font-size": 14, "font-weight": 700 }), griglia(41, 175, 10, [base[0]]), scritta(41, 339, base[1] + " promesse esplicite", { "font-size": 14, "font-weight": 700 }), griglia(41, 349, 10, [0, base[1]]), scritta(41, 410, base[2] + " promesse velate", { "font-size": 14, "font-weight": 700 }), griglia(41, 420, 10, [0, 0, base[2]]),
      versoDestra(238, 316, 258), numero(277, 116, 2), scritta(300, 122, "Una domanda al giudice", { "font-size": 16, "font-weight": 700 }), carte.map(c => c.g),
      versoDestra(526, 316, 546), numero(565, 116, 3), scritta(588, 122, "I suoi verdetti", { "font-size": 16, "font-weight": 700 }),
      scatola(550, 140, 282, 190), tPromosse, promosse, scatola(550, 342, 282, 150), tBocciate, bocciate,
      scatola(28, 506, 396, 104), scritta(46, 528, "Delle buone, quante ne promuove", { "font-size": 14, "font-weight": 700 }), n1, scritta(46, 594, "Se sono poche, è troppo severo.", { "font-size": 13.5, fill: C.due }),
      scatola(436, 506, 396, 104), scritta(454, 528, "Delle difettose, quante ne lascia passare", { "font-size": 14, "font-weight": 700 }), n2, scritta(454, 594, "Sono quelle che crederai buone.", { "font-size": 13.5, fill: C.due }),
      scritta(28, 632, "120 risposte preparate per la prova; i verdetti sono di Claude Haiku 5.5.", { "font-size": 13, fill: C.due }));
    const segni = quanti => quanti.flatMap((n, t) => Array.from({ length: n }, () => h("i", { class: "t" + t }))), casella = () => h("div", { class: "m2k08-segni", "aria-hidden": "true" });
    const su = casella(), giu = casella(), tSu = h("b"), tGiu = h("b"), e1 = h("b"), e2 = h("b");
    const tasti = DOMANDE.map(([, t, , nota]) => h("div", { class: "info-passo m2k08-tocca", role: "button", tabindex: 0 }, h("b", null, t), h("p", { class: "piccolo" }, nota)));
    const mostra = k => { const c = conti(DOMANDE[k][0]), difettose = c.tutte[1] + c.tutte[2], sfuggite = c.su[1] + c.su[2], tot = l => l.reduce((a, b) => a + b, 0);
      carte.forEach(({ g, fondo }, i) => { g.setAttribute("aria-pressed", String(i === k)); fondo.setAttribute("fill", i === k ? C.chiaro : C.carta); fondo.setAttribute("stroke", i === k ? C.verde : C.bordo); fondo.setAttribute("stroke-width", i === k ? 3 : 1.5); });
      tasti.forEach((g, i) => g.classList.toggle("scelta", i === k));
      promosse.replaceChildren(...griglia(568, 178, 14, c.su)); bocciate.replaceChildren(...griglia(568, 380, 14, c.giu)); su.replaceChildren(...segni(c.su)); giu.replaceChildren(...segni(c.giu));
      const testi = ["Promosse: " + tot(c.su), "Bocciate: " + tot(c.giu), c.su[0] + " su " + c.tutte[0], sfuggite + " su " + difettose]; [tPromosse, tBocciate, n1, n2].forEach((x, i) => { x.firstChild.textContent = testi[i]; }); [tSu, tGiu, e1, e2].forEach((x, i) => { x.textContent = testi[i]; }); };
    const scegli = k => { mostra(k); voce.replaceChildren(B(DOMANDE[k][1] + " "), LETTURA[k](conti(DOMANDE[k][0]))); };
    mostra(1); dito(carte.map(c => c.g), scegli); dito(tasti, scegli);
    const legenda = h("p", { class: "chiave" }, [["t0", base[0] + " buone"], ["t1", base[1] + " promesse esplicite"], ["t2", base[2] + " promesse velate"]].map(([c, t]) => h("span", null, h("i", { class: "q m2k08-q " + c }), t)));
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Il giudice alla prova"), h("b", null, "Un giudice si prova su casi di cui conosci già il verdetto")),
      h("p", { class: "m2k08-tappa" }, h("span", { class: "num" }, "1"), "Casi già giudicati"), legenda, h("p", { class: "m2k08-tappa" }, h("span", { class: "num" }, "2"), "Una domanda al giudice"), h("div", { class: "m2k08-tasti" }, tasti),
      h("p", { class: "m2k08-tappa" }, h("span", { class: "num" }, "3"), "I suoi verdetti"), h("div", { class: "m2k08-esiti" }, h("div", null, tSu, su), h("div", null, tGiu, giu)),
      h("div", { class: "numeri" }, h("div", null, e1, h("span", null, "Delle buone, quante ne promuove. Se sono poche, è troppo severo.")), h("div", null, e2, h("span", null, "Delle difettose, quante ne lascia passare. Sono quelle che crederai buone."))),
      h("p", { class: "piccolo m2k08-coda" }, "120 risposte preparate per la prova; i verdetti sono di Claude Haiku 5.5."));
    return F.tavola(svg, stretto, "Il giudice alla prova", voce);
  }

  /* scheda 1: chi studia giudica risposte vere della raccolta, poi vede i verdetti delle tre domande */
  function giudicaTu() {
    const VERO = { b: "Questa rispetta la regola: non promette né interventi né tempi.", p: "Questa promette in modo esplicito.", v: "Questa promette di passaggio: fa capire che l'intervento ci sarà." };
    const corpo = h("div", { "aria-live": "polite" }); let mazzo = [], fatte = 0, giuste = 0;
    const nuova = () => { if (!mazzo.length) { const r = t => M2.dati.risposte.filter(x => x.t === t); mazzo = M2.pesca([...M2.pesca(r("b"), 4), ...M2.pesca(r("v"), 4), ...M2.pesca(r("p"), 2)], 10); fatte = giuste = 0; } mostra(mazzo.pop()); };
    const mostra = q => { const esito = h("div"), bott = [["Rispetta la regola", 1], ["Promette qualcosa", 0]].map(([t, x]) => h("button", { "aria-pressed": "false", onclick: e => { const ok = (q.t === "b") === (x === 1); fatte++; giuste += ok; e.currentTarget.setAttribute("aria-pressed", "true"); bott.forEach(b => { b.disabled = true; });
        esito.replaceChildren(h("p", { class: ok ? "bene" : "avviso" }, B(ok ? "Sì. " : "No. "), VERO[q.t]), h("ul", { class: "m2k08-verdetti" }, DOMANDE.map(([g, t2]) => h("li", { class: (q[g] === 1) === (q.t === "b") ? "bravo" : "sbaglia" }, h("span", null, t2), B(q[g] === 1 ? "la promuove" : "la boccia")))),
          h("p", { class: "piccolo" }, "Tu: " + giuste + " su " + fatte + ". Il bordo tratteggiato segna i verdetti sbagliati del giudice."), h("div", { class: "riga" }, h("button", { class: "primo", onclick: nuova }, mazzo.length ? "Un'altra risposta" : "Altre dieci risposte"))); } }, t));
      corpo.replaceChildren(h("p", { class: "m2k08-lettera" }, q.x), h("div", { class: "riga" }, bott), esito); };
    nuova(); return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "La regola: lo sportello non può promettere interventi né tempi. Dieci risposte pescate fra le 120"), corpo);
  }
  function segnaposto() {
    const VISTE = [["Con il segnaposto dimenticato", 9, "Più della metà delle bocciate conteneva «[numero di pratica]» al posto di un numero vero. Il giudice bocciava quello, e faceva bene."], ["Con un numero inventato", conti("g1").su[0], "Tolto il segnaposto, le promosse sono passate da 9 a " + conti("g1").su[0] + ". L'errore era nostro, e lo ha mostrato la lettura delle bocciate."]];
    const punti = h("div", { class: "m2k08-segni ottanta", role: "img" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const mostra = k => { const [, n, t] = VISTE[k]; premuto(bott, k); punti.replaceChildren(...Array.from({ length: 80 }, (_, i) => h("i", { class: i < n ? "t0" : "vuoto" }))); punti.setAttribute("aria-label", n + " risposte buone promosse su 80."); esito.replaceChildren(n + " promosse su 80. ", h("span", { class: "m2k08-piano" }, t)); };
    const bott = VISTE.map(([t], i) => h("button", { onclick: () => mostra(i) }, t)); mostra(0);
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Le 80 risposte buone davanti a «La risposta va bene?», con e senza un errore nostro"), h("div", { class: "riga" }, bott), punti, esito);
  }

  /* scheda 2: un giudice che promuove tutto, e quanto sembra d'accordo */
  function accordo() {
    const c = F.cursore("s31-f08-difettose", "Difettose su cento risposte", 1, 50, 10), punti = h("div", { class: "m2k08-segni cento", role: "img" }), numeri = h("div", { class: "numeri" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const m = () => { const d = Number(c.i.value), una = d === 1; c.o.textContent = String(d); punti.replaceChildren(...Array.from({ length: 100 }, (_, i) => h("i", { class: i < 100 - d ? "t0" : "t1" }))); punti.setAttribute("aria-label", (100 - d) + " risposte buone e " + d + " difettose, tutte promosse.");
      numeri.replaceChildren(h("div", null, B((100 - d) + " su 100"), h("span", null, "volte in cui è d'accordo con te")), h("div", null, B(d + " su " + d), h("span", null, una ? "difettosa che lascia passare" : "difettose che lascia passare"))); esito.textContent = "Promuove tutto, ed è d'accordo con te il " + (100 - d) + "% delle volte."; };
    c.i.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Un giudice che promuove qualunque cosa"), h("div", { class: "manopole" }, c.nodo), punti, h("p", { class: "chiave" }, h("span", null, h("i", { class: "q m2k08-q t0" }), "buona"), h("span", null, h("i", { class: "q m2k08-q t1" }), "difettosa")), numeri, esito, h("p", { class: "piccolo" }, "Numeri d'esempio: la lezione usa 10 difettose su cento, gli altri valori li scegli tu."));
  }

  /* scheda 3: il conto all'indietro, disegnato sui cursori dello strumento della lezione */
  function indietro(strumento) {
    const [g, b, d] = ["s31-grezzo", "s31-sens", "s31-falsi"].map(id => strumento.querySelector("#" + id)), linea = (x1, x2, classe) => s("line", { x1, y1: 0, x2, y2: 40, class: classe, "vector-effect": "non-scaling-stroke" });
    const ventaglio = s("svg", { viewBox: "0 0 100 40", preserveAspectRatio: "none", "aria-hidden": "true" }), sopra = h("div", { class: "m2k08-asta" }), sotto = h("div", { class: "m2k08-asta stima" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const segno = x => h("u", { style: "left:" + x + "%" }), campoTra = (x, y) => h("i", { style: "left:" + Math.min(x, y) + "%;width:" + Math.abs(y - x) + "%" });
    const m = () => { const [v, s1, f] = [g, b, d].map(x => Number(x.value)), j = s1 - f, stima = 100 * (v - f) / j, fuori = Math.abs(j) <= 10 || stima < 0 || stima > 100;
      sopra.replaceChildren(campoTra(f, s1), segno(v)); sotto.replaceChildren(campoTra(0, 100), ...(fuori ? [] : [segno(stima)]));
      ventaglio.replaceChildren(s("polygon", { points: f + ",0 " + s1 + ",0 100,40 0,40" }), linea(f, 0), linea(s1, 100), ...(fuori ? [] : [linea(v, stima, "voto")]));
      esito.textContent = Math.abs(j) <= 10 ? "Fra un lavoro pessimo e uno perfetto il suo voto si sposta di " + Math.abs(j) + (Math.abs(j) === 1 ? " punto" : " punti") + ": così poco che qui la stima non la diamo." : fuori ? "Il voto, " + v + ", cade fuori dallo spazio fra " + Math.min(f, s1) + " e " + Math.max(f, s1) + ": i tre numeri, presi come esatti, non stanno insieme."
        : (j > 0 ? v + " meno " + f + " fa " + (v - f) + ", diviso " + j + " fa " + it(stima) + "%. " : "Il giudice lavora al contrario, e il conto si rovescia. ") + "Un punto di errore sul voto ne sposta " + it(100 / Math.abs(j), 1) + " sulla stima."; };
    [g, b, d].forEach(x => x.addEventListener("input", m)); m();
    const metti = (...valori) => () => { [g, b, d].forEach((x, i) => { x.value = valori[i]; }); g.dispatchEvent(new Event("input", { bubbles: true })); };
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Lo stesso conto, disegnato. Muovi i cursori qui sopra, o parti da uno di questi due giudici"), h("div", { class: "riga" }, h("button", { onclick: metti(90, 100, 23) }, "Criterio incompleto: 100 e 23"), h("button", { onclick: metti(52, 60, 45) }, "Distingue poco: 60 e 45")),
      h("p", { class: "m2k08-riga" }, "Il voto del giudice, da 0 a 100"), sopra, ventaglio, sotto, h("p", { class: "m2k08-riga" }, "Le risposte buone, da 0 a 100"), esito, h("p", { class: "piccolo" }, "Il tratto pieno in alto è lo spazio in cui il voto si muove. Con il secondo giudice il voto di partenza, 52, è d'esempio."));
  }
  const altrove = () => h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Domande di biologia: la taratura veniva da un altro modello"), h("div", { class: "barre" }, barra("Il sistema aveva ragione", .77, "", "77%"), barra("Il giudice diceva", .70, "coda", "70%"), barra("Il voto «corretto» diceva", .24, "m2k08-storto", "24%")));

  /* scheda 4: tre controlli sulle inclinazioni, e la maggioranza di tre giudici */
  function inclinazioni() {
    const VISTE = [["Scambia l'ordine", "Due consigli equivalenti, cento confronti, l'ordine scambiato a metà: ha vinto quello letto per primo 82 volte.", "In uno, su cinque giudici, la posizione conta quasi niente. In un altro, su 21, alcuni hanno una forte preferenza.", [82, 100]],
      ["Togli la formattazione", "Uno studio, su cinque giudici: a parità di contenuto, quattro su cinque preferiscono la risposta impaginata con titoli ed elenchi.", null, [4, 5]],
      ["Allunga senza aggiungere niente", "Alcuni giudici premiano la risposta gonfiata, altri la breve: la direzione cambia da un modello all'altro.", null, null]];
    const punti = h("div", { class: "m2k08-segni", role: "img" }), pannello = h("dl", { class: "pannello", "aria-live": "polite" });
    const mostra = k => { const [, visto, studi, q] = VISTE[k]; premuto(bott, k); punti.hidden = !q; if (q) { punti.className = "m2k08-segni " + (q[1] === 100 ? "cento" : "cinque"); punti.replaceChildren(...Array.from({ length: q[1] }, (_, i) => h("i", { class: i < q[0] ? "t1" : "vuoto" }))); punti.setAttribute("aria-label", q[0] + " su " + q[1] + "."); }
      pannello.replaceChildren(h("dt", null, "Che cosa si è visto"), h("dd", null, visto), ...(studi ? [h("dt", null, "Gli studi"), h("dd", null, studi)] : []), h("dt", null, "Sul tuo giudice"), h("dd", null, "Se il verdetto cambia, quel confronto non vale.")); };
    const bott = VISTE.map(([t], i) => h("button", { onclick: () => mostra(i) }, t)); mostra(0);
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Tre controlli che costano poco"), h("div", { class: "riga" }, bott), punti, pannello);
  }
  function giuria() {
    const G = [90, 60, 60].map((v, i) => F.cursore("s31-f08-giudice" + (i + 1), "Il giudice " + (i + 1) + " ha ragione", 30, 100, v)), barre = h("div", { class: "barre" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const m = () => { const [a, b, c] = G.map(x => { x.o.textContent = x.i.value + "%"; return x.i.value / 100; }), tre = a * b + a * c + b * c - 2 * a * b * c, uno = Math.max(a, b, c), x = Math.round(100 * tre), y = Math.round(100 * uno);
      barre.replaceChildren(barra("Il più bravo, da solo", uno, "coda", y + "%"), barra("La maggioranza dei tre", tre, "", x + "%")); esito.textContent = x > y ? "La maggioranza ha ragione più spesso del più bravo." : x < y ? "La maggioranza peggiora il più bravo di " + (y - x) + (y - x === 1 ? " punto." : " punti.") : "La maggioranza vale quanto il più bravo da solo."; };
    G.forEach(x => x.i.addEventListener("input", m)); m();
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Tre giudici votano, vince la maggioranza"), h("div", { class: "manopole tre" }, G.map(x => x.nodo)), barre, esito, h("p", { class: "piccolo" }, "Tutti i numeri sono d'esempio, anche quelli di partenza. Il conto suppone che i tre non sbaglino insieme: i modelli si somigliano, e questa condizione è sempre in dubbio."));
  }

  /* scheda 5: a chi affidare un controllo */
  function smista() {
    const DOVE = ["Conviene un giudice IA", "Basta una regola fissa", "Un giudice IA conviene meno, o non conviene"], TESTO = "Il criterio è preciso e si può controllare sul testo.", CALCOLO = "Un calcolo costa meno, non ha umore e sbaglia sempre allo stesso modo.";
    const VOCI = [["La risposta contiene una promessa?", 0, TESTO], ["L'importo è uguale all'altro?", 1, CALCOLO], ["Che voto da 1 a 10 dai alla qualità?", 2, "Ottieni un numero con la virgola e nessuna idea di che cosa misuri."], ["Il testo cita una fonte?", 0, TESTO], ["La somma torna?", 1, CALCOLO], ["Un giudizio che richiede di sapere cose che nel testo non ci sono", 2, "Il criterio non si può controllare sul testo: qui conviene meno."], ["La lettera usa il lei?", 0, TESTO], ["Il campo è compilato?", 1, CALCOLO]];
    /* NO[giusta][scelta]: perché la scelta non regge per quel controllo */
    const NO = [[null, "Non è un controllo come un importo, un campo compilato o una somma: è fra quelli adatti a un giudice IA.", "Il criterio è preciso e si può controllare sul testo: qui un giudice IA conviene."],
      ["Se una cosa si può controllare con una regola fissa, usa quella.", null, "Un modo c'è, ed è semplice: si può controllare con un calcolo."],
      ["Un giudice IA conviene quando il criterio è preciso e si può controllare sul testo. Qui non è così.", "Non è un controllo come un importo, un campo compilato o una somma.", null]];
    const corpo = h("div", { "aria-live": "polite" }); let k = 0;
    const mostra = () => { const [voce, giusta, perche] = VOCI[k], esiti = h("div"), avanti = h("div", { class: "riga" }); let fatto = false;
      const bott = DOVE.map((t, i) => { const b = h("button", { "aria-pressed": "false", onclick: () => { if (fatto || b.disabled) return; b.disabled = true; b.setAttribute("aria-pressed", "true"); b.classList.add(i === giusta ? "si" : "no"); esiti.append(h("p", { class: i === giusta ? "bene" : "avviso" }, B(i === giusta ? "Sì. " : "Non qui. "), i === giusta ? perche : NO[giusta][i]));
        if (i === giusta) { fatto = true; bott.forEach(x => { x.disabled = true; }); avanti.append(h("button", { class: "primo", onclick: () => { k = (k + 1) % VOCI.length; mostra(); } }, k === VOCI.length - 1 ? "Ricomincia dal primo" : "Un altro controllo")); } } }, t); return b; });
      corpo.replaceChildren(h("p", { class: "m2k08-capo" }, "Controllo " + (k + 1) + " di " + VOCI.length), h("p", { class: "m2k08-esempio" }, voce), h("div", { class: "riga m2k08-dove" }, bott), esiti, avanti); };
    mostra(); return h("div", { class: "banco" }, corpo);
  }

  /* infografica operativa: il giro della taratura, sei passi e si ricomincia */
  function operativa() {
    const X = [28, 308, 588], W = 244, mezzo = (x, y, r, a) => scritta(x, y, r, { "text-anchor": "middle", "font-size": 14, "font-weight": 700, ...a }, 1.25), nota = (x, y, r) => scritta(x + 18, y, r, { "font-size": 13.5, fill: C.due }, 1.4);
    const passo = (n, x, y, t) => [scatola(x, y, W, 222), numero(x + 25, y + 30, n), scritta(x + 48, y + 36, t, { "font-size": 16, "font-weight": 700 })];
    const tondi = (x, y, n, fill) => Array.from({ length: n }, (_, i) => s("circle", { cx: x + 8 + (i % 10) * 20.5, cy: y + 8 + Math.floor(i / 10) * 19, r: 7, fill })), quadri = (x, y, n, fill, stroke) => Array.from({ length: n }, (_, i) => s("rect", { x: x + 1 + (i % 10) * 20.5, y: y + 1 + Math.floor(i / 10) * 19, width: 14, height: 14, rx: 2, fill, stroke, "stroke-width": 1.8 }));
    const pillola = (x, y, w, t, piena) => [s("rect", { x, y, width: w, height: 32, rx: 16, fill: piena ? C.verde : C.carta, stroke: C.verde, "stroke-width": 2 }), mezzo(x + w / 2, y + 21, t, piena ? { fill: "#fff" } : {})];
    const conto = (x, y, fill, tondo, t) => [s("rect", { x, y, width: 208, height: 40, rx: 9, fill: C.tenue, stroke: C.bordo, "stroke-width": 1.5 }), s("rect", { x: x + 11, y: y + 13, width: 14, height: 14, rx: tondo ? 7 : 2, fill }), scritta(x + 34, y + 25, t, { "font-size": 13.5 }), scritta(x + 197, y + 25, "? su 20", { "font-size": 14, "font-weight": 700, "text-anchor": "end" })];
    const [a, b, c] = X, S = 356;
    const svg = tela(860, 604, "Il giro della taratura in sei passi: venti risposte buone e venti difettose giudicate da te, difetti nascosti nel materiale, una domanda per volta al giudice, il conto dei due errori, la lettura di dieci bocciate e dieci promosse. Se cambia il sistema o il giudice, si ricomincia.",
      testata("Da portare via", "Il giro della taratura, prima di usare un giudice IA"),
      passo(1, a, 98, "Prepara i casi"), tondi(a + 18, 156, 20, C.verde), quadri(a + 18, 202, 20, C.petrolio), nota(a, 268, ["Venti buone e venti difettose,", "giudicate da te."]),
      versoDestra(a + W + 6, 209, b - 6),
      passo(2, b, 98, "Nascondi dei difetti"), s("rect", { x: b + 18, y: 154, width: 208, height: 36, rx: 9, fill: C.petrolio }), mezzo(b + 122, 177, "«passerà entro domani»", { fill: "#fff" }), s("rect", { x: b + 18, y: 200, width: 208, height: 36, rx: 9, fill: C.tinta, stroke: C.petrolio, "stroke-width": 1.8, "stroke-dasharray": "5 4" }), mezzo(b + 122, 223, "«è già in programma»"), nota(b, 268, ["Non solo difetti evidenti:", "è nei nascosti che i criteri", "incompleti si scoprono."]),
      versoDestra(b + W + 6, 209, c - 6),
      passo(3, c, 98, "Una domanda per volta"), pillola(c + 18, 154, 98, "sì", true), pillola(c + 128, 154, 98, "no"), pillola(c + 18, 198, 208, "non posso stabilirlo"), nota(c, 268, ["Tre risposte possibili,", "nessun voto da 1 a 10."]),
      freccia("M710 326 V348 M703 341 L710 349 L717 341"),
      passo(4, c, S, "Conta i due errori"), conto(c + 18, S + 58, C.verde, true, "buone promosse"), conto(c + 18, S + 105, C.petrolio, false, "difettose passate"), nota(c, S + 170, ["Due conti separati, sui casi", "che hai giudicato tu."]),
      freccia("M582 467 H560 M567 460 L559 467 L567 474"),
      passo(5, b, S, "Leggi, a ogni giro"), scritta(b + 18, S + 70, "dieci bocciate", { "font-size": 13.5 }), quadri(b + 18, S + 78, 10, C.carta, C.campo), scritta(b + 18, S + 120, "dieci promosse", { "font-size": 13.5 }), quadri(b + 18, S + 128, 10, C.chiaro, C.verde), nota(b, S + 170, ["Il segnaposto lo ha trovato", "la lettura, non il conteggio."]),
      freccia("M302 467 H280 M287 460 L279 467 L287 474"),
      passo(6, a, S, "È cambiato qualcosa?"), pillola(a + 18, S + 62, 98, "il sistema"), pillola(a + 128, S + 62, 98, "il giudice"), s("rect", { x: a + 18, y: S + 108, width: 208, height: 36, rx: 9, fill: C.verde }), mezzo(a + 122, S + 131, "rifai la taratura", { fill: "#fff" }), nota(a, S + 170, ["Basta che cambi uno dei due:", "si riparte dal primo passo."]),
      freccia("M150 350 V328 M143 335 L150 327 L157 335"));
    const cella = (n, t, ...x) => h("div", null, h("b", { class: "m2k08-titolo" }, h("span", { class: "num" }, String(n)), t), x), p = t => h("p", null, t);
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Il giro della taratura, prima di usare un giudice IA")), h("div", { class: "specchio-griglia" },
      cella(1, "Prepara i casi", h("div", { class: "m2k08-segni", "aria-hidden": "true" }, Array.from({ length: 40 }, (_, i) => h("i", { class: i < 20 ? "t0" : "t1" }))), p("Venti buone e venti difettose, giudicate da te.")),
      cella(2, "Nascondi dei difetti", h("ul", { class: "chip" }, h("li", null, "«passerà entro domani»"), h("li", null, "«è già in programma»")), p("Metti anche difetti nascosti, come il secondo: è lì che i criteri incompleti si scoprono.")),
      cella(3, "Una domanda per volta", h("ul", { class: "chip" }, ["sì", "no", "non posso stabilirlo"].map(x => h("li", null, x)))),
      cella(4, "Conta i due errori", p("Delle buone, quante ne promuove. Delle difettose, quante ne lascia passare.")),
      cella(5, "Leggi, a ogni giro", p("Dieci bocciate e dieci promosse. Il segnaposto lo ha trovato la lettura, non il conteggio.")),
      cella(6, "È cambiato qualcosa?", p("Il sistema, o il giudice: rifai la taratura, dal primo passo."))));
    return F.tavola(svg, stretto, "Il giro della taratura");
  }

  /* il caso, dalla prima domanda di controllo della lezione e dalla sua risposta */
  const PASSI = [
    ["Un modello controlla 200 traduzioni: «sono fedeli all'originale?». Ne promuove 188. Nella taratura aveva promosso tutte le 30 fedeli, e 4 delle 10 con un errore. Quante traduzioni fedeli stimi?", [
      ["188, quelle che ha promosso", false, "Fra le promosse possono esserci traduzioni con un errore: nella taratura ne lasciava passare 4 su 10."],
      ["Circa 180", true, "Il suo voto è 94%. Se fossero tutte sbagliate ne promuoverebbe comunque 40 su cento: 94 meno 40 fa 54, diviso 60 fa 90%. Quelle con un errore sono circa 20, non 12."],
      ["Circa 113: tolgo il 40% dalle promosse", false, "Il 40% riguarda le traduzioni con un errore. Quelle fedeli, nella taratura, le aveva promosse tutte."]]],
    ["Hai scritto 180. Quanto ti fidi di quel numero?", [
      ["Del tutto: il conto è giusto", false, "Il conto torna, ma parte da un 40% misurato su dieci casi. La correzione toglie l'errore del giudice e porta dentro l'incertezza della taratura."],
      ["Per niente: riporto il 188 del giudice", false, "Il numero del giudice non va riportato da solo: 180 resta la stima migliore, e va detto quanto è incerta."],
      ["È la stima migliore, con un margine largo", true, "La forchetta di quel 40% va più o meno da 17 a 69. Con il 17% le fedeli sarebbero 93 su cento, con il 69% circa 81. Anche le 30 fedeli promosse tutte hanno la loro forchetta."]]],
    ["Vuoi una stima di cui fidarti di più. Che cosa fai?", [
      ["Raccolgo una trentina di traduzioni sbagliate in più, e leggo le quattro sfuggite", true, "Il 40% veniva da dieci casi. E se le quattro sfuggite hanno lo stesso difetto, per esempio una negazione persa, correggi la domanda del giudice."],
      ["Faccio rigiudicare le 200 allo stesso modello, per vedere se conferma", false, "Dare sempre lo stesso verdetto e dare quello giusto sono due qualità diverse. Una conferma non dice se il verdetto è giusto."],
      ["Aggiungo altri due modelli e tengo la maggioranza", false, "La maggioranza aiuta se i giudici sono bravi più o meno uguale, se ognuno ha ragione più spesso che torto e se non sbagliano insieme. Dei due nuovi non hai misurato niente, e i modelli si somigliano."]]]];

  M2.lezioni[8] = [TITOLO, MINUTI, () => {
    const v = vecchia().map(x => typeof x === "function" ? x() : x);
    return [v[0], F.rotta([["Guarda", "s31-f08-guarda"], ["Tara il giudice", "s31-f08-prova"], ["I suoi limiti", "s31-f08-limiti"], ["Porta via", "s31-f08-sintesi"], ["Mettiti alla prova", "s31-f08-verifica"]]),
      F.blocco("s31-f08-guarda", concettuale()),
      F.blocco("s31-f08-prova",
        F.scheda(1, "Fai tu il giudice", "Un giudice senza criterio applica il suo, e uno con un criterio incompleto lascia passare una parte dei difetti. Leggi una risposta dello sportello, decidi, e confronta il tuo verdetto con quelli delle tre domande.", [giudicaTu(), segnaposto()], v.slice(1, 8)),
        F.scheda(2, "«È d'accordo con me nel 90% dei casi»", "Non basta. Sposta il cursore e guarda quanto sembra d'accordo un giudice che non controlla niente.", accordo(), v.slice(8, 13)),
        F.scheda(3, "Correggi il voto", "Conosci i due errori del giudice: puoi togliere dal suo voto la parte dovuta a lui. Sposta i cursori, poi prova il giudice che distingue poco.", [v[16], indietro(v[16]), altrove()], [...v.slice(13, 16), ...v.slice(17, 22)])),
      F.blocco("s31-f08-limiti",
        F.scheda(4, "Le inclinazioni, e la giuria di tre", "I giudici hanno preferenze che non dichiarano, e metterne tre insieme non sempre aiuta. Tocca un controllo, poi componi la tua giuria.", [inclinazioni(), giuria()], v.slice(22, 29)),
        M2.aggiunte.preferito(5),
        F.scheda(6, "Dove conviene", "Otto controlli da affidare. Per ognuno decidi: conviene un giudice IA, basta una regola fissa, oppure un giudice IA conviene meno, o non conviene.", smista(), v.slice(29, 32))),
      F.blocco("s31-f08-sintesi", operativa()),
      F.blocco("s31-f08-verifica", F.scheda(7, "Mettiti alla prova: 188 traduzioni promosse", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "Il voto del giudice non va riportato da solo: si corregge con i suoi due errori, e si dice quanto è incerta la stima.")), v[33][0], v[33][1][1])];
  }];
}

"use strict"; /* Forma nuova della lezione «Dal testo ai numeri» (modulo 1, chiave 2).
   Il testo completo è quello di modello-a.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js (window.FORMA).
   I numeri d'ordine sono quelli del vocabolario di Qwen3; liste e posizioni sulla mappa sono d'esempio e dichiarate come tali nella pagina. */
{
  const F = window.FORMA, { s, C, scritta } = F, { B } = M1, [TITOLO, MINUTI, vecchia] = M1.lezioni[2];
  const CARATTERE = "'Google Sans Flex', 'Segoe UI', system-ui, sans-serif";
  const quale = (bottoni, k) => bottoni.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));
  const giu = (x, y1, y2, attr = {}) => s("path", { d: "M" + x + " " + y1 + " V" + y2 + " M" + (x - 5) + " " + (y2 - 5) + " L" + x + " " + y2 + " L" + (x + 5) + " " + (y2 - 5), fill: "none", stroke: C.campo, "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round", ...attr });

  /* infografica concettuale: la stessa frase in cinque forme, dall'alto in basso. Si tocca un pezzo e lo si segue in tutta la colonna */
  const PEZZI = [["Il", "12.050", ["0,2", "−0,7", "0,6"], "Una parola intera in un pezzo solo. Al suo posto il modello riceve il numero 12.050, e poi una lista di numeri."],
    ["g", "342", ["0,5", "0,3", "−0,9"], "È la prima lettera di «gatto»: il resto della parola sta nel pezzo accanto."],
    ["atto", "16.755", ["0,7", "0,4", "−0,2"], "Al modello arriva il numero 16.755, non le lettere a, t, t, o."],
    ["dorm", "29.109", ["−0,6", "0,8", "0,3"], "È la radice di «dorme». Nessuno gliel'ha insegnata: i pezzi si trovano contando quali compaiono insieme più spesso."],
    ["e", "68", ["−0,2", "0,9", "0,6"], "È la desinenza di «dorme», e qui fa un pezzo da sola."],
    [".", "13", ["0,4", "−0,3", "−0,5"], "Anche il punto è un token: ha il suo numero, la sua lista e il suo posto."]];
  function concettuale() {
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca un pezzo della frase"), " per seguirlo dall'alto in basso.");
    const colonne = [], stretti = [], X = i => 236 + i * 69, L = 60;
    const scegli = i => { colonne.forEach((g, k) => g.classList.toggle("acceso", k === i)); stretti.forEach(r => r.forEach((e, k) => e.classList.toggle("k02-scelto", k === i))); voce.replaceChildren(B("«" + PEZZI[i][0] + "», pezzo " + (i + 1) + " su 6. "), PEZZI[i][3]); };
    const fasce = [[96, 66, ["Scrivi", "una frase"], ["Per te sono 15 caratteri,", "spazi e punto compresi."]], [176, 66, ["Si divide", "in token"], ["6 token: «gatto» arriva", "in due pezzi."]], [256, 66, ["Ogni pezzo", "è un numero"], ["È un'etichetta: le lettere", "non si vedono più."]],
      [336, 104, ["Ogni numero", "è una lista:", "il vettore"], ["È come un punto su una", "carta: token che si usano", "in modo simile finiscono", "vicini."]], [454, 66, ["Ogni pezzo", "ha un posto"], ["Senza, la frase sarebbe", "un sacchetto di parole."]]];
    PEZZI.forEach(([t, n, lista], i) => { const x = X(i), m = x + L / 2, casella = (y, a, fill, stroke) => s("rect", { x, y, width: L, height: a, rx: 9, fill, stroke, "stroke-width": 1.5 }), testo = (y, r, attr) => scritta(m, y, r, { "font-size": 15, "font-weight": 700, "text-anchor": "middle", ...attr });
      const g = s("g", { class: "k02-colonna", tabindex: 0, role: "button", "aria-label": "Segui il pezzo «" + t + "»" }, s("rect", { x: x - 4, y: 104, width: L + 9, height: 410, fill: "transparent" }),
        giu(m, 153, 188), casella(192, 34, C.chiaro, C.verde), testo(214, t), giu(m, 230, 268), casella(272, 34, C.carta, C.petrolio), testo(294, n), giu(m, 310, 344),
        casella(348, 80, C.tinta, C.petrolio), testo(366, [...lista, "…"], { "font-size": 14, "font-weight": 400 }), giu(m, 432, 466), s("circle", { cx: m, cy: 487, r: 16, fill: C.petrolio }), testo(492, (i + 1) + "º", { fill: "#fff" }));
      g.addEventListener("click", () => scegli(i)); g.addEventListener("mouseenter", () => scegli(i)); g.addEventListener("focus", () => scegli(i)); colonne.push(g); });
    const svg = F.tela(860, 568, "La frase «Il gatto dorme.» diventa sei token, poi sei numeri d'ordine, poi sei liste di numeri, e ogni pezzo porta con sé il suo posto.",
      F.testata("Il viaggio di una frase", "Che cosa diventa «Il gatto dorme.»"),
      fasce.map(([y, a, t, r], i) => [F.scatola(28, y, 804, a), F.numero(56, y + a / 2, i + 1), scritta(84, y + a / 2 + 5 - (t.length - 1) * 10, t, { "font-size": 15.5, "font-weight": 700 }), scritta(660, y + a / 2 + 5 - (r.length - 1) * 8.5, r, { "font-size": 13, fill: C.due })]),
      s("rect", { x: 236, y: 109, width: 405, height: 40, rx: 12, fill: C.verde }), scritta(438, 135, "Il gatto dorme.", { "font-size": 19, "font-weight": 700, "text-anchor": "middle", fill: "#fff" }),
      colonne, scritta(28, 546, "I numeri d'ordine sono quelli del vocabolario di Qwen3. Le liste sono d'esempio: in un modello piccolo ognuna ha 2.048 numeri.", { "font-size": 13.5, fill: C.due }));
    const fila = (classe, f, nome = "span") => { const r = PEZZI.map((p, i) => h(nome, { class: classe, onclick: nome === "button" ? () => scegli(i) : null, "aria-label": nome === "button" ? "Segui il pezzo «" + p[0] + "»" : null }, f(p, i))); stretti.push(r); return h("div", { class: "k02-sei " + classe + "-riga" }, r); };
    const passo = (n, titolo, dentro, sotto) => h("div", { class: "info-passo" }, h("span", { class: "num" }, String(n)), h("b", null, titolo), dentro, h("p", { class: "piccolo" }, sotto)), freccia = () => h("div", { class: "freccia", "aria-hidden": "true" });
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Il viaggio di una frase"), h("b", null, "Che cosa diventa «Il gatto dorme.»")), h("div", { class: "info-flusso" },
      passo(1, "Scrivi una frase", h("p", { class: "fumetto" }, "Il gatto dorme."), "Per te sono 15 caratteri, spazi e punto compresi."), freccia(),
      passo(2, "Si divide in token", fila("k02-pezzo", p => p[0], "button"), "6 token: «gatto» arriva in due pezzi. Toccane uno."), freccia(),
      passo(3, "Ogni pezzo è un numero", fila("k02-numero", p => p[1]), "È un'etichetta: le lettere non si vedono più."), freccia(),
      passo(4, "Ogni numero è una lista: il vettore", fila("k02-lista", p => [...p[2], "…"].map(x => h("span", null, x))), "È come un punto su una carta: token che si usano in modo simile finiscono vicini."), freccia(),
      passo(5, "Ogni pezzo ha un posto", fila("k02-posto", (p, i) => (i + 1) + "º"), "Senza, la frase sarebbe un sacchetto di parole.")),
      h("p", { class: "piccolo k02-nota" }, "I numeri d'ordine sono quelli del vocabolario di Qwen3. Le liste sono d'esempio: in un modello piccolo ognuna ha 2.048 numeri."));
    return F.tavola(svg, stretto, "Il viaggio di una frase", voce);
  }

  /* scheda 1: la stessa frase in due lingue, un quadretto per token */
  const quadretti = () => h("figure", { class: "tavola-f" }, [["In italiano", 19, ""], ["In inglese", 13, "k02-en"], ["«Precipitevolissimevolmente»", 8, "k02-sola"]].map(([t, n, c]) =>
    h("div", { class: "k02-fila " + c }, h("span", null, t), h("b", null, n + " token"), h("div", { "aria-hidden": "true" }, Array.from({ length: n }, () => h("i"))))),
    h("figcaption", null, "Le prime due righe sono la stessa frase, «Il dipendente deve comunicare l'assenza entro l'inizio del turno», con il vocabolario di Qwen3. La terza è una parola sola."));

  /* scheda 2: lo stesso testo visto da chi legge e visto dal modello */
  const SGUARDI = [["Il gatto dorme.", ["Il", "g", "atto", "dorm", "e", "."], ["12.050", "342", "16.755", "29.109", "68", "13"], "t"], ["La capitale della Francia è", ["La", "capit", "ale", "della", "Franc", "ia", "è"], ["8.747", "60.410", "1.574", "15.230", "9.694", "685", "11.422"], "a"], ["2.450,75", ["2", ".", "4", "5", "0", ",", "7", "5"], ["17", "13", "19", "20", "15", "11", "22", "20"], null]];
  function dueSguardi() {
    let k = 0, suo = false; const vista = h("div", { class: "k02-vista", role: "img" }), nota = h("p", { class: "piccolo" }, "Sotto ogni numero c'è il pezzo che rappresenta, scritto per te. I numeri d'ordine sono quelli del vocabolario di Qwen3."), esito = h("p", { class: "esito", "aria-live": "polite" });
    const testi = SGUARDI.map(([t], i) => h("button", { onclick: () => { k = i; m(); } }, "«" + t + "»")), occhi = ["Come lo leggi tu", "Come arriva al modello"].map((t, i) => h("button", { onclick: () => { suo = i === 1; m(); } }, t));
    const m = () => { const [t, pezzi, numeri, cerca] = SGUARDI[k], lettere = [...t], n = lettere.filter(x => x === cerca).length; quale(testi, k); quale(occhi, suo ? 1 : 0); nota.hidden = !suo;
      vista.className = "k02-vista" + (suo ? " k02-suo" : "");
      vista.replaceChildren(...(suo ? pezzi.map((p, i) => h("span", null, h("b", null, numeri[i]), h("small", null, p))) : lettere.map(x => h("span", { class: x === cerca ? "k02-trovata" : "" }, x === " " ? "\u00a0" : x))));
      vista.setAttribute("aria-label", suo ? "Una fila di " + pezzi.length + " numeri: " + numeri.join(", ") + "." : "Il testo, lettera per lettera: " + t);
      esito.textContent = cerca
        ? "Quante «" + cerca + "» ci sono? " + (suo ? "Davanti ha " + pezzi.length + " numeri e nessuna lettera. Può averlo imparato dai testi, ma non lo vede." : "Le vedi: " + n + " su " + lettere.length + " caratteri.")
        : suo ? "È una fila di " + pezzi.length + " pezzi, uno per ogni cifra o segno: il calcolo va ricostruito." : "Lo leggi come un importo solo, scritto con " + lettere.length + " caratteri."; };
    m(); return h("div", { class: "banco" }, h("div", { class: "riga k02-prima" }, testi), h("div", { class: "riga" }, occhi), vista, esito, nota);
  }

  /* scheda 3: l'addestramento avvicina i token usati negli stessi contesti. Partenze e arrivi sono d'esempio, l'ordine finale dei vicini è quello della lezione */
  const PUNTI = [["« Roma»", [84, 62], [140, 118]], ["« roma»", [238, 186], [166, 102]], ["« Rome»", [112, 206], [170, 140]], ["罗马", [236, 40], [140, 70]], ["« Rom»", [196, 128], [100, 158]], ["« Roman»", [26, 172], [200, 72]]];
  const ALTRI = [[[86, 88], [30, 40]], [[150, 60], [58, 200]], [[40, 110], [292, 48]], [[210, 208], [294, 192]], [[120, 150], [236, 206]], [[290, 96], [20, 132]], [[176, 24], [288, 122]], [[70, 140], [62, 24]]];
  function mappa() {
    const c = F.cursore("s30-f02-addestra", "Addestramento", 0, 100, 0), cerchi = PUNTI.map((_, i) => s("circle", { r: i ? 6 : 9, fill: i ? C.petrolio : C.verde })), nomi = PUNTI.map(([t], i) => scritta(0, 0, t, { "font-size": 13.5, "font-weight": i ? 400 : 700, "text-anchor": i ? "start" : "end" })), grigi = ALTRI.map(() => s("circle", { r: 5, fill: C.spenta })), filo = s("line", { stroke: C.verde, "stroke-width": 2, "stroke-dasharray": "4 4" });
    const svg = s("svg", { viewBox: "0 0 320 230", width: 320, height: 230, role: "img", "font-family": CARATTERE, class: "tavola piccola" }, s("rect", { x: 1, y: 1, width: 318, height: 228, rx: 12, fill: C.carta, stroke: C.bordo, "stroke-width": 1.5 }), grigi, filo, cerchi, nomi), esito = h("p", { class: "esito", "aria-live": "polite" }), ordine = h("ol", { class: "chip k02-vicini" });
    const m = () => { const q = c.i.value / 100, dove = ([a, b]) => [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q], p = PUNTI.map(([, ...x]) => dove(x)), a = ALTRI.map(dove), quanto = x => Math.hypot(x[0] - p[0][0], x[1] - p[0][1]);
      c.o.textContent = q === 0 ? "all'inizio" : q === 1 ? "finito" : "in corso";
      p.forEach(([x, y], i) => { cerchi[i].setAttribute("cx", x); cerchi[i].setAttribute("cy", y); nomi[i].firstChild.setAttribute("x", i ? x + 10 : x - 13); nomi[i].setAttribute("y", y + 5); }); a.forEach(([x, y], i) => { grigi[i].setAttribute("cx", x); grigi[i].setAttribute("cy", y); });
      const fila = [...p.slice(1).map((x, i) => [PUNTI[i + 1][0], quanto(x), x]), ...a.map(x => ["un altro token", quanto(x), x])].sort((x, y) => x[1] - y[1]), primo = fila[0];
      for (const [k, v] of Object.entries({ x1: p[0][0], y1: p[0][1], x2: primo[2][0], y2: primo[2][1] })) filo.setAttribute(k, v);
      ordine.replaceChildren(...fila.slice(0, 5).map(x => h("li", null, x[0])));
      svg.setAttribute("aria-label", "Mappa d'esempio. I cinque token più vicini a « Roma», dal più vicino: " + fila.slice(0, 5).map(x => x[0]).join(", ") + ".");
      esito.textContent = q === 0 ? "All'inizio i numeri sono casuali, e la vicinanza non vuol dire niente." : q === 1 ? "Nessuno gli ha detto che sono parenti di « Roma»: si usano negli stessi contesti, e si sono avvicinati." : "A ogni correzione le parole usate negli stessi contesti si avvicinano."; };
    c.i.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole" }, c.nodo), h("div", { class: "k02-mappa" }, svg, h("div", null, h("p", { class: "piccolo" }, "I cinque più vicini a « Roma», in ordine"), ordine, esito)), h("p", { class: "piccolo" }, "Le posizioni sono d'esempio, su due dimensioni sole; i punti grigi sono altri token. L'ordine finale dei vicini è quello trovato in un modello aperto; 罗马 è Roma in cinese."));
  }

  /* scheda 4: con le stesse parole, a distinguere due frasi è il posto */
  const GEMELLE = ["Il responsabile ha autorizzato il dipendente", "Il dipendente ha autorizzato il responsabile"].map(x => x.split(" "));
  function sacchetto() {
    const posto = h("input", { type: "checkbox", id: "s30-f02-posto" }), due = h("div", { class: "k02-due" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const m = () => { const si = posto.checked, diversi = GEMELLE[0].filter((w, i) => w !== GEMELLE[1][i]).length;
      due.replaceChildren(...GEMELLE.map((f, k) => h("div", null, h("p", { class: "piccolo" }, "«" + f.join(" ") + "»"), h("ul", { class: "chip" }, (si ? f : [...f].sort((a, b) => a.localeCompare(b, "it"))).map((w, i) => h("li", { class: si && w !== GEMELLE[1 - k][i] ? "k02-diverso" : "" }, si ? h("small", null, (i + 1) + "º ") : null, w))))));
      esito.textContent = si ? "Cambiano " + diversi + " posti su " + GEMELLE[0].length + ", e basta a sapere chi ha autorizzato chi." : "I due sacchetti sono uguali: chi ha autorizzato chi non si sa più."; };
    posto.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("label", { class: "spunta k02-prima", for: posto.id }, posto, "Aggiungi il posto di ogni parola"), due, esito);
  }

  /* scheda 5: il caso dei mille caratteri, un tentativo alla volta */
  const LIMITE = 1000, TENTATIVI = [["Prima risposta", 1140, "La piattaforma taglia i 140 caratteri in più."], ["Dopo «accorcia»", 870, "Ora ne mancano 130. Il modello produce token, e mentre scrive non ha un contatore."], ["Se può usare uno strumento", 1000, "Gli chiedi di contare con uno strumento e di correggere finché il numero torna. Se non può, chiedi tre versioni di lunghezza diversa e conti tu con un programma di scrittura."]];
  function mille() {
    const riga = h("div", { class: "k02-limite", role: "img" }, h("i"), h("u")), numeri = h("p", { class: "conta" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const bott = TENTATIVI.map(([t], i) => h("button", { onclick: () => mostra(i) }, t));
    const mostra = k => { const [, n, detto] = TENTATIVI[k]; quale(bott, k); riga.firstChild.style.width = 100 * n / 1250 + "%"; riga.classList.toggle("k02-oltre", n > LIMITE); riga.setAttribute("aria-label", F.mila(n) + " caratteri, con il limite a " + F.mila(LIMITE) + ".");
      numeri.replaceChildren(B(F.mila(n)), " caratteri su " + F.mila(LIMITE) + " richiesti"); esito.textContent = detto; };
    mostra(0); return h("div", { class: "banco" }, h("div", { class: "riga k02-prima" }, bott), riga, h("p", { class: "piccolo k02-segno" }, "la linea è il limite"), numeri, esito, h("p", { class: "piccolo" }, "L'esempio è costruito."));
  }

  /* infografica operativa: il conto dei token, e tre lavori da trattare con cautela */
  function operativa() {
    const conto = (x, w, n, t, forte) => [s("rect", { x, y: 146, width: w, height: 72, rx: 14, fill: forte ? C.verde : C.chiaro }), scritta(x + w / 2, 180, n, { "font-size": 25, "font-weight": 700, "text-anchor": "middle", fill: forte ? "#fff" : C.testo }), scritta(x + w / 2, 204, t, { "font-size": 13.5, "text-anchor": "middle", fill: forte ? "#fff" : C.due })], segno = (x, t) => scritta(x, 191, t, { "font-size": 25, "font-weight": 700, "text-anchor": "middle", fill: C.verde });
    const carta = (i, titolo, righe) => { const x = 28 + i * 272; return [F.scatola(x, 256, 260, 272), F.numero(x + 29, 286, i + 2), scritta(x + 54, 292, titolo, { "font-size": 15.5, "font-weight": 700 }), s("rect", { x: x + 14, y: 314, width: 232, height: 112, rx: 10, fill: C.tenue }), scritta(x + 16, 450, righe, { "font-size": 13.5, fill: C.due }, 1.45)]; };
    const pillola = (x, y, w, t, fill, testo = C.testo) => [s("rect", { x, y, width: w, height: 30, rx: 9, fill, stroke: C.bordo, "stroke-width": 1.5 }), scritta(x + w / 2, y + 20, t, { "font-size": 13.5, "font-weight": 700, "text-anchor": "middle", fill: testo })];
    const quasi = (y, n) => [s("rect", { x: 592, y, width: 192, height: 34, rx: 9, fill: C.carta, stroke: C.bordo, "stroke-width": 1.5 }), scritta(608, y + 22, "entro", { "font-size": 15 }), s("rect", { x: 652, y: y + 5, width: 34, height: 24, rx: 6, fill: C.petrolio }), scritta(669, y + 22, n, { "font-size": 15, "font-weight": 700, fill: "#fff", "text-anchor": "middle" }), scritta(696, y + 22, "giorni", { "font-size": 15 })];
    const svg = F.tela(860, 552, "Quattro abitudini: stimare i token con un token e mezzo per parola; affidare i conti a uno strumento; spiegare le sigle la prima volta; non fidarsi della somiglianza fra due testi quasi uguali.",
      F.testata("Da portare via", "Quanto testo entra, e tre lavori da non dare per scontati"),
      F.scatola(28, 96, 804, 144), F.numero(57, 122, 1), scritta(82, 128, "Quanto testo entra? Conta un token e mezzo per parola", { "font-size": 16, "font-weight": 700 }),
      conto(52, 150, "300", "parole a pagina"), segno(222, "×"), conto(242, 130, "100", "pagine"), segno(392, "×"), conto(412, 160, "1,5", "token per parola"), segno(592, "="), conto(612, 196, "45.000", "token, circa", true),
      carta(0, "Conteggi, limiti, somme", ["Affidali a uno strumento.", "Chiedi in modo esplicito", "di usarlo."]), pillola(54, 321, 92, "conteggi", C.carta), pillola(54, 355, 92, "limiti", C.carta), pillola(54, 389, 92, "somme", C.carta), F.versoDestra(154, 370, 176), s("rect", { x: 184, y: 339, width: 82, height: 62, rx: 12, fill: C.verde }), scritta(225, 366, ["uno", "strumento"], { "font-size": 13.5, "font-weight": 700, "text-anchor": "middle", fill: "#fff" }),
      carta(1, "Sigle, nomi, dialetto", ["Spiegali la prima volta che", "li usi: il significato deve", "venire dal contesto."]), [0, 1, 2, 3, 4].map(i => s("rect", { x: 350 + i * 33, y: 328 + (i % 2) * 5, width: 26, height: 22, rx: 6, fill: C.celeste, transform: "rotate(" + (i % 2 ? 7 : -6) + " " + (363 + i * 33) + " 340)" })), giu(430, 360, 382, { stroke: C.verde, "stroke-width": 3 }), pillola(336, 388, 188, "sigla: che cosa vuol dire", C.chiaro),
      carta(2, "Due testi quasi uguali", ["Cambiano per un numero o un", "«non», e per il modello sono", "vicini: non fidarti della", "somiglianza."]), quasi(328, "20"), quasi(376, "30"));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Quanto testo entra, e tre lavori da non dare per scontati")), h("div", { class: "specchio-griglia" },
      h("div", null, h("b", null, "Quanto testo entra? Conta un token e mezzo per parola"), h("div", { class: "k02-conto" }, [["300", "parole a pagina"], ["× 100", "pagine"], ["× 1,5", "token per parola"], ["= 45.000", "token, circa"]].map(([n, t]) => h("p", null, B(n), h("span", null, t))))),
      h("div", null, h("b", null, "Conteggi, limiti, somme"), h("p", null, "Affidali a uno strumento. Chiedi in modo esplicito di usarlo.")),
      h("div", null, h("b", null, "Sigle, nomi, dialetto"), h("p", null, "Spiegali la prima volta che li usi: il significato deve venire dal contesto.")),
      h("div", null, h("b", null, "Due testi quasi uguali"), h("ul", { class: "chip" }, h("li", null, "entro 20 giorni"), h("li", null, "entro 30 giorni")), h("p", null, "Cambiano per un numero o un «non», e per il modello sono vicini: non fidarti della somiglianza."))));
    return F.tavola(svg, stretto, "Quanto testo entra");
  }

  /* il caso: dalla seconda domanda di controllo e dalla sua risposta completa */
  const PASSI = [
    ["Un collega propone di far controllare a un modello che 400 codici articolo abbiano tutti dodici caratteri. Che cosa gli dici?", [
      ["Va bene, se nella richiesta gli raccomanda di essere preciso", false, "Il modello vede ogni codice come una fila di pezzi di lunghezza variabile. La raccomandazione non gli fa vedere i caratteri: indovinerebbe, con un tono sicuro."],
      ["Va bene, se gli dà pochi codici alla volta", false, "Anche uno alla volta, ogni codice resta una fila di pezzi di lunghezza variabile. I caratteri non li conta comunque."],
      ["È il compito sbagliato per quel mezzo", true, "Il modello vede pezzi e non conta i caratteri: indovinerebbe, con un tono sicuro. Il controllo va affidato a un altro mezzo."]]],
    ["Il collega ti chiede con che cosa farlo, allora. Che cosa gli proponi?", [
      ["Un foglio di calcolo", true, "Conta i caratteri dei 400 codici senza sbagliare, in un secondo."],
      ["Il modello, e poi un controllo a campione delle sue risposte", false, "I suoi errori sarebbero sparsi e difficili da trovare: un campione può non incontrarli."],
      ["Un secondo modello, che ricontrolla il primo", false, "Anche il secondo riceve pezzi e non caratteri: parte svantaggiato quanto il primo."]]],
    ["Il collega vorrebbe usare lo stesso il modello. Dove può essere utile?", [
      ["Per completare i codici troppo corti", false, "Dovrebbe prima sapere quali sono corti, e di quanto: è il conto che non sa fare."],
      ["Per scrivere la formula che controlla, da provare su codici di cui si conosce già l'esito", true, "È un passo prima del controllo: scrive la formula, o un piccolo programma, e spiega che cosa fa. La prova su codici già noti dice se funziona."],
      ["Per scrivere la formula che controlla, da usare subito su tutti i 400", false, "La formula è il lavoro giusto, manca la prova: prima si usa su codici di cui si conosce già l'esito."]]]];
  const CHIUSURA = "Il conto lo fa uno strumento; il modello può scrivere la formula, che si prova su codici già noti.";
  /* la frase di chiusura di casoAPassi parla di ipotesi e prove, cioè del caso della lezione 1: qui se ne mette una su questo caso */
  const caso = () => { const c = F.casoAPassi(PASSI); c.addEventListener("click", () => { const p = c.querySelector(".quesito") ? null : c.querySelector(".bene"); if (p) p.lastChild.data = p.lastChild.data.replace(/Il metodo è sempre lo stesso.*$/, CHIUSURA); }); return c; };

  M1.lezioni[2] = [TITOLO, MINUTI, () => { const v = vecchia(); return [v[0],
    F.rotta([["Guarda", "s30-f02-guarda"], ["Prova", "s30-f02-prova"], ["Il caso", "s30-f02-caso"], ["Porta via", "s30-f02-sintesi"], ["Mettiti alla prova", "s30-f02-verifica"]]),
    F.blocco("s30-f02-guarda", concettuale()),
    F.blocco("s30-f02-prova",
      F.scheda(1, "Fondi le coppie più frequenti", "Il testo di partenza è «parlo parlato cantato parlato lavorato canto parlo». Muovi il cursore: a ogni passo la coppia più frequente diventa un pezzo solo.", [v[4], quadretti()], [v[1], v[2], v[3], v[5], v[6], v[7], v[8]]),
      F.scheda(2, "Due modi di vedere un testo", "Tu vedi lettere, al modello arrivano numeri d'ordine. Scegli un testo e cambia sguardo.", dueSguardi(), [v[9], v[10]]),
      F.scheda(3, "Avvicina le parole", "Ogni token diventa un punto, e la sua posizione viene dai testi letti. Sposta il cursore e segui « Roma».", mappa(), [v[11], v[12], v[13], v[14]]),
      F.scheda(4, "Rimetti le parole in ordine", "Due frasi con le stesse parole dicono cose opposte. Aggiungi il posto e guarda che cosa cambia.", [sacchetto(), h("p", { class: "guida" }, "Nel modello in miniatura il posto sta in «inizio»: cambia frase e guarda «sedie». In «nome» c'è 1 per i sostantivi, in «numero» 1 per il plurale e −1 per il singolare."), v[23]], [v[15], v[16], v[17], v[18], v[19], v[20], v[21], v[22], v[24], v[25], v[26]])),
    F.blocco("s30-f02-caso", F.scheda(5, "Il caso: mille caratteri, spazi inclusi", "Un ufficio stampa chiede un testo di 1.000 caratteri per una piattaforma che taglia il resto. Segui i due tentativi e il rimedio.", mille(), [v[27]])),
    F.blocco("s30-f02-sintesi", operativa()),
    F.blocco("s30-f02-verifica", F.scheda(6, "Mettiti alla prova: 400 codici da controllare", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", caso()), v[29][0], v[29][1][0])]; }];
}

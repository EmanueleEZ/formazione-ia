"use strict";
/* Modulo 2, forma nuova della lezione «Quale delle due è migliore» (chiave 6).
   Il testo completo è quello di valutare-c.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js (window.FORMA).
   I confronti dello sportello si calcolano da dati/segnalazioni.json, i conti della moneta con M2.fortuna; i casi necessari si leggono dalla tabella della lezione. Gli altri numeri sono scritti nella lezione. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { B } = M1, { s, C, scritta, numero, scatola, versoDestra } = F, [TITOLO, MINUTI, vecchia] = M2.lezioni[6];
  const dito = (nodi, fare) => nodi.forEach((g, i) => { ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => fare(i))); g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fare(i); } }); });
  const centro = (x, y, r, a, passo) => scritta(x, y, r, { "text-anchor": "middle", ...a }, passo), bianco = { fill: "#fff" };
  const quadri = parti => h("div", { class: "m2k06-quadri" }, parti.flatMap(([n, c]) => Array.from({ length: n }, () => h("i", { class: c })))), premuto = (bott, k) => bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));
  const volte = p => { const [n, su] = p < .01 ? [Math.round(p * 1000), "mille"] : [Math.round(p * 100), "cento"]; return p < .001 ? "meno di una volta su mille" : "circa " + n + (n === 1 ? " volta su " : " volte su ") + su; };
  /* la prima versione contro un'altra, sui 110 casi difficili: i quattro gruppi */
  const difficili = () => M2.dati.casi.filter(c => c.t[0] === "d"), prima = c => c.v1[0], rifatta = c => c.v1[4], subito = c => c.w[5], poche = c => c.w[6], criterio = c => c.v2;
  const gruppi = altra => { const d = difficili(), g = c => M2.giusto(c, prima(c)), k = c => M2.giusto(c, altra(c)), n = f => d.filter(f).length; return { tutti: d.length, si: n(c => g(c) && k(c)), no: n(c => !g(c) && !k(c)), persi: n(c => g(c) && !k(c)), presi: n(c => !g(c) && k(c)) }; };
  const VERSIONI = () => [["La stessa versione, rifatta", gruppi(rifatta)], ["Con «le squadre sono poche»", gruppi(poche)], ["Con il criterio scritto", gruppi(criterio)]];

  /* infografica concettuale: 110 casi in quattro gruppi; solo i due gruppi discordi passano a destra, contro una moneta */
  function concettuale() {
    const V = VERSIONI(), g = V[0][1], voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca uno dei quattro gruppi"), " per sapere se serve a scegliere.");
    const GRUPPI = [["Giusti due volte", g.si, C.spenta, "Giusti prima e giusti ora: " + g.si + " casi su " + g.tutti + ". Non distinguono le versioni, per numerosi che siano."],
      ["Peggiorati", g.persi, C.petrolio, "Prima giusti, ora sbagliati: " + g.persi + " casi su " + g.tutti + ". Sono discordi, quindi contano, e si leggono uno per uno prima di sostituire una versione."],
      ["Migliorati", g.presi, C.verde, "Prima sbagliati, ora giusti: " + g.presi + " casi su " + g.tutti + ". Sono discordi, quindi contano. Qui non era cambiato niente: " + g.presi + " contro " + g.persi + " è un esempio del rumore di questa prova."],
      ["Sbagliati due volte", g.no, C.campo, "Sbagliati prima e sbagliati ora: " + g.no + " casi su " + g.tutti + ". Un caso difficile lo è per tutte e due, e non dice quale sia migliore."]];
    const posti = [[110, 186, 190, 16], [308, 186, 130, 10], [110, 304, 190, 16], [308, 304, 130, 10]], etichette = ["giusti due volte", "peggiorati", "migliorati", ["sbagliati", "due volte"]];
    const celle = GRUPPI.map(([t, n, colore], i) => { const [x, y, w, fila] = posti[i], forte = i === 1 || i === 2; return s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": t + ", " + n + " casi" }, scatola(x, y, w, 110, forte ? { stroke: colore, "stroke-width": 2 } : {}),
      scritta(x + 14, y + 34, String(n), { "font-size": 24, "font-weight": 700 }), scritta(x + (n > 9 ? 48 : 34), y + (i === 3 ? 25 : 33), etichette[i], { "font-size": 13.5, "font-weight": forte ? 700 : 400, fill: forte ? C.testo : C.due }, 1.2),
      Array.from({ length: n }, (_, k) => s("rect", { x: x + 14 + (k % fila) * 10.3, y: y + 50 + Math.floor(k / fila) * 10.3, width: 8.3, height: 8.3, rx: 2, fill: colore }))); });
    const ZERO = 524, U = 6, righe = V.map(([t, { persi, presi }], i) => { const y = 190 + i * 76; return [scritta(476, y, t, { "font-size": 15, "font-weight": 700 }),
      persi ? s("rect", { x: ZERO - persi * U, y: y + 10, width: persi * U, height: 22, fill: C.petrolio }) : null, s("rect", { x: ZERO, y: y + 10, width: presi * U, height: 22, fill: C.verde }), s("line", { x1: ZERO, y1: y + 6, x2: ZERO, y2: y + 36, stroke: C.testo, "stroke-width": 2 }),
      s("text", { x: ZERO - persi * U - 7, y: y + 27, "text-anchor": "end", "font-size": 15.5, "font-weight": 700, fill: C.petrolio }, String(persi)), scritta(ZERO + presi * U + 8, y + 27, String(presi), { "font-size": 15.5, "font-weight": 700, fill: C.verde }),
      scritta(476, y + 50, volte(M2.fortuna(persi, presi)), { "font-size": 13.5, fill: C.due })]; });
    const IDEE = [["Gli stessi casi", ["Un caso difficile lo è per tutte", "e due le versioni."]], ["Il totale non basta", [(g.si + g.persi) + " giusti, poi " + (g.si + g.presi) + ": tre punti in più,", "e non era cambiato niente."]], ["Poi si leggono i peggiorati", ["Un caso grave può fermare", "anche la versione che vince."]]];
    const svg = F.tela(860, 578, "I " + g.tutti + " casi difficili, con la prima versione e con la stessa rifatta: " + g.si + " giusti due volte, " + g.no + " sbagliati due volte, " + g.persi + " peggiorati e " + g.presi + " migliorati. Contano solo gli ultimi due gruppi, da confrontare con una moneta: " + V.map(([t, x]) => t + ", " + x.persi + " contro " + x.presi).join("; ") + ".",
      F.testata("Due versioni, gli stessi casi", "Per scegliere contano solo i casi che cambiano"),
      numero(43, 116, 1), scritta(66, 122, "Dividi i casi in quattro gruppi", { "font-size": 17, "font-weight": 700 }), scritta(28, 150, "La prima versione, e la stessa rifatta. Un quadretto, un caso.", { "font-size": 13.5, fill: C.due }),
      scritta(112, 177, "ora giusti", { "font-size": 13.5, fill: C.due }), scritta(310, 177, "ora sbagliati", { "font-size": 13.5, fill: C.due }), scritta(28, 236, ["prima", "giusti"], { "font-size": 13.5, fill: C.due }), scritta(28, 354, ["prima", "sbagliati"], { "font-size": 13.5, fill: C.due }), celle,
      versoDestra(444, 213, 468), numero(491, 116, 2), scritta(514, 122, "Pesa i discordi con una moneta", { "font-size": 17, "font-weight": 700 }), scritta(476, 150, "Con versioni uguali, un distacco così o più grande uscirebbe:", { "font-size": 13, fill: C.due }), righe,
      s("rect", { x: 476, y: 411, width: 12, height: 12, rx: 3, fill: C.petrolio }), scritta(494, 422, "peggiorati", { "font-size": 13.5 }), s("rect", { x: 584, y: 411, width: 12, height: 12, rx: 3, fill: C.verde }), scritta(602, 422, "migliorati", { "font-size": 13.5 }),
      IDEE.map(([t, r], i) => { const x = 28 + i * 272; return [scatola(x, 442, 260, 110, { stroke: "none" }), s("rect", { x, y: 442, width: 260, height: 5, fill: C.verde }), scritta(x + 14, 474, t, { "font-size": 15.5, "font-weight": 700 }), scritta(x + 14, 502, r, { "font-size": 14, fill: C.due }, 1.45)]; }));
    const caselle = GRUPPI.map(([, n], i) => h("div", { class: "m2k06-cella g" + i, role: "button", tabindex: 0 }, h("p", null, B(String(n)), " " + [].concat(etichette[i]).join(" ")), quadri([[n, ""]])));
    const tiro = ({ persi, presi }) => h("div", { class: "m2k06-tiro" }, h("span", null, String(persi), h("i", { class: "p", style: "width:" + persi * 9 + "%" })), h("span", null, h("i", { style: "width:" + presi * 2.9 + "%" }), String(presi)));
    const scegli = i => { celle.forEach((x, k) => x.classList.toggle("acceso", k === i)); caselle.forEach((x, k) => x.classList.toggle("scelta", k === i)); voce.replaceChildren(B(GRUPPI[i][0] + ". "), GRUPPI[i][3]); };
    dito(celle, scegli); dito(caselle, scegli);
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Due versioni, gli stessi casi"), h("b", null, "Per scegliere contano solo i casi che cambiano")), h("div", { class: "info-flusso" },
      h("div", { class: "info-passo" }, h("span", { class: "num" }, "1"), h("b", null, "Dividi i casi in quattro gruppi"), h("p", { class: "piccolo" }, "La prima versione, e la stessa rifatta. Un quadretto, un caso. Tocca un gruppo."), h("div", { class: "m2k06-celle" }, caselle)), h("div", { class: "freccia", "aria-hidden": "true" }),
      h("div", { class: "info-passo" }, h("span", { class: "num" }, "2"), h("b", null, "Pesa i discordi con una moneta"), h("p", { class: "piccolo" }, "A sinistra i peggiorati, a destra i migliorati. Con versioni uguali, un distacco così o più grande uscirebbe:"),
        V.map(([t, x]) => h("div", { class: "m2k06-riga" }, h("p", null, B(t)), tiro(x), h("p", { class: "piccolo" }, volte(M2.fortuna(x.persi, x.presi))))))),
      h("div", { class: "info-idee" }, IDEE.map(([t, r]) => h("div", null, h("b", null, t), h("span", null, r.join(" "))))));
    return F.tavola(svg, stretto, "Per scegliere contano i casi che cambiano", voce);
  }

  /* scheda 1: gli stessi 50 casi o 50 e 50, pescati dai 110 difficili */
  function sorteggio() {
    const N = 50, storia = [], segno = x => (x > 0 ? "+" : x < 0 ? "−" : "") + Math.abs(x), corpo = h("div", { "aria-live": "polite" }), punti = (a, b) => (b - a) * 100 / N;
    const giro = () => { const l = M2.pesca(difficili(), 2 * N), uno = l.slice(0, N), due = l.slice(N), q = (casi, f) => casi.filter(c => M2.giusto(c, f(c))).length; storia.push({ a: q(uno, prima), diversi: q(due, subito), stessi: q(uno, subito) }); };
    const grafico = (titolo, chiave) => { const v = storia.map(x => punti(x.a, x[chiave])), conta = new Map(); v.forEach(x => conta.set(x, (conta.get(x) || 0) + 1)); const max = Math.max(...conta.values()), min = Math.min(...v), alto = Math.max(...v), asse = h("u"); asse.style.left = "50%";
      return h("div", { class: "m2k06-isto" }, h("p", null, B(titolo), min < alto ? " Distacco fra " + segno(min) + " e " + segno(alto) + " punti." : " Distacco: " + segno(v[0]) + (Math.abs(v[0]) === 1 ? " punto." : " punti.")),
        h("div", { class: "isto", role: "img", "aria-label": titolo + " Distacchi fra " + segno(min) + " e " + segno(alto) + " punti." }, [...conta].map(([x, n]) => { const i = h("i", { class: chiave }); i.style.left = Math.min(99, Math.max(1, (x + 40) / .8)) + "%"; i.style.width = "2%"; i.style.height = 100 * n / max + "%"; return i; }), asse)); };
    const estremi = chiave => { const v = storia.map(x => punti(x.a, x[chiave])); return [Math.min(...v), Math.max(...v)]; }, fra = ([a, b]) => a === b ? segno(a) + " punti" : "fra " + segno(a) + " e " + segno(b) + " punti";
    const mostra = () => { const u = storia.at(-1), tot = gruppi(subito), D = estremi("diversi"), T = estremi("stessi"); corpo.replaceChildren(grafico("Casi diversi.", "diversi"), grafico("Gli stessi casi.", "stessi"), h("div", { class: "asse", "aria-hidden": "true" }, h("span", null, "−40 punti"), h("span", null, "pari"), h("span", null, "+40 punti")),
      h("p", { class: "esito" }, storia.length > 1 ? storia.length + " giri" + (T[1] - T[0] < D[1] - D[0] ? ": sugli stessi casi i distacchi restano più vicini fra loro." : ". Su casi diversi, " + fra(D) + "; sugli stessi, " + fra(T) + ".") : "Prima versione: " + u.a + " su " + N + ". L'altra: " + u.diversi + " su " + N + " su casi diversi, " + u.stessi + " su " + N + " sugli stessi."),
      h("p", { class: "piccolo" }, "Le due versioni sono la prima e «va gestita subito o può aspettare?». I casi si pescano a sorte dai " + tot.tutti + " difficili: su tutti, la seconda ne indovina " + (tot.presi - tot.persi) + " in più.")); };
    const vai = n => { if (n > 1 || storia.length > 1) storia.length = 0; for (let i = 0; i < n; i++) giro(); mostra(); }; vai(1);
    return h("div", { class: "banco" }, h("div", { class: "riga" }, h("button", { class: "primo", onclick: () => vai(1) }, "Prova una volta"), h("button", { onclick: () => vai(200) }, "Prova duecento volte")), corpo);
  }

  /* scheda 2: dieci casi discordi e una moneta */
  function moneta() {
    const N = 10, c = F.cursore("s31-f06-moneta", "Migliorati, sui dieci casi discordi", 0, N, 6), dieci = h("div", { class: "m2k06-dieci", role: "img" }), isto = h("div", { class: "m2k06-colonne", role: "img" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const modi = k => { let r = 1; for (let i = 0; i < k; i++) r = r * (N - i) / (i + 1); return r; };
    let ordine = Array.from({ length: N }, (_, i) => i);
    const m = () => { const k = Number(c.i.value), d = Math.abs(2 * k - N); c.o.textContent = k + " su " + N;
      dieci.replaceChildren(...Array.from({ length: N }, (_, i) => h("i", { class: ordine[i] < k ? "su" : "giu" }))); dieci.setAttribute("aria-label", k + " migliorati e " + (N - k) + " peggiorati.");
      isto.replaceChildren(...Array.from({ length: N + 1 }, (_, i) => h("span", { class: Math.abs(2 * i - N) >= d ? "dentro-coda" : "" }, h("i", { style: "height:" + (100 * modi(i) / modi(5)).toFixed(1) + "px" }), h("small", null, String(i)))));
      isto.setAttribute("aria-label", "Quanto spesso una moneta dà ogni risultato, da 0 a 10 migliorati: in evidenza i distacchi grandi almeno quanto il tuo.");
      esito.replaceChildren(N - k + " contro " + k + ": ", ...(d ? ["una moneta fa un distacco così o più grande ", h("b", null, volte(M2.fortuna(k, N - k))), "."] : ["nessun distacco."])); };
    c.i.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole" }, c.nodo), dieci, h("p", { class: "chiave" }, h("span", null, h("i", { class: "q m2k06-su" }), "migliorato"), h("span", null, h("i", { class: "q m2k06-giu" }), "peggiorato")), isto, h("p", { class: "piccolo" }, "Quanto spesso una moneta darebbe ogni risultato, da 0 a 10 migliorati. In evidenza i distacchi grandi almeno quanto il tuo, da una parte e dall'altra."), esito,
      h("div", { class: "riga" }, h("button", { onclick: () => { const lanci = Array.from({ length: N }, () => Math.random() < .5); const su = lanci.filter(Boolean).length; let a = 0, b = su; ordine = lanci.map(x => x ? a++ : b++); c.i.value = su; m(); } }, "Lancia la moneta dieci volte")), h("p", { class: "piccolo" }, "I dieci casi sono un esempio."));
  }

  /* scheda 3: 400 verdetti, guardati come totale o caso per caso */
  function totale() {
    const N = 400, SU = 42, GIU = 39, classe = Array(N).fill(""); let x = 7;
    for (const [n, c] of [[SU, "su"], [GIU, "giu"]]) for (let i = 0; i < n;) { x = (x * 1103 + 12345) % 65521; if (!classe[x % N]) { classe[x % N] = c; i++; } }
    const griglia = h("div", { class: "m2k06-quattrocento", role: "img" }, classe.map(c => h("i", { class: c }))), numeri = h("div", { class: "numeri", "aria-live": "polite" }), dato = (n, t) => h("div", null, h("b", null, n), h("span", null, t));
    const chiave = h("p", { class: "chiave" }, h("span", null, h("i", { class: "q m2k06-su" }), "migliorato"), h("span", null, h("i", { class: "q m2k06-giu" }), "peggiorato"), h("span", null, h("i", { class: "q m2k06-pari" }), "verdetto uguale"));
    const VISTE = [["Il totale", () => [dato("+" + (SU - GIU) + " su " + N, "il miglioramento del giudice corretto")]], ["Caso per caso", () => [dato(String(SU), "migliorati"), dato(String(GIU), "peggiorati"), dato(SU + GIU + " su " + N, "verdetti cambiati")]]];
    const mostra = k => { premuto(bott, k); griglia.classList.toggle("svelata", k === 1); chiave.hidden = k === 0; griglia.setAttribute("aria-label", k ? SU + " casi migliorati e " + GIU + " peggiorati su " + N + "." : N + " casi: dal totale non si vede quali sono cambiati."); numeri.replaceChildren(...VISTE[k][1]()); };
    const bott = VISTE.map(([t], i) => h("button", { onclick: () => mostra(i) }, t)); mostra(0);
    return h("div", { class: "banco" }, h("div", { class: "riga" }, bott), griglia, chiave, numeri, h("p", { class: "piccolo" }, "I conteggi sono dello studio del 2026. La posizione dei quadretti è un esempio."));
  }

  /* scheda 4: i casi che hai contro quelli che servono; differenze e casi si leggono dalla tabella della lezione */
  function quanti(tabella) {
    const RIGHE = [...tabella.querySelectorAll("tbody tr")].map(r => [r.querySelector("th").textContent, Number(r.querySelector("td").textContent.replace(/[^0-9]/g, ""))]), c = F.cursore("s31-f06-casi", "Quanti casi hai", 10, 1500, 50), righe = h("div", { class: "m2k06-serve" }), esito = h("p", { class: "esito", "aria-live": "polite" }); c.i.step = 5; c.i.value = 50;
    const m = () => { const n = Number(c.i.value), viste = RIGHE.filter(([, q]) => n >= q).map(([t]) => t); c.o.textContent = F.mila(n);
      righe.replaceChildren(...RIGHE.map(([t, q]) => h("div", { class: n >= q ? "basta" : "" }, h("b", null, t), h("span", null, n >= q ? "bastano: ne servono circa " + F.mila(q) : F.mila(n) + " su circa " + F.mila(q)), h("span", { class: "traccia" }, h("i", { style: "width:" + Math.min(100, 100 * n / q) + "%" })))));
      esito.textContent = viste.length === RIGHE.length ? "Con " + F.mila(n) + " casi la prova arriva a vedere tutte e tre le differenze." : viste.length ? "Con " + F.mila(n) + " casi la prova vede una differenza di " + viste.at(-1) + ". Una di " + RIGHE[viste.length][0] + " può sfuggirle." : "Con " + F.mila(n) + " casi può sfuggirle anche una differenza di " + RIGHE[0][0] + "."; };
    c.i.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole" }, c.nodo), righe, esito, h("p", { class: "piccolo" }, "«Vede» vuol dire quattro volte su cinque, con 15 casi discordi su cento. Se le versioni si somigliano di più, di casi ne bastano meno."));
  }

  /* scheda 5: i confronti a coppie, e cento scelte della più alta */
  function coppie() {
    const c = F.cursore("s31-f06-versioni", "Quante versioni confronti", 2, 8, 2), disegno = h("div"), quante = h("b"), sotto = h("span");
    const m = () => { const n = Number(c.i.value), k = n * (n - 1) / 2, P = Array.from({ length: n }, (_, i) => [130 + 96 * Math.sin(2 * Math.PI * i / n), 122 - 96 * Math.cos(2 * Math.PI * i / n)]); c.o.textContent = String(n); quante.textContent = String(k); sotto.textContent = k === 1 ? "confronto a coppie, una sola occasione per la fortuna" : "confronti a coppie, e altrettante occasioni per la fortuna";
      disegno.replaceChildren(s("svg", { viewBox: "0 0 260 244", class: "m2k06-rete", role: "img", "aria-label": n + " versioni, " + k + (k === 1 ? " confronto" : " confronti") + " a coppie." }, P.flatMap((a, i) => P.slice(i + 1).map(b => s("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1] }))), P.map(([x, y], i) => [s("circle", { cx: x, cy: y, r: 17 }), s("text", { x, y: y + 5, "text-anchor": "middle" }, String(i + 1))]))); };
    c.i.addEventListener("input", m); m();
    return [h("div", { class: "banco" }, h("div", { class: "manopole" }, c.nodo), h("div", { class: "m2k06-affianca" }, disegno, h("div", { class: "numeri", "aria-live": "polite" }, h("div", null, quante, sotto)))),
      h("div", { class: "banco" }, h("p", null, B("Otto istruzioni, 20 casi, si sceglie la più alta del grafico"), ": su cento scelte, secondo una simulazione"), h("div", { class: "m2k06-cento", role: "img", "aria-label": "43 scelte su 100 cadono su una versione che non è la migliore." }, quadri([[43, "giu"], [57, "su"]])), h("p", { class: "chiave" }, h("span", null, h("i", { class: "q m2k06-giu" }), "43 su 100: non è la migliore"), h("span", null, h("i", { class: "q m2k06-su" }), "57 su 100: è la migliore")))];
  }

  /* infografica operativa: l'ordine dei lavori, dalla differenza che interessa alla lettura dei peggiorati */
  function operativa() {
    const V = VERSIONI(), r = V[0][1], p = V[1][1], nota = (x, y, t) => scritta(x, y, t, { "font-size": 13.5, fill: C.due }, 1.4), capo = (x, y, n, t) => [numero(x + 27, y + 30, n), scritta(x + 52, y + 36, t, { "font-size": 16, "font-weight": 700 })];
    const casella = (x, y, w, hh, t, attr = {}, testo = {}) => [s("rect", { x, y, width: w, height: hh, rx: 10, fill: C.carta, ...attr }), centro(x + w / 2, y + hh / 2 + 5 - 9 * (t.length - 1), t, { "font-size": 14.5, "font-weight": 700, ...testo }, 1.25)];
    const giu = (x, y1, y2) => [s("line", { x1: x, y1, x2: x, y2: y2 - 4, stroke: C.verde, "stroke-width": 3.5, "stroke-linecap": "round" }), s("path", { d: "M" + (x - 7) + " " + (y2 - 9) + " L" + x + " " + y2 + " L" + (x + 7) + " " + (y2 - 9), fill: "none", stroke: C.verde, "stroke-width": 3.5, "stroke-linecap": "round", "stroke-linejoin": "round" })];
    const ramo = (x1, y1, x2, y2) => s("path", { d: "M" + x1 + " " + y1 + " C" + (x1 + 20) + " " + y1 + " " + (x2 - 20) + " " + y2 + " " + x2 + " " + y2, fill: "none", stroke: C.verde, "stroke-width": 3, "stroke-linecap": "round" }), segno = (x, y, t) => scritta(x, y, t, { "font-size": 14.5, "font-weight": 700, fill: C.verde });
    const A = [1, 1, 0, 1, 1, 0, 1, 1], Bi = [1, 1, 1, 1, 0, 0, 1, 1];
    const barra = (y, n) => [s("rect", { x: 46, y, width: 124, height: 24, rx: 5, fill: C.spenta }), s("rect", { x: 46, y, width: 124 * n / r.tutti, height: 24, rx: 5, fill: C.petrolio }), scritta(180, y + 17, n + " su " + r.tutti, { "font-size": 14, "font-weight": 700 })];
    const svg = F.tela(860, 668, "L'ordine dei lavori: scrivere la differenza che interessa e chiedersi se la prova può vederla; se non può, trovare più casi o scegliere per costo, velocità, semplicità; se può, misurare il rumore, provare sugli stessi casi, contare peggiorati e migliorati, leggere tutti i peggiorati; se non c'è un errore grave, chiedersi se una moneta farebbe lo stesso distacco e quanto balla la versione vecchia rifatta da sola.",
      F.testata("Da portare via", "Due versioni da confrontare: in che ordine procedere"),
      scatola(28, 98, 316, 126), capo(28, 98, 1, "Prima di provare"), nota(46, 166, ["Scrivi la differenza più piccola", "che ti farebbe cambiare versione."]),
      versoDestra(350, 161, 378), casella(384, 130, 172, 62, ["La prova", "può vederla?"], { fill: C.tinta, stroke: C.petrolio, "stroke-width": 2 }), versoDestra(562, 161, 602), segno(572, 150, "no"),
      s("rect", { x: 608, y: 98, width: 224, height: 126, rx: 14, fill: C.carta, stroke: C.campo, "stroke-width": 1.5, "stroke-dasharray": "6 5" }), scritta(626, 134, "Non fare questa prova", { "font-size": 16, "font-weight": 700 }), nota(626, 160, ["Trova più casi, o scegli con", "un altro criterio: costo,", "velocità, semplicità."]),
      s("path", { d: "M470 198 V243 H152 V254", fill: "none", stroke: C.verde, "stroke-width": 3.5, "stroke-linecap": "round", "stroke-linejoin": "round" }), s("path", { d: "M145 249 L152 258 L159 249", fill: "none", stroke: C.verde, "stroke-width": 3.5, "stroke-linecap": "round", "stroke-linejoin": "round" }), segno(482, 225, "sì"),
      [28, 306, 584].map(x => scatola(x, 262, 248, 182)), versoDestra(280, 350, 302), versoDestra(558, 350, 580),
      capo(28, 262, 2, "Misura il rumore"), barra(316, r.si + r.persi), barra(346, r.si + r.presi), nota(46, 388, ["La prima volta, rifai la stessa", "versione: un esempio di quanto", "balla il voto."]),
      capo(306, 262, 3, "Usa gli stessi casi"), [["A", A, 316], ["B", Bi, 346]].map(([t, l, y]) => [scritta(324, y + 17, t, { "font-size": 14.5, "font-weight": 700 }), l.map((v, i) => s("rect", { x: 346 + i * 24, y, width: 20, height: 24, rx: 4, fill: v ? C.verde : C.spenta }))]), nota(324, 388, ["Conserva le risposte, caso", "per caso (qui, un esempio)."]),
      capo(584, 262, 4, "Conta chi cambia"), s("rect", { x: 632 - 11 * p.persi, y: 326, width: 11 * p.persi, height: 26, fill: C.petrolio }), s("rect", { x: 632, y: 326, width: 11 * p.presi, height: 26, fill: C.verde }), s("line", { x1: 632, y1: 318, x2: 632, y2: 360, stroke: C.testo, "stroke-width": 2 }), s("text", { x: 614, y: 344, "text-anchor": "end", "font-size": 15, "font-weight": 700, fill: C.petrolio }, String(p.persi)), scritta(640 + 11 * p.presi, 344, String(p.presi), { "font-size": 15, "font-weight": 700, fill: C.verde }), nota(602, 388, ["Peggiorati e migliorati, qui con", "«le squadre sono poche». Il solo", "distacco nasconde metà storia."]),
      giu(708, 447, 472), scatola(28, 476, 804, 168), capo(28, 476, 5, "Leggi tutti i peggiorati"),
      [0, 1, 2, 3].map(i => [s("rect", { x: 48 + i * 34, y: 530, width: 28, height: 36, rx: 4, fill: C.carta, stroke: C.petrolio, "stroke-width": 2 }), [540, 548, 556].map((y, k) => s("line", { x1: 54 + i * 34, y1: y, x2: 54 + i * 34 + [16, 16, 9][k], y2: y, stroke: C.celeste, "stroke-width": 2.5 }))]), nota(46, 588, ["Uno per uno, prima di adottare", "la versione nuova."]),
      versoDestra(296, 562, 326), casella(332, 531, 164, 62, ["C'è un errore", "grave?"], { fill: C.tinta, stroke: C.petrolio, "stroke-width": 2 }), ramo(500, 553, 560, 516), ramo(500, 571, 560, 592), segno(520, 516, "sì"), segno(518, 606, "no"),
      casella(564, 490, 250, 52, ["Può non essere accettabile,", "anche se vince"], { fill: C.petrolio }, bianco), casella(564, 552, 250, 78, ["Una moneta farebbe lo stesso", "distacco? E quanto balla", "la versione vecchia, da sola?"], { fill: C.chiaro }));
    const voce = (t, testo, ...x) => h("div", null, h("b", null, t), x, h("p", null, testo));
    const tiro = h("div", { class: "m2k06-tiro" }, h("span", null, String(p.persi), h("i", { class: "p", style: "width:" + p.persi * 9 + "%" })), h("span", null, h("i", { style: "width:" + p.presi * 5 + "%" }), String(p.presi)));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Due versioni da confrontare: in che ordine procedere")), h("div", { class: "specchio-griglia" },
      voce("1. Prima di provare", "Scrivi la differenza più piccola che ti farebbe cambiare versione. Se la prova non può vederla, trova più casi, o scegli con un altro criterio: costo, velocità, semplicità."),
      voce("2. Misura il rumore", "La prima volta, rifai la stessa versione: un esempio di quanto balla il voto.", h("div", { class: "m2k06-serve" }, [r.si + r.persi, r.si + r.presi].map(n => h("div", null, h("span", null, n + " su " + r.tutti), h("span", { class: "traccia" }, h("i", { style: "width:" + 100 * n / r.tutti + "%" })))))),
      voce("3. Usa gli stessi casi", "Conserva le risposte, caso per caso (qui, un esempio).", h("div", { class: "m2k06-ab" }, [["A", A], ["B", Bi]].map(([t, l]) => [h("b", null, t), l.map(v => h("i", { class: v ? "su" : "" }))]))),
      voce("4. Conta chi cambia", "Peggiorati a sinistra, migliorati a destra, qui con «le squadre sono poche». Il solo distacco nasconde metà storia.", tiro),
      voce("5. Leggi tutti i peggiorati", "Uno per uno. Se c'è un errore grave la versione nuova può non essere accettabile, anche se vince. Se non c'è, chiediti se una moneta farebbe lo stesso distacco, e quanto balla la versione vecchia rifatta da sola.")));
    return F.tavola(svg, stretto, "In che ordine confrontare due versioni");
  }

  /* il caso, dalla prima domanda di controllo della lezione e dalla sua risposta */
  const PASSI = [
    ["Cambi modello. Su 80 casi il vecchio ne risolve 68, il nuovo 72. Prima di annunciare il miglioramento, che cosa chiedi?", [
      ["Niente: quattro casi in più su 80 parlano da soli", false, "Quattro casi di differenza possono venire da 0 peggiorati e 4 migliorati, oppure da 8 e 12. Il totale non dice quale delle due."],
      ["Di provare il nuovo su altri 80 casi", false, "Con casi diversi il distacco mescola due cose: quanto sono diversi i modelli e quanto erano diversi i casi."],
      ["Quali casi sono cambiati, peggiorati e migliorati", true, "I casi con lo stesso esito non distinguono i due modelli. Contano quelli che hanno cambiato esito."]]],
    ["Ti rispondono: 8 peggiorati e 12 migliorati. Quanto ti convince il guadagno?", [
      ["Poco: una moneta fa un distacco così una volta su due", true, "Venti risposte cambiate, e un distacco che esce spesso anche fra due modelli uguali."],
      ["Molto: i migliorati sono la metà in più dei peggiorati", false, "Con venti casi cambiati e due modelli uguali, un distacco così o più grande, da una parte o dall'altra, esce una volta su due."],
      ["Come 0 peggiorati e 4 migliorati: sono sempre quattro casi", false, "Lì il nuovo non ha fatto danni, e una moneta darebbe un quattro a zero, per una parte o per l'altra, una volta su otto. Qui le risposte cambiate sono venti."]]],
    ["Leggi gli otto peggiorati. Uno è un errore grave su un caso che conta. Che cosa fai?", [
      ["Vado avanti: il totale è salito", false, "Il cliente a cui ieri rispondeva bene e oggi risponde male non si consola con la media."],
      ["Fermo il cambio", true, "Anche con quattro casi in più. La versione nuova può non essere accettabile pure quando vince."],
      ["Rifaccio la prova con il vecchio modello, per vedere quanto balla", false, "È una domanda da fare: quattro casi possono essere meno del rumore. Però riguarda il distacco, e l'errore grave resta dov'è."]]]];

  M2.lezioni[6] = [TITOLO, MINUTI, () => {
    const v = vecchia().map(x => typeof x === "function" ? x() : x), tra = (a, b) => v.slice(a, b + 1);
    return [h("p", { class: "apertura" }, "Confrontare due versioni di uno strumento vuol dire farle lavorare sugli stessi casi e guardare dove danno esiti diversi. Serve ogni volta che cambi qualcosa: una frase delle istruzioni, il modello, il fornitore. Una parte della differenza fra i due voti può venire dalla fortuna, e questa lezione insegna a riconoscerla."), v[0], F.rotta([["Guarda", "s31-f06-guarda"], ["Confronta", "s31-f06-confronta"], ["Quanti casi", "s31-f06-quanti"], ["Porta via", "s31-f06-sintesi"], ["Mettiti alla prova", "s31-f06-verifica"]]),
      F.blocco("s31-f06-guarda", concettuale()),
      F.blocco("s31-f06-confronta",
        F.scheda(1, "Gli stessi casi, o casi diversi", "Due versioni provate su cinquanta casi a testa: prima su casi diversi, poi sugli stessi. Ripeti la prova e guarda quanto balla il distacco.", sorteggio(), tra(1, 3)),
        F.scheda(2, "Una moneta farebbe così?", "Se due versioni valessero uguale, ogni caso discorde sarebbe un lancio di moneta. Prova con dieci casi, poi con i cinque confronti veri.", [moneta(), v[7]], [tra(4, 6), tra(8, 10)]),
        F.scheda(3, "Il totale fermo", "In uno studio del 2026 un giudice automatico, corretto con un certo metodo, su 400 casi migliora di tre. Guarda che cosa c'è dietro.", totale(), tra(11, 13))),
      F.blocco("s31-f06-quanti",
        F.scheda(4, "Quanti casi ti servono", "Una prova può non accorgersi di una differenza che c'è. Sposta il cursore e guarda quali differenze arriva a vedere.", quanti(v[16]), tra(14, 18)),
        F.scheda(5, "Tante versioni insieme", "Ogni versione in più si confronta con tutte le altre. Aggiungine e conta i confronti.", coppie(), tra(19, 21))),
      F.blocco("s31-f06-sintesi", operativa()),
      F.blocco("s31-f06-verifica", F.scheda(6, "Mettiti alla prova: quattro casi in più", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "L'ordine: quali casi sono cambiati, che cosa farebbe una moneta, che cosa c'è fra i peggiorati.")), v[23][0], v[23][1][1])];
  }];
}

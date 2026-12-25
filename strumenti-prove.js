"use strict";
/* Strumenti sul valore di una prova: campioni, scelta della versione migliore, soglia, casi tenuti da parte.
   Li usa il modulo «Questa prova vale?»; stanno a parte perché altri moduli possano riusarli. */

/* intervallo di Wilson al 95%: valori veri compatibili con «giusti» su «casi» */
function intervallo(giusti, casi) {
  const z = 1.96, p = giusti / casi, d = 1 + z * z / casi, c = p + z * z / 2 / casi, m = z * Math.sqrt(p * (1 - p) / casi + z * z / 4 / casi / casi);
  return [Math.max(0, (c - m) / d), Math.min(1, (c + m) / d)];
}
const intero = p => Math.round(p * 100) + "%";
const successi = (n, p) => { let k = 0; for (let i = 0; i < n; i++) if (Math.random() < p) k++; return k; };
function fascia(nome, giusti, casi) {
  const [a, b] = intervallo(giusti, casi), i = h("i"), o = h("b");
  i.style.left = a * 100 + "%"; i.style.width = (b - a) * 100 + "%"; o.style.left = giusti / casi * 100 + "%";
  return h("div", { class: "fascia" }, h("span", null, nome), h("span", { class: "v" }, "fra " + intero(a) + " e " + intero(b)), h("span", { class: "traccia" }, i, o));
}

/* la stessa prova, rifatta cento volte */
function campioni(id) {
  const vera = h("input", { type: "range", id: id + "-vera", min: 50, max: 99, step: 1, value: 70 }), vV = h("output"), N = [10, 30, 100];
  const palco = h("div", { class: "isto", role: "img" }), detto = h("p", { "aria-live": "polite", style: "margin-top:10px" });
  let n = 10;
  const bottoni = N.map(x => h("button", { onclick: () => { n = x; rifai(); } }, x + " casi"));
  function rifai() {
    const p = Number(vera.value) / 100, r = Array.from({ length: 100 }, () => successi(n, p)), conta = new Map(); r.forEach(k => conta.set(k, (conta.get(k) || 0) + 1));
    vV.textContent = intero(p); bottoni.forEach((b, i) => b.setAttribute("aria-pressed", String(N[i] === n)));
    const max = Math.max(...conta.values()), linea = h("u"); linea.style.left = p * 100 + "%";
    palco.replaceChildren(...[...conta].map(([k, q]) => { const i = h("i", { title: k + " su " + n + ": " + q + (q === 1 ? " volta" : " volte") }); i.style.left = k / n * 100 + "%"; i.style.width = ({ 10: 6, 30: 2.4, 100: .8 })[n] + "%"; i.style.height = q / max * 100 + "%"; return i; }), linea);
    const o = [...r].sort((a, b) => a - b), alti = r.filter(k => k / n >= .9 - 1e-9).length;
    palco.setAttribute("aria-label", "Risultati di cento prove con " + n + " casi, da " + o[0] + " a " + o[99] + " giuste su " + n);
    detto.replaceChildren("Capacità vera ", h("b", null, intero(p)), ". Nelle cento prove il risultato più basso è " + o[0] + " su " + n + ", il più alto " + o[99] + " su " + n + ". ", h("b", null, alti + (alti === 1 ? " volta" : " volte") + " su 100"), " il punteggio arriva al 90% o lo supera.");
  }
  vera.addEventListener("input", rifai); rifai();
  return {
    corpo: h("div", null, h("div", { class: "manopole" }, h("div", null, h("label", { for: vera.id }, "Quanto è brava davvero", vV), vera)), h("div", { class: "riga" }, bottoni), palco,
      h("div", { class: "asse", "aria-hidden": "true" }, h("span", null, "0%"), h("span", null, "50%"), h("span", null, "100%")), detto, h("div", { class: "riga" }, h("button", { class: "primo", onclick: rifai }, "Rifai le cento prove"))),
    imposta: (p, x) => { vera.value = p; n = x; rifai(); }
  };
}
/* dal risultato visto ai valori veri compatibili */
function calcolatrice(id) {
  const g = h("input", { type: "number", id: id + "-giusti", min: 0, inputmode: "numeric", value: 9 }), c = h("input", { type: "number", id: id + "-casi", min: 1, max: 100000, inputmode: "numeric", value: 10 }), esito = h("div", { "aria-live": "polite" });
  const mostra = () => {
    const a = Number(g.value), b = Number(c.value), storto = g.value === "" || !(b >= 1) || a < 0 || a > b || a % 1 || b % 1;
    esito.replaceChildren(storto ? h("p", { class: "avviso" }, "Servono due numeri interi, e le giuste non possono superare i casi.") : h("div", { class: "barre" }, fascia(a + " su " + b, a, b)));
  };
  [g, c].forEach(x => x.addEventListener("input", mostra)); mostra();
  return h("div", null, h("div", { class: "riga calcolo" }, h("label", { for: g.id }, "Giuste"), g, h("label", { for: c.id }, "su casi"), c), esito);
}

/* venti versioni identiche: si tiene la più fortunata */
function miglioreDiVenti() {
  const griglia = h("div", { class: "venti" }), detto = h("p", { "aria-live": "polite", style: "margin-top:10px" }), nuovo = h("button", { hidden: true }, "Riprova la migliore su 100 casi nuovi"), storia = [];
  let punti = [];
  const prova = () => {
    punti = Array.from({ length: 20 }, () => successi(10, .7)); const max = Math.max(...punti), primo = punti.indexOf(max); storia.push(max);
    griglia.replaceChildren(...punti.map((p, i) => h("span", { class: i === primo ? "vince" : "" }, h("small", null, "Versione " + (i + 1)), h("b", null, p + " su 10"))));
    detto.replaceChildren("La migliore è la versione " + (primo + 1) + ", con ", h("b", null, max + " su 10"), "." + (storia.length > 1 ? " Nelle ultime tornate la migliore ha fatto: " + storia.slice(-12).join(", ") + "." : "")); nuovo.hidden = false;
  };
  nuovo.addEventListener("click", () => { const k = successi(100, .7); detto.replaceChildren("Sui dieci casi della scelta: ", h("b", null, Math.max(...punti) + " su 10"), ". Su cento casi nuovi: ", h("b", null, k + " su 100"), "."); });
  return h("div", null, h("div", { class: "riga" }, h("button", { class: "primo", onclick: prova }, "Prova le venti versioni"), nuovo), griglia, detto);
}

/* soglia: falsi allarmi e casi mancati su mille */
function areaSotto(x) {
  const a = Math.abs(x) / Math.SQRT2, t = 1 / (1 + .3275911 * a), y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - .284496736) * t + .254829592) * t * Math.exp(-a * a);
  return .5 * (1 + (x < 0 ? -y : y));
}
function contiSoglia(velenosi, prudenza) {
  const s = 2.5 - .3 * prudenza, trovati = Math.round(velenosi * (1 - areaSotto(s - 2.2))), falsi = Math.round((1000 - velenosi) * (1 - areaSotto(s)));
  return { trovati, mancati: velenosi - trovati, falsi, lasciati: 1000 - velenosi - falsi };
}
function soglia(id) {
  const rari = h("select", { id: id + "-rari" }, [[500, "500 velenosi su 1000"], [100, "100 velenosi su 1000"], [10, "10 velenosi su 1000"]].map(([v, t]) => h("option", { value: v }, t)));
  const prud = h("input", { type: "range", id: id + "-prudenza", min: 0, max: 10, step: 1, value: 5 }), vP = h("output"), quattro = h("div", { class: "quattro" }), barre = h("div", { class: "barre", "aria-live": "polite" });
  function disegna() {
    const p = Number(prud.value), c = contiSoglia(Number(rari.value), p); vP.textContent = p + " su 10";
    const casella = (n, t, x, k) => h("div", { class: k }, h("b", null, n.toLocaleString("it")), h("span", null, t), h("small", null, x));
    quattro.replaceChildren(casella(c.trovati, "velenosi segnalati", "Giusto", ""), casella(c.mancati, "velenosi lasciati passare", "Casi mancati", "male"), casella(c.falsi, "buoni segnalati", "Falsi allarmi", "male"), casella(c.lasciati, "buoni lasciati passare", "Giusto", ""));
    barre.replaceChildren(barra("Risposte giuste in tutto", (c.trovati + c.lasciati) / 1000), barra("Velenosi trovati, sul totale dei velenosi", c.trovati / (c.trovati + c.mancati)), barra("Velenosi veri, sul totale degli allarmi", c.trovati / Math.max(1, c.trovati + c.falsi), "coda"));
  }
  [rari, prud].forEach(e => e.addEventListener("input", disegna)); disegna();
  return {
    corpo: h("div", null, h("label", { for: rari.id, class: "piccolo" }, "Quanti funghi sono velenosi"), h("br"), rari, h("div", { class: "manopole" }, h("div", null, h("label", { for: prud.id }, "Prudenza dell'app", vP), prud)), quattro, barre),
    imposta: (v, p) => { rari.value = v; prud.value = p; disegna(); }
  };
}

/* casi per correggere e casi tenuti da parte: giudica prima chi studia, poi si guardano risposte registrate o incollate */
function casiDaParte(id, reg) {
  const N = 10, lavoro = reg.frasi.slice(0, N), riserva = reg.frasi.slice(N), k = { g: id + "-giudizi", s: id + "-scelta", m: id + "-mia", t: id + "-giri", f: id + "-finale" }, SCELTE = ["Fatto", "Opinione"];
  const giudizi = () => deposito.leggi(k.g, {}), giri = () => deposito.leggi(k.t, []), finale = () => deposito.leggi(k.f, null), scelta = () => deposito.leggi(k.s, 0), MIA = reg.istruzioni.length;
  const nomi = i => i === MIA ? "la tua" : "istruzione " + (i + 1), corpo = h("div"), mia = campo(k.m, "Scrivi la tua istruzione", { alto: 100 }), incolla = h("textarea", { "aria-label": "Risposte dell'assistente", placeholder: "Incolla qui le dieci risposte dell'assistente" });
  let aperti = false, errore = "";
  const elenco = (frasi, da, chiuso) => h("ol", { class: "giudica" }, frasi.map((f, j) => h("li", null, h("p", null, f),
    h("div", { role: "group", "aria-label": f }, SCELTE.map(s => h("button", { "aria-pressed": String(giudizi()[da + j] === s), disabled: chiuso, onclick: () => deposito.scrivi(k.g, { ...giudizi(), [da + j]: s }) }, s))))));
  const fatti = da => Array.from({ length: N }, (_, j) => giudizi()[da + j]).every(Boolean), giro = (risposte, da) => ({ i: scelta(), risposte, giusti: risposte.filter((x, j) => x === giudizi()[da + j]).length });
  const registrato = (da, volta) => reg.risposte[scelta()].slice(da, da + N).map(x => x[volta] === "F" ? "Fatto" : "Opinione");
  function letto() {
    const v = Array(N); for (const r of incolla.value.split("\n")) { const m = r.match(/^\D*(\d{1,2})\D*?\b(fatto|opinione)\b/i); if (m && m[1] >= 1 && m[1] <= N) v[m[1] - 1] = m[2][0].toUpperCase() + m[2].slice(1).toLowerCase(); }
    if (Array.from(v).every(Boolean)) { errore = ""; incolla.value = ""; return v; }
    errore = "Non trovo tutte e dieci le risposte. Serve una riga per frase, con il numero e la parola Fatto oppure Opinione."; mostra(); return null;
  }
  const richiesta = frasi => (deposito.leggi(k.m).trim() || reg.istruzioni[0]) + "\n\n" + frasi.map((f, j) => (j + 1) + ". " + f).join("\n") + "\n\nRispondi con dieci righe: il numero della frase e una sola parola, Fatto oppure Opinione.";
  function diversi(g, frasi, da) {
    const d = frasi.map((f, j) => [f, giudizi()[da + j], g.risposte[j]]).filter(([, a, b]) => a !== b);
    return d.length ? h("ul", null, d.map(([f, a, b]) => h("li", null, f, h("br"), h("span", { class: "piccolo" }, "Tu: " + a + ". IA: " + b + ".")))) : h("p", null, "Nessun disaccordo.");
  }
  /* per l'istruzione di chi studia: copia, incolla, leggi */
  const conAssistente = (frasi, fine, testo) => h("div", null, h("p", { class: "piccolo" }, "Copia la richiesta, mandala a un assistente IA in una conversazione nuova e incolla qui sotto la sua risposta."), h("div", { class: "riga" }, copiatore("Copia la richiesta", () => richiesta(frasi))), incolla, h("div", { class: "riga" }, h("button", { class: "primo", onclick: () => { const v = letto(); if (v) fine(v); } }, testo)));
  function mostra() {
    const G = giri(), F = finale(), pronti = fatti(0), u = G.at(-1), s = scelta(), volta = G.filter(g => g.i === s).length % 3, usata = G.some(g => g.i === s), apri = aperti || !!F || riserva.some((_, j) => giudizi()[N + j]);
    mia.querySelector("textarea").disabled = !!F;
    const migliore = i => { const x = G.filter(g => g.i === i).map(g => g.giusti + " su 10"); return x.length ? " Finora: " + x.join(", ") + "." : ""; };
    corpo.replaceChildren(...[
      h("h3", null, "1. Decidi tu, prima della IA"), elenco(lavoro, 0, G.length > 0),
      G.length > 0 && h("p", { class: "nota" }, "I tuoi giudizi ora sono bloccati: vedendo le risposte della IA, verrebbe la tentazione di darle ragione."),
      pronti && h("h3", null, "2. Cerca l'istruzione migliore"), pronti && !F && h("p", null, "Provale quante volte vuoi. Ogni prova usa una risposta vera, registrata il 25 dicembre 2026: per ogni istruzione ce ne sono tre."),
      pronti && h("div", { class: "scelte" }, reg.istruzioni.map((x, i) => h("button", { "aria-pressed": String(i === s), disabled: !!F, onclick: () => { errore = ""; deposito.scrivi(k.s, i); } }, h("span", null, h("b", null, (i + 1) + ". "), x, h("span", { class: "piccolo" }, migliore(i))))), h("button", { "aria-pressed": String(s === MIA), disabled: !!F, onclick: () => { errore = ""; deposito.scrivi(k.s, MIA); } }, h("span", null, h("b", null, "Una tua istruzione. "), "Serve un assistente IA a tua scelta.", h("span", { class: "piccolo" }, migliore(MIA))))),
      pronti && s === MIA && mia,
      pronti && !F && !apri && (s === MIA ? conAssistente(lavoro, v => deposito.scrivi(k.t, [...giri(), giro(v, 0)]), "Conta le risposte") : h("div", { class: "riga" }, h("button", { class: "primo", onclick: () => deposito.scrivi(k.t, [...giri(), giro(registrato(0, volta), 0)]) }, "Prova sui dieci casi"))),
      u && h("div", { class: "spiega" }, h("b", null, "Ultima prova, " + nomi(u.i) + ": " + u.giusti + " su 10."), h("p", { class: "piccolo" }, "Disaccordi"), diversi(u, lavoro, 0)),
      u && h("h3", null, "3. Apri i casi tenuti da parte"),
      u && !apri && h("div", null, h("p", null, "Aprili quando hai scelto l'istruzione. Da quel momento non la cambi più, e la provi una volta sola."), h("div", { class: "riga" }, h("button", { disabled: !usata, onclick: () => { aperti = true; mostra(); } }, "Apri il cassetto con " + nomi(s)), !usata && h("span", { class: "piccolo" }, "Prima provala sui dieci casi."))),
      u && apri && elenco(riserva, N, !!F),
      u && apri && !F && fatti(N) && (s === MIA ? conAssistente(riserva, v => deposito.scrivi(k.f, giro(v, N)), "Conta le risposte") : h("div", { class: "riga" }, h("button", { class: "primo", onclick: () => deposito.scrivi(k.f, giro(registrato(N, 0), N)) }, "Prova una volta sola"))),
      F && h("div", { class: "spiega" }, h("b", null, "Con " + nomi(F.i) + ". Casi usati per scegliere: " + G.filter(g => g.i === F.i).map(g => g.giusti + " su 10").join(", ") + ". Casi nuovi: " + F.giusti + " su 10."), h("p", { class: "piccolo" }, "Disaccordi sui casi nuovi"), diversi(F, riserva, N)),
      errore && h("p", { class: "avviso", role: "alert" }, errore)
    ].filter(Boolean));
    if (apri) corpo.querySelectorAll(".scelte button").forEach(b => { b.disabled = true; });
  }
  [k.g, k.s, k.t, k.f].forEach(x => deposito.ascolta(x, mostra)); mostra();
  return corpo;
}

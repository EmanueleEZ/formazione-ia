"use strict";
/* Strumenti per isolare una causa: referto con schede da aprire, ricerca per metà, fortuna o rimedio, un pezzo alla volta.
   Li usa il modulo «Trovare la causa di un errore»; stanno a parte perché altri moduli possano riusarli. */

/* il referto: un errore, cinque schede chiuse, sei cause possibili */
function referto(id, casi, cause) {
  const kA = i => id + "-aperte-" + i, kC = i => id + "-causa-" + i;
  const corpo = h("div", { class: "percorso" });
  let i = Math.max(0, casi.findIndex((_, k) => deposito.leggi(kC(k), -1) < 0));
  function mostra() {
    const c = casi[i], aperte = deposito.leggi(kA(i), []), detta = deposito.leggi(kC(i), -1), fatti = casi.map((x, k) => [deposito.leggi(kC(k), -1), cause.indexOf(x.causa)]).filter(([a]) => a >= 0);
    corpo.replaceChildren(...[
      h("span", { class: "piccolo" }, "Caso " + (i + 1) + " di " + casi.length),
      h("h3", { style: "margin-top:4px" }, c.titolo), h("p", null, c.sintomo),
      h("p", { class: "piccolo", style: "margin-top:12px" }, "Apri le schede che ti servono, poi decidi."),
      h("div", { class: "carte-referto" }, c.schede.map(([nome, testo], j) => aperte.includes(j) || detta >= 0
        ? h("div", { class: "aperta" }, h("b", null, nome), h("p", null, testo))
        : h("button", { "aria-expanded": "false", onclick: () => deposito.scrivi(kA(i), [...aperte, j]) }, nome))),
      h("p", { style: "margin-top:18px" }, h("b", null, "Da dove nasce l'errore?")),
      h("div", { class: "scelte tre" }, cause.map((x, j) => h("button", { "aria-pressed": String(detta === j), disabled: !aperte.length || detta >= 0, onclick: () => deposito.scrivi(kC(i), j) }, x))),
      !aperte.length && detta < 0 && h("p", { class: "piccolo", style: "margin-top:8px" }, "Prima apri almeno una scheda."),
      detta >= 0 && h("div", { class: "spiega" }, h("b", null, cause[detta] === c.causa ? "Sì: " + c.causa.toLowerCase() + "." : "Era un'altra: " + c.causa.toLowerCase() + "."), h("p", null, c.perche), h("p", { class: "piccolo" }, "Hai deciso dopo " + aperte.length + (aperte.length === 1 ? " scheda." : " schede su " + c.schede.length + "."))),
      fatti.length === casi.length && h("p", { class: "esito" }, "Cause trovate: " + fatti.filter(([a, b]) => a === b).length + " su " + casi.length + "."),
      h("div", { class: "riga" }, i > 0 && h("button", { onclick: () => { i--; mostra(); } }, "Caso precedente"), i < casi.length - 1 && detta >= 0 && h("button", { class: "primo", onclick: () => { i++; mostra(); } }, "Prossimo caso"),
        fatti.length === casi.length && h("button", { onclick: () => { casi.forEach((_, k) => { deposito.scrivi(kA(k), []); deposito.scrivi(kC(k), -1); }); i = 0; mostra(); } }, "Ricomincia"))
    ].filter(Boolean));
  }
  casi.forEach((_, k) => { deposito.ascolta(kA(k), mostra); deposito.ascolta(kC(k), mostra); }); mostra();
  return corpo;
}

/* ricerca per metà: quali pezzi ha senso escludere dopo una prova */
function dopoLaProva(sospette, dentro, errore) { return sospette.filter(x => dentro.includes(x) === errore); }
function dimezza(quante = 16) {
  const tutte = Array.from({ length: quante }, (_, k) => k + 1), griglia = h("div", { class: "regole", role: "group", "aria-label": "Regole da tenere nella prova" }), detto = h("p", { "aria-live": "polite", style: "margin-top:12px" }), diario = h("ol", { class: "diario" });
  let colpevoli, dentro, sospette, prove, coppia = false, pulite;
  const aCaso = (da, a) => da + Math.floor(Math.random() * (a - da + 1));
  function nuova(due) {
    coppia = due; colpevoli = due ? [aCaso(1, quante / 2), aCaso(quante / 2 + 1, quante)] : [aCaso(1, quante)];
    dentro = [...tutte]; sospette = [...tutte]; prove = 0; pulite = []; diario.replaceChildren();
    detto.textContent = due ? "Stesso problema, un altro caso. Con tutte e " + quante + " le regole la risposta è sbagliata. Comincia tenendo solo la prima metà, poi solo la seconda." : "Con tutte e " + quante + " le regole la risposta è sbagliata. Tocca una regola per toglierla, poi prova."; disegna();
  }
  const finita = () => !coppia && sospette.length === 1;
  function disegna() {
    griglia.replaceChildren(...tutte.map(x => h("button", { "aria-pressed": String(dentro.includes(x)), class: !coppia && !sospette.includes(x) ? "scagionata" : finita() ? "colpevole" : "", disabled: finita(), onclick: () => { dentro = dentro.includes(x) ? dentro.filter(y => y !== x) : [...dentro, x].sort((a, b) => a - b); disegna(); } }, String(x))));
    prova.disabled = finita() || !dentro.length; meta.disabled = altra.disabled = finita();
  }
  const elenco = l => l.length === quante ? "tutte" : l.length > 4 && l.every((x, k) => !k || x === l[k - 1] + 1) ? "da " + l[0] + " a " + l.at(-1) : l.join(", ");
  function lancia() {
    const errore = colpevoli.every(x => dentro.includes(x)); prove++;
    diario.append(h("li", null, "Regole tenute: " + elenco(dentro) + ". ", h("b", null, errore ? "Sbagliata" : "Giusta")));
    if (coppia) {
      if (!errore) pulite.push(...dentro);
      detto.textContent = !errore && tutte.every(x => pulite.includes(x)) ? "Ogni regola è comparsa in almeno una prova riuscita, eppure tutte insieme sbagliano. L'errore nasce da due regole che si incontrano: qui la " + colpevoli.join(" e la ") + ". Da sola, nessuna delle due fa danni." : errore ? "Sbagliata: i pezzi che servono all'errore sono tutti qui dentro." : "Giusta. Prova anche con le altre.";
      disegna(); return;
    }
    sospette = dopoLaProva(sospette, dentro, errore); dentro = [...sospette];
    detto.textContent = finita() ? "Trovata: è la regola " + sospette[0] + ", in " + prove + (prove === 1 ? " prova." : " prove.") + " Togliendone una alla volta potevano servirne " + (quante - 1) + "." : (errore ? "Sbagliata: la colpevole è fra quelle che hai tenuto." : "Giusta: la colpevole è fra quelle che hai tolto.") + " Restano " + sospette.length + " sospette.";
    disegna();
  }
  const base = () => coppia ? tutte : sospette;
  const prova = h("button", { class: "primo", onclick: lancia }, "Prova con queste"), meta = h("button", { onclick: () => { const b = base(); dentro = b.slice(0, Math.ceil(b.length / 2)); disegna(); } }, "Tieni la prima metà"), altra = h("button", { onclick: () => { const b = base(); dentro = b.slice(Math.ceil(b.length / 2)); disegna(); } }, "Tieni la seconda metà");
  nuova(false);
  return h("div", null, griglia, h("div", { class: "riga" }, meta, altra, prova), detto, diario, h("div", { class: "riga" }, h("button", { onclick: () => nuova(false) }, "Una regola colpevole"), h("button", { onclick: () => nuova(true) }, "Secondo livello: ne servono due")));
}

/* fortuna o rimedio: quanto spesso va tutto bene anche senza aver corretto niente */
const perCaso = (errore, prove) => (1 - errore) ** prove;
const proveCheServono = errore => Math.ceil(Math.log(.05) / Math.log(1 - errore) - 1e-9);
function fortuna(id) {
  const e = h("input", { type: "range", id: id + "-errore", min: 5, max: 95, step: 5, value: 30 }), v = h("output"), barre = h("div", { class: "barre" }), detto = h("p", { "aria-live": "polite", style: "margin-top:12px" });
  function disegna() {
    const p = Number(e.value) / 100, n = proveCheServono(p); v.textContent = Number(e.value) + " volte su 100";
    barre.replaceChildren(...[1, 3, 5, 10, 20].map(k => { const x = perCaso(p, k); return barra(k === 1 ? "Una prova riuscita" : k + " prove riuscite di fila", x, x < .05 ? "coda" : "", x < .01 ? "meno di 1 su 100" : Math.round(x * 100) + " su 100"); }));
    detto.replaceChildren("Per scendere sotto 5 su 100 ", n === 1 ? "basta " : "servono ", h("b", null, n + (n === 1 ? " prova riuscita" : " prove riuscite di fila")), ".");
  }
  e.addEventListener("input", disegna); disegna();
  return { corpo: h("div", null, h("div", { class: "manopole" }, h("div", null, h("label", { for: e.id }, "Quanto spesso sbagliava prima", v), e)), h("p", { class: "piccolo", style: "margin-top:12px" }, "Quante volte succede anche se il rimedio non serve a niente"), barre, detto), imposta: x => { e.value = x; disegna(); } };
}

/* un pezzo alla volta: la richiesta vera, i cambi possibili, le risposte registrate */
function smonta(id, { pezzi, cambi, risposte }) {
  const kS = id + "-cambio", kP = id + "-prove", corpo = h("div"), scelto = () => deposito.leggi(kS, 0), prove = () => deposito.leggi(kP, {}), giuste = (v, n) => risposte[v].g.slice(0, n).reduce((a, b) => a + b, 0);
  let ultima = null;
  const segna = (v, n) => deposito.scrivi(kP, { ...prove(), [v]: n });
  function mostra() {
    const s = scelto(), c = cambi[s], P = prove(), n = P[c.id] || 0, tot = risposte[c.id].g.length;
    corpo.replaceChildren(...[
      h("div", { class: "pezzi-richiesta" }, pezzi.map(([nome, testo]) => h("div", { class: c.togli === nome ? "tolto" : "" }, h("b", null, nome), c.togli === nome && h("span", { class: "piccolo" }, " tolto da questa prova"), testo.map(r => h("p", { class: c.togliRiga === r ? "tolta" : "" }, r, c.togliRiga === r && h("span", { class: "piccolo" }, " riga tolta"))), nome === c.aggiungiA && h("p", { class: "aggiunta" }, c.aggiungi)))),
      h("p", { style: "margin-top:18px" }, h("b", null, "Che cosa cambi, rispetto alla richiesta originale?")),
      h("div", { class: "scelte" }, cambi.map((x, j) => h("button", { "aria-pressed": String(j === s), onclick: () => { ultima = null; deposito.scrivi(kS, j); } }, x.nome))),
      h("div", { class: "riga" }, h("button", { disabled: n >= tot, onclick: () => { ultima = [c.id, n]; segna(c.id, n + 1); } }, "Prova una volta"), h("button", { class: "primo", disabled: n >= tot, onclick: () => { ultima = null; segna(c.id, tot); } }, "Prova venti volte")),
      ultima && ultima[0] === c.id && h("div", { class: "spiega", role: "status" }, h("p", { class: "piccolo" }, "Prova " + (ultima[1] + 1)), h("p", { class: "testo" }, risposte[c.id].r[ultima[1]]), h("b", null, risposte[c.id].g[ultima[1]] ? "Giusta" : "Sbagliata")),
      Object.keys(P).length > 0 && h("h3", null, "Risposte giuste finora"),
      Object.keys(P).length > 0 && h("div", { class: "barre", "aria-live": "polite" }, cambi.filter(x => P[x.id]).map(x => barra(x.nome, giuste(x.id, P[x.id]) / P[x.id], x.id === c.id ? "" : "coda", giuste(x.id, P[x.id]) + " su " + P[x.id]))),
      Object.keys(P).length > 0 && h("div", { class: "riga" }, h("button", { onclick: () => { ultima = null; deposito.scrivi(kP, {}); } }, "Ricomincia le prove"))
    ].filter(Boolean));
  }
  [kS, kP].forEach(k => deposito.ascolta(k, mostra)); mostra();
  return corpo;
}

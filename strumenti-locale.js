"use strict";
/* Strumenti sui modelli che girano sul proprio computer: memoria, compressione, velocità, uscite, costi, dati rimasti scoperti.
   Li usa il modulo «IA locale»; stanno a parte perché altri moduli possano riusarli. */
const conVirgola = (x, d = 1) => x.toLocaleString("it", { minimumFractionDigits: d, maximumFractionDigits: d });
const comando = (id, nome, attributi) => { const e = h("input", { type: "range", id, ...attributi }), v = h("output"); return { e, v, nodo: h("div", null, h("label", { for: id }, nome, v), e) }; };
const scelta = (id, nome, voci, valore) => { const e = h("select", { id }, voci.map(([v, t]) => h("option", { value: v, selected: v === valore }, t))); return { e, nodo: h("div", { class: "campo" }, h("label", { for: id }, nome), e) }; };

/* memoria = pesi + contesto + margine. Le misure sono quelle della famiglia Qwen3: strati per taglia, 8 teste, 128 numeri a 2 byte per testa, chiavi e valori */
const TAGLIE = [[4, 36], [8, 36], [14, 40], [32, 64]], BIT = { 16: 16, 8: 8.5, 4: 4.9, 2: 3.3 }, CONTESTI = [4096, 8192, 16384, 32768, 65536, 131072];
function contiMemoria(miliardi, strati, bit, token, persone) {
  const pesi = miliardi * BIT[bit] / 8, contesto = strati * 2 * 8 * 128 * 2 * token * persone / 1e9;
  return { pesi, contesto, margine: 1, totale: pesi + contesto + 1 };
}
function ciSta(id) {
  const taglia = scelta(id + "-taglia", "Quanto è grande il modello", TAGLIE.map(([m], i) => [String(i), m + " miliardi di parametri"]), "1"), bit = scelta(id + "-bit", "Quanto è compresso", [["16", "16 bit, come viene pubblicato"], ["8", "8 bit"], ["4", "4 bit"], ["2", "2 bit"]], "4");
  const ctx = comando(id + "-ctx", "Testo che tiene davanti", { min: 0, max: CONTESTI.length - 1, step: 1, value: 0 }), per = comando(id + "-persone", "Persone insieme", { min: 1, max: 10, step: 1, value: 1 });
  const barra3 = h("div", { class: "tre-parti", role: "img" }), legenda = h("ul", { class: "legenda" }), detto = h("p", { "aria-live": "polite", style: "margin-top:12px" }), macchine = h("div", { class: "macchine" });
  function disegna() {
    const [m, s] = TAGLIE[Number(taglia.e.value)], t = CONTESTI[Number(ctx.e.value)], c = contiMemoria(m, s, bit.e.value, t, Number(per.e.value)), parti = [["Modello", c.pesi, "p"], ["Testo davanti", c.contesto, "c"], ["Margine", c.margine, "m"]];
    ctx.v.textContent = Math.round(t / 1024) + " mila token, circa " + Math.round(t * .7 / 400) + " pagine"; per.v.textContent = per.e.value;
    barra3.replaceChildren(...parti.map(([, x, k]) => { const i = h("i", { class: k }); i.style.flex = String(x); return i; })); barra3.setAttribute("aria-label", parti.map(([n, x]) => n + " " + conVirgola(x) + " GB").join(", "));
    legenda.replaceChildren(...parti.map(([n, x, k]) => h("li", { class: k }, n + " ", h("b", null, conVirgola(x) + " GB"))));
    detto.replaceChildren("In tutto servono circa ", h("b", null, conVirgola(c.totale) + " GB"), " di memoria libera per il modello.");
    macchine.replaceChildren(...[8, 16, 24, 32, 64, 128].map(g => { const x = c.totale <= g * .9 ? "sì" : c.totale <= g ? "forse" : "no"; return h("span", { class: x }, h("b", null, g + " GB"), { "sì": "ci sta", forse: "al limite", no: "non ci sta" }[x]); }));
  }
  [taglia.e, bit.e, ctx.e, per.e].forEach(e => e.addEventListener("input", disegna)); disegna();
  return { corpo: h("div", null, h("div", { class: "due-colonne" }, taglia.nodo, bit.nodo), h("div", { class: "manopole" }, ctx.nodo, per.nodo), barra3, legenda, detto, macchine), imposta: (a, b, c, d) => { taglia.e.value = a; bit.e.value = b; ctx.e.value = c; per.e.value = d; disegna(); } };
}

/* compressione: la stessa immagine con meno valori possibili per ogni numero */
const arrotonda = (x, bit) => { const n = 2 ** bit - 1; return Math.round(x * n) / n; };
function comprimi(id) {
  const L = 360, A = 200, tela = h("canvas", { width: L, height: A, role: "img" }), bit = comando(id + "-bit", "Bit per ogni numero", { min: 1, max: 8, step: 1, value: 8 }), detto = h("p", { "aria-live": "polite", style: "margin-top:10px" }), g = tela.getContext("2d");
  const cielo = g.createLinearGradient(0, 0, 0, 130); [[0, "#12305e"], [.45, "#7a5a8c"], [.8, "#f0935a"], [1, "#ffd98a"]].forEach(([p, c]) => cielo.addColorStop(p, c)); g.fillStyle = cielo; g.fillRect(0, 0, L, A);
  const sole = g.createRadialGradient(250, 105, 4, 250, 105, 70); sole.addColorStop(0, "#fff7d6"); sole.addColorStop(.25, "#ffe08acc"); sole.addColorStop(1, "#ffb05000"); g.fillStyle = sole; g.fillRect(150, 20, 210, 130);
  [["#5d4a78", 118, 22, 60], ["#37476b", 134, 16, 43], ["#1c3a3c", 154, 12, 31]].forEach(([c, y, a, p]) => { const s = g.createLinearGradient(0, y - a, 0, A); s.addColorStop(0, c); s.addColorStop(1, "#0b1a1c"); g.fillStyle = s; g.beginPath(); g.moveTo(0, A); for (let x = 0; x <= L; x += 3) g.lineTo(x, y + a * Math.sin(x / p) * Math.cos(x / (p * 1.7))); g.lineTo(L, A); g.fill(); });
  const originale = g.getImageData(0, 0, L, A);
  function disegna() {
    const b = Number(bit.e.value), d = new ImageData(new Uint8ClampedArray(originale.data), L, A); bit.v.textContent = b + (b === 1 ? " bit" : " bit");
    for (let i = 0; i < d.data.length; i++) if (i % 4 !== 3) d.data[i] = Math.round(arrotonda(originale.data[i] / 255, b) * 255);
    g.putImageData(d, 0, 0); tela.setAttribute("aria-label", "Un tramonto disegnato con " + 2 ** b + " gradazioni per colore");
    detto.replaceChildren("Ogni numero può valere ", h("b", null, (2 ** b) + " valori diversi"), ". Occupa ", h("b", null, conVirgola(b / 8 * 100, 0) + "%"), " dello spazio che serve a 8 bit.");
  }
  bit.e.addEventListener("input", disegna); disegna();
  return h("div", null, h("div", { class: "tela" }, tela), h("div", { class: "manopole" }, bit.nodo), detto);
}

/* velocità: per ogni token il modello rilegge i pesi, quindi il tetto è banda diviso file */
const tettoVelocita = (banda, file) => banda / file;
function velocita(id, testo) {
  const mac = scelta(id + "-macchina", "La macchina", [["70", "PC da ufficio: 70 GB al secondo"], ["154", "Portatile Mac M5: 154"], ["614", "Mac M5 Max: 614"], ["1792", "Scheda grafica RTX 5090: 1.792"]], "70"), file = scelta(id + "-file", "Il file del modello", [["2.7", "2,7 GB"], ["5", "5 GB"], ["18", "18 GB"], ["40", "40 GB"]], "5");
  const carta = h("p", { class: "macchina-da-scrivere" }), detto = h("p", { "aria-live": "polite" }), pezzi = testo.match(/\s*\S{1,5}/g); let giro = 0;
  const v = () => tettoVelocita(Number(mac.e.value), Number(file.e.value));
  function disegna() { giro++; via.textContent = "Guarda quanto corre"; carta.textContent = ""; const x = v(); detto.replaceChildren("Al massimo ", h("b", null, conVirgola(x, x < 10 ? 1 : 0) + " token al secondo"), ". Una pagina di risposta, circa 600 token, chiede almeno ", h("b", null, 600 / x < 90 ? Math.max(1, Math.round(600 / x)) + " secondi" : conVirgola(600 / x / 60) + " minuti"), "."); }
  async function corri() { const mio = ++giro, passo = 1000 / v(), da = performance.now(); let n = 0; while (n < pezzi.length && mio === giro) { n = Math.min(pezzi.length, Math.floor((performance.now() - da) / passo) + 1); carta.textContent = pezzi.slice(0, n).join(""); await attendi(Math.min(120, Math.max(16, passo))); } if (mio === giro) via.textContent = "Rivedi"; }
  const via = h("button", { class: "primo", onclick: corri }, "Guarda quanto corre");
  [mac.e, file.e].forEach(e => e.addEventListener("input", disegna)); disegna();
  return h("div", null, h("div", { class: "due-colonne" }, mac.nodo, file.nodo), h("div", { style: "margin-top:14px" }, detto), h("div", { class: "riga" }, via), carta);
}

/* che cosa esce dal computer, secondo gli interruttori accesi */
function uscite(id, voci) {
  const k = id + "-accesi", corpo = h("div"), accesi = () => deposito.leggi(k, []);
  function mostra() {
    const a = accesi(), fuori = voci.filter((_, i) => a.includes(i));
    corpo.replaceChildren(h("div", { class: "scelte" }, voci.map((v, i) => h("button", { role: "switch", "aria-checked": String(a.includes(i)), class: a.includes(i) ? "acceso" : "", onclick: () => deposito.scrivi(k, a.includes(i) ? a.filter(x => x !== i) : [...a, i]) }, h("span", null, h("b", null, a.includes(i) ? "Acceso. " : "Spento. "), v.nome)))),
      h("div", { class: "casa" }, h("div", { class: "dentro-casa" }, h("b", null, "Il tuo computer"), h("span", null, "Modello, domande, documenti, risposte")), h("div", { class: "fuori-casa", "aria-live": "polite" }, fuori.length ? fuori.map(v => h("p", null, h("b", null, v.verso + ": "), v.esce)) : h("p", null, h("b", null, "Non esce niente. "), "Puoi staccare la rete e continua a rispondere."))));
  }
  deposito.ascolta(k, mostra); mostra(); return corpo;
}

/* costi al mese: macchina in casa e servizio online */
function costoMensile({ macchina, anni, corrente, ore, tariffa }) { return macchina / (anni * 12) + corrente + ore * tariffa; }
function pareggio(id) {
  const C = [["macchina", "Quanto costa la macchina, in euro", 3000], ["anni", "Quanti anni la usi", 4], ["corrente", "Corrente, euro al mese", 15], ["ore", "Ore al mese per tenerla in ordine", 4], ["tariffa", "Quanto vale un'ora di quella persona", 35], ["online", "Spesa del servizio online, euro al mese", 60]];
  const campi = Object.fromEntries(C.map(([k, t, v]) => { const e = h("input", { type: "number", id: id + "-" + k, min: 0, inputmode: "numeric", value: v }); return [k, { e, nodo: h("div", { class: "campo" }, h("label", { for: e.id }, t), e) }]; })), esito = h("div", { "aria-live": "polite" });
  function mostra() {
    const x = Object.fromEntries(Object.entries(campi).map(([k, c]) => [k, Number(c.e.value)])), storto = Object.values(campi).some(c => c.e.value === "" || Number(c.e.value) < 0) || !x.anni;
    if (storto) { esito.replaceChildren(h("p", { class: "avviso" }, "Servono numeri positivi, e almeno un anno di uso.")); return; }
    const casa = costoMensile(x), m = Math.max(casa, x.online, 1), euro = v => Math.round(v).toLocaleString("it") + " € al mese", voci = [["Macchina", x.macchina / (x.anni * 12)], ["Corrente", x.corrente], ["Ore di una persona", x.ore * x.tariffa]];
    esito.replaceChildren(h("div", { class: "barre" }, barra("In casa", casa / m, "", euro(casa)), barra("Online", x.online / m, "coda", euro(x.online))), h("p", { style: "margin-top:12px" }, "In casa la voce più pesante è: ", h("b", null, voci.reduce((a, b) => b[1] > a[1] ? b : a)[0].toLowerCase()), ". Senza contare le ore, la macchina in casa costa ", h("b", null, euro(casa - x.ore * x.tariffa)), "."));
  }
  Object.values(campi).forEach(c => c.e.addEventListener("input", mostra)); mostra();
  return h("div", null, h("div", { class: "due-colonne" }, Object.values(campi).map(c => c.nodo)), esito);
}

/* caccia ai dati rimasti: si toccano le parole che fanno ancora riconoscere qualcuno */
function paroleRimaste(testo, resta) {
  const presi = []; for (const d of resta) { const intero = testo.indexOf(d); if (intero >= 0) presi.push([intero, intero + d.length]); else for (const p of d.split(" ")) { const i = testo.search(new RegExp("(?<![\\p{L}\\d])" + p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\p{L}\\d])", "u")); if (i >= 0) presi.push([i, i + p.length]); } }
  return [...testo.matchAll(/\S+/g)].map(m => ({ t: m[0], sua: presi.some(([a, b]) => m.index < b && m.index + m[0].length > a) }));
}
function caccia(id, lettere) {
  const corpo = h("div", { class: "percorso" }), kS = i => id + "-scelte-" + i, kF = i => id + "-chiusa-" + i; let i = Math.max(0, lettere.findIndex((_, k) => !deposito.leggi(kF(k), 0)));
  function mostra() {
    const l = lettere[i], parole = paroleRimaste(l.coperta, l.resta), s = deposito.leggi(kS(i), []), chiusa = deposito.leggi(kF(i), 0), sue = parole.map((p, k) => p.sua ? k : -1).filter(k => k >= 0), trovate = sue.filter(k => s.includes(k)).length;
    corpo.replaceChildren(...[h("span", { class: "piccolo" }, "Lettera " + (i + 1) + " di " + lettere.length),
      h("p", { class: "lettera" }, parole.flatMap((p, k) => [h("button", { "aria-pressed": String(s.includes(k)), disabled: !!chiusa, class: chiusa && p.sua ? (s.includes(k) ? "presa" : "sfuggita") : "", onclick: () => deposito.scrivi(kS(i), s.includes(k) ? s.filter(x => x !== k) : [...s, k]) }, p.t), " "])),
      chiusa ? h("div", { class: "spiega" }, h("b", null, sue.length ? "Erano rimaste " + sue.length + (sue.length === 1 ? " parola" : " parole") + ": ne hai trovate " + trovate + "." : "Il modello aveva coperto tutto."), h("p", null, l.nota)) : h("div", { class: "riga" }, h("button", { class: "primo", onclick: () => deposito.scrivi(kF(i), 1) }, "Controlla"), h("span", { class: "piccolo" }, s.length ? "Parole segnate: " + s.length : "Se è tutto coperto, controlla subito.")),
      h("div", { class: "riga" }, i > 0 && h("button", { onclick: () => { i--; mostra(); } }, "Lettera precedente"), !!chiusa && i < lettere.length - 1 && h("button", { class: "primo", onclick: () => { i++; mostra(); } }, "Prossima lettera"))].filter(Boolean));
  }
  lettere.forEach((_, k) => { deposito.ascolta(kS(k), mostra); deposito.ascolta(kF(k), mostra); }); mostra(); return corpo;
}

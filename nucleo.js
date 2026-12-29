"use strict";
/* Nucleo della piattaforma: elementi, salvataggio, navigazione e forme riusabili.
   I contenuti stanno in un file per modulo, che aggiunge un oggetto a SETTIMANE (il nome è rimasto dalla prima versione a settimane). */
const SETTIMANE = [];

/* ---- elementi ---- */
function h(nome, attributi, ...figli) {
  const e = document.createElement(nome);
  for (const [k, v] of Object.entries(attributi || {})) {
    if (v === false || v == null) continue;
    if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (k === "class") e.className = v;
    else e.setAttribute(k, v === true ? "" : v);
  }
  e.append(...figli.flat(Infinity).filter(x => x != null && x !== false));
  return e;
}
const link = (testo, url) => h("a", { href: url, target: "_blank", rel: "noreferrer" }, testo);
const fonte = (testo, url) => h("span", { class: "fonte" }, " ", link("Fonte: " + testo, url));
const attendi = ms => new Promise(r => setTimeout(r, ms));
const minuti = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");

/* ---- salvataggio: solo nel browser di chi studia, niente esce dalla pagina ---- */
const deposito = {
  dati: {}, ascolti: {},
  chiave: k => "formazione-ia-2027/" + k,
  apriLocale() {
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const n = localStorage.key(i);
        if (n.startsWith("formazione-ia-2027/s")) { const x = JSON.parse(localStorage.getItem(n)); if (x && typeof x.t === "number") this.dati[n.slice(19)] = x; }
      }
    } catch { /* senza memoria del browser la pagina funziona lo stesso */ }
  },
  tieni(k) { try { localStorage.setItem(this.chiave(k), JSON.stringify(this.dati[k])); return true; } catch { stato("Questo browser non conserva le risposte: scaricale prima di chiudere."); return false; } },
  leggi(k, vuoto = "") { return this.dati[k]?.v ?? vuoto; },
  scrivi(k, v) {
    if (JSON.stringify(this.dati[k]?.v) === JSON.stringify(v)) return;
    this.dati[k] = { v, t: Date.now() }; this.tieni(k); this.avvisa(k);
  },
  /* una voce di progetto conta se ha del testo: un campo vuoto non è una risposta */
  pieno(x) { const v = x?.v; return typeof v === "string" ? v.trim() !== "" : !!(v && v.testo); },
  /* le copie di un progetto messe da parte da un caricamento */
  copie(s) { const v = this.dati[s + "-progaltra"]?.v; return Array.isArray(v?.copie) ? v.copie.map(c => ({ ...c })) : v?.campi ? [{ quando: v.quando, campi: v.campi }] : []; },
  /* unisce le risposte di un altro dispositivo: per ogni voce resta la più recente.
     I campi di un progetto sono una consegna sola, e per loro la decisione è una sola. Se il file concorda con ciò che c'è qui, si prendono le voci
     che mancano. Se due risposte compilate divergono non si sa quale prosegua l'altra, e la data non lo dice: resta la copia di qui, quella del file
     si aggiunge intera alle copie messe da parte, e sceglie chi studia. Niente viene sostituito né cancellato. */
  unisci(altri) {
    let n = 0; const fermi = new Set(), valida = (k, x) => /^s\d\d-[\w-]+$/.test(k) && x && typeof x.t === "number" && "v" in x, uguale = (p, q) => JSON.stringify(p) === JSON.stringify(q);
    this.messeDaParte = [];
    /* due consegne sono la stessa se hanno gli stessi campi compilati con gli stessi testi: non contano le date né l'ordine in cui i campi sono scritti */
    const impronta = c => JSON.stringify(Object.keys(c || {}).filter(k => this.pieno(c[k])).sort().map(k => [k, c[k].v]));
    for (const s of new Set(Object.keys(altri).map(k => /^(s\d\d)-prog(?:-|altra$)/.exec(k)?.[1]).filter(Boolean))) {
      const P = s + "-prog-", K = s + "-progaltra", prendi = d => Object.fromEntries(Object.entries(d).filter(([k, x]) => k.startsWith(P) && valida(k, x) && this.pieno(x)));
      const mia = prendi(this.dati), loro = prendi(altri), arrivate = [];
      Object.keys(altri).filter(k => k.startsWith(P) || k === K).forEach(k => fermi.add(k));
      /* le copie che l'altro dispositivo aveva già messo da parte arrivano con il file */
      const v = altri[K]?.v; for (const c of Array.isArray(v?.copie) ? v.copie : v?.campi ? [v] : []) if (c && c.campi && typeof c.campi === "object") arrivate.push({ quando: c.quando, campi: c.campi });
      if (Object.keys(loro).length) {
        if (!Object.keys(loro).some(k => mia[k] && !uguale(mia[k].v, loro[k].v))) { for (const [k, x] of Object.entries(loro)) if (!mia[k]) { this.dati[k] = { v: x.v, t: x.t }; this.tieni(k); n++; } }
        else { arrivate.push({ quando: new Date().toISOString(), campi: loro }); this.messeDaParte.push(s); }
      }
      /* deciso che cosa resta in pagina, da parte va una volta sola ogni consegna diversa da quella */
      const attiva = impronta(prendi(this.dati)), prima = this.copie(s), viste = new Set([attiva]), dopo = [];
      for (const c of [...prima, ...arrivate]) { const x = impronta(c.campi); if (x === "[]" || viste.has(x)) continue; viste.add(x); dopo.push(c); }
      if (!uguale(prima, dopo)) { this.dati[K] = { v: dopo.length ? { copie: dopo } : null, t: Date.now() }; this.tieni(K); if (dopo.length > prima.length) n++; }
    }
    for (const [k, x] of Object.entries(altri)) if (valida(k, x) && !fermi.has(k)) {
      const mio = this.dati[k];
      /* una prova tiene l'elenco dei suoi tentativi: quelli dell'altro dispositivo si aggiungono ai miei, e per lo stesso tentativo resta la versione più recente */
      if (Array.isArray(x.v?.t) && Array.isArray(mio?.v?.t)) {
        const [prima, poi] = mio.t >= x.t ? [x, mio] : [mio, x], per = new Map(); for (const a of [...prima.v.t, ...poi.v.t]) per.set(a.nato ?? JSON.stringify(a), a);
        const t = [...per.values()].sort((a, b) => (a.nato ?? 0) - (b.nato ?? 0));
        if (JSON.stringify(t) !== JSON.stringify(mio.v.t)) { this.dati[k] = { v: { ...poi.v, t }, t: Math.max(mio.t, x.t) }; this.tieni(k); n++; }
      } else if (!(mio?.t >= x.t)) { this.dati[k] = { v: x.v, t: x.t }; this.tieni(k); n++; }
    }
    return n;
  },
  ascolta(k, f) { (this.ascolti[k] ??= []).push(f); },
  avvisa(k) { (this.ascolti[k] || []).forEach(f => f(this.leggi(k))); }
};
/* le altre copie di un progetto, messe da parte da un caricamento: ognuna si scarica, si scambia con quella in pagina, si elimina */
function altraCopia(s) {
  const K = s + "-progaltra", P = s + "-prog-", nodo = h("div", { "aria-live": "polite" });
  const testo = campi => Object.keys(campi).sort().map(k => (/\d$/.test(k) ? "Campo " + k.slice(-1) : "Registrazione") + "\n" + (typeof campi[k].v === "string" ? campi[k].v : "[" + String(campi[k].v.quando).slice(0, 16).replace("T", " alle ") + " UTC]\n" + campi[k].v.testo)).join("\n\n");
  const scarica = c => { const u = URL.createObjectURL(new Blob(["PROGETTO: UNA COPIA MESSA DA PARTE\n\n" + testo(c.campi)], { type: "text/plain;charset=utf-8" })), a = h("a", { href: u, download: "Formazione IA - copia del progetto.txt" }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); };
  const salva = copie => deposito.scrivi(K, copie.length ? { copie } : null);
  const scambia = i => {
    const copie = deposito.copie(s), c = copie[i], mia = Object.fromEntries(Object.entries(deposito.dati).filter(([k, x]) => k.startsWith(P) && deposito.pieno(x)));
    for (const k of Object.keys(deposito.dati).filter(k => k.startsWith(P))) { delete deposito.dati[k]; try { localStorage.removeItem(deposito.chiave(k)); } catch { /* senza memoria del browser non c'è niente da togliere */ } }
    for (const [k, x] of Object.entries(c.campi)) { deposito.dati[k] = x; deposito.tieni(k); }
    if (Object.keys(mia).length) copie[i] = { quando: new Date().toISOString(), campi: mia }; else copie.splice(i, 1);
    salva(copie); location.reload();
  };
  const inizio = c => { const k = Object.keys(c.campi).sort().find(k => typeof c.campi[k].v === "string"), x = k ? c.campi[k].v.trim().replace(/\s+/g, " ") : ""; return x ? ": comincia con «" + x.slice(0, 60) + (x.length > 60 ? "…" : "") + "»" : ""; };
  const mostra = () => {
    const copie = deposito.copie(s).filter(c => c && c.campi && Object.keys(c.campi).length); if (!copie.length) { nodo.replaceChildren(); return; }
    nodo.replaceChildren(h("div", { class: "avviso" },
      h("p", null, h("b", null, copie.length === 1 ? "C'è un'altra copia di questo progetto. " : "Ci sono " + copie.length + " altre copie di questo progetto. "), (copie.length === 1 ? "È arrivata con le risposte caricate ed è diversa dalla tua. Non le ho unite" : "Sono arrivate con le risposte caricate e sono diverse dalla tua. Non le ho unite") + ", perché i campi di due esercizi si sarebbero mescolati: qui sotto resta la tua."),
      copie.map((c, i) => { let certo = false; const via = h("button", { onclick: () => { if (!certo) { certo = true; via.textContent = "Conferma: elimina questa copia"; return; } const tutte = deposito.copie(s); tutte.splice(i, 1); salva(tutte); } }, "Elimina questa copia");
        return h("div", { class: "copia-progetto" }, h("p", { class: "piccolo" }, "Copia del " + new Date(c.quando).toLocaleString("it", { dateStyle: "long", timeStyle: "short" }) + inizio(c)), h("div", { class: "riga" }, h("button", { onclick: () => scarica(c) }, "Scarica questa copia"), h("button", { onclick: () => scambia(i) }, "Passa a questa copia"), via)); }),
      h("p", { class: "piccolo" }, "Passando a un'altra copia, quella che vedi ora viene messa da parte al suo posto.")));
  };
  deposito.ascolta(K, mostra); mostra(); return nodo;
}
/* risposte già scritte in un campo che la lezione, nella forma nuova, non mostra più: il campo originale torna in fondo alla lezione, con la sua domanda */
function risposteDiPrima(articolo, prefisso, originale) {
  const chiavi = Object.keys(deposito.dati).filter(k => k.startsWith(prefisso) && typeof deposito.dati[k].v === "string" && deposito.dati[k].v.trim() && !articolo.querySelector("[id='" + k + "']"));
  if (!chiavi.length || typeof originale !== "function") return null;
  const piatto = x => (Array.isArray(x) ? x.flatMap(piatto) : typeof x === "function" ? piatto(x()) : [x]), vecchi = h("div", null, piatto(originale()).filter(x => x instanceof Node));
  const pezzi = chiavi.map(k => { const c = vecchi.querySelector("[id='" + k + "']")?.closest(".campo"); if (!c) return null; const p = c.parentElement; return p === vecchi || p.querySelectorAll(".campo").length > 1 ? c : p; }).filter(Boolean);
  if (!pezzi.length) return null;
  return h("div", { class: "banco risposte-di-prima" }, h("p", null, h("b", null, pezzi.length === 1 ? "Una tua risposta di prima. " : "Le tue risposte di prima. "), "L'avevi scritta quando questa domanda aveva un campo per rispondere: ora la domanda è diventata il caso a passi. Quello che hai scritto resta qui, e puoi ancora cambiarlo."), pezzi);
}
/* copia un testo negli appunti e lo dice sul pulsante */
function copiatore(etichetta, leggiTesto, classe) {
  const b = h("button", { class: classe }, etichetta);
  b.addEventListener("click", async () => {
    const testo = leggiTesto(); let fatto = true;
    try { await navigator.clipboard.writeText(testo); }
    catch { const x = h("textarea", { style: "position:fixed;opacity:0" }); x.value = testo; document.body.append(x); x.select(); try { fatto = document.execCommand("copy"); } catch { fatto = false; } x.remove(); }
    b.textContent = fatto ? "Copiato" : "Copia non riuscita"; setTimeout(() => { b.textContent = etichetta; }, 1800);
  });
  return b;
}
function stato(t) { document.getElementById("stato").textContent = t; }

/* ---- forme riusabili ---- */
function campo(id, etichetta, opzioni = {}) {
  const e = opzioni.numero
    ? h("input", { type: "number", id, min: 0, max: opzioni.numero, inputmode: "numeric" })
    : h("textarea", { id, style: opzioni.alto ? "min-height:" + opzioni.alto + "px" : null, placeholder: opzioni.esempio });
  e.value = deposito.leggi(id);
  e.addEventListener("input", () => deposito.scrivi(id, e.value));
  deposito.ascolta(id, v => { if (document.activeElement !== e && e.value !== v) e.value = v; });
  return h("div", { class: "campo" }, h("label", { for: id }, etichetta), e);
}
/* apre il modulo: di che cosa si parla, a che cosa serve, che cosa si saprà fare, le parole da conoscere prima */
function introduzione({ cosa, perche, saprai, parole }) {
  return h("section", { class: "tappa introduzione" }, h("div", { class: "capo" }, h("span", null, "Per cominciare"), h("span", null, "2 min")), h("h2", null, "Di che cosa si parla"), cosa.map(x => h("p", null, x)),
    h("h3", null, "Perché ti serve"), h("p", null, perche), h("h3", null, "Alla fine saprai"), h("ul", null, saprai.map(x => h("li", null, x))),
    h("h3", null, "Parole che incontrerai subito"), h("ul", { class: "parole" }, parole.map(([p, x]) => h("li", null, h("b", null, p), h("span", null, x)))));
}
const PERCHE_INDOVINARE = "Scrivi un numero a istinto: non è una verifica, e non c'è niente che dovresti già sapere. Provare a indovinare aiuta a ricordare meglio la risposta vera, quando la trovi. Se non ti va, passa al podcast.";
function tappa({ id, forma, minuti: m, titolo, facoltativa }, ...contenuto) {
  if (facoltativa) return h("section", { class: "tappa", id }, h("div", { class: "capo" }, h("span", null, forma + ", facoltativa"), h("span", null, m + " min")), h("h2", null, titolo), contenuto);
  const b = h("button", { onclick: () => deposito.scrivi(id + "-fatto", deposito.leggi(id + "-fatto", 0) ? 0 : 1) });
  const mostra = () => { const f = deposito.leggi(id + "-fatto", 0); b.textContent = f ? "✓ Fatto" : "Segna come fatto"; b.setAttribute("aria-pressed", f ? "true" : "false"); };
  deposito.ascolta(id + "-fatto", () => { mostra(); aggiornaAvanzamento(); }); mostra();
  return h("section", { class: "tappa", id, "data-tappa": id }, h("div", { class: "capo" }, h("span", null, forma), h("span", null, m + " min")), h("h2", null, titolo), contenuto, h("div", { class: "finito" }, b));
}
/* domanda a scelta: prima si risponde, poi si apre la spiegazione */
function prevedi(id, domanda, scelte, spiegazione, alClic) {
  const esito = h("div", { class: "spiega", hidden: true }, spiegazione);
  const bottoni = scelte.map((s, i) => h("button", { onclick: () => { deposito.scrivi(id, i); alClic?.(); } }, s));
  const mostra = () => { const v = deposito.leggi(id, -1); bottoni.forEach((b, i) => b.setAttribute("aria-pressed", String(i === v))); esito.hidden = v < 0; };
  deposito.ascolta(id, mostra); mostra();
  return h("div", { class: "campo" }, h("p", null, h("b", null, domanda)), h("div", { class: "scelte" }, bottoni), esito);
}
/* domande in fila, una alla volta: la successiva si apre dopo la risposta */
function percorso(domande) {
  let i = 0;
  const conta = h("span", { class: "piccolo" }), prima = h("button", { onclick: () => { i--; mostra(); } }, "Indietro"), poi = h("button", { onclick: () => { i++; mostra(); } }, "Prossima domanda");
  const nodi = domande.map(([id, ...resto]) => { deposito.ascolta(id, () => mostra()); return prevedi(id, ...resto); });
  function mostra() {
    nodi.forEach((n, k) => { n.hidden = k !== i; }); conta.textContent = "Domanda " + (i + 1) + " di " + domande.length;
    prima.hidden = i === 0; poi.hidden = i === domande.length - 1 || deposito.leggi(domande[i][0], -1) < 0;
  }
  mostra();
  return h("div", { class: "percorso" }, conta, nodi, h("div", { class: "riga" }, prima, poi));
}
/* ---- podcast ---- */
function podcast(id, url, dati) {
  const a = h("audio", { controls: true, preload: "metadata", src: url });
  let ripiego = false;
  a.addEventListener("error", async () => {
    if (ripiego) return; ripiego = true;
    try { a.src = URL.createObjectURL(await (await fetch(url)).blob()); } catch { messaggio.textContent = "L'audio non si è caricato. Ricarica la pagina."; }
  });
  const messaggio = h("span", { role: "status", class: "piccolo" });
  const vai = s => { a.currentTime = s; a.play().catch(() => {}); };
  const capitoli = dati.capitoli.map(c => h("button", { onclick: () => vai(c.da) }, c.titolo, h("time", null, minuti(c.da))));
  const battute = dati.capitoli.flatMap(c => c.righe.map(r => ({ ...r, e: r.chi === "P" ? h("p", { class: "piccolo", style: "margin-top:10px" }, "Pausa per rispondere") : h("p", { class: "battuta" + (r.chi === "B" ? " lui" : "") }, r.testo) })));
  let ultimo = -1;
  a.addEventListener("timeupdate", () => {
    const t = a.currentTime, i = dati.capitoli.findLastIndex(c => c.da <= t + .1);
    capitoli.forEach((b, k) => k === i ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"));
    const n = battute.findLastIndex(b => b.da <= t + .1); battute.forEach((b, k) => b.e.classList.toggle("ora", k === n));
    if (Math.abs(t - ultimo) > 10) { ultimo = t; deposito.scrivi(id + "-minuto", Math.floor(t)); }
  });
  a.addEventListener("loadedmetadata", () => { const m = deposito.leggi(id + "-minuto", 0); if (m > 5 && m < a.duration - 10 && a.currentTime < 1) a.currentTime = m; });
  a.addEventListener("play", () => { if ("mediaSession" in navigator && window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({ title: dati.titolo, album: "Formazione IA 2027" }); });
  const velocita = h("select", { "aria-label": "Velocità", style: "width:auto;margin:0", onchange: () => { a.playbackRate = Number(velocita.value); } }, [["1", "Velocità normale"], ["1.15", "Un po' più veloce"], ["1.3", "Veloce"]].map(([v, t]) => h("option", { value: v }, t)));
  const scarica = h("a", { class: "bottone", href: url, download: "Formazione IA - " + dati.titolo + ".mp3" }, "Scarica l'audio");
  return h("div", null, a, h("div", { class: "riga" }, velocita, scarica, messaggio), h("ul", { class: "capitoli" }, capitoli.map(b => h("li", null, b))), h("details", null, h("summary", null, "Leggi il testo"), battute.map(b => b.e)));
}

/* ---- barre di probabilità ---- */
const percento = p => p > 0 && p < .001 ? "meno dello 0,1%" : (p * 100).toLocaleString("it", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + "%";
const nomeToken = t => t.trim() === "**" ? "** (grassetto)" : /^\n+$/.test(t) ? "(a capo)" : t.trim() === "" ? "(spazio)" : t.trim();
function barra(nome, p, classe = "", valore = percento(p)) {
  const i = h("i"); i.style.width = (p * 100).toFixed(2) + "%";
  return h("div", { class: "barra " + classe }, h("span", null, nome), h("span", { class: "v" }, valore), h("span", { class: "traccia" }, p > 0 && i));
}

/* ---- animazione: come nasce una frase, un token alla volta ---- */
function animazione(catena) {
  const FASI = ["Legge", "Calcola", "Estrae", "Aggiunge"], quieto = matchMedia("(prefers-reduced-motion: reduce)");
  const frase = h("p", { class: "frase" }), didascalia = h("p", { class: "didascalia" }), barre = h("div", { class: "barre" });
  const fasi = FASI.map(f => h("li", null, f)), nastro = h("div", { class: "nastro" }), ago = h("div", { class: "ago" }), lotteria = h("div", { class: "lotteria" }, ago, nastro);
  let passo = 0, fase = 0, corre = false, giro = 0;
  const testo = t => t.replace(/^ /, "");
  function disegna() {
    const s = catena.storia[passo], fine = !s;
    const fatti = catena.storia.slice(0, passo + (fase === 3 ? 1 : 0)).map(x => x.scelto);
    frase.replaceChildren(document.createTextNode(catena.frase + " "), ...fatti.map((t, i) => h("span", { class: fase === 3 && i === fatti.length - 1 ? "nuovo" : "" }, testo(t))));
    fasi.forEach((f, i) => !fine && i === fase ? f.setAttribute("aria-current", "step") : f.removeAttribute("aria-current"));
    barre.style.visibility = fine ? "hidden" : "visible"; lotteria.style.visibility = fase >= 1 && !fine ? "visible" : "hidden";
    if (fine) { didascalia.textContent = "Nove token, nove estrazioni. Con altre estrazioni la frase sarebbe stata diversa."; return; }
    const resto = Math.max(0, 1 - s.top.reduce((x, [, p]) => x + p, 0));
    barre.replaceChildren(...(fase === 0 ? Array.from({ length: s.top.length + 1 }, () => barra("…", 0, "fuori", "")) : [...s.top.map(([t, p]) => barra(nomeToken(t), p)), barra("Tutti gli altri", resto, "coda")]));
    const parti = [...s.top.map(([t, p]) => [t, p]), [null, resto]];
    nastro.replaceChildren(...parti.map(([t, p]) => { const i = h("i", { class: fase >= 2 && t === s.scelto ? "vince" : "" }); i.style.flex = String(Math.max(p, .0001)); return i; }));
    const k = s.top.findIndex(([t]) => t === s.scelto), prima = s.top.slice(0, k).reduce((x, [, p]) => x + p, 0), centro = (prima + s.top[k][1] / 2) * 100;
    if (fase === 2) {
      if (!quieto.matches) ago.animate([{ left: "0%" }, { left: "100%" }, { left: "8%" }, { left: centro + "%" }], { duration: 1500, easing: "ease-in-out" });
      ago.style.left = centro + "%";
    } else ago.style.left = fase > 2 ? centro + "%" : "0%";
    const primo = s.top[0], nome = nomeToken(s.scelto);
    didascalia.textContent = [
      passo === 0 ? "Il modello legge la frase che gli diamo." : "Rilegge tutto dall'inizio, compreso il token appena aggiunto.",
      "Per ogni token del vocabolario calcola quanto è probabile che venga dopo. Il primo è «" + nomeToken(primo[0]) + "», " + percento(primo[1]) + ".",
      s.scelto === primo[0] ? "Estrae: esce «" + nome + "», il più probabile." : "Estrae: esce «" + nome + "», che aveva " + percento(s.top[k][1]) + ". Il più probabile era «" + nomeToken(primo[0]) + "».",
      /^[a-z]/i.test(s.scelto) ? "Aggiunge «" + nome + "» al pezzo precedente: una parola può essere fatta di più token." : "Aggiunge «" + nome + "» al testo e ricomincia."][fase];
  }
  const avanti = () => { if (passo >= catena.storia.length) { passo = 0; fase = 0; } else if (++fase > 3) { fase = 0; passo++; } disegna(); };
  async function riproduci() {
    corre = !corre; suona.textContent = corre ? "Ferma" : "Avvia"; if (!corre) { giro++; return; }
    const mio = ++giro; if (passo >= catena.storia.length) { passo = 0; fase = 0; disegna(); }
    while (corre && mio === giro && passo < catena.storia.length) { await attendi(fase === 2 ? 2900 : fase === 1 ? 2600 : 1700); if (mio !== giro) return; avanti(); }
    if (mio === giro) { corre = false; suona.textContent = "Rivedi"; }
  }
  const suona = h("button", { class: "primo", onclick: riproduci }, "Avvia");
  const manuale = h("button", { onclick: () => { if (corre) riproduci(); avanti(); } }, "Un passo avanti");
  disegna();
  return h("div", null, h("div", { class: "palco" }, frase, h("ol", { class: "fasi" }, fasi), didascalia, barre, lotteria), h("div", { class: "riga" }, suona, manuale));
}

/* ---- divisore di token (o200k_base) ---- */
const TAGLIO = /[^\r\n\p{L}\p{N}]?[\p{Lu}\p{Lt}\p{Lm}\p{Lo}\p{M}]*[\p{Ll}\p{Lm}\p{Lo}\p{M}]+(?:'[sS]|'[tT]|'[rR][eE]|'[vV][eE]|'[mM]|'[lL][lL]|'[dD])?|[^\r\n\p{L}\p{N}]?[\p{Lu}\p{Lt}\p{Lm}\p{Lo}\p{M}]+[\p{Ll}\p{Lm}\p{Lo}\p{M}]*(?:'[sS]|'[tT]|'[rR][eE]|'[vV][eE]|'[mM]|'[lL][lL]|'[dD])?|\p{N}{1,3}| ?[^\s\p{L}\p{N}]+[\r\n/]*|\s*[\r\n]+|\s+(?!\S)|\s+/gu;
let ranghi = null;
const caricaVocabolario = () => ranghi ??= fetch("dati/vocabolario.csv").then(r => { if (!r.ok) throw new Error("vocabolario"); return r.text(); }).then(t => new Map(t.trim().split("\n").slice(1).map((b, i) => [atob(b), i])));
function dividi(testo, mappa) {
  const uscita = [], codifica = new TextEncoder();
  for (const [pezzo] of testo.matchAll(TAGLIO)) {
    const parti = Array.from(codifica.encode(pezzo), b => String.fromCharCode(b));
    if (mappa.has(parti.join(""))) { uscita.push(parti.join("")); continue; }
    while (parti.length > 1) {
      let dove = -1, minimo = Infinity;
      for (let i = 0; i < parti.length - 1; i++) { const r = mappa.get(parti[i] + parti[i + 1]); if (r !== undefined && r < minimo) { minimo = r; dove = i; } }
      if (dove < 0) break;
      parti.splice(dove, 2, parti[dove] + parti[dove + 1]);
    }
    uscita.push(...parti);
  }
  return uscita;
}
const leggibile = b => { try { return new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(b, c => c.charCodeAt(0))); } catch { return "·"; } };
function divisore(id, esempi) {
  const casella = h("textarea", { id, spellcheck: "false", "aria-label": "Testo da dividere" }), pezzi = h("div", { class: "pezzi" }), conta = h("p", { class: "conta", "aria-live": "polite" }, "Carico il vocabolario…");
  casella.value = esempi[0][1];
  async function mostra() {
    let m; try { m = await caricaVocabolario(); } catch { ranghi = null; conta.textContent = "Il vocabolario non si è caricato. Ricarica la pagina."; return; }
    const testo = casella.value.slice(0, 6000), t = dividi(testo, m), parole = (testo.match(/\S+/g) || []).length;
    pezzi.replaceChildren(...t.slice(0, 1200).map(x => h("span", null, leggibile(x))));
    conta.replaceChildren(h("b", null, t.length.toLocaleString("it")), " token per " + parole.toLocaleString("it") + (parole === 1 ? " parola" : " parole"));
  }
  let timer; casella.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(mostra, 150); });
  mostra();
  return h("div", null, casella, h("div", { class: "riga" }, esempi.map(([n, t]) => h("button", { onclick: () => { casella.value = t; mostra(); } }, n))), pezzi, conta);
}

/* ---- simulatore di temperatura ---- */
function distribuzione(d, T, soglia) {
  const voci = d.top.map(([t, l]) => ({ t, n: 1, l })).concat(d.coda.map(([l, n]) => ({ t: null, n, l })));
  if (T === 0) return { singole: d.top.map(([t], i) => ({ t, p: i ? 0 : 1 })), coda: 0, restano: 1, raccolta: 1 };
  const pesi = voci.map(v => Math.exp(v.l / T)), somma = voci.reduce((s, v, i) => s + v.n * pesi[i], 0);
  let presa = 0, coda = 0, restano = 0; const singole = [];
  voci.forEach((v, i) => {
    const p = pesi[i] / somma, quante = soglia >= 1 ? v.n : Math.max(0, Math.min(v.n, Math.ceil((soglia - presa) / p - 1e-9)));
    presa += quante * p; restano += quante;
    if (v.t === null) coda += quante * p; else singole.push({ t: v.t, p: quante * p });
  });
  singole.forEach(s => { s.p /= presa; });
  return { singole, coda: coda / presa, restano, raccolta: presa };
}
function simulatore(id, frasi) {
  const scelta = h("select", { id: id + "-frase" }, frasi.map((f, i) => h("option", { value: i }, f.frase + "…")));
  const temp = h("input", { type: "range", id: id + "-temp", min: 0, max: 2, step: .1, value: 1 }), topp = h("input", { type: "range", id: id + "-topp", min: 10, max: 100, step: 5, value: 100 });
  const vT = h("output"), vP = h("output"), barre = h("div", { class: "barre" }), taglio = h("p", { class: "nota" }), estratti = h("div", { class: "estratti" }), riassunto = h("p", { "aria-live": "polite", style: "margin-top:8px" });
  let ora;
  function disegna() {
    const d = frasi[Number(scelta.value)], T = Number(temp.value), s = Number(topp.value) / 100;
    vT.textContent = T.toLocaleString("it", { minimumFractionDigits: 1 }); vP.textContent = Math.round(s * 100) + "%";
    ora = distribuzione(d, T, s);
    const visti = ora.singole.slice(0, 7), altri = ora.singole.slice(7).reduce((x, v) => x + v.p, 0) + ora.coda;
    barre.replaceChildren(...visti.map(v => barra(nomeToken(v.t), v.p, v.p ? "" : "fuori", v.p ? undefined : "escluso")), barra("Tutti gli altri token", altri, altri ? "coda" : "fuori", altri ? undefined : "esclusi"));
    const n = x => x.toLocaleString("it");
    taglio.textContent = T === 0 ? "A temperatura zero resta un token solo: il più probabile." : s >= 1 ? "Partecipano tutti i " + n(d.voci) + " token del vocabolario." : "Restano circa " + n(ora.restano) + " token su " + n(d.voci) + ". Prima del taglio raccoglievano il " + Math.round(ora.raccolta * 100) + "% della probabilità; ora si dividono il 100%.";
    estratti.replaceChildren(); riassunto.textContent = "";
  }
  const estraiUno = () => { let x = Math.random(); for (const v of ora.singole) if (v.p > 0 && (x -= v.p) < 0) return nomeToken(v.t); return ora.coda > 0 ? "un altro" : nomeToken(ora.singole[0].t); };
  const estrai = () => {
    const e = Array.from({ length: 10 }, estraiUno), conta = new Map(); e.forEach(x => conta.set(x, (conta.get(x) || 0) + 1));
    estratti.replaceChildren(...e.map(x => h("span", null, x))); riassunto.textContent = [...conta].sort((a, b) => b[1] - a[1]).map(([x, n]) => x + " " + n).join(", ") + ".";
  };
  const imposta = (f, T, s) => { scelta.value = f; temp.value = T; topp.value = s; disegna(); };
  [scelta, temp, topp].forEach(e => e.addEventListener("input", disegna)); disegna();
  const corpo = h("div", null, h("label", { for: scelta.id, class: "piccolo" }, "Frase da continuare"), h("br"), scelta,
    h("div", { class: "manopole" }, h("div", null, h("label", { for: temp.id }, "Temperatura", vT), temp), h("div", null, h("label", { for: topp.id }, "Top-p", vP), topp)),
    barre, taglio, h("div", { class: "riga" }, h("button", { class: "primo", onclick: estrai }, "Estrai 10 volte"), h("button", { onclick: () => imposta(scelta.value, 1, 100) }, "Riporta a 1")), estratti, riassunto);
  return { corpo, imposta };
}

/* ---- risposte vere, registrate prima: si scoprono dopo aver previsto ---- */
function registrate(id, { testo, conta, bottone = "Mostra le risposte", richiesta = "Leggi la richiesta" }) {
  const totale = conta.reduce((s, [, n]) => s + n, 0), corpo = h("div", { "aria-live": "polite" });
  const mostra = () => corpo.replaceChildren(deposito.leggi(id, 0) ? h("div", { class: "barre" }, conta.map(([x, n], i) => barra(x, n / totale, i ? "coda" : "", n + " su " + totale))) : h("div", { class: "riga" }, h("button", { class: "primo", onclick: () => deposito.scrivi(id, 1) }, bottone)));
  deposito.ascolta(id, mostra); mostra();
  return h("div", null, h("details", null, h("summary", null, richiesta), h("p", { class: "testo" }, testo), h("div", { class: "riga" }, copiatore("Copia la richiesta", () => testo))), corpo);
}
/* ---- la prova di chi studia, con l'assistente che preferisce: qui si segnano solo le risposte ---- */
function tuaProva(id, leggiTesto, volte = 10) {
  const segni = h("div", { class: "segni" }), esito = h("p", { class: "esito", "aria-live": "polite" }), nuova = h("input", { type: "text", id: id + "-nuova", maxlength: 60, autocomplete: "off" }), via = h("button", { type: "submit" }, "Aggiungi"), daCapo = h("button", { type: "button", onclick: () => deposito.scrivi(id, []) }, "Ricomincia");
  const uniforma = x => { const p = x.trim().replace(/[.!\s]+$/, "").replace(/\s+/g, " "); return p.includes(" ") ? p : p.charAt(0).toUpperCase() + p.slice(1).toLowerCase(); };
  const modulo = h("form", { onsubmit: e => { e.preventDefault(); const x = uniforma(nuova.value); if (!x) return; deposito.scrivi(id, [...deposito.leggi(id, []), x]); nuova.value = ""; nuova.focus(); } }, h("label", { for: nuova.id, class: "piccolo" }, "Risposta ricevuta"), h("div", { class: "riga", style: "margin-top:4px" }, nuova, via));
  function mostra() {
    const r = deposito.leggi(id, []), conta = new Map(); r.forEach(x => conta.set(x, (conta.get(x) || 0) + 1)); const ordine = [...conta].sort((a, b) => b[1] - a[1]).map(([x]) => x);
    segni.replaceChildren(...r.map(x => h("span", { class: "g" + Math.min(2, ordine.indexOf(x)) }, x))); esito.textContent = r.length ? r.length + (r.length === 1 ? " risposta: " : " risposte: ") + ordine.map(x => x + " " + conta.get(x)).join(", ") + "." : "";
    modulo.hidden = r.length >= volte; daCapo.hidden = !r.length;
  }
  deposito.ascolta(id, mostra); mostra();
  return h("div", null, h("div", { class: "riga" }, copiatore("Copia la richiesta", leggiTesto)), modulo, segni, esito, h("div", { class: "riga" }, daCapo));
}

/* ---- carte di ripasso ---- */
const GIORNO = 864e5, ATTESE = [7, 30, 90];
function carteDaFare(s) { const o = Date.now(); return s.carte.map((c, i) => ({ ...c, k: s.id + "-carta-" + i })).filter(c => (deposito.leggi(c.k, null)?.quando ?? 0) <= o); }
function mazzo(s) {
  const corpo = h("div", { class: "mazzo" }); let coda = null, girata = false;
  function mostra() {
    coda ??= carteDaFare(s); const c = coda[0];
    if (!c) {
      const prossima = Math.min(...s.carte.map((_, i) => deposito.leggi(s.id + "-carta-" + i, null)?.quando ?? Infinity));
      corpo.replaceChildren(h("p", { class: "domanda" }, "Per oggi hai finito."), h("p", null, Number.isFinite(prossima) ? "La prossima carta torna il " + new Date(prossima).toLocaleDateString("it", { day: "numeric", month: "long" }) + "." : ""), h("div", null, h("button", { onclick: () => { coda = s.carte.map((x, i) => ({ ...x, k: s.id + "-carta-" + i })); mostra(); } }, "Ripassale tutte adesso"))); return;
    }
    const dopo = bene => { const v = deposito.leggi(c.k, null) || { livello: 0 }, l = bene ? Math.min(v.livello + 1, 3) : 0; deposito.scrivi(c.k, { livello: l, quando: Date.now() + (bene ? ATTESE[l - 1] : 1) * GIORNO }); coda.shift(); girata = false; mostra(); };
    corpo.replaceChildren(h("p", { class: "piccolo" }, coda.length === 1 ? "Ultima carta" : coda.length + " carte"), h("p", { class: "domanda" }, c.d),
      ...(girata ? [h("p", null, c.r), h("div", { class: "riga" }, h("button", { onclick: () => dopo(false) }, "Da rivedere"), h("button", { class: "primo", onclick: () => dopo(true) }, "La sapevo"))]
        : [h("div", null, h("button", { class: "primo", onclick: () => { girata = true; mostra(); } }, "Gira la carta"))]));
  }
  mostra(); return corpo;
}

/* ---- esame: si risponde, poi si confronta con una risposta completa ---- */
const GIUDIZI = ["C'era tutto", "Mancava qualcosa", "Era sbagliata"];
function domandaAperta(k, d, titolo) {
  const testo = campo(k, "La tua risposta", { alto: 130 }), casella = testo.querySelector("textarea"), sotto = h("div", { "aria-live": "polite" });
  const perAssistente = () => "Fai da esaminatore. Studio la IA e non programmo. Ti do una domanda, la mia risposta e che cosa contiene una risposta completa. Dimmi che cosa regge, che cosa manca, e fammi una sola domanda per aiutarmi a correggermi. Niente complimenti.\n\nDOMANDA\n" + d.d + "\n\nLA MIA RISPOSTA\n" + casella.value.trim() + "\n\nUNA RISPOSTA COMPLETA\n" + d.r;
  function mostra() {
    const scritta = casella.value.trim().length > 0, aperta = deposito.leggi(k + "-aperta", 0), voto = deposito.leggi(k + "-voto", -1);
    sotto.replaceChildren(...(aperta ? [
      h("div", { class: "spiega" }, h("b", null, "Una risposta completa"), h("p", null, d.r)),
      h("p", { style: "margin-top:16px" }, h("b", null, "Confronta con la tua. Com'era?")), h("div", { class: "scelte tre" }, GIUDIZI.map((g, i) => h("button", { "aria-pressed": String(voto === i), onclick: () => deposito.scrivi(k + "-voto", i) }, g))),
      h("details", null, h("summary", null, "Vuoi discuterne?"), h("p", null, "Copia domanda e risposta, e incollale in un assistente IA a tua scelta: ti farà da esaminatore."), h("div", { class: "riga" }, copiatore("Copia per un assistente", perAssistente)))
    ] : [h("div", { class: "riga" }, h("button", { class: "primo", disabled: !scritta, onclick: () => deposito.scrivi(k + "-aperta", 1) }, "Confronta la mia risposta"), !scritta && h("span", { class: "piccolo" }, "Prima scrivi la tua."))]));
  }
  casella.addEventListener("input", () => { if (!deposito.leggi(k + "-aperta", 0)) mostra(); });
  [k + "-aperta", k + "-voto"].forEach(x => deposito.ascolta(x, mostra)); mostra();
  return h("div", null, h("h3", { tabindex: "-1" }, titolo), h("p", null, d.d), testo, sotto);
}
function esame(s) {
  const K = i => s.id + "-esame-" + i, tutte = [...s.esame.domande, ...s.esame.casi], n = tutte.length, nd = s.esame.domande.length;
  const nodi = tutte.map((d, i) => domandaAperta(K(i), d, i < nd ? "Domanda " + (i + 1) + " di " + nd : "Caso nuovo " + (i - nd + 1) + " di " + (n - nd)));
  const prima = h("button", { onclick: () => vai(i - 1) }, "Precedente"), poi = h("button", { onclick: () => vai(i + 1) }, "Successiva"), esito = h("div", { "aria-live": "polite" });
  const PROVE = [["spiega", "Spiego il principio con parole mie"], ["applica", "Lo applico a un caso che non avevo mai visto"], ["limiti", "Riconosco che cosa non si può concludere"]];
  let i = Math.max(0, tutte.findIndex((_, k) => deposito.leggi(K(k) + "-voto", -1) < 0));
  function mostra() {
    nodi.forEach((x, k) => { x.hidden = k !== i; }); prima.hidden = i === 0; poi.hidden = i === n - 1;
    const voti = tutte.map((_, k) => deposito.leggi(K(k) + "-voto", -1)), fatte = voti.filter(v => v >= 0).length, chiuso = PROVE.every(([k]) => deposito.leggi(s.id + "-so-" + k, 0));
    esito.replaceChildren(...(fatte < n ? [h("p", { class: "piccolo" }, "Risposte confrontate: " + fatte + " su " + n + ".")] : [
      h("h3", null, "Per chiudere il modulo"), h("p", null, "Complete " + voti.filter(v => v === 0).length + " su " + n + ". Rileggi le tue risposte e segna solo ciò che hai fatto davvero, senza aiuti."),
      h("div", { class: "scelte" }, PROVE.map(([k, t]) => h("button", { "aria-pressed": String(!!deposito.leggi(s.id + "-so-" + k, 0)), onclick: () => deposito.scrivi(s.id + "-so-" + k, deposito.leggi(s.id + "-so-" + k, 0) ? 0 : 1) }, t))),
      h("div", { class: "spiega" }, chiuso ? h("b", null, "Il modulo è chiuso.") : h("p", null, "Quando le hai tutte e tre, il modulo è chiuso. Se ne manca una, rifai la parte collegata e riprova fra qualche giorno con un caso inventato da te."))]));
  }
  const vai = k => { i = k; mostra(); nodi[i].querySelector("h3").focus(); };
  tutte.forEach((_, k) => deposito.ascolta(K(k) + "-voto", mostra)); PROVE.forEach(([k]) => deposito.ascolta(s.id + "-so-" + k, mostra)); mostra();
  return h("div", null, nodi, h("div", { class: "riga" }, prima, poi), esito);
}

/* ---- portare le risposte su un altro dispositivo ---- */
function trasferimento() {
  const esito = h("p", { class: "piccolo", role: "status" }), file = h("input", { type: "file", accept: ".json,application/json", hidden: true, "aria-label": "File con le risposte" });
  const scarica = () => {
    if (!Object.keys(deposito.dati).length) { esito.textContent = "Non c'è ancora niente da scaricare."; return; }
    const u = URL.createObjectURL(new Blob([JSON.stringify({ corso: "formazione-ia", dati: deposito.dati })], { type: "application/json" })), a = h("a", { href: u, download: "Formazione IA - le mie risposte.json" }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000);
    esito.textContent = "File scaricato. Aprilo da qui, sull'altro dispositivo.";
  };
  file.addEventListener("change", async () => {
    const f = file.files[0]; file.value = ""; if (!f) return;
    try { const x = JSON.parse(await f.text()); if (x.corso !== "formazione-ia" || typeof x.dati !== "object") throw 0; const n = deposito.unisci(x.dati); sessionStorage.setItem("esito-carico", (n ? "Risposte caricate." : "Qui avevi già tutto.") + (deposito.messeDaParte.length ? " Un progetto nel file è diverso dal tuo: non li ho uniti. Trovi l'altra copia nella pagina del progetto." : "")); location.reload(); }
    catch { esito.textContent = "Questo file non contiene le risposte del corso."; }
  });
  try { esito.textContent = sessionStorage.getItem("esito-carico") || ""; sessionStorage.removeItem("esito-carico"); } catch { /* niente memoria di sessione */ }
  return h("section", { class: "tappa" }, h("h2", null, "Le tue risposte"), h("p", null, "Restano in questo browser: nessun altro le vede. Per continuare su un altro dispositivo, scaricale qui e caricale là."), h("div", { class: "riga" }, h("button", { onclick: scarica }, "Scarica le risposte"), h("button", { onclick: () => file.click() }, "Carica le risposte"), file), esito);
}

/* ---- navigazione ---- */
const SEDUTE = [["capire", "Capire"], ["provare", "Provare"], ["verificare", "Verificare"], ["specchietto", "Specchietto"]];
const seduteDi = s => s.sedute || SEDUTE;
const viste = new Map();
function aggiornaAvanzamento() {
  for (const s of SETTIMANE) for (const [k] of seduteDi(s)) {
    const t = s.tappe[k] || [], b = document.querySelector('[data-barra="' + s.id + "-" + k + '"]');
    if (b) b.style.width = t.length ? 100 * t.filter(x => deposito.leggi(x + "-fatto", 0)).length / t.length + "%" : "0%";
  }
}
function prossima(s) { for (const [k] of seduteDi(s)) for (const t of s.tappe[k] || []) if (!deposito.leggi(t + "-fatto", 0)) return [k, t]; return null; }
function vistaInizio() {
  const pronto = s => {
    const p = prossima(s), nome = p && (s.nomi?.[p[0]] || seduteDi(s).find(([k]) => k === p[0])[2] || seduteDi(s).find(([k]) => k === p[0])[1]), carte = carteDaFare(s).filter(c => deposito.leggi(c.k, null)).length;
    return h("section", { class: "tappa" }, h("div", { class: "capo" }, h("span", null, s.etichetta || "Modulo " + s.numero)), h("h2", null, s.titolo), h("p", null, s.domanda),
      h("div", { class: "riga" }, h("a", { class: "bottone primo", href: "#" + s.id + "-" + (p ? p[0] : seduteDi(s).at(-1)[0]) }, p ? (p[1] === Object.values(s.tappe).flat()[0] ? "Comincia" : "Continua da «" + nome + "»") : "Apri lo specchietto")),
      carte > 0 && h("p", { class: "nota" }, carte === 1 ? "Una carta da ripassare oggi, nella seduta Verificare." : carte + " carte da ripassare oggi, nella seduta Verificare."));
  };
  const vecchi = SETTIMANE.filter(s => !s.nuovo);
  return h("div", null, SETTIMANE.filter(s => s.nuovo).map(pronto),
    h("section", { class: "tappa" }, h("h2", null, "I prossimi moduli"), h("p", { class: "piccolo" }, "Si costruiscono uno alla volta, allo stesso livello del primo."),
      h("ul", { class: "moduli" }, MODULI.filter(([t]) => !SETTIMANE.some(s => s.nuovo && s.titolo === t)).map(([t, d]) => h("li", null, h("b", null, t), h("span", null, d))))),
    vecchi.length > 0 && h("section", { class: "tappa" }, h("h2", null, "Materiale precedente"), h("p", { class: "piccolo" }, "Versioni superate, tenute per confronto. Le risposte che hai scritto restano dove sono."), h("ul", null, vecchi.map(s => h("li", null, h("a", { href: "#" + s.id + "-capire" }, s.titolo))))),
    trasferimento());
}
const MODULI = [
  ["Come funziona un modello", ""],
  ["Questa prova vale?", "Quanto dice un «nove su dieci», e come mettere alla prova uno strumento prima di fidarsi."],
  ["Trovare la causa di un errore", "Modello, istruzioni, memoria o dati: come isolare il colpevole cambiando una cosa alla volta."],
  ["IA locale", "Modelli che girano sul tuo computer: memoria, compressione, licenze, e che cosa resta davvero in casa."],
  ["Scegliere un modello", "Che cosa dicono i miliardi di parametri, quando serve farlo ragionare di più, come leggere una classifica."],
  ["Istruzioni nascoste e permessi", "Come una mail o un documento possono dare ordini a un assistente, e quale permesso togliere."],
  ["Approvare un'app", "Totali giusti con dettagli sbagliati, prove su una copia, backup, ritorno alla versione precedente."],
  ["Contesto, memoria e RAG", "Che cosa vede il modello, e la differenza fra «non previsto» e «non trovato»."],
  ["Skill e agenti", "Quando basta una procedura fissa, quando serve un agente, dove mettere le fermate."],
  ["Leggere i dati HR", "Gruppi piccoli, medie che ingannano, coincidenze scambiate per cause, regole sulla selezione."],
  ["SQL, API e Git", "Quanto serve per controllare ciò che la IA costruisce."]
];
function mostraVista() {
  const nome = location.hash.slice(1), s = SETTIMANE.find(x => nome.startsWith(x.id + "-")), k = s && seduteDi(s).find(([x]) => nome === s.id + "-" + x)?.[0];
  const chiave = k ? nome : "inizio", main = document.getElementById("viste"), testata = document.getElementById("testata"), schede = document.getElementById("schede");
  document.getElementById("attesa")?.remove();
  if (chiave === "inizio") { viste.get("inizio")?.remove(); viste.delete("inizio"); }
  if (!viste.has(chiave)) { const v = !k ? vistaInizio() : s.guasto ? h("div", null, h("p", { class: "avviso" }, "Questo modulo non si è caricato: manca uno dei suoi file. Controlla la connessione e ricarica la pagina. Gli altri moduli si aprono.")) : h("div", null, h("p", { class: "intro" }, s.intro[k]), s.costruisci[k]()); viste.set(chiave, v); main.append(v); }
  viste.forEach((v, n) => { v.hidden = n !== chiave; });
  schede.hidden = !k;
  if (k) {
    testata.replaceChildren(h("a", { href: "#inizio" }, "← Tutti i moduli"), h("h1", null, s.titolo), h("p", null, s.domanda));
    schede.firstElementChild.className = "dentro" + (s.sedute ? " scorri" : ""); schede.firstElementChild.replaceChildren(...seduteDi(s).map(([x, t]) => h("a", { href: "#" + s.id + "-" + x, "aria-current": x === k && "page" }, s.nomi?.[x] || t, x !== "specchietto" && h("i", { "aria-hidden": "true" }, h("b", { "data-barra": s.id + "-" + x })))));
    aggiornaAvanzamento(); if (s.sedute) schede.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest", inline: "center" });
  } else testata.replaceChildren(h("h1", null, "Formazione IA 2027"), h("p", null, "Capire cosa c'è dietro, provarlo, controllare di averlo capito."));
  window.scrollTo({ top: 0, behavior: "instant" });
}
async function avvia() {
  deposito.apriLocale();
  /* ogni modulo prepara i suoi dati per conto suo: se a uno manca un file, gli altri si aprono lo stesso */
  await Promise.all(SETTIMANE.map(s => Promise.resolve().then(() => s.prepara()).catch(() => { s.guasto = true; })));
  if (SETTIMANE.every(s => s.guasto)) { document.getElementById("attesa").textContent = "Il corso non si è caricato. Controlla la connessione e ricarica la pagina."; return; }
  addEventListener("hashchange", mostraVista); mostraVista();
}

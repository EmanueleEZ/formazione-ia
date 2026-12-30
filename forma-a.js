"use strict";
/* Forma nuova della lezione 1 del modulo 1: un'infografica in apertura, una scheda per concetto
   con qualcosa da muovere, il testo completo dietro un clic, uno specchietto in chiusura.
   Il testo completo è quello di modello-a.js: i suoi nodi vengono riusati, non copiati, così le correzioni restano in un posto solo.
   window.FORMA_LEZIONE sceglie la variante: "schede" (predefinita) oppure "arricchita" (la lezione di oggi, più infografica e specchietto).
   I numeri degli strumenti sono d'esempio e dichiarati come tali nella pagina. */
{
  const { B } = M1;
  const [TITOLO, MINUTI, vecchia] = M1.lezioni[1];
  const mila = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const dec = (x, d) => x.toFixed(d).replace(".", ",");
  const quota = p => { const v = 100 * p; return v < 0.01 ? "<0,01%" : v < 10 ? dec(v, 2) + "%" : dec(v, 0) + "%"; };
  const FINESTRA = 200000, ISTRUZIONI = 4000, STRUMENTO = 600, MEMORIA = 1500, SCAMBIO = 1700, PAGINA = 650, FRASE = 6;
  const STRATI = ["Istruzioni dell'applicazione", "Descrizione degli strumenti", "Memoria e istruzioni tue", "La conversazione fino a qui", "I documenti", "La tua frase"];
  const cursore = (id, etichetta, min, max, valore) => { const i = h("input", { type: "range", id, min, max, step: 1, value: valore }), o = h("output"); return { i, o, nodo: h("div", null, h("label", { for: id }, etichetta, o), i) }; };

  /* infografica d'apertura: il giro di una domanda, e le tre idee della lezione */
  const info = didascalia => h("figure", { class: "info" },
    h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "La lezione in un'immagine"), h("b", null, "Che cosa succede quando scrivi una domanda")),
    h("div", { class: "info-flusso" },
      h("div", { class: "info-passo" }, h("span", { class: "num" }, "1"), h("b", null, "Tu scrivi"), h("p", { class: "fumetto" }, "«Riassumi questo contratto»"), h("p", { class: "piccolo" }, "Tre parole e un allegato.")),
      h("div", { class: "freccia", "aria-hidden": "true" }),
      h("div", { class: "info-passo" }, h("span", { class: "num" }, "2"), h("b", null, "L'applicazione compone il pacco"), h("ol", { class: "pila" }, STRATI.map((x, i) => h("li", { class: i === 5 ? "tua" : "" }, x))), h("p", { class: "piccolo" }, "Si chiama contesto. La tua frase è l'ultima riga.")),
      h("div", { class: "freccia", "aria-hidden": "true" }),
      h("div", { class: "info-passo" }, h("span", { class: "num" }, "3"), h("b", null, "Il modello legge il pacco"), h("p", null, "Scrive come prosegue quel testo."), h("p", { class: "piccolo" }, "Finita la risposta non conserva niente: al messaggio dopo riceve un pacco nuovo."))),
    h("div", { class: "info-idee" },
      h("div", null, h("b", null, "Il modello è un pezzo del prodotto"), h("span", null, "Il resto lo decide l'applicazione: che cosa fargli leggere, quali strumenti dargli, che cosa conservare.")),
      h("div", null, h("b", null, "Vede il pacco, non la tua frase"), h("span", null, "Istruzioni nascoste, strumenti, memoria, conversazione, documenti: conta tutto.")),
      h("div", null, h("b", null, "Non ricorda: ha il testo davanti"), h("span", null, "Ciò che gli hai detto ieri, se non è nel pacco di oggi, per lui non c'è."))),
    h("figcaption", null, didascalia));

  /* scheda 1: si compone il pacco e si guarda quanto pesa la propria frase */
  function componi() {
    const st = cursore("s30-f-strumenti", "Strumenti collegati", 0, 12, 6), ms = cursore("s30-f-scambi", "Scambi già fatti", 0, 80, 12), pg = cursore("s30-f-pagine", "Pagine del documento", 0, 300, 20);
    const mem = h("input", { type: "checkbox", id: "s30-f-memoria", checked: true });
    const striscia = h("div", { class: "composta", role: "img" }), legenda = h("ul", { class: "voci" }), esito = h("p", { class: "esito", "aria-live": "polite" }), finestra = h("div", { class: "finestra" }, h("i")), sotto = h("div", { "aria-live": "polite" });
    const m = () => {
      const q = [ISTRUZIONI, STRUMENTO * st.i.value, mem.checked ? MEMORIA : 0, SCAMBIO * ms.i.value, PAGINA * pg.i.value, FRASE], tot = q.reduce((a, b) => a + b, 0);
      st.o.textContent = st.i.value; ms.o.textContent = ms.i.value; pg.o.textContent = pg.i.value;
      striscia.replaceChildren(...q.map((x, i) => [x, i]).filter(([x]) => x > 0).map(([x, i]) => h("span", { class: "s" + i, style: "flex-grow:" + x, title: STRATI[i] + ": " + mila(x) + " token" })));
      striscia.setAttribute("aria-label", "Il pacco: " + q.map((x, i) => STRATI[i] + " " + mila(x) + " token").join(", ") + ".");
      legenda.replaceChildren(...q.map((x, i) => h("li", { class: x ? "" : "zero" }, h("i", { class: "s" + i }), h("span", null, STRATI[i]), h("b", null, mila(x)), h("small", null, quota(x / tot)))));
      esito.replaceChildren("La tua frase: ", B(FRASE + " token su " + mila(tot)), " (" + quota(FRASE / tot) + " di ciò che il modello legge).");
      finestra.classList.toggle("piena", tot > FINESTRA); finestra.firstChild.style.width = Math.min(100, 100 * tot / FINESTRA) + "%";
      sotto.replaceChildren(tot > FINESTRA
        ? h("p", { class: "avviso" }, "Non ci sta: il pacco chiede " + mila(tot) + " token e la finestra d'esempio ne tiene " + mila(FINESTRA) + ". L'applicazione deve togliere qualcosa: scarta gli scambi più vecchi o li sostituisce con un riassunto. Il modello lavora senza sapere che manca una parte.")
        : h("p", { class: "piccolo" }, "Il pacco occupa " + mila(tot) + " token dei " + mila(FINESTRA) + " di una finestra d'esempio. Aggiungi pagine e scambi finché non ci sta più."));
    };
    [st.i, ms.i, pg.i, mem].forEach(x => x.addEventListener("input", m)); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole" }, st.nodo, ms.nodo, pg.nodo), h("label", { class: "spunta", for: mem.id }, mem, "Memoria e istruzioni tue accese"),
      striscia, legenda, esito, finestra, sotto,
      h("p", { class: "piccolo" }, "I numeri sono d'esempio e servono per le proporzioni: " + mila(ISTRUZIONI) + " token di istruzioni, " + STRUMENTO + " per strumento, " + mila(MEMORIA) + " di memoria, " + mila(SCAMBIO) + " per scambio, " + PAGINA + " per pagina. Un prodotto vero ha i suoi."));
  }

  /* scheda 2: la conversazione cresce, l'errore resta, poi la finestra si riempie */
  function turni() {
    const FISSO = ISTRUZIONI + STRUMENTO * 6 + MEMORIA, c = cursore("s30-f-turno", "Scambi fatti finora", 1, 130, 3);
    const tolti = n => Math.max(0, Math.ceil((FISSO + SCAMBIO * n - FINESTRA) / SCAMBIO)), letti = n => FISSO + SCAMBIO * (n - tolti(n));
    const griglia = h("div", { class: "scambi", role: "img" }), numeri = h("div", { class: "numeri" }), esito = h("p", { class: "esito", "aria-live": "polite" });
    const m = () => {
      const n = Number(c.i.value), via = tolti(n); let tutti = 0; for (let k = 1; k <= n; k++) tutti += letti(k);
      c.o.textContent = String(n);
      griglia.replaceChildren(...Array.from({ length: n }, (_, i) => h("i", { class: [i < via ? "via" : "", i === 2 ? "err" : "", i === n - 1 ? "adesso" : ""].join(" ").trim() })));
      griglia.setAttribute("aria-label", n + " scambi" + (via ? ", i primi " + via + " tolti o riassunti" : "") + ".");
      numeri.replaceChildren(h("div", null, h("b", null, mila(letti(n))), h("span", null, "token che il modello ha davanti a questo scambio")), h("div", null, h("b", null, tutti >= 1e6 ? dec(tutti / 1e6, 1) + " milioni" : mila(tutti)), h("span", null, "token passati davanti al modello dall'inizio")));
      const pieno = via ? "La finestra è piena: " + (via === 1 ? "il primo scambio è stato tolto o riassunto" : "i primi " + via + " scambi sono stati tolti o riassunti") : "";
      esito.textContent = n < 3 ? "Al terzo scambio scriverai un dato sbagliato. Vai avanti."
        : via >= 3 ? pieno + ", compreso quello con il dato sbagliato. Il modello lavora senza sapere che manca un pezzo."
        : (pieno ? pieno + ". " : "") + "Il dato sbagliato del terzo scambio è nel testo: il modello lo ha avuto davanti " + (n - 2) + (n === 3 ? " volta" : " volte") + ". Correggerlo più avanti aggiunge testo sopra l'errore, non lo toglie.";
    };
    c.i.addEventListener("input", m); m();
    return h("div", { class: "banco" }, h("div", { class: "manopole" }, c.nodo), griglia,
      h("p", { class: "chiave" }, h("span", null, h("i", { class: "q" }), "uno scambio"), h("span", null, h("i", { class: "q err" }), "il dato sbagliato"), h("span", null, h("i", { class: "q via" }), "tolto o riassunto")),
      numeri, esito,
      h("p", { class: "piccolo" }, "Ogni scambio vale qui " + mila(SCAMBIO) + " token, una domanda breve e una risposta di una pagina; istruzioni, strumenti e memoria ne valgono " + mila(FISSO) + ". Il servizio può tenere da parte i calcoli sulla parte rimasta uguale: il costo vero cresce meno del secondo numero."));
  }

  /* scheda 3: il caso della primavera 2026, una data alla volta */
  function linea() {
    const TAPPE = [["4 marzo", "Il livello di ragionamento predefinito viene abbassato, per ridurre le attese.", "Un'impostazione dell'applicazione.", "Livello di ragionamento predefinito più basso."],
      ["26 marzo", "Un difetto comincia a cancellare a ogni turno il ragionamento precedente, nelle conversazioni riprese dopo un'ora.", "La conversazione fino a qui.", "Ecco lo «smemorato»."],
      ["16 aprile", "Alle istruzioni nascoste vengono aggiunte due frasi che chiedono risposte brevi.", "Le istruzioni dell'applicazione.", "Ecco lo «sbrigativo»."]];
    const pannello = h("dl", { class: "pannello", "aria-live": "polite" });
    const bott = TAPPE.map(([d], i) => h("button", { "aria-pressed": "false", onclick: () => mostra(i) }, d));
    const mostra = k => { bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k))); const [, che, dove, effetto] = TAPPE[k];
      pannello.replaceChildren(h("dt", null, "Che cosa è cambiato"), h("dd", null, che), h("dt", null, "Dove sta"), h("dd", null, dove), h("dt", null, "Effetto"), h("dd", null, effetto), h("dt", null, "Il modello"), h("dd", null, h("span", { class: "fermo" }, "Lo stesso di prima"))); };
    mostra(0);
    return h("div", { class: "banco" }, h("div", { class: "linea" }, bott), pannello,
      h("p", { class: "piccolo" }, "Le tre modifiche toccavano persone diverse in periodi diversi, e insieme sembravano un peggioramento generale."));
  }

  /* scheda 4: i due gruppi di produttori */
  const gruppi = () => h("div", { class: "banco" }, h("div", { class: "gruppi" },
    h("div", { class: "chiusi" }, h("b", null, "Chiusi"), h("span", null, "I numeri di cui sono fatti restano a chi li produce: li usi solo passando dai suoi servizi."), h("ul", { class: "chip" }, ["OpenAI", "Anthropic", "Google, con Gemini"].map(x => h("li", null, x)))),
    h("div", { class: "aperti" }, h("b", null, "A pesi aperti"), h("span", null, "I numeri si possono scaricare, e molte aziende li fanno girare per conto proprio."), h("ul", { class: "chip" }, ["Google, con Gemma", "Alibaba", "DeepSeek", "Moonshot", "Z.ai", "Meta", "Sapienza di Roma"].map(x => h("li", null, x))))),
    h("p", { class: "piccolo" }, "Dicembre 2026. I nomi dei modelli e le licenze sono nella tabella della spiegazione completa."));

  /* specchietto di chiusura: le quattro cose da portare via, dalla lista «Che cosa ne ricavi» */
  const specchio = () => h("aside", { class: "specchio" },
    h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Specchietto"), h("b", null, "Da portare via")),
    h("div", { class: "specchio-griglia" },
      h("div", null, h("b", null, "Un risultato peggiora?"), h("p", null, "Prima di dare la colpa al modello, chiediti che cosa è cambiato nel pacco."), h("ul", { class: "chip" }, ["Istruzioni", "Memoria", "Documenti", "Strumenti", "Versione", "Livello di ragionamento"].map(x => h("li", null, x)))),
      h("div", null, h("b", null, "Vuoi confrontare due modelli?"), h("ul", { class: "spunte" }, ["La stessa richiesta", "Gli stessi documenti", "Conversazioni nuove", "Memoria spenta"].map(x => h("li", null, x))), h("p", null, "Altrimenti confronti due prodotti.")),
      h("div", null, h("b", null, "La conversazione si è ingarbugliata?"), h("p", null, "Aprine una nuova con una richiesta completa. Correggere in coda aggiunge testo sopra l'errore: non lo toglie.")),
      h("div", null, h("b", null, "Gli appunti che conserva su di te"), h("p", null, "Rileggili ogni tanto. Sono testo che l'applicazione può rimettere nel pacco a ogni conversazione nuova."))));

  /* mettiti alla prova: un caso a passi, e ogni scelta riceve il suo esito. Il caso e le risposte giuste vengono dalla seconda domanda di controllo della lezione */
  const PASSI_1 = [
      ["Un assistente che per mesi ha scritto bene i verbali, da lunedì li scrive troppo corti. Il fornitore assicura che il modello è lo stesso. Qual è la prima cosa che ti procuri?", [
        ["Una conferma scritta che il modello non è cambiato", false, "Il fornitore l'ha già detto, e può essere vero: nel caso della primavera 2026 il modello era lo stesso e il risultato no. La domanda da fare è che cosa è cambiato intorno."],
        ["Un verbale di riferimento già fatto bene, da rifare più volte", true, "Senza un riferimento confronti impressioni. Con un verbale già fatto bene, ripetuto più volte, ogni prova che segue dà un risultato che si può leggere."],
        ["Una richiesta nuova, che chiede verbali più lunghi", false, "Può allungare i verbali, ma non dice che cosa è cambiato da lunedì: senza un verbale di riferimento si confrontano impressioni."]]],
      ["Prima ipotesi: sono cambiate le istruzioni dell'applicazione. Quale prova la smentirebbe?", [
        ["Una conversazione nuova, con la memoria spenta e lo stesso materiale", false, "Questa prova toglie ciò che è tuo, memoria e conversazione, e lascia le istruzioni dell'applicazione dove sono. Serve per l'ipotesi successiva."],
        ["La stessa richiesta ripetuta tre volte nella conversazione di lunedì", false, "Le istruzioni e la memoria sono quelle di lunedì: vedi quanto cambia da una volta all'altra, e nessuna ipotesi viene messa alla prova."],
        ["La stessa richiesta e lo stesso verbale in un'altra applicazione, o per via diretta, con lo stesso modello", true, "Se anche lì i verbali escono corti, le istruzioni di quell'applicazione non c'entrano e l'ipotesi cade. Se lì escono giusti, resta in piedi."]]],
      ["Seconda ipotesi: è cambiato qualcosa di tuo, un appunto in memoria come «preferisce testi brevi» o un documento di esempio sostituito. Quale prova la smentirebbe?", [
        ["Una conversazione nuova, con la memoria spenta e lo stesso materiale", true, "Se il verbale resta corto anche così, memoria ed esempi non c'entrano e l'ipotesi cade. Restano altre strade: il livello di ragionamento, i verbali di partenza più scarni."],
        ["Chiedere all'assistente che cosa ricorda di te", false, "Può mostrarti gli appunti, ed è utile rileggerli. Però non misura niente: per sapere se pesano sul verbale devi rifarlo senza."],
        ["Lo stesso verbale in un'altra applicazione con lo stesso modello", false, "È la prova della prima ipotesi: cambia l'applicazione, mentre qui il sospetto è su ciò che è tuo."]]]];
  /* PASSI: un elenco di [domanda, [[scelta, giusta?, perché], …]]; una sola scelta giusta per passo, mai sempre nella stessa posizione */
  function casoAPassi(PASSI, chiusa = "Il metodo è sempre lo stesso: un riferimento, un'ipotesi alla volta, e per ognuna la prova che potrebbe smentirla.") {
    const corpo = h("div", { "aria-live": "polite" }); let k = 0; const primi = [];
    const mostra = () => {
      if (k === PASSI.length) { const n = primi.filter(Boolean).length; corpo.replaceChildren(h("p", { class: "bene" }, B("Caso chiuso. "), "Al primo tentativo: " + n + " " + (n === 1 ? "passo" : "passi") + " su " + PASSI.length + ". " + chiusa), h("div", { class: "riga" }, h("button", { onclick: () => { k = 0; primi.length = 0; mostra(); } }, "Rifai il caso"))); return; }
      const [domanda, scelte] = PASSI[k], esiti = h("div"), avanti = h("div", { class: "riga" }); let tentativi = 0, chiuso = false;
      const bott = scelte.map(([testo, giusta, perche]) => { const b = h("button", { "aria-pressed": "false", onclick: () => { if (chiuso || b.disabled) return; tentativi++; b.setAttribute("aria-pressed", "true"); b.classList.add(giusta ? "si" : "no"); b.disabled = true;
        esiti.append(h("p", { class: giusta ? "bene" : "avviso" }, B(giusta ? "Sì. " : "Non questa. "), perche));
        if (giusta) { chiuso = true; primi[k] = tentativi === 1; bott.forEach(x => { x.disabled = true; }); avanti.append(h("button", { class: "primo", onclick: () => { k++; mostra(); } }, k === PASSI.length - 1 ? "Chiudi il caso" : "Passo successivo")); } } }, testo); return b; });
      corpo.replaceChildren(h("p", { class: "passo-capo" }, "Passo " + (k + 1) + " di " + PASSI.length), h("p", { class: "quesito" }, domanda), h("div", { class: "opzioni" }, bott), esiti, avanti);
    };
    mostra(); return h("div", { class: "banco" }, corpo);
  }

  const scheda = (n, titolo, guida, visuale, completa) => h("section", { class: "scheda" },
    h("div", { class: "scheda-capo" }, h("span", { class: "num" }, String(n)), h("h3", null, titolo)), h("p", { class: "guida" }, guida), visuale,
    completa ? h("details", { class: "completa" }, h("summary", null, "La spiegazione completa"), completa) : null);

  /* ---- variante «spinta»: infografiche disegnate, che si salvano come immagine ---- */
  const NS = "http://www.w3.org/2000/svg";
  const s = (nome, attr, ...figli) => { const e = document.createElementNS(NS, nome); for (const [k, v] of Object.entries(attr || {})) if (v != null && v !== false) e.setAttribute(k, v); e.append(...figli.flat(Infinity).filter(x => x != null && x !== false)); return e; };
  const C = { verde: "#0e4823", chiaro: "#d7ebcb", petrolio: "#1f6f8b", celeste: "#8fb7c5", tinta: "#dcebf0", testo: "#161a15", due: "#4f564d", bordo: "#d6ddd1", tenue: "#f4f6f2", carta: "#ffffff", campo: "#878e84", spenta: "#c9cec6" };
  const scritta = (x, y, righe, attr = {}, passo = 1.3) => { const d = attr["font-size"] || 15; return s("text", { x, y, fill: C.testo, ...attr }, [].concat(righe).map((r, i) => s("tspan", { x, dy: i ? d * passo : 0 }, r))); };
  const tela = (w, hh, titolo, ...figli) => s("svg", { viewBox: "0 0 " + w + " " + hh, width: w, height: hh, role: "img", "aria-label": titolo, "font-family": "'Google Sans Flex', 'Segoe UI', system-ui, sans-serif", class: "tavola" }, s("rect", { x: 1, y: 1, width: w - 2, height: hh - 2, rx: 20, fill: C.tenue, stroke: C.bordo, "stroke-width": 2 }), figli);
  const numero = (x, y, n) => [s("circle", { cx: x, cy: y, r: 15, fill: C.verde }), s("text", { x, y: y + 5.5, "text-anchor": "middle", "font-size": 15, "font-weight": 700, fill: "#fff" }, String(n))];
  const versoDestra = (x1, y, x2) => [s("line", { x1, y1: y, x2: x2 - 4, y2: y, stroke: C.verde, "stroke-width": 3.5, "stroke-linecap": "round" }), s("path", { d: "M" + (x2 - 9) + " " + (y - 7) + " L" + x2 + " " + y + " L" + (x2 - 9) + " " + (y + 7), fill: "none", stroke: C.verde, "stroke-width": 3.5, "stroke-linecap": "round", "stroke-linejoin": "round" })];
  const testata = (etichetta, titolo) => [s("text", { x: 28, y: 44, "font-size": 13, "font-weight": 700, "letter-spacing": 1.3, fill: C.verde }, etichetta.toUpperCase()), s("text", { x: 28, y: 76, "font-size": 24, "font-weight": 700, fill: C.testo }, titolo)];
  const scatola = (x, y, w, hh, attr = {}) => s("rect", { x, y, width: w, height: hh, rx: 14, fill: C.carta, stroke: C.bordo, "stroke-width": 1.5, ...attr });
  /* salva un'infografica come immagine PNG, al doppio della misura */
  const salva = (svg, nome) => h("button", { onclick: () => { const [, , w, hh] = svg.getAttribute("viewBox").split(" ").map(Number), copia = svg.cloneNode(true); copia.querySelectorAll(".acceso").forEach(x => x.classList.remove("acceso"));
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copia)], { type: "image/svg+xml" })), img = new Image();
    img.onload = () => { const c = document.createElement("canvas"); c.width = w * 2; c.height = hh * 2; c.getContext("2d").drawImage(img, 0, 0, w * 2, hh * 2); URL.revokeObjectURL(url); c.toBlob(b => { h("a", { href: URL.createObjectURL(b), download: nome + ".png" }).click(); }, "image/png"); };
    img.onerror = () => { URL.revokeObjectURL(url); console.error("infografica non salvata: il disegno non si è potuto leggere come immagine"); };
    img.src = url; } }, "Salva l'immagine");
  const tavola = (svg, stretto, nome, ...sotto) => h("figure", { class: "tavola-f" }, h("div", { class: "solo-largo" }, svg), h("div", { class: "solo-stretto" }, stretto), sotto, h("div", { class: "riga" }, salva(svg, nome), h("span", { class: "piccolo" }, "Per il telefono, o da stampare.")));

  const DESCRIZIONI = ["Come comportarsi, che tono tenere, che cosa rifiutare. Le scrive chi produce il prodotto, e di solito non le vedi.", "Ricerca, calcolo, file, posta: per ognuno, a che cosa serve e come si chiama.", "Gli appunti salvati su di te, le preferenze, le regole del progetto.", "I messaggi precedenti, tuoi e suoi, interi o in parte riassunti.", "Il contratto, intero o a pezzi, secondo come lavora l'applicazione.", "«Riassumi questo contratto»: le tre parole che hai scritto."];

  /* infografica concettuale: il giro di una domanda. Gli strati del pacco si toccano */
  function concettuale() {
    const alti = [28, 26, 22, 120, 78, 7], colori = [C.petrolio, C.celeste, C.campo, C.spenta, "url(#righe-f)", C.verde], token = ["4.000", "3.600", "1.500", "20.400", "13.000", "6"];
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca uno strato del pacco"), " per leggere che cosa contiene.");
    const scegli = (i, gruppi) => { gruppi.forEach((g, k) => g.classList.toggle("acceso", k === i)); voce.replaceChildren(B(STRATI[i] + ". "), DESCRIZIONI[i]); };
    let y = 152; const strati = alti.map((a, i) => { const g = s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": STRATI[i] },
      s("rect", { x: 236, y, width: 130, height: a, rx: Math.min(6, a / 2), fill: colori[i] }), s("rect", { x: 232, y: y - 2, width: 424, height: Math.max(a + 4, 22), fill: "transparent" }),
      s("text", { x: 378, y: y + a / 2 + 5, "font-size": 14.5, "font-weight": i === 5 ? 700 : 400, fill: C.testo }, STRATI[i]), s("text", { x: 652, y: y + a / 2 + 5, "text-anchor": "end", "font-size": 14.5, "font-weight": 700, fill: C.testo }, token[i]));
      y += a + 4; return g; });
    strati.forEach((g, i) => { g.addEventListener("click", () => scegli(i, strati)); g.addEventListener("mouseenter", () => scegli(i, strati)); g.addEventListener("focus", () => scegli(i, strati)); });
    const idee = [[["Il modello è un pezzo", "del prodotto"], ["Il resto lo decide l'applicazione:", "che cosa legge, che strumenti ha."]], [["Vede il pacco,", "non la tua frase"], ["Istruzioni nascoste, memoria,", "conversazione, documenti:", "conta tutto."]], [["Non ricorda:", "ha il testo davanti"], ["Ciò che non è nel pacco di oggi,", "per lui non c'è."]]];
    const svg = tela(860, 654, "Il giro di una domanda: tu scrivi, l'applicazione compone il pacco, il modello lo legge e scrive come prosegue.",
      s("defs", null, s("pattern", { id: "righe-f", width: 9, height: 9, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, s("rect", { width: 9, height: 9, fill: C.tinta }), s("line", { x1: 0, y1: 0, x2: 0, y2: 9, stroke: C.campo, "stroke-width": 2.5 }))),
      testata("Il giro di una domanda", "Che cosa legge il modello quando gli scrivi"),
      numero(43, 122, 1), scritta(66, 128, "Tu scrivi", { "font-size": 17, "font-weight": 700 }),
      s("rect", { x: 28, y: 152, width: 170, height: 84, rx: 16, fill: C.chiaro }), scritta(42, 188, ["«Riassumi questo", "contratto»"], { "font-size": 16, "font-weight": 700 }), scritta(28, 262, "Tre parole e un allegato.", { "font-size": 14, fill: C.due }),
      versoDestra(204, 194, 228),
      numero(251, 122, 2), scritta(274, 128, "L'applicazione compone il pacco", { "font-size": 17, "font-weight": 700 }), strati,
      scritta(236, 480, "Numeri d'esempio: 42.506 token in tutto. La tua frase ne occupa 6.", { "font-size": 13.5, fill: C.due }),
      versoDestra(660, 194, 684),
      numero(705, 122, 3), scritta(728, 128, "Il modello", { "font-size": 17, "font-weight": 700 }),
      s("rect", { x: 690, y: 152, width: 142, height: 96, rx: 16, fill: C.verde }), scritta(761, 190, "legge il pacco", { "font-size": 15, "font-weight": 700, fill: "#fff", "text-anchor": "middle" }), scritta(761, 213, ["e scrive come", "prosegue"], { "font-size": 14, fill: C.chiaro, "text-anchor": "middle" }),
      s("line", { x1: 761, y1: 254, x2: 761, y2: 272, stroke: C.verde, "stroke-width": 3.5, "stroke-linecap": "round" }), s("path", { d: "M754 267 L761 276 L768 267", fill: "none", stroke: C.verde, "stroke-width": 3.5, "stroke-linecap": "round", "stroke-linejoin": "round" }),
      scatola(700, 282, 122, 44), scritta(761, 310, "La risposta", { "font-size": 15, "font-weight": 700, "text-anchor": "middle" }),
      scatola(690, 346, 142, 108, { "stroke-dasharray": "6 5" }), scritta(702, 372, "Al messaggio dopo", { "font-size": 13, "font-weight": 700 }), scritta(702, 392, ["riceve un pacco", "nuovo. Non ha", "conservato niente."], { "font-size": 13, fill: C.due }),
      idee.map(([t, r], i) => { const x = 28 + i * 272; return [scatola(x, 506, 260, 124, { stroke: "none" }), s("rect", { x, y: 506, width: 260, height: 5, fill: C.verde }), scritta(x + 14, 536, t, { "font-size": 15.5, "font-weight": 700 }), scritta(x + 14, 580, r, { "font-size": 13, fill: C.due })]; }));
    const pila = h("ol", { class: "pila" }, STRATI.map((x, i) => { const li = h("li", { class: i === 5 ? "tua" : "", tabindex: 0, role: "button" }, x); li.addEventListener("click", () => voce.replaceChildren(B(STRATI[i] + ". "), DESCRIZIONI[i])); return li; }));
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "Il giro di una domanda"), h("b", null, "Che cosa legge il modello quando gli scrivi")),
      h("div", { class: "info-flusso" }, h("div", { class: "info-passo" }, h("span", { class: "num" }, "1"), h("b", null, "Tu scrivi"), h("p", { class: "fumetto" }, "«Riassumi questo contratto»")), h("div", { class: "freccia", "aria-hidden": "true" }),
        h("div", { class: "info-passo" }, h("span", { class: "num" }, "2"), h("b", null, "L'applicazione compone il pacco"), pila), h("div", { class: "freccia", "aria-hidden": "true" }),
        h("div", { class: "info-passo" }, h("span", { class: "num" }, "3"), h("b", null, "Il modello legge il pacco"), h("p", { class: "piccolo" }, "Scrive come prosegue. Al messaggio dopo riceve un pacco nuovo: non ha conservato niente."))));
    return tavola(svg, stretto, "Il giro di una domanda", voce);
  }

  /* infografica operativa: dove guardare quando il risultato cambia */
  function operativa() {
    const pillole = [["Istruzioni", 228, 210, 150], ["Memoria", 349, 280, 150], ["Documenti", 349, 420, 150], ["Livello di ragionamento", 228, 490, 210], ["Strumenti", 107, 420, 150], ["Versione", 107, 280, 150]];
    const spunta = (x, y, t) => [s("path", { d: "M" + x + " " + (y - 5) + " l5 6 l10 -13", fill: "none", stroke: C.verde, "stroke-width": 3, "stroke-linecap": "round", "stroke-linejoin": "round" }), scritta(x + 24, y, t, { "font-size": 15 })];
    const svg = tela(860, 590, "Quando il risultato cambia: che cosa guardare intorno al modello, come confrontare due modelli, quando aprire una conversazione nuova.",
      testata("Da portare via", "Quando il risultato cambia: dove guardare"),
      numero(43, 116, 1), scritta(66, 122, "Un risultato peggiora? Guarda intorno", { "font-size": 16, "font-weight": 700 }),
      pillole.map(([, x, y]) => s("line", { x1: 228, y1: 350, x2: x, y2: y, stroke: C.spenta, "stroke-width": 3 })),
      s("circle", { cx: 228, cy: 350, r: 56, fill: C.tinta, stroke: C.petrolio, "stroke-width": 2 }), scritta(228, 346, "Il modello", { "font-size": 14.5, "font-weight": 700, "text-anchor": "middle" }), scritta(228, 366, ["spesso è", "lo stesso"], { "font-size": 13, fill: C.due, "text-anchor": "middle" }, 1.2),
      pillole.map(([t, x, y, w]) => [s("rect", { x: x - w / 2, y: y - 19, width: w, height: 38, rx: 19, fill: C.carta, stroke: C.verde, "stroke-width": 2 }), scritta(x, y + 5, t, { "font-size": 14.5, "font-weight": 700, "text-anchor": "middle" })]),
      scatola(452, 100, 380, 196), numero(477, 130, 2), scritta(500, 136, "Vuoi confrontare due modelli?", { "font-size": 16, "font-weight": 700 }),
      ["La stessa richiesta", "Gli stessi documenti", "Conversazioni nuove", "Memoria spenta"].map((t, i) => spunta(482, 170 + i * 26, t)), scritta(482, 278, "Altrimenti confronti due prodotti.", { "font-size": 13.5, fill: C.due }),
      scatola(452, 308, 380, 138), numero(477, 338, 3), scritta(500, 344, "La conversazione si è ingarbugliata?", { "font-size": 16, "font-weight": 700 }),
      scritta(482, 374, ["Aprine una nuova con una richiesta completa.", "Correggere in coda aggiunge testo", "sopra l'errore: non lo toglie."], { "font-size": 13.5, fill: C.due }, 1.45),
      scatola(452, 458, 380, 108), numero(477, 488, 4), scritta(500, 494, "Gli appunti che conserva su di te", { "font-size": 16, "font-weight": 700 }),
      scritta(482, 524, ["Rileggili ogni tanto: l'applicazione può", "rimetterli nel pacco a ogni conversazione nuova."], { "font-size": 13.5, fill: C.due }, 1.45));
    return tavola(svg, specchio(), "Quando il risultato cambia");
  }

  /* infografica piccola: tre domande, tre pacchi sempre più alti */
  function trePacchi() {
    const colonna = (x, k) => { let y = 20; const r = [s("rect", { x, y, width: 96, height: 40, rx: 6, fill: C.petrolio })]; y += 44; for (let i = 1; i < k; i++) { r.push(s("rect", { x, y, width: 96, height: 44, rx: 6, fill: C.spenta }), scritta(x + 48, y + 28, "scambio " + i, { "font-size": 13.5, "text-anchor": "middle" })); y += 48; }
      r.push(s("rect", { x, y, width: 96, height: 18, rx: 6, fill: C.verde }), scritta(x + 48, 222, k + "ª domanda", { "font-size": 15, "font-weight": 700, "text-anchor": "middle" })); return r; };
    const svg = s("svg", { viewBox: "0 0 400 236", width: 400, height: 236, role: "img", "aria-label": "Alla prima domanda il pacco contiene la parte fissa e la domanda. Alla seconda anche il primo scambio. Alla terza i primi due.", "font-family": "'Google Sans Flex', 'Segoe UI', system-ui, sans-serif", class: "tavola piccola" },
      s("rect", { x: 0, y: 0, width: 400, height: 236, rx: 12, fill: C.tenue }), colonna(24, 1), versoDestra(128, 60, 148), colonna(152, 2), versoDestra(256, 60, 276), colonna(280, 3));
    return h("figure", { class: "tavola-f" }, svg, h("p", { class: "chiave" }, h("span", null, h("i", { class: "q" }), "istruzioni, strumenti, memoria"), h("span", null, h("i", { class: "q passato" }), "gli scambi già fatti"), h("span", null, h("i", { class: "q nuova" }), "la domanda nuova")),
      h("figcaption", null, "A ogni domanda l'applicazione rimanda la conversazione, di solito tutta dall'inizio. Il modello non ha ricordato: ha riletto."));
  }

  /* il percorso della lezione, in cima: cinque tappe che portano al punto */
  const rotta = tappe => h("div", { class: "rotta" }, tappe.map(([t, id], i) =>
    h("button", { onclick: () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }) }, h("span", { class: "num" }, String(i + 1)), t)));
  const blocco = (id, ...x) => h("div", { id, class: "blocco" }, x);

  /* i pezzi comuni, per le altre lezioni: ogni file forma-kNN.js li prende da qui */
  window.FORMA = { s, C, scritta, tela, numero, versoDestra, testata, scatola, salva, tavola, scheda, blocco, rotta, casoAPassi, cursore, mila, dec, quota, NS };

  const spinta = v => [v[0], rotta([["Guarda", "f-guarda"], ["Prova", "f-prova"], ["Dentro il pacco", "f-dentro"], ["Il caso vero", "f-caso"], ["Porta via", "f-sintesi"], ["Mettiti alla prova", "f-verifica"]]),
    blocco("f-guarda", concettuale()),
    blocco("f-prova",
      scheda(1, "Componi il pacco", "Quel che arriva al modello non è la tua domanda: è un pacco che l'applicazione compone a ogni messaggio. Componilo tu.", componi(), [v[2], v[3], v[4], v[5]]),
      scheda(2, "Segui la conversazione", "Fra un messaggio e l'altro il modello non impara niente: l'applicazione gli rimette davanti la conversazione. Sposta il cursore.", [trePacchi(), turni()], [v[7], v[8], v[9]])),
    blocco("f-dentro", /* le tre schede aggiunte stanno in modello-f.js */
      scheda(3, "Un testo solo, scritto da più persone", "Nel pacco ci sono frasi di chi produce l'applicazione, tue, e di chi ha scritto i documenti. Per il modello è tutto testo, uno di seguito all'altro.", M1.schede.unTesto()),
      scheda(4, "Che cosa arriva di un allegato", "Lo stesso foglio può arrivare al modello in forme diverse, e ogni forma ha i suoi errori.", M1.schede.allegato()),
      scheda(5, "Quando chiede uno strumento", "Il modello scrive soltanto testo. Eppure cerca sul web, fa conti e apre file: ecco come.", M1.schede.strumento())),
    blocco("f-caso",
      scheda(6, "Un caso vero: tre date", "Primavera 2026: Claude Code sembra peggiorato. Il modello era quello di prima. Tocca le tre date.", linea(), [v[10]]),
      scheda(7, "Chi c'è dietro i nomi", "Due gruppi, a dicembre 2026. Ciò che sappiamo sull'interno dei modelli viene quasi tutto dal secondo.", gruppi(), [v[12], v[13], v[14]])),
    blocco("f-sintesi", window.FORMA.mappa ? window.FORMA.mappa() : operativa()), /* la mappa che si tocca, dove forma-mappa.js è caricato */
    blocco("f-verifica", scheda(8, "Mettiti alla prova: i verbali troppo corti", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", casoAPassi(PASSI_1)), v[16][0], v[16][1][0])];

  const nuova = () => {
    const v = vecchia();
    if (!window.FORMA_LEZIONE || window.FORMA_LEZIONE === "spinta") return spinta(v); /* la forma approvata è quella predefinita; le altre due restano per il banco */
    if (window.FORMA_LEZIONE === "arricchita") { const w = v.slice(); w[15] = specchio(); w.splice(1, 0, info("Le tre idee della lezione.")); return w; }
    return [v[0], info("Le tre idee della lezione. Le schede qui sotto le fanno vedere una alla volta, con qualcosa da muovere."),
      scheda(1, "Il modello è una parte del prodotto", "ChatGPT, Claude e Gemini sono applicazioni. Dentro ognuna il modello è il componente che riceve un testo e scrive come prosegue. Quel testo non è la tua domanda: è un pacco che l'applicazione compone a ogni messaggio. Componilo tu, e guarda quanto spazio occupa la tua frase.", componi(), [v[2], v[3], v[4], v[5]]),
      scheda(2, "Non ti ricorda: ha il testo davanti", "Fra un messaggio e l'altro il modello non impara niente: a ogni domanda l'applicazione gli rimette davanti la conversazione. Sposta il cursore e segui tre cose: quanto testo ha davanti a ogni scambio, che fine fa un dato sbagliato scritto al terzo, che cosa succede quando la finestra si riempie.", turni(), [v[7], v[8], v[9]]),
      scheda(3, "Un mese di lamentele, e il modello non c'entrava", "Nella primavera del 2026 diversi programmatori scrivono che Claude Code lavora peggio: chi lo trova pigro, chi smemorato, chi troppo sbrigativo. Il modello era quello di prima. Erano cambiate tre cose intorno: tocca le tre date.", linea(), [v[10]]),
      scheda(4, "Chi c'è dietro i nomi", "A dicembre 2026 conviene distinguere due gruppi. Quello che sappiamo sull'interno dei modelli viene quasi tutto dal secondo: dei modelli chiusi non sono pubblici né la dimensione né la struttura.", gruppi(), [v[12], v[13], v[14]]),
      specchio(),
      scheda(5, "Mettiti alla prova: i verbali troppo corti", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", casoAPassi(PASSI_1)),
      v[16][0], v[16][1][0]];
  };
  M1.lezioni[1] = [TITOLO, MINUTI, nuova];
}

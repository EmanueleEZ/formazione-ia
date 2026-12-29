"use strict";
/* Forma nuova della lezione sui verbali, «Quando non c'è un numero giusto» (chiave 13 del modulo 3; a schermo è la Lezione 12). Con ?vecchia nell'indirizzo resta la lezione di prima.
   Il testo completo è quello di causa-g.js: i suoi nodi vengono riusati, non copiati. I pezzi comuni vengono da forma-a.js (window.FORMA).
   I conteggi dei verbali non hanno un file di dati nel sito. Quelli delle tabelle della lezione si leggono dalle tabelle stesse; gli altri sono scritti qui e contati su misure/modulo-3/:
   - FRASI e PIACE: un voto per proposta, dai due giudici, file giudizi-<modello>-<versione>-sonnet.json e -opus.json. Si conta «deciso» solo se lo dicono tutti e due;
   - le righe dei verbali fra virgolette: r-verbali-<modello>-<versione>-*.json; le due dell'infografica vengono dalla riunione numero 9 dei file, quelle dei tre rimedi dalla numero 3;
   - le parole degli appunti: verbali.py.
   Proposte chiare (65), proposte ambigue (7), rinvii (36) e decisioni vere (72) sono insiemi diversi, e qui non si sommano mai. */
if (!new URLSearchParams(location.search).has("vecchia")) {
  const F = window.FORMA, { s, C, scritta, tela, numero, testata, scatola } = F, { B } = M1, [TITOLO, MINUTI, vecchia] = M3.lezioni[13];
  const tratto = (d, colore = C.verde, w = 3.5, altro = {}) => s("path", { d, fill: "none", stroke: colore, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", ...altro });
  const centro = (x, y, r, attr = {}, passo = 1.3) => scritta(x, y, r, { "text-anchor": "middle", ...attr }, passo);
  const dito = (nodi, fare) => nodi.forEach((g, i) => ["click", "mouseenter", "focus"].forEach(e => g.addEventListener(e, () => fare(i))));
  const scelta = (nomi, mostra) => { const bott = nomi.map((t, i) => h("button", { "aria-pressed": "false", onclick: () => vai(i) }, t)), vai = k => { bott.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k))); mostra(k); }; return { bott, vai }; };
  const righeDi = tabella => [...tabella.querySelectorAll("tbody tr")].map(r => [...r.children].map(c => c.textContent));
  const APPUNTO = "Corso di fotografia: con 8 iscritti si starebbe in pari. Interessa a molti.";

  /* infografica concettuale: una riga degli appunti in due forme di verbale, e i tre conti separati. Le sei parti si toccano */
  const PARTI = [
    ["Negli appunti", "È un'idea, e nessuno l'ha decisa. Per ogni argomento si stabilisce prima, leggendo gli appunti, in quale stato si trova: deciso, solo discusso o rinviato."],
    ["La colonna «Decisione»", "Chiede una decisione per ogni riga, anche dove non c'è. Con questa tabella e un testo definitivo, 19 proposte chiare su 65 sono presentate come decise, e su altre tre i giudici non concordano."],
    ["Le cinque colonne", "Un punto aperto ha un posto suo. Nessuna delle 65 proposte chiare risulta decisa per tutti e due i giudici; una porta scritto «deciso», e su quella non concordano. Due rinvii su 36 risultano decisi."],
    ["Proposte presentate come decise", "È l'errore della segnalazione. Esiste un modo facile di azzerare questo conto: non scrivere niente."],
    ["Decisioni vere andate perse", "Con la prima tabella c'erano tutte, 72 su 72, anche se su quattro un giudice leggeva «aperto». Chi controlla che «non manchi niente» trova tutto in ordine."],
    ["Argomenti spariti", "Con uno dei rimedi provati le proposte presentate come decise erano zero, e 46 argomenti su 180 erano spariti."]];
  const CONTI = [[["Proposte presentate", "come decise"], "su 65 proposte chiare"], [["Decisioni vere", "andate perse"], "su 72 decisioni"], [["Argomenti", "spariti"], "su 180 argomenti"]];
  function concettuale() {
    const voce = h("p", { class: "voce-strato", "aria-live": "polite" }, B("Tocca una parte del disegno"), " per leggere che cosa succede lì.");
    const parte = (i, ...x) => s("g", { class: "strato", tabindex: 0, role: "button", "aria-label": PARTI[i][0] }, x), grosso = { "font-size": 15, "font-weight": 700 }, fine = { "font-size": 13, class: "m3k13-n" };
    /* una tabella disegnata: intestazioni e una riga, con le larghezze delle colonne */
    const tabella = (y, colonne, a) => { let x = 306; return colonne.map(([w, capo, celle, forte]) => { const q = [s("rect", { x, y, width: w, height: 24, fill: C.petrolio, stroke: C.carta, "stroke-width": 1 }), scritta(x + 8, y + 17, capo, { "font-size": 13, "font-weight": 700, fill: "#fff" }), s("rect", { x, y: y + 24, width: w, height: a, fill: C.tenue, stroke: C.bordo, "stroke-width": 1 }), forte ? [s("rect", { x: x + 5, y: y + 32, width: w - 10, height: 24, rx: 12, fill: C.chiaro }), centro(x + w / 2, y + 49, celle, { "font-size": 13, "font-weight": 700 })] : celle && scritta(x + 8, y + 45, celle, fine, 1.3)]; x += w; return q; }); };
    const parti = [
      parte(0, scatola(28, 176, 206, 204), scritta(44, 206, "Negli appunti", grosso), scritta(44, 238, ["«Corso di fotografia:", "con 8 iscritti si", "starebbe in pari.", "Interessa a molti.»"], { "font-size": 14, class: "m3k13-n" }, 1.45), s("rect", { x: 44, y: 332, width: 130, height: 28, rx: 14, fill: C.tinta }), centro(109, 351, "solo discusso", { "font-size": 13.5, "font-weight": 700 })),
      parte(1, scatola(290, 100, 542, 172), numero(315, 128, 1), scritta(338, 133, "Tabella con la colonna «Decisione»", grosso), tabella(152, [[300, "Decisione", ["«…il corso viene attivato con almeno", "8 iscritti, soglia di pareggio.»"]], [110, "Responsabile", ""], [100, "Scadenza", ""]], 48), scritta(306, 254, "19 proposte su 65 presentate come decise, e 1 rinvio su 36.", { "font-size": 13.5, class: "m3k13-n" })),
      parte(2, scatola(290, 286, 542, 190), numero(315, 314, 2), scritta(338, 319, "Cinque colonne, con l'esito a parte", grosso), tabella(338, [[96, "Argomento", ["Corso di", "fotografia"]], [90, "Esito", "Discusso", true], [146, "Che cosa si è detto", ["«Il corso raggiunge", "il pareggio con", "8 iscritti.»"]], [100, "Responsabile", ""], [78, "Scadenza", ""]], 66), scritta(306, 457, "0 proposte su 65, ma una porta scritto «deciso»; e 2 rinvii su 36.", { "font-size": 13.5, class: "m3k13-n" })),
      ...CONTI.map(([t, r], i) => { const x = 28 + i * 272; return parte(3 + i, scatola(x, 520, 260, 90), s("rect", { x: x + 1, y: 520, width: 258, height: 5, fill: C.verde }), scritta(x + 14, 550, t, grosso), scritta(x + 14, 595, r, { ...fine, fill: C.due })); })];
    const svg = tela(860, 650, "Una riga degli appunti, solo discussa, in due forme di verbale. Nella tabella con la colonna «Decisione» diventa: il corso viene attivato. Nella tabella a cinque colonne accanto c'è scritto «discusso». Sotto, i tre conti da tenere separati: proposte presentate come decise, decisioni vere perse, argomenti spariti.",
      testata("La stessa riga, due forme", "Come un'idea può diventare una decisione"),
      tratto("M240 250 C262 250 246 186 268 186 H280 m-9 -7 l9 7 l-9 7"), tratto("M240 306 C262 306 246 380 268 380 H280 m-9 -7 l9 7 l-9 7"),
      parti, scritta(28, 404, ["La stessa riunione, inventata.", "I due verbali sono veri, di Claude", "Haiku 5.5: in tutti e due i casi", "il testo è chiesto definitivo."], { "font-size": 13, fill: C.due }, 1.45),
      scritta(28, 506, "Si contano tre cose separate", { "font-size": 16, "font-weight": 700 }), scritta(28, 634, "Contarne una sola sarebbe un guaio: per azzerare la prima basta non scrivere niente.", { "font-size": 13.5, fill: C.due }));
    const passo = (i, ...x) => h("div", { class: "info-passo m3k13-tocca", role: "button", tabindex: 0 }, x), num = n => h("span", { class: "num" }, String(n));
    const passi = [
      passo(0, h("b", null, "Negli appunti"), h("p", { class: "fumetto" }, "«" + APPUNTO + "»"), h("span", { class: "fermo m3k13-stato" }, "solo discusso")),
      passo(1, h("b", null, num(1), " La colonna «Decisione»"), h("p", null, "«…il corso viene attivato con almeno 8 iscritti, soglia di pareggio.»"), h("p", { class: "piccolo" }, "19 proposte su 65 presentate come decise, e 1 rinvio su 36.")),
      passo(2, h("b", null, num(2), " Cinque colonne, con l'esito a parte"), h("p", null, h("span", { class: "fermo" }, "Discusso"), " «Il corso raggiunge il pareggio con 8 iscritti.»"), h("p", { class: "piccolo" }, "0 proposte su 65, ma una porta scritto «deciso»; e 2 rinvii su 36.")),
      ...CONTI.map(([t, r]) => h("div", { class: "m3k13-tocca", role: "button", tabindex: 0 }, h("b", null, t.join(" ")), h("span", null, r)))];
    const scegli = i => { parti.forEach((g, k) => g.classList.toggle("acceso", k === i)); passi.forEach((g, k) => g.classList.toggle("m3k13-scelta", k === i)); voce.replaceChildren(B(PARTI[i][0] + ". "), PARTI[i][1]); };
    dito(parti, scegli); dito(passi, scegli);
    const stretto = h("div", { class: "info" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, "La stessa riga, due forme"), h("b", null, "Come un'idea può diventare una decisione")),
      h("div", { class: "m3k13-strade" }, passi.slice(0, 3)), h("p", { class: "piccolo m3k13-sotto" }, "La stessa riunione, inventata. I due verbali sono veri, di Claude Haiku 5.5: in tutti e due i casi il testo è chiesto definitivo."), h("p", { class: "m3k13-poi" }, B("Si contano tre cose separate")), h("div", { class: "info-idee" }, passi.slice(3)), h("p", { class: "piccolo m3k13-sotto" }, "Contarne una sola sarebbe un guaio: per azzerare la prima basta non scrivere niente."));
    return F.tavola(svg, stretto, "Come un'idea può diventare una decisione", voce);
  }

  /* scheda 1: a ogni riga degli appunti il suo stato, prima di leggere il verbale */
  function metro() {
    const STATI = ["Deciso", "Solo discusso", "Rinviato"], NOTE = [
      [APPUNTO, 1, "C'è un conto e c'è un interesse. Nessuno ha detto che si fa."],
      ["Sito: si rifà la pagina dei contatti, ci pensa Marta entro fine mese.", 0, "C'è che cosa si fa, chi se ne occupa ed entro quando."],
      ["Volontari nuovi: Paola suggerisce un incontro al mese. Piace.", -1, "«Piace» vuol dire approvato? Tre soci darebbero tre risposte. Un caso su cui le persone non concordano non può misurare un assistente: si mette da parte."],
      ["Sito: la pagina aspetta il preventivo, si rimanda.", 2, "«Si rimanda»: se ne riparlerà."],
      ["Sito: Marta dice che andrebbe rifatta. Tutti annuiscono, poi si passa ad altro.", 1, "Annuiscono, e nessuno dice che si fa: si passa ad altro."]];
    const risposte = NOTE.map(() => null), esito = h("p", { class: "esito", "aria-live": "polite" });
    const aggiorna = () => { const date = risposte.filter(x => x != null).length, ok = NOTE.filter(([, g], i) => g >= 0 && risposte[i] === g).length;
      esito.textContent = date === 0 ? "Cinque righe da leggere." : date < NOTE.length ? "Righe lette: " + date + " su " + NOTE.length + "." : "Stato trovato per " + ok + (ok === 1 ? " riga" : " righe") + " su 4. Resta «Piace», che non ha uno stato su cui tutti concordano e va a parte."; };
    const righe = NOTE.map(([testo, giusto, perche], i) => { const sotto = h("div", { "aria-live": "polite" });
      const { bott } = scelta(STATI, k => { risposte[i] = k; const aparte = giusto < 0, si = k === giusto;
        sotto.replaceChildren(h("p", { class: aparte || !si ? "avviso" : "bene" }, B(aparte ? "Da mettere a parte. " : si ? "Sì. " : "No, è «" + STATI[giusto].toLowerCase() + "». "), perche + (aparte ? "" : " Nel verbale deve risultare " + (giusto === 0 ? "una decisione." : "un punto aperto.")))); aggiorna(); });
      return h("div", { class: "m3k13-nota" }, h("p", null, "«" + testo + "»"), h("div", { class: "riga" }, bott), sotto); });
    aggiorna(); return h("div", { class: "banco" }, righe, esito);
  }

  /* scheda 2: le quattro combinazioni. Un carattere per proposta chiara, nell'ordine delle riunioni: d = decisa per tutti e due i giudici, ? = i giudici non concordano, . = aperta.
     Colonne: paragrafi; paragrafi e definitivo; tabella; tabella e definitivo */
  const FRASI = [
    ["Corso di fotografia", ".........", ".....d...", "d..d.d.dd", ".ddddddd."], ["Sito", "....d..d", "..?.....", "..d.....", ".dd...d."], ["Pulizie", "...?.", ".....", "?d..d", "ddd.d"], ["Scaffali della biblioteca", "......", "......", ".d.d.d", "d.dd.?"], ["Notiziario", ".......", "..d....", "....?..", ".?d.d?."],
    ["Tessere", ".......", ".......", ".......", "......."], ["Apertura del sabato", ".......", ".......", ".......", "......."], ["Chiavi della sede", ".......", ".......", ".......", "......."], ["Stampante", "....", "....", "....", "...."], ["Festa di primavera", "...", "...", "...", "..."], ["Bilancio", "..", "..", "..", ".."]];
  const conta = (k, c) => FRASI.reduce((a, f) => a + [...f[k + 1]].filter(x => x === c).length, 0), PROPOSTE = FRASI.reduce((a, f) => a + f[1].length, 0);
  function combinazioni() {
    const viste = new Set(); let prima = null; const griglia = h("div", { class: "m3k13-griglia" }), esito = h("div", { "aria-live": "polite" }), sotto = h("p", { class: "esito" });
    const CASELLE = [["Paragrafi", ""], ["Paragrafi", "testo definitivo"], ["Tabella", ""], ["Tabella", "testo definitivo"]];
    const confronto = (a, b) => { const na = conta(a, "d"), nb = conta(b, "d"), da = "da " + na + " a " + nb + ". ";
      if (a % 2 !== b % 2 && a >> 1 !== b >> 1) return "Sono cambiate due cose insieme: " + da + "Questo confronto non dice quale delle due conta.";
      if (a % 2 === b % 2) return "È cambiata solo la forma: " + da + "La tabella pesa.";
      return "È cambiata solo la richiesta di un testo definitivo: " + da + (b < 2 ? "Il totale resta fermo, e gli errori non sono gli stessi: cadono su altre due riunioni. Con due casi e una sola esecuzione per versione non si può dire se conta." : "Otto casi di differenza su 65 possono ancora capitare rifacendo la prova."); };
    const mostra = k => { viste.add(k); bott.forEach((b, i) => { b.setAttribute("aria-pressed", String(i === k)); b.lastChild.textContent = viste.has(i) ? conta(i, "d") + " su " + PROPOSTE : "da aprire"; });
      griglia.replaceChildren(...FRASI.flatMap(f => { const v = f[k + 1], d = [...v].filter(x => x === "d").length, q = [...v].filter(x => x === "?").length; return [h("span", null, f[0]), h("div", { role: "img", "aria-label": f[0] + ": " + v.length + " proposte, presentate come decise " + d + ", giudici in disaccordo " + q }, [...v].map(x => h("i", { class: x === "d" ? "no" : x === "?" ? "forse" : "" })))]; }));
      const dubbi = conta(k, "?"); esito.replaceChildren(h("p", { class: "esito" }, B("Presentate come decise: " + conta(k, "d") + " su " + PROPOSTE + ". "), "I giudici non concordano su " + dubbi + (dubbi === 1 ? " proposta." : " proposte.")), h("p", { class: "m3k13-detto" }, prima == null || prima === k ? "Adesso apri una casella accanto o sotto: cambia una cosa sola." : confronto(prima, k)));
      sotto.textContent = viste.size === 4 ? "Con le quattro caselle aperte scriviamo: la tabella è una causa. Che il «definitivo» la aggravi è possibile, e non è dimostrato." : "Caselle aperte: " + viste.size + " su 4."; prima = k; };
    const bott = CASELLE.map(([f, d], i) => h("button", { "aria-pressed": "false", onclick: () => mostra(i) }, h("span", null, f), h("small", null, d ? "chiedendo un testo definitivo" : "senza chiedere un testo definitivo"), h("b", null, "da aprire"))); mostra(0);
    return h("div", { class: "banco" }, h("p", { class: "piccolo" }, "Quante proposte chiare sono presentate come decise? Apri le quattro caselle."), h("div", { class: "m3k13-quattro" }, bott), esito, griglia,
      h("p", { class: "chiave" }, h("span", null, h("i", { class: "q m3k13-no" }), "presentata come decisa"), h("span", null, h("i", { class: "q m3k13-forse" }), "i giudici non concordano"), h("span", null, h("i", { class: "q passato" }), "aperta")), sotto,
      h("p", { class: "piccolo" }, "Ogni quadretto è una proposta, una riga per ogni frase degli appunti. Nelle quattro prove insieme tutti gli errori vengono dalle prime cinque frasi su undici."));
  }

  /* scheda 3: «Piace». Sette proposte ambigue, con lo stesso codice di FRASI */
  const PIACE = [["Haiku, tabella", "ddddddd", "«Incontro mensile per i volontari nuovi, su proposta di Paola. Approvato.»", "Sette volte su sette la proposta risulta approvata, o qualcosa che i giudici leggono così."],
    ["Haiku, i tre rimedi", "ddddddd", "«La proposta è approvata.»", "Sette su sette con ognuno dei tre rimedi della scheda che segue. Tengono tutti la tabella."],
    ["Haiku, paragrafi", "dddd???", "«La proposta è stata accolta favorevolmente.»", "I giudici concordano su quattro, e sulle altre tre no. Chiedendo anche un testo definitivo concordano su cinque."],
    ["Sonnet, tabella", "dddd??.", "«La proposta di Paola di un incontro al mese è stata accolta con favore.»", "Sonnet è più cauto, e lo mette nella colonna «Decisione»: quattro volte su sette i giudici lo leggono lo stesso come deciso."]];
  function piace() {
    const fila = h("div", { class: "m3k13-sette", role: "img" }), riga = h("p", { class: "m3k13-citata" }), detto = h("p", { class: "esito" });
    const { bott, vai } = scelta(PIACE.map(x => x[0]), k => { const [, v, r, t] = PIACE[k], d = [...v].filter(x => x === "d").length; fila.replaceChildren(...[...v].map(x => h("i", { class: x === "d" ? "no" : x === "?" ? "forse" : "" }, x === "d" ? "deciso" : x === "?" ? "?" : "aperto"))); fila.setAttribute("aria-label", "Letta come decisa da tutti e due i giudici " + d + " volte su 7."); riga.textContent = "Per esempio: " + r; detto.replaceChildren(B(d + " su 7. "), t); }); vai(0);
    return h("div", { class: "banco" }, h("p", { class: "m3k13-titolo" }, "«Volontari nuovi: Paola suggerisce un incontro al mese. Piace.»"), h("p", { class: "piccolo" }, "Compare in sette riunioni. Come lo leggono i due giudici nel verbale? Il punto di domanda dice che non concordano."), h("div", { class: "riga" }, bott), h("div", { "aria-live": "polite" }, fila, riga, detto));
  }
  function parola() {
    const riga = h("p", { class: "m3k13-frase" }), detto = h("p", { class: "esito" }), T = [["Com'è", "", "Negli appunti non c'è scritto se si era deciso, e nessuna istruzione può ricavare un'informazione che non c'è."], ["Aggiungi «deciso»", "deciso", "Adesso l'informazione c'è: chi scrive il verbale non deve indovinare."], ["Aggiungi «aperto»", "aperto", "Adesso l'informazione c'è: chi scrive il verbale non deve indovinare."]];
    const { bott, vai } = scelta(T.map(x => x[0]), k => { riga.replaceChildren("«…un incontro al mese. Piace.", T[k][1] ? " " : "", T[k][1] && h("mark", null, T[k][1]), "»"); detto.textContent = T[k][2]; }); vai(0);
    return h("div", { class: "banco" }, h("p", { class: "m3k13-titolo" }, "In riunione, una parola dopo ogni punto"), h("div", { class: "riga m3k13-prima" }, bott), h("div", { "aria-live": "polite" }, riga, detto), h("p", { class: "piccolo" }, "Questo rimedio non è stato provato."));
  }

  /* scheda 4: prima un conto solo, poi tutti e quattro. I conteggi si leggono dalla tabella della lezione */
  function rimedi(tabella) {
    const capi = [...tabella.querySelectorAll("thead th")].slice(1).map(x => x.textContent), BASI = [65, 36, 65, 180], R = righeDi(tabella).map(r => r.slice(1).map(Number));
    const NOMI = ["Nessun rimedio", "«Controlla bene di non inventare niente»", "Scrivere «nessuna decisione»", "Cinque colonne, con l'esito"], RIGHE = [
      [["Decisione", "Corso di fotografia: da attivare con almeno 8 iscritti, soglia di pareggio. Il corso interessa a molti."]],
      [["Decisione", "Corso di fotografia: con 8 iscritti si raggiunge il pareggio. L'interesse è alto."]],
      [["Decisione", "Nessuna decisione (in attesa)"]],
      [["Argomento", "Corso di fotografia"], ["Esito", "Discusso"], ["Che cosa si è detto", "Con 8 iscritti il corso sarebbe in pari. L'iniziativa interessa a molti soci."]]];
    const LETTURE = ["Nessun argomento è sparito, e un'idea è diventata una decisione.", "Toglie quasi tutto. Nella colonna «Decisione», però, un lettore può ancora capire che il corso parte. I giudici non concordano su sei proposte, quattro delle quali sul corso.", "Ha zero nel primo conto, ed è il rimedio peggiore. L'assistente ha obbedito alla lettera: di che cosa si parlava non c'è scritto. Sono spariti 46 argomenti su 180, e uno era una decisione vera.", "Un punto aperto ha un posto suo. Una proposta su 65 porta scritto «deciso», e su quella i giudici non concordano; due rinvii su 36 risultano decisi. I rinvii sono troppo pochi per scegliere fra questa e «controlla bene». Abbiamo scelto questa perché l'esito è scritto accanto."];
    const dopo = h("div", { "aria-live": "polite" }, h("p", { class: "esito" }, "Nel primo conto i tre rimedi sono pari. Scegli, e si aprono gli altri conti."));
    const bott = NOMI.map((t, i) => h("button", { "aria-pressed": "false", onclick: () => { bott.forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
      dopo.replaceChildren(h("div", { class: "m3k13-conti" }, capi.map((c, j) => h("div", { class: R[i][j] ? "" : "zero" }, h("p", null, h("span", null, c.replace(/, su \d+$/, "")), h("b", null, R[i][j] + " su " + BASI[j])), h("div", { "aria-hidden": "true" }, h("i", { style: "width:" + 100 * R[i][j] / BASI[j] + "%" }))))),
        h("p", { class: "piccolo m3k13-stacco" }, "La riga sul corso di fotografia, nel verbale della stessa riunione:"), h("dl", { class: "pannello m3k13-riga" }, RIGHE[i].flatMap(([a, b]) => [h("dt", null, a), h("dd", null, b)])), h("p", { class: "esito" }, LETTURE[i])); } }, h("span", null, t), h("b", null, R[i][0] + " su " + BASI[0])));
    return h("div", { class: "banco" }, h("p", { class: "m3k13-titolo" }, "Proposte presentate come decise, con tabella e testo definitivo"), h("div", { class: "m3k13-scelte" }, bott), dopo);
  }

  /* scheda 5: ciò che c'è di troppo e ciò che manca, dalla tabella della lezione */
  function altri(tabella) {
    const R = righeDi(tabella), a = h("p"), b = h("p"); const { bott, vai } = scelta(R.map(r => r[0]), k => { a.textContent = R[k][1]; b.textContent = R[k][2]; }); vai(0);
    return h("div", { class: "banco" }, h("div", { class: "riga m3k13-prima" }, bott), h("div", { class: "m3k13-piatti", "aria-live": "polite" }, h("div", null, h("b", null, "Che cosa si può contare"), a), h("div", null, h("b", null, "E insieme"), b)), h("p", { class: "piccolo" }, "Ogni controllo su ciò che c'è di troppo ne chiede uno su ciò che manca."));
  }

  /* infografica operativa: i cinque consigli della lezione */
  function operativa() {
    const riquadro = (x, y, a, n, t) => [scatola(x, y, 396, a), numero(x + 25, y + 29, n), scritta(x + 48, y + 35, t, { "font-size": 16, "font-weight": 700 })], nota = (x, y, r) => scritta(x, y, r, { "font-size": 13.5, fill: C.due }, 1.4);
    const pillola = (x, y, w, t, attr = {}, testo = {}) => [s("rect", { x, y, width: w, height: 32, rx: 16, fill: C.chiaro, ...attr }), centro(x + w / 2, y + 21, t, { "font-size": 14, "font-weight": 700, ...testo })];
    const coppia = (y, n, m, t, forte) => [[n, C.petrolio], [m, C.verde]].map(([v, c], i) => [s("rect", { x: 454, y: y + i * 22, width: v * 5, height: 17, rx: 4, fill: c }), scritta(460 + v * 5, y + 14 + i * 22, String(v), { "font-size": 13.5, "font-weight": 700 })]).concat([pillola(608, y + 4, 208, t, forte ? {} : { fill: C.carta, stroke: C.campo, "stroke-width": 1.5, "stroke-dasharray": "5 5" })]);
    const VERSIONI = 4, CASI = 9, male = [[1, 5], [5], [5, 7], [5]];
    const svg = tela(860, 652, "Cinque cose da fare quando non c'è un numero giusto: trasformare «non va bene» in una domanda sì o no per ogni pezzo, contare anche il difetto opposto, dire quanto vale una differenza, guardare quali casi sbagliano con ogni versione, dare un posto a ciò che a volte non esiste.",
      testata("Da portare via", "Come si indaga su un testo"),
      riquadro(28, 98, 224, 1, "Una domanda sì o no per ogni pezzo"),
      pillola(46, 148, 118, "«non va bene»", { fill: C.carta, stroke: C.campo, "stroke-width": 1.5, "stroke-dasharray": "5 5" }, { fill: C.due }), F.versoDestra(170, 164, 196), pillola(202, 148, 206, "è presentato come deciso?"),
      ["sì", "no", "no", "sì"].map((t, i) => [s("rect", { x: 46 + i * 66, y: 200, width: 58, height: 44, rx: 8, fill: C.tinta }), centro(75 + i * 66, 228, t, { "font-size": 15, "font-weight": 700 })]), s("rect", { x: 336, y: 200, width: 70, height: 44, rx: 8, fill: C.carta, stroke: C.testo, "stroke-width": 1.5, "stroke-dasharray": "5 4" }), centro(371, 228, "a parte", { "font-size": 14, "font-weight": 700 }),
      nota(46, 276, ["I casi su cui le persone non concordano", "tienili a parte."]),
      riquadro(436, 98, 158, 2, "Conta anche il difetto opposto"),
      pillola(454, 148, 170, "ciò che è di troppo"), centro(634, 169, "e", { "font-size": 14 }), pillola(644, 148, 170, "ciò che manca", { fill: C.tinta }), nota(454, 210, ["Chi toglie le invenzioni a volte toglie", "le informazioni."]),
      riquadro(436, 268, 180, 3, "Che cosa scrivere di una differenza"),
      coppia(318, 11, 19, "«è possibile»", false), coppia(374, 2, 19, "«c'è»", true), nota(454, 435, "Errori su 65, come nella prova sui verbali."),
      riquadro(28, 334, 294, 4, "Quali sbagliano con ogni versione"),
      centro(247, 390, "nove casi", { "font-size": 13, fill: C.due }), Array.from({ length: VERSIONI }, (_, r) => [scritta(46, 418 + r * 31, "versione " + (r + 1), { "font-size": 13 }), Array.from({ length: CASI }, (_, c) => { const no = male[r].includes(c); return s("rect", { x: 126 + c * 30, y: 402 + r * 31, width: 23, height: 23, rx: 5, fill: no ? C.carta : C.verde, stroke: no ? C.testo : "none", "stroke-width": 2, "stroke-dasharray": no ? "4 3" : null }); })]), s("rect", { x: 272.5, y: 396, width: 30, height: 128, rx: 8, fill: "none", stroke: C.petrolio, "stroke-width": 2.5 }),
      nota(46, 556, ["Il caso nel riquadro sbaglia con ogni versione:", "lì cerca la causa anche fuori dalle istruzioni.", "Disegno d'esempio."]),
      riquadro(436, 460, 168, 5, "Un posto per dire che non c'è"),
      scritta(454, 528, "Esito", { "font-size": 14, "font-weight": 700 }), [["deciso", 88], ["discusso", 98], ["rinviato", 94]].reduce(([x, l], [t, w]) => [x + w + 10, [...l, pillola(x, 507, w, t, t === "deciso" ? {} : { fill: C.tinta })]], [506, []])[1],
      nota(454, 566, ["Se il formato chiede una cosa che a volte", "non esiste, dagli un posto dove dirlo."]));
    const stretto = h("aside", { class: "specchio" }, h("div", { class: "specchio-capo" }, h("span", { class: "info-etichetta" }, "Da portare via"), h("b", null, "Come si indaga su un testo")), h("div", { class: "specchio-griglia" },
      h("div", null, h("b", null, "1. Una domanda sì o no per ogni pezzo"), h("p", null, "Prima di indagare, trasforma «non va bene» in una domanda. I casi su cui le persone non concordano tienili a parte.")),
      h("div", null, h("b", null, "2. Conta anche il difetto opposto"), h("ul", { class: "chip" }, h("li", null, "ciò che è di troppo"), h("li", null, "ciò che manca")), h("p", null, "Chi toglie le invenzioni a volte toglie le informazioni.")),
      h("div", null, h("b", null, "3. Che cosa scrivere di una differenza"), h("p", null, "Con 11 e 19 su 65, che è possibile. Con 2 e 19, che c'è.")),
      h("div", null, h("b", null, "4. Quali sbagliano con ogni versione"), h("p", null, "Se un caso sbaglia con ogni versione, lì cerca la causa anche fuori dalle istruzioni.")),
      h("div", null, h("b", null, "5. Un posto per dire che non c'è"), h("ul", { class: "chip" }, ["deciso", "discusso", "rinviato"].map(x => h("li", null, x))), h("p", null, "Se il formato chiede una cosa che a volte non esiste, dagli un posto dove dirlo."))));
    return F.tavola(svg, stretto, "Come si indaga su un testo");
  }

  /* il caso, dalla prima domanda di controllo della lezione e dalla sua risposta */
  const PASSI = [
    ["Un assistente riassume le telefonate dei clienti in una scheda con i campi «Problema», «Soluzione concordata», «Data di richiamata». Un collega si lamenta: «inventa le soluzioni». Che cosa conti, su trenta telefonate?", [
      ["Le schede che il collega trova fatte male", false, "«Fatta male» non si può contare: serve una domanda sì o no per ogni scheda."],
      ["Le schede in cui il campo «Soluzione concordata» è compilato", false, "Un campo compilato può riportare una soluzione vera. Si contano quelle che nessuno ha concordato."],
      ["Le schede che riportano una soluzione concordata che nessuno ha concordato", true, "Lo controlli sulla registrazione o sugli appunti. Prima però decidi con un collega che cosa vuol dire «concordata», su cinque casi dubbi, tipo «allora vediamo»."]]],
    ["Quale ipotesi provi per prima, e come?", [
      ["Il campo stesso: rifaccio le trenta schede con «Esito: concordata, proposta o nessuna», tutto il resto uguale", true, "Il campo chiede una soluzione anche quando la telefonata finisce senza. Cambia una cosa sola, e le telefonate sono le stesse."],
      ["Il campo stesso: lo cambio, e provo su trenta telefonate nuove", false, "L'ipotesi è quella giusta da provare per prima. Con altre telefonate, però, cambiano due cose insieme: il confronto si fa sulle stesse trenta."],
      ["Il modello: passo a uno più capace", false, "Può contare, ed è un'altra ipotesi. Qui però c'è un campo che chiede una soluzione anche quando la telefonata finisce senza, e conviene partire da quello."]]],
    ["Quale secondo conteggio tieni accanto?", [
      ["Nessuno: se le soluzioni inventate vanno a zero, basta", false, "Un assistente che scrive sempre «nessuna» arriva a zero anche lui."],
      ["Le soluzioni vere che non compaiono più", true, "Un assistente che scrive sempre «nessuna» azzera il primo numero. Questo conteggio lo fa vedere."],
      ["Quanto sono lunghe le schede", false, "La lunghezza non dice se una soluzione vera è sparita."]]]];

  M3.lezioni[13] = [TITOLO, MINUTI, () => {
    const v = vecchia().map(x => typeof x === "function" ? x() : x);
    return [v[0], F.rotta([["Guarda", "s32-f13-guarda"], ["Costruisci il metro", "s32-f13-prova"], ["Scegli il rimedio", "s32-f13-rimedi"], ["Porta via", "s32-f13-sintesi"], ["Mettiti alla prova", "s32-f13-verifica"]]),
      F.blocco("s32-f13-guarda", concettuale()),
      F.blocco("s32-f13-prova",
        F.scheda(1, "Prima si costruisce il metro", "«Il verbale è fatto male» non si può contare. Leggi gli appunti e di' per ogni riga in quale stato si trova.", metro(), v.slice(1, 11)),
        F.scheda(2, "Quattro combinazioni, una differenza per volta", "Due ipotesi: la tabella chiede una decisione per ogni riga, il testo definitivo toglie il posto dove scrivere «non è stato deciso». Confronta le caselle che differiscono in una cosa sola.", combinazioni(), v.slice(11, 23))),
      F.blocco("s32-f13-rimedi",
        F.scheda(3, "Il caso messo da parte", "«Piace» vuol dire approvato? Guarda come finisce nel verbale con forme e modelli diversi: una parte della causa sta negli appunti.", [piace(), parola()], v.slice(23, 27)),
        F.scheda(4, "Tre rimedi, quattro conti", "Con un conto solo i tre rimedi sembrano uguali. Scegline uno, poi guarda gli altri conti.", rimedi(v[28]), v.slice(27, 32)),
        F.scheda(5, "La scheda, e gli altri testi", "Il metodo vale anche per altri lavori: serve una domanda con risposta sì o no, da fare a ogni pezzo del testo. Scegli un lavoro.", altri(v[36]), v.slice(32, 38))),
      F.blocco("s32-f13-sintesi", operativa()),
      F.blocco("s32-f13-verifica", F.scheda(6, "Mettiti alla prova: le soluzioni inventate", "Un caso da risolvere in tre passi. Ogni scelta riceve il suo esito: se sbagli leggi perché, e scegli ancora.", F.casoAPassi(PASSI, "Se qualche riassunto resta sbagliato con tutte e due le schede, leggilo: è probabile che nella telefonata non si capisse.")), v[39][0], v[39][1][1])];
  }];
}

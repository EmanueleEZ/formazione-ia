"use strict";
/* La mappa che si tocca: un'infografica in cui ogni voce apre un pannello con la prova da fare,
   che cos'è, la lezione che ne parla di più, le altre, un approfondimento.
   window.FORMA.creaMappa costruisce una mappa dai suoi dati: la usano questo file (lezione 1 e pagina iniziale), forma-k04.js e forma-k09.js.
   I testi riassumono passaggi delle lezioni dei tre moduli: se una lezione cambia, si ricontrolla la voce che la cita.
   Numero e titolo delle lezioni non sono nei dati: si leggono dai moduli quando la mappa si disegna. */
{
  const { s, C, scritta, tela, numero, testata, scatola, tavola } = window.FORMA, { B } = M1;

  /* modulo, numero visto da chi studia e titolo, presi dai moduli stessi */
  const lezione = (id, k) => { const m = SETTIMANE.find(x => x.id === id);
    return { indirizzo: id + "-l" + k, dove: "Modulo " + m.numero + " · Lezione " + m.sedute.find(([x]) => x === "l" + k)[1], titolo: { s30: M1, s31: M2, s32: M3 }[id].lezioni[k][0] }; };

  /* pezzi di disegno. Ciò che cambia al tocco sta nel CSS, e i segni «+» hanno display="none" che il CSS riaccende:
     l'immagine salvata non porta con sé il CSS, quindi esce pulita */
  const piu = (x, y) => s("g", { class: "mappa-piu", display: "none" }, s("circle", { cx: x, cy: y, r: 10, fill: C.verde }), s("path", { d: "M" + (x - 5) + " " + y + "h10", stroke: "#fff", "stroke-width": 2.2, "stroke-linecap": "round" }), s("path", { class: "mappa-verticale", d: "M" + x + " " + (y - 5) + "v10", stroke: "#fff", "stroke-width": 2.2, "stroke-linecap": "round" }));
  const pillola = (x, y, w, titolo) => [s("rect", { class: "mappa-forma", x: x - w / 2, y: y - 21, width: w, height: 42, rx: 21, fill: C.carta, stroke: C.verde, "stroke-width": 2 }), scritta(x, y + 5, titolo, { "font-size": 14.5, "font-weight": 700, "text-anchor": "middle" }), piu(x + w / 2 - 19, y)];

  /* le mappe in pagina, per ritrovarle quando si torna indietro */
  const MAPPE = new Map();

  /* dati: uso (entra negli id, uno per mappa), qui (l'indirizzo della lezione che la ospita: non si propone come rimando), etichetta, titolo,
     alto (altezza del disegno, largo 860), alt, invito [x, y, testo, allineamento], fondo (i nodi fermi del disegno), coda (riga in fondo all'elenco del telefono),
     voci: titolo, figura() che dà i nodi disegnati (la forma da accendere ha classe mappa-forma), filo() facoltativo, ricca (il riquadro contiene un disegno: aprendolo si accende solo la cornice con la testata),
     n, sotto e gruppo (la riga che apre un gruppo di voci) per l'elenco del telefono, prova [che cosa fare, che cosa aspettarsi, quando non decide], cosa, lezioni [modulo, chiave dell'indirizzo] con la più utile per prima, oltre */
  function creaMappa({ uso, qui, etichetta, titolo, alto, alt, invito, fondo, coda, voci }) {
    const idPannello = "s30-fm-" + uso + "-pannello"; let aperta = -1;

    /* il rimando toccato si segna nella cronologia, sulla visita da cui si parte: tornando indietro si ritrovano voce, posizione e rimando */
    const segna = x => { try { history.replaceState({ ...history.state, mappa: x }, ""); } catch { /* senza cronologia la mappa funziona, e il ritorno parte dall'alto */ } };
    const riga = ([id, k], i, n) => { const l = lezione(id, k), testo = [h("small", null, l.dove), h("b", null, l.titolo)];
      return l.indirizzo === qui ? h("div", { class: "mappa-qui" }, testo, h("small", null, "La stai leggendo"))
        : h("a", { href: "#" + l.indirizzo, "data-rimando": n, onclick: e => { const zona = e.currentTarget.closest(".mappa-pannello, .mappa-corpo"); segna({ uso, voce: i, rimando: n, aperti: [...zona.querySelectorAll("details")].map(d => d.open), y: scrollY }); } }, testo); };
    const contenuto = i => { const v = voci[i], [fare, aspettarsi, incerta] = v.prova, [prima, ...altre] = v.lezioni.map((l, n) => riga(l, i, n)); return [
      h("div", { class: "mappa-prova" }, h("h4", null, "La prova"), h("p", null, B("Che cosa fare. "), fare), h("p", null, B("Che cosa aspettarti. "), aspettarsi), h("p", null, B("Quando non decide. "), incerta)),
      h("div", { class: "mappa-lato" }, h("h4", null, "Che cos'è"), h("p", null, v.cosa), h("h4", null, "Dove se ne parla"), h("div", { class: "mappa-dove" }, prima),
        altre.length > 0 && h("details", { class: "mappa-altre" }, h("summary", null, "Altre lezioni"), h("div", { class: "mappa-dove" }, altre))),
      h("details", { class: "mappa-oltre" }, h("summary", null, "Per andare oltre"), h("p", null, v.oltre))]; };

    /* schermo largo: il disegno, e sotto il pannello */
    const vuoto = h("p", { class: "mappa-invito" }, "Tocca una voce: qui si aprono la prova da fare e le lezioni che ne parlano."), pannello = h("div", { class: "mappa-pannello", id: idPannello }, vuoto);
    const tasti = voci.map((v, i) => { const g = s("g", { class: "mappa-tasto" + (v.ricca ? " mappa-ricca" : ""), tabindex: 0, role: "button", "aria-label": v.titolo, "aria-expanded": "false", "aria-controls": idPannello }, v.figura());
      g.addEventListener("click", () => tocca(i)); g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tocca(i, true); } }); return g; });
    const fili = voci.map(v => v.filo?.()), [ix, iy, frase, verso] = invito;
    const svg = tela(860, alto, alt, testata(etichetta, titolo), s("g", { class: "mappa-solo-pagina", display: "none" }, scritta(ix, iy, frase, { "font-size": 13.5, fill: C.due, "text-anchor": verso })), fondo, fili, tasti);
    svg.setAttribute("role", "group"); /* con role="img" chi usa un lettore di schermo non raggiungerebbe le voci */

    /* telefono: un elenco che si apre una voce alla volta. La voce toccata resta dov'è, anche se si chiude quella sopra */
    const righe = voci.map((v, i) => { const capo = h("summary", null, v.n && h("span", { class: "num" }, String(v.n)), h("span", { class: "mappa-testi" }, h("span", { class: "mappa-nome" }, v.titolo), v.sotto && h("small", null, v.sotto))), d = h("details", { class: "mappa-riga" }, capo, h("div", { class: "mappa-corpo" }, contenuto(i)));
      capo.addEventListener("click", e => { e.preventDefault(); const prima = capo.getBoundingClientRect().top; segna(null); mostra(d.open ? -1 : i); scrollBy({ top: capo.getBoundingClientRect().top - prima, behavior: "instant" }); });
      return d; });
    const stretto = h("div", { class: "mappa-elenco" }, h("div", { class: "info-capo" }, h("span", { class: "info-etichetta" }, etichetta), h("b", null, titolo)), righe.map((d, i) => [voci[i].gruppo && h("p", { class: "mappa-gruppo" }, voci[i].gruppo), d]), coda && h("p", { class: "mappa-coda" }, coda));

    /* la voce aperta è una sola per le due viste: se la finestra cambia larghezza si ritrova */
    function mostra(i) {
      aperta = i; tasti.forEach((g, k) => { g.setAttribute("aria-expanded", String(k === i)); fili[k]?.classList.toggle("mappa-acceso", k === i); righe[k].open = k === i; });
      pannello.classList.toggle("mappa-pieno", i >= 0);
      if (i < 0) pannello.replaceChildren(vuoto);
      else pannello.replaceChildren(h("div", { class: "mappa-capo" }, h("h3", { tabindex: "-1" }, voci[i].titolo), h("button", { onclick: e => tocca(aperta, e.detail === 0) }, "Chiudi")), ...contenuto(i));
    }
    /* il disegno resta fermo. Solo se il pannello è nato fuori dallo schermo la pagina scende quanto basta, senza superare la voce toccata;
       su uno schermo basso, dove voce e pannello non ci stanno insieme, si va al pannello */
    const ALTO = 90, fondoVista = () => innerHeight - 16;
    function tocca(i, tastiera) {
      const prima = aperta; segna(null); mostra(i === aperta ? -1 : i);
      if (aperta < 0) { if (tastiera) { const g = tasti[prima], r = g.getBoundingClientRect(); g.focus({ preventScroll: true }); if (r.top < ALTO || r.bottom > fondoVista()) scrollBy({ top: r.top - Math.max(ALTO, (innerHeight - r.height) / 2) }); } return; }
      const p = pannello.getBoundingClientRect(), fondo = fondoVista(); let scendi = p.top + 200 > fondo ? Math.max(0, Math.min(p.bottom - fondo, p.top + 340 - fondo, tasti[i].getBoundingClientRect().top - ALTO)) : 0;
      if (p.top - scendi + 140 > fondo) scendi = p.top - ALTO;
      if (tastiera) pannello.querySelector("h3").focus({ preventScroll: true });
      if (scendi) scrollBy({ top: scendi });
    }

    const f = tavola(svg, stretto, titolo); f.classList.add("mappa-f"); svg.after(pannello);
    /* ritrova voce, posizione e rimando di una visita precedente */
    MAPPE.set(uso, { f, ritrova({ voce, rimando, aperti, y }) { mostra(voce); const zona = pannello.getClientRects().length ? pannello : righe[voce]; [...zona.querySelectorAll(".mappa-altre, .mappa-oltre")].forEach((d, k) => { d.open = !!aperti[k]; });
      scrollTo({ top: y, behavior: "instant" }); zona.querySelector('[data-rimando="' + rimando + '"]')?.focus({ preventScroll: true }); } });
    return f;
  }
  window.FORMA.creaMappa = creaMappa; Object.assign(window.FORMA, { mappaPiu: piu, mappaPillola: pillola });

  /* nucleo.js, a ogni cambio di pagina, riporta in alto: dopo di lui, se la visita ha un rimando segnato, si ritrova il punto */
  const mostraPagina = mostraVista;
  window.mostraVista = () => { mostraPagina(); const x = history.state?.mappa, m = x && MAPPE.get(x.uso); if (!m?.f.closest("#viste > :not([hidden])")) return; m.apri?.(); m.ritrova(x); };

  /* ---- la mappa «Quando il risultato cambia» ---- */
  const spunta = (x, y, t) => [s("path", { d: "M" + x + " " + (y - 5) + " l5 6 l10 -13", fill: "none", stroke: C.verde, "stroke-width": 3, "stroke-linecap": "round", "stroke-linejoin": "round" }), scritta(x + 24, y, t, { "font-size": 15 })];
  const intorno = (titolo, x, y, w) => ({ titolo, figura: () => pillola(x, y, w, titolo), filo: () => s("line", { class: "mappa-filo", x1: 228, y1: 350, x2: x, y2: y, stroke: C.spenta, "stroke-width": 3 }) });
  const riquadro = (n, titolo, y, alto, dentro) => ({ titolo, n, figura: () => [scatola(452, y, 380, alto, { class: "mappa-forma" }), numero(477, y + 30, n), scritta(500, y + 36, titolo, { "font-size": 16, "font-weight": 700 }), dentro(), piu(810, y + 30)] });
  const VOCI = [
    { ...intorno("Istruzioni", 228, 210, 150), gruppo: [h("span", { class: "num" }, "1"), h("span", null, "Un risultato peggiora? Guarda intorno")],
      prova: ["Ripeti la stessa richiesta, con lo stesso materiale, in un'altra applicazione che usa lo stesso modello. Per una regola tua, chiedi all'assistente di copiarla parola per parola.",
        "Se il difetto esce anche lì, l'ipotesi che dipenda dalle istruzioni dell'applicazione si indebolisce. Se la tua regola torna esatta, in questa conversazione c'è.",
        "Fra due applicazioni cambiano anche strumenti e memoria: un risultato diverso, da solo, non indica le istruzioni. E una regola che c'è adesso poteva mancare nella conversazione dell'errore."],
      cosa: "Il testo che dice all'assistente come comportarsi, che tono tenere, che cosa rifiutare. Una parte la scrive chi produce il prodotto, e di solito non la vedi. Le altre le scrivi tu: le istruzioni personali, quelle di un progetto.",
      lezioni: [["s32", 6], ["s30", 1], ["s32", 5], ["s32", 12]],
      oltre: "Una regola può essere arrivata e non funzionare lo stesso: perché un'altra dice il contrario, perché è una fra troppe, perché due persone la applicherebbero in modo diverso. Il modello spesso sa trovare le contraddizioni, e spesso non te le segnala da solo. Chiedigli, in una conversazione a parte, le coppie di frasi che non si possono rispettare insieme. Poi prova a togliere una regola prima di aggiungerne un'altra." },
    { ...intorno("Memoria", 349, 280, 150),
      prova: ["Ripeti lo stesso caso con la memoria accesa e con la memoria spenta, più volte, in conversazioni nuove e dentro lo stesso progetto.",
        "Se il risultato cambia con regolarità, sospetta la memoria. Poi isola una nota: toglila, lascia uguale tutto il resto, e riprova anche su un secondo caso.",
        "Una differenza vista una volta sola: un assistente a volte cambia risposta senza che nessuno abbia toccato niente. E se non cambia nulla, può essere rimasta accesa un'altra memoria: sotto quel nome i prodotti mettono cose diverse."],
      cosa: "Gli appunti e le preferenze che l'applicazione conserva e rimette davanti al modello in una conversazione nuova. Se un appunto è sbagliato o vecchio, il modello lo legge come tutto il resto.",
      lezioni: [["s32", 7], ["s30", 1], ["s32", 1], ["s32", 11]],
      oltre: "Da quale nota cominciare: da quelle che sembrano aggiornare un dato, perché chi le legge le prende per la versione più recente. Poi da quelle vere che finiscono fuori posto: l'assistente sa che hai la pressione alta, e la nomina nella mail in cui chiedi una proroga al capo." },
    { ...intorno("Documenti", 349, 420, 150),
      prova: ["Apri il testo che il modello ha ricevuto e prova a rispondere tu, leggendo solo quello. Se non puoi aprirlo, chiedi di copiare l'ultima riga e una tabella: serve a scoprire se il testo è arrivato troncato. Poi incolla nella richiesta il passaggio decisivo e rifai la domanda.",
        "Se leggendo quel testo non riesci a rispondere, l'informazione manca o non è arrivata. Se con il passaggio incollato risponde bene, è più probabile che prima non gli arrivasse, o che il resto del documento lo coprisse.",
        "Un'ultima riga copiata bene non garantisce che sia arrivato anche il passaggio che ti serve. E un'edizione superata può essere completa e leggibile: guarda la data."],
      cosa: "I testi che alleghi, o che l'assistente trova cercando in un archivio. Al modello possono arrivare interi o a pezzi, secondo come lavora l'applicazione.",
      lezioni: [["s32", 8], ["s30", 4], ["s32", 3]],
      oltre: "Un'edizione superata si legge bene quanto quella in vigore, e la risposta non lo fa capire. Nella prova del centro corsi, con il regolamento precedente, le risposte giuste sono state 12 su 24. Nelle altre 12 l'importo era sbagliato, e la regola del vecchio regolamento era riportata bene. Un modello più capace ha fatto lo stesso, 12 su 24. Il rimedio sta nei documenti: data e stato in testa a ognuno, edizioni superate spostate altrove." },
    { ...intorno("Livello di ragionamento", 228, 490, 244),
      prova: ["Se l'applicazione ti lascia scegliere il livello, prendi un problema di cui conosci la soluzione e provalo oggi con due livelli, più volte per livello, con tutto il resto fermo.",
        "Se un livello riesce con regolarità più dell'altro, su quel problema il livello conta.",
        "La prova parla di oggi. Se non hai segnato con quale livello lavoravi prima, non puoi sapere se è cambiato."],
      cosa: "Quanto il modello ragiona prima di rispondere. Il ragionamento è testo, scritto prima della risposta e spesso nascosto o riassunto dall'applicazione. Il livello predefinito può cambiare: nella primavera del 2026 quello di Claude Code era stato abbassato, e il modello era lo stesso.",
      lezioni: [["s30", 8], ["s30", 1], ["s32", 5]],
      oltre: "Alza il livello per i problemi a più passaggi con un risultato che si può verificare: scrivere un risultato intermedio permette al modello di rileggerlo e ripartire da lì. Per riscrivere una mail di solito è tempo perso. Ragionare di più costa tempo e denaro, e in alcuni compiti costruiti per mettere in difficoltà il modello ha peggiorato le risposte." },
    { ...intorno("Strumenti", 107, 420, 150),
      prova: ["Apri tu lo strumento e guarda il dato. Se hai la registrazione del lavoro, guarda se la chiamata c'è, che cosa chiedeva e che cosa è tornato. Se l'agente dice di aver fatto qualcosa, guarda il risultato fuori: la mail inviata, il file sul disco.",
        "Il dato è quello che ha usato l'assistente, e ciò che ha dichiarato c'è davvero. Se non coincidono, la registrazione dice dove guardare: nella domanda fatta allo strumento, nella sua risposta, nell'uso che ne ha fatto il modello.",
        "Il dato può essere stato corretto dopo: guarda quando è stato modificato. E senza registrazione la frase «secondo lo strumento…» non dimostra che lo strumento sia partito."],
      cosa: "Ricerca, calcolo, file, posta: quello che l'applicazione mette a disposizione del modello per lavorare. Il modello ragiona su ciò che gli torna indietro.",
      lezioni: [["s32", 9], ["s31", 9], ["s32", 4]],
      oltre: "Di un errore dichiarato è più facile accorgersi: in uno studio i modelli lo trattavano come un problema 91 volte su 100, un valore sbagliato ma verosimile 59 su 100. Senza nessun guasto segnalavano un problema 27 volte su 100. Chiedere di controllare non basta: nella prova del corso una data sbagliata di nove giorni è passata 12 volte su 12, anche con l'avviso. Serve un controllo con il valore atteso scritto prima: quante righe, fra quali limiti, aggiornato quando." },
    { ...intorno("Versione", 107, 280, 150),
      prova: ["Tieni da parte una cinquantina di casi che oggi riescono e rifalli a ogni cambiamento. Ogni volta segna quale modello era selezionato.",
        "Dovrebbero passare ancora tutti. Se uno smette di riuscire, qualcosa è peggiorato.",
        "I casi rilevano che qualcosa è peggiorato e non dicono che è cambiata la versione: possono essere cambiate le istruzioni, la memoria, i documenti. Metti i cambiamenti in ordine di tempo e provali uno alla volta."],
      cosa: "Quale modello ti risponde, e quale versione del programma gli sta intorno. La stessa applicazione può passare da un modello più capace a uno più rapido: «uso ChatGPT» non dice quale ti ha risposto.",
      lezioni: [["s31", 11], ["s30", 1], ["s32", 2], ["s32", 6]],
      oltre: "Molte cose il modello le fa bene senza che tu le chieda. In uno studio, al cambio di versione, quasi sei di queste regole mai scritte su cento peggioravano di oltre venti punti: poche, ma quasi il doppio di quelle scritte. È una delle spiegazioni di «ieri funzionava»: la tua richiesta poteva essere incompleta da sempre. Scrivi ciò che è particolare del tuo caso, e ciò che farebbe danni se mancasse." },
    { titolo: "Il modello", figura: () => [s("circle", { class: "mappa-forma", cx: 228, cy: 350, r: 60, fill: C.tinta, stroke: C.petrolio, "stroke-width": 2 }), scritta(228, 334, "Il modello", { "font-size": 14.5, "font-weight": 700, "text-anchor": "middle" }), scritta(228, 353, ["spesso è", "lo stesso"], { "font-size": 13, fill: C.due, "text-anchor": "middle" }, 1.2), piu(228, 390)],
      prova: ["Per ultimo, quando tutto il resto è in ordine e l'errore resta, dai la stessa richiesta a un modello più capace, più di una volta.",
        "Se così riesce, è più probabile che il compito fosse difficile, o la richiesta ambigua.",
        "Un esito così rende più probabile una spiegazione e non la dimostra. Se invece sbaglia anche una richiesta che prima riusciva, rifatta nelle stesse condizioni, la causa può non dipendere da te e stare nel modello o nel servizio: conserva un esempio che chiunque possa rifare."],
      cosa: "Il componente che riceve un testo e scrive come prosegue. Il resto lo decide l'applicazione che gli sta intorno: che cosa fargli leggere, quali strumenti dargli, che cosa conservare.",
      lezioni: [["s32", 3], ["s30", 1], ["s32", 1], ["s32", 5], ["s32", 13]],
      oltre: "Nel centro corsi abbiamo creato sei guasti, e passare a un modello più capace ne ha lasciati com'erano 5 su 6; nel sesto si accorgeva che mancava una data, e la chiedeva invece di indovinarla. Con i verbali è successo il contrario. L'informazione giusta era negli appunti e serviva leggerla meglio: delle 65 proposte chiare, il modello più piccolo ne ha presentate come decise 19 su 65, quello più capace 0 su 65." },
    { ...riquadro(2, "Vuoi confrontare due modelli?", 100, 196, () => [["La stessa richiesta", "Gli stessi documenti", "Conversazioni nuove", "Memoria spenta"].map((t, i) => spunta(482, 170 + i * 26, t)), scritta(482, 278, "Altrimenti confronti due prodotti.", { "font-size": 13.5, fill: C.due })]),
      prova: ["Dai ai due modelli gli stessi casi: la stessa richiesta, gli stessi documenti, conversazioni nuove, memoria spenta. Poi guarda i casi in cui danno esiti diversi: sono gli unici che li distinguono.",
        "Usare gli stessi casi rende uguale il campione. La difficoltà di un caso può comunque cambiare da un modello all'altro.",
        "Gli esiti diversi sono pochi e divisi fra i due: quattro da una parte e sei dall'altra capitano anche lanciando una moneta. E se cambia anche altro, confronti due prodotti."],
      cosa: "Un confronto in cui cambia solo il modello, e tutto il resto resta fermo.",
      lezioni: [["s31", 6], ["s30", 1], ["s32", 5]],
      oltre: "Rifai la prova due volte con lo stesso modello, così vedi quanto balla il risultato quando non è cambiato niente. Nella prova del corso, su 110 casi, la stessa versione rifatta ne ha peggiorati 4 e migliorati 7. E prima di cambiare modello prova a spiegarti meglio: con un criterio scritto, il modello più piccolo è arrivato quasi dove arrivava quello più capace senza criterio." },
    { ...riquadro(3, "La conversazione si è ingarbugliata?", 308, 138, () => scritta(482, 374, ["Aprine una nuova con una richiesta completa.", "Correggere in coda aggiunge testo", "sopra l'errore: non lo toglie."], { "font-size": 13.5, fill: C.due }, 1.45)),
      prova: ["Copia i tuoi messaggi con le parole di allora, uno sotto l'altro in un messaggio solo, e mandali in una conversazione nuova.",
        "Se lì l'errore sparisce, il primo sospetto è la conversazione. Se provando più volte da tutte e due le parti nella nuova capita molto meno, contava qualcosa della conversazione: una risposta precedente, o l'arrivo a pezzi.",
        "Se riscrivi meglio la richiesta cambi due cose insieme, e non sai quale contava. Per recuperare il lavoro in fretta, però, spesso è la mossa giusta."],
      cosa: "Una conversazione in cui un errore dell'inizio continua a pesare, perché resta nel testo che l'applicazione rimette davanti al modello. Correggere in coda aggiunge testo sopra l'errore: non lo toglie.",
      lezioni: [["s32", 7], ["s30", 1]],
      oltre: "Il riassunto da portare nella conversazione nuova scrivilo tu: quello del modello può portarsi dietro anche l'ipotesi sbagliata. Tieni quello che hai detto tu, scarta quello che ha supposto lui, chiudi con la domanda iniziale. Se il lavoro è lungo e ricominciare costa, correggi per intero: che cosa era sbagliato, che cosa vale adesso, che cosa va buttato." },
    { ...riquadro(4, "Gli appunti che conserva su di te", 458, 108, () => scritta(482, 524, ["Rileggili ogni tanto: possono tornare", "nelle conversazioni nuove."], { "font-size": 13.5, fill: C.due }, 1.45)),
      prova: ["Rileggili con una domanda per ciascuno: se fosse falso, che danno farebbe? Dopo averne corretto uno, provalo con un lavoro vero e con una frase che dà per buono il fatto vecchio.",
        "Il lavoro usa il fatto nuovo, anche quando la tua frase parla ancora di quello vecchio.",
        "La domanda «ti ricordi che è cambiato?» è la più facile: una risposta giusta lì non dice che cosa farà in un lavoro."],
      cosa: "Le note che l'assistente ha salvato su di te, da solo o perché gliel'hai chiesto. L'applicazione può rimetterle davanti al modello nelle conversazioni nuove. Di solito le trovi nelle impostazioni, alla voce «memoria».",
      lezioni: [["s32", 7], ["s30", 1], ["s32", 1]],
      oltre: "Tre abitudini prevengono il problema. Un appunto porta la data, e se può scadere anche la scadenza. Le istruzioni dicono quale fonte vince quando due non vanno d'accordo. E se vuoi che un'informazione resti, meglio un testo breve e preciso scritto da te di un appunto generato in automatico." }];
  const quandoCambia = (uso, etichetta, qui) => creaMappa({ uso, qui, etichetta, titolo: "Quando il risultato cambia: dove guardare", alto: 590, voci: VOCI,
    alt: "Quando il risultato cambia: che cosa guardare intorno al modello, come confrontare due modelli, quando aprire una conversazione nuova, perché rileggere gli appunti.",
    invito: [66, 146, "Ogni voce e ogni riquadro si apre: tocca."], fondo: [numero(43, 116, 1), scritta(66, 122, "Un risultato peggiora? Guarda intorno", { "font-size": 16, "font-weight": 700 })] });

  /* primo uso: la lezione 1. La chiama forma-a.js */
  window.FORMA.mappa = () => quandoCambia("lezione", "Da portare via", "s30-l1");

  /* secondo uso: la pagina iniziale. nucleo.js la ricostruisce a ogni visita con vistaInizio: qui, sopra l'elenco dei moduli, si mettono due ingressi.
     Il primo ripete il pulsante che la pagina ha già per chi comincia o riprende; il secondo apre la mappa */
  const inizio = vistaInizio;
  function comincia(v) {
    const bott = [...v.querySelectorAll("a.bottone.primo")], che = t => bott.find(b => b.textContent.startsWith(t)), scelto = che("Continua") || che("Comincia") || bott[0]; if (!scelto) return null;
    const modulo = scelto.closest(".tappa"), quale = modulo.querySelector(".capo").textContent, titolo = modulo.querySelector("h2").textContent;
    const [sopra, capo, testo] = scelto === che("Continua") ? ["Se vuoi continuare", "Riprendi da dove eri", quale + ", «" + titolo + "»."] : scelto !== che("Comincia") ? ["Se vuoi ripassare", "Rivedi il primo modulo", "«" + titolo + "»."]
      : scelto === bott[0] ? ["Se parti da zero", "Comincia dal primo modulo", "«" + titolo + "». Non serve sapere niente prima, e le lezioni si leggono in ordine."] : ["Se hai finito il modulo precedente", "Vai avanti", quale + ", «" + titolo + "»."];
    return h("section", { class: "tappa mappa-comincia" }, h("p", { class: "mappa-sopra" }, sopra), h("h2", null, capo), h("p", null, testo), h("div", { class: "riga" }, h("a", { class: "bottone primo", href: scelto.getAttribute("href") }, scelto.textContent)));
  }
  window.vistaInizio = () => { const v = inizio();
    const mappa = quandoCambia("inizio", "Mappa del corso"), sezione = h("section", { class: "tappa mappa-sezione", id: "s30-fm-inizio-mappa", hidden: true }, mappa);
    const apri = si => { sezione.hidden = !si; pulsante.textContent = si ? "Chiudi la mappa" : "Apri la mappa"; pulsante.setAttribute("aria-expanded", String(si)); };
    const pulsante = h("button", { "aria-expanded": "false", "aria-controls": sezione.id, onclick: () => { apri(sezione.hidden); if (!sezione.hidden) sezione.scrollIntoView({ block: "start" }); } }, "Apri la mappa");
    MAPPE.get("inizio").apri = () => apri(true);
    v.prepend(h("div", { class: "mappa-ingressi" },
      comincia(v),
      h("section", { class: "tappa" }, h("p", { class: "mappa-sopra" }, "Se hai già un problema"), h("h2", null, "Indaga un risultato diverso"), h("p", null, "Un assistente ha risposto peggio del solito: scegli che cosa potrebbe essere cambiato, e trovi la prova da fare e la lezione che ne parla."), h("div", { class: "riga" }, pulsante))), sezione);
    return v; };
}

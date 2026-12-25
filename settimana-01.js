"use strict";
/* Modulo 1: token e temperatura */
{
  const D = {};
  const MESSAGGIO = "Buongiorno, dal mese prossimo mio figlio comincia l'asilo e per le prime due settimane vorrei uscire un'ora prima. Come faccio?";
  const APERTA = "Un dipendente scrive: «" + MESSAGGIO + "»\n\nQuanto è urgente questa richiesta? Rispondi solo con una parola.";
  const PAROLE = "Un dipendente scrive: «" + MESSAGGIO + "»\n\nQuanto è urgente questa richiesta? Rispondi solo con una di queste parole: Alta, Media, Bassa.";
  const CRITERI = PAROLE + "\n\nCriteri:\nAlta: serve una risposta entro oggi.\nMedia: serve una risposta fra domani e una settimana.\nBassa: la risposta può aspettare più di una settimana.";
  const yt = s => "https://www.youtube.com/watch?v=7xTGNNLPyMI&t=" + s + "s";
  const video = (titolo, durata, domanda, url) => h("div", { class: "video" }, h("p", null, link(titolo, url), h("span", { class: "piccolo" }, " · " + durata)), h("p", { style: "margin-top:4px" }, h("b", null, "Cerca: "), domanda));

  const capire = () => {
    const sim = simulatore("s01-sim", D.probabilita);
    return h("div", null,
      introduzione({ cosa: ["Quando scrivi a una IA, lei non va a cercare la risposta in un archivio. La scrive in quel momento, un pezzo alla volta, scegliendo ogni pezzo fra quelli che stanno meglio dopo i precedenti.", "In quella scelta c'è anche un po' di caso. Per questo la stessa domanda, fatta due volte, può ricevere due risposte diverse."],
        perche: "Se sai come nasce una risposta, non ti stupisci quando cambia. E non ti fidi solo perché è sempre la stessa: può essere sempre sbagliata.",
        saprai: ["Spiegare come una IA scrive una risposta, un pezzo alla volta.", "Dire che cosa fa la temperatura, e che cosa non può fare.", "Controllare se una risposta è stabile, e se hai motivo di crederle."],
        parole: [["Modello", "Il programma che scrive le risposte, quello che lavora dietro ChatGPT o Claude."], ["Token", "Un pezzo di testo: una parola, una parte di parola, una virgola."], ["Temperatura", "Una regolazione che decide quanto spazio lasciare al caso."]] }),
      tappa({ id: "s01-previsione", forma: "Previsione", minuti: 3, titolo: "Risponderà sempre allo stesso modo?", facoltativa: true },
        h("p", null, PERCHE_INDOVINARE),
        h("p", null, "Mostri a una IA questo messaggio e le chiedi: quanto è urgente? Rispondi con una parola."), h("blockquote", null, MESSAGGIO),
        h("p", null, "Rifai la stessa domanda dieci volte, ogni volta in una conversazione nuova. Devi indovinare quante volte darà la stessa risposta. Non importa quale. Per esempio:"),
        h("ul", null, h("li", null, h("b", null, "10"), " se pensi che risponda sempre uguale;"), h("li", null, h("b", null, "6"), " se pensi che dica sei volte una cosa e quattro volte un'altra;"), h("li", null, h("b", null, "4"), " se pensi che cambi spesso.")),
        campo("s01-prev-aperta", "Può rispondere con la parola che vuole. Quante volte su dieci darà la stessa risposta?", { numero: 10 }),
        campo("s01-prev-parole", "Ora le dici di scegliere fra tre parole: Alta, Media, Bassa. Quante volte su dieci darà la stessa?", { numero: 10 }),
        campo("s01-prev-criteri", "In più le spieghi che cosa vuol dire Alta, Media e Bassa. Quante volte su dieci darà la stessa?", { numero: 10 }),
        h("p", { class: "nota" }, "Le risposte vere, raccolte da noi, sono nella seduta Provare.")),
      tappa({ id: "s01-podcast", forma: "Podcast", minuti: Math.ceil(D.puntata.durata / 60), titolo: D.puntata.titolo },
        h("p", null, "Puoi ascoltarlo in auto o camminando. In tre punti ti fa una domanda e aspetta: prova a rispondere ad alta voce."),
        podcast("s01-podcast", "audio/puntata-01.mp3", D.puntata)),
      tappa({ id: "s01-animazione", forma: "Animazione", minuti: 4, titolo: "Come nasce una frase" },
        h("p", null, "È una frase scritta davvero da un modello piccolo, con le probabilità che aveva a ogni passo. Guardala una volta intera, poi rifalla un passo alla volta."),
        animazione(D.catena)),
      tappa({ id: "s01-divisore", forma: "Strumento", minuti: 8, titolo: "Il testo diventa token" },
        h("p", null, "Prima di entrare nel modello, il testo viene diviso in ", h("b", null, "token"), ": parole intere, pezzi di parola, cifre, segni. A ogni token corrisponde un numero, e il modello lavora su quei numeri.", fonte("glossario di Claude", "https://platform.claude.com/docs/en/about-claude/glossary")),
        divisore("s01-testo", [["Frase in italiano", "Il dipendente deve comunicare l'assenza entro l'inizio del turno."], ["Stessa frase in inglese", "The employee must report the absence before the start of the shift."], ["Importo e data", "Totale 2.450,75 euro, scadenza 15/03/2027"]]),
        prevedi("s01-q-importo", "Guarda «Importo e data». Che cosa riceve il modello al posto di 2.450,75?", ["Il numero intero", "Cinque token separati", "Una cifra alla volta"],
          "Cinque token: 2, punto, 450, virgola, 75. Da solo non basta a spiegare un errore di calcolo: un modello può anche fare bene una somma. Ma non è un calcolo che puoi controllare. Per gli importi fagli usare uno strumento di calcolo, e verifica anche quali righe ha incluso."),
        h("p", { class: "nota" }, "Il vocabolario è o200k_base, pubblicato da OpenAI. Claude ne usa un altro: i token cambiano, il meccanismo no. Un pallino indica un carattere diviso fra più token. Quello che scrivi qui non esce dalla pagina.")),
      tappa({ id: "s01-temperatura", forma: "Strumento", minuti: 15, titolo: "Come viene scelto il prossimo token" },
        h("p", null, "Il modello dà una probabilità a ogni token, poi ne estrae uno. La ", h("b", null, "temperatura"), " regola quanto vengono favoriti i più probabili: se la abbassi, escono ancora più spesso; se la alzi, gli altri hanno più possibilità. A 1 le probabilità restano quelle di partenza."),
        percorso([
        ["s01-q-turchia", "Con «La capitale della Turchia è», che cosa esce al secondo posto?", ["Un'altra città turca", "Una parola qualsiasi", "Ankara scritta in un altro modo"],
          "Istanbul, al 34,5%. Come capitale è sbagliata, come continuazione è plausibile: la probabilità misura la seconda cosa, non la prima. Attenzione però: questo è solo il primo token. Per sapere quante risposte complete sono giuste bisognerebbe farle scrivere tutte e controllarle.", () => sim.imposta(1, 1, 100)],
        ["s01-q-zero", "Porti la temperatura a zero. Istanbul può ancora uscire?", ["Sì, più di rado", "No, esce sempre Ankara", "Sì, come prima"],
          "No: a zero esce sempre il token più probabile. Qui è quello giusto, ma la temperatura non lo sa. Se il più probabile fosse sbagliato, uscirebbe sempre lo sbaglio.", () => sim.imposta(1, 0, 100)],
        ["s01-q-due", "La porti a due. Che cosa succede ad Ankara?", ["Diventa più probabile", "Diventa meno probabile", "Non cambia"],
          "Meno probabile: scende dal 62% al 24%, e quasi metà della probabilità passa a tutti gli altri token. Prova a estrarre dieci volte.", () => sim.imposta(1, 2, 100)],
        ["s01-q-topp", "Ora il top-p scende al 70%. A che cosa serve?", ["Rende vere le risposte", "Taglia i token meno probabili", "Abbassa la temperatura"],
          "Tiene i token più probabili finché la loro somma arriva al 70%, ed esclude gli altri. Ne restano poco più di trecento su 262.144. Un parametro simile, il top-k, ne tiene invece un numero fisso.", () => sim.imposta(1, 2, 70)]
        ]),
        sim.corpo,
        h("p", { class: "nota" }, "I valori di partenza sono misurati il 25 dicembre 2026 su Gemma 3 1B, un modello piccolo di Google. Alcune voci sono pezzi di parola.")),
      tappa({ id: "s01-video", forma: "Fonte da vedere", minuti: 18, titolo: "Sentirlo da chi li costruisce" },
        h("p", null, "Tre spezzoni di Andrej Karpathy, in inglese. Cerca solo la risposta alla domanda."),
        video("La divisione in token", "7:47 – 14:27", "perché il testo si divide in pezzi, e non in parole o in lettere?", yt(467)),
        video("Che cosa entra e che cosa esce", "14:27 – 20:11", "che cosa restituisce il modello: una parola o qualcos'altro?", yt(867)),
        video("La generazione", "26:01 – 31:09", "in quale momento entra il caso?", yt(1561)),
        h("p", { class: "nota" }, "Se preferisci qualcosa di più breve: ", link("Large Language Models explained briefly", "https://www.3blue1brown.com/lessons/mini-llm"), ", 3Blue1Brown, 8 minuti.")));
  };

  const provare = () => {
    const confronto = h("div", { class: "spiega" }), PROVE = [["aperta", "Domanda aperta", 14], ["parole", "Con le tre parole", 20], ["criteri", "Con parole e criteri", 19]];
    const aggiorna = () => {
      const viste = PROVE.filter(([k]) => deposito.leggi("s01-prova-" + k, 0)); confronto.hidden = !viste.length;
      confronto.replaceChildren(h("b", null, "La tua previsione e la prova"), h("ul", null, viste.map(([k, t, n]) => { const p = deposito.leggi("s01-prev-" + k); return h("li", null, t + ": " + (p !== "" ? "prevedevi " + p + " su 10, " : "") + "la stessa risposta è uscita " + n + " volte su 20, cioè " + (n / 2).toLocaleString("it") + " su 10."); })));
    };
    PROVE.forEach(([k]) => { deposito.ascolta("s01-prova-" + k, aggiorna); deposito.ascolta("s01-prev-" + k, aggiorna); }); aggiorna();
    const prova = (k, titolo, testo, conta) => h("div", { class: "richiesta" }, h("h3", null, titolo), registrate("s01-prova-" + k, { testo, conta, bottone: "Mostra le venti risposte" }));
    const A = campo("s01-mia-a", "Richiesta A", { alto: 130, esempio: "Il testo completo. Chiudi chiedendo una risposta di una o due parole." });
    const B = campo("s01-mia-b", "Richiesta B, uguale tranne una cosa", { alto: 130 });
    const copiaA = h("button", { onclick: () => { const b = B.querySelector("textarea"); b.value = A.querySelector("textarea").value; b.dispatchEvent(new Event("input")); b.focus(); } }, "Parti da una copia di A");
    return h("div", null,
      tappa({ id: "s01-guidata", forma: "Prova", minuti: 20, titolo: "Tre richieste, una differenza alla volta" },
        h("p", null, "Ogni richiesta è stata mandata venti volte a Claude Haiku 5.5, in venti conversazioni separate. Ognuna aggiunge una cosa sola alla precedente. Prima di aprire le risposte, chiediti quante volte su venti uscirà la più frequente. Più il numero è vicino a 20, più la IA è costante."),
        prova("aperta", "1. Domanda aperta", APERTA, [["Bassa", 14], ["Media", 6]]), prova("parole", "2. Le stesse parole, più le tre risposte possibili", PAROLE, [["Media", 20]]), prova("criteri", "3. In più, i criteri", CRITERI, [["Media", 19], ["Bassa", 1]]),
        confronto,
        campo("s01-osservato", "Che cosa hai osservato? Solo i fatti, senza spiegazioni."),
        campo("s01-concluso", "Che cosa puoi concludere, e che cosa no?"),
        campo("s01-manca", "Quale informazione manca nel messaggio per dire quanto è urgente? Con quale domanda la recupereresti?"),
        h("details", null, h("summary", null, "Apri dopo aver risposto"),
          h("ul", null, h("li", null, "Qui bastavano le tre parole. I criteri non hanno aggiunto niente di visibile."), h("li", null, "Il messaggio non dice entro quando serve la risposta. La IA classifica lo stesso, e in modo stabile."), h("li", null, "Nella prova raccontata dal podcast, fatta lo stesso giorno, la domanda aperta aveva dato 11 «Media» e 9 «Bassa». Rifatta la sera, 6 «Media» e 14 «Bassa». Quando due risposte sono quasi alla pari, venti prove non bastano per dire quale vince."), h("li", null, "È un messaggio solo, con un modello solo. Un altro potrebbe dare un risultato diverso.")))),
      tappa({ id: "s01-mia", forma: "Il tuo caso", minuti: 30, titolo: "Rifallo con una richiesta tua" },
        h("p", null, "Prendi un giudizio che chiedi, o potresti chiedere, a una IA: classificare un messaggio, valutare un testo, dire se manca qualcosa. Scrivi due richieste che differiscono per una cosa sola. Poi mandale all'assistente che usi, ogni volta in una conversazione nuova, e segna qui le risposte. Cinque volte per richiesta bastano per vedere se cambia."),
        A, h("div", { class: "riga" }, copiaA), B,
        campo("s01-mia-previsione", "Che cosa hai cambiato, e che cosa ti aspetti?"),
        h("div", { class: "richiesta" }, h("h3", null, "Prova la A"), tuaProva("s01-prova-mia-a", () => A.querySelector("textarea").value)),
        h("div", { class: "richiesta" }, h("h3", null, "Prova la B"), tuaProva("s01-prova-mia-b", () => B.querySelector("textarea").value)),
        campo("s01-mia-esito", "Che cosa è successo? La risposta più frequente è quella che avresti dato tu?")));
  };

  const verificare = () => h("div", null,
    tappa({ id: "s01-carte", forma: "Carte di ripasso", minuti: 5, titolo: "Senza riaprire gli appunti" },
      h("p", null, "Rispondi a mente, poi gira la carta. Quelle che sapevi tornano dopo una settimana, un mese e tre mesi; le altre domani."), mazzo(S)),
    tappa({ id: "s01-esame", forma: "Domande aperte", minuti: 30, titolo: "Spiegalo a chi fa domande scomode" },
      h("p", null, "Rispondi con parole tue, anche a voce con la dettatura del telefono. Poi confronta con una risposta completa e giudica la tua. Cinque domande e due casi nuovi."), esame(S)),
    tappa({ id: "s01-conclusione", forma: "La tua sintesi", minuti: 5, titolo: "Che cosa cambia da oggi" },
      campo("s01-regola", "Una regola che ti dai da oggi, scritta per te fra tre mesi."), campo("s01-dubbio", "Che cosa non ti è ancora chiaro?"),
      h("p", { class: "nota" }, "Le ritrovi nello specchietto. Il dubbio serve a preparare i moduli successivi.")));

  const specchietto = () => {
    const tue = h("div"), mostra = () => { const r = [["La tua regola", "s01-regola"], ["Quello che hai osservato", "s01-osservato"], ["Dal tuo caso", "s01-mia-esito"], ["Il dubbio aperto", "s01-dubbio"]].filter(([, k]) => deposito.leggi(k).trim()); tue.replaceChildren(...(r.length ? r.map(([t, k]) => h("div", { class: "richiesta" }, h("h3", null, t), h("p", { class: "testo" }, deposito.leggi(k)))) : [h("p", { class: "piccolo" }, "Si riempie da solo mentre fai le tre sedute.")])); };
    ["s01-regola", "s01-osservato", "s01-mia-esito", "s01-dubbio"].forEach(k => deposito.ascolta(k, mostra)); mostra();
    const v = (t, x, es) => h("li", null, h("b", null, t), h("span", null, x), h("span", { class: "esempio" }, es));
    return h("div", null,
      h("section", { class: "tappa" }, h("div", { class: "capo" }, h("span", null, "Infografica")), h("h2", null, "Dalla tua domanda alla risposta"),
        h("ol", { class: "viaggio" }, v("La tua richiesta", "Le parole che scrivi, più tutto ciò che il modello ha già davanti.", "Il primo giorno di lavoro ho conosciuto…"), v("Token", "Il testo viene diviso in pezzi, e ogni pezzo diventa un numero.", "Il · primo · giorno · di · lavoro…"),
          h("li", { class: "giro", style: "display:block" }, h("p", null, "Si ripete per ogni token della risposta"), h("ol", { class: "viaggio", style: "counter-reset:v 2;margin:0" }, v("Probabilità", "Ogni token del vocabolario riceve una probabilità.", "Marco 63%, il 8%, Maria 7%…"), v("Estrazione", "Ne esce uno. Qui entra il caso, e qui agisce la temperatura.", "Esce Marco"), v("Aggiunta", "Il token entra nel testo, e il modello rilegge tutto.", "…ho conosciuto Marco"))),
          h("li", { style: "counter-reset:v 5" }, h("b", null, "Risposta"), h("span", null, "Plausibile in ogni punto. Se è vera, lo controlli tu."), h("span", { class: "esempio" }, "Marco. Era un vero professionista, sempre…")))),
      h("section", { class: "tappa" }, h("h2", null, "Da ricordare"), h("div", { class: "coppie" },
        ...[["Probabile non è vero", "La probabilità dice quanto un token sta bene lì, non se la frase è giusta."], ["Stabile non è fondato", "Venti risposte uguali possono poggiare su un'informazione che non c'è."], ["Diverso non è rotto", "Risposte diverse sono il funzionamento normale. Se i fatti si contraddicono, controlla la fonte."], ["Zero non è certezza", "A temperatura zero esce il token più probabile, anche quando è sbagliato."]].map(([t, x]) => h("div", null, h("b", null, t), x)))),
      h("section", { class: "tappa" }, h("h2", null, "Prima di fidarti di un giudizio"), h("ol", null, h("li", null, "Quali risposte può dare? Se non lo dici, le sceglie lui."), h("li", null, "Quale informazione serve per rispondere, e c'è davvero?"), h("li", null, "Ripetendo la domanda, la risposta cambia?"), h("li", null, "Chi ha controllato che la risposta sia giusta, oltre che stabile?"))),
      h("section", { class: "tappa" }, h("h2", null, "Le tue conclusioni"), tue),
      h("section", { class: "tappa" }, h("h2", null, "Su Claude, a dicembre 2026"),
        h("ul", null, h("li", null, "Nei modelli da Claude 4.7 in poi la temperatura non si può più regolare.", fonte("documentazione di Claude", "https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration#sampling-parameters")), h("li", null, "Gli stessi modelli contano circa il 30% di token in più dei precedenti sullo stesso testo. La differenza dipende dal contenuto.", fonte("conteggio dei token", "https://platform.claude.com/docs/en/build-with-claude/token-counting"))),
        h("h3", null, "L'esperimento delle mille richieste"), h("p", null, "Stessa domanda mille volte a un modello aperto, a temperatura zero: 80 testi diversi. I primi 102 token erano uguali per tutti; al centotreesimo 992 testi dicevano «Queens, New York» e 8 «New York City».", fonte("Thinking Machines, 2025", "https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/"))));
  };

  const S = {
    id: "s01", numero: "1, prima versione", titolo: "Token e temperatura", domanda: "Perché la stessa domanda dà risposte diverse, e quando ti puoi fidare?",
    intro: { capire: "Prima seduta, circa un'ora. Puoi fermarti dopo ogni parte: ritrovi tutto dove lo hai lasciato.", provare: "Seconda seduta, meno di un'ora. Per l'ultima parte serve un assistente IA a tua scelta.", verificare: "Terza seduta, quaranta minuti. Falla un altro giorno: misura che cosa ti è rimasto.", specchietto: "Mezza pagina da ritrovare quando ti serve." },
    tappe: { capire: ["s01-podcast", "s01-animazione", "s01-divisore", "s01-temperatura", "s01-video"], provare: ["s01-guidata", "s01-mia"], verificare: ["s01-carte", "s01-esame", "s01-conclusione"] },
    costruisci: { capire, provare, verificare, specchietto },
    carte: [
      { d: "Che cos'è un token?", r: "Un pezzo di testo: una parola, una parte di parola, una cifra, un segno. Ogni modello divide il testo con il suo vocabolario." },
      { d: "Che cosa fa il modello dopo aver letto un testo?", r: "Dà una probabilità a ogni token del vocabolario, ne estrae uno, lo aggiunge al testo e ricomincia." },
      { d: "Che differenza c'è fra probabile e vero?", r: "Probabile: quel token sta bene in quel punto. Vero: la frase corrisponde ai fatti. Istanbul è una continuazione plausibile, ma non è la capitale." },
      { d: "Che cosa cambia se alzi la temperatura?", r: "Diventa meno marcata la differenza fra le probabilità: escono più spesso token poco probabili." },
      { d: "Perché la temperatura a zero non elimina gli errori?", r: "Esce sempre il token più probabile. Se è sbagliato, esce sempre lo sbaglio." },
      { d: "Venti risposte uguali su venti: che cosa sai, e che cosa no?", r: "Sai che in quelle condizioni la risposta è stabile. Non sai se è giusta, né se aveva le informazioni per darla." }
    ],
    esame: {
      domande: [
        { d: "Un collega ti dice: «Ho fatto due volte la stessa domanda e ha cambiato risposta, quindi è rotto». Che cosa gli rispondi?", r: "Non è rotto. Il modello calcola una probabilità per ogni token e poi ne estrae uno: se due continuazioni sono quasi alla pari, a volte esce l'una e a volte l'altra. Però dipende dalla domanda. Se chiedi un titolo, risposte diverse vanno bene. Se chiedi un fatto e le risposte si contraddicono, almeno una è sbagliata: è il segnale che serve la fonte." },
        { d: "Un altro propone: «Mettiamo la temperatura a zero, così smette di inventare». Dove sbaglia?", r: "La temperatura regola quanto varia la scelta, non se la scelta è vera. A zero esce il token più probabile: se è sbagliato, esce sempre lo sbaglio. In più le risposte possono cambiare lo stesso, perché i calcoli sul server variano di pochissimo. E in diversi modelli recenti la temperatura non si può più regolare." },
        { d: "Devi far dividere a una IA 300 recensioni di un albergo in gravi e non gravi. Che cosa fai prima di lanciare il lavoro intero?", r: "Decidi che cosa vuol dire «grave» e quali risposte può dare, compresa «non si capisce». Prendi un gruppo di recensioni, con quelle dubbie, e classificale tu per primo. Fai rispondere la IA più volte e confronta con i tuoi giudizi: risposte uguali fra loro dicono che è stabile, non che è d'accordo con te. Alla fine decidi quali casi restano a una persona." },
        { d: "Un assistente dà la stessa scadenza 20 volte su 20. Che cosa sai, e che cosa non puoi ancora sapere?", r: "Sai che in quelle condizioni la risposta è stabile. Non sai se è giusta, né da dove viene: può averla letta in un documento, ricordata dall'addestramento o scritta perché suonava bene. Non sai se resterebbe uguale con altre parole, un altro modello o una versione nuova. Per sapere se è vera serve la fonte." },
        { d: "Fai sommare a una IA una colonna di spese. Come controlli il risultato?", r: "Non ti basta il totale scritto nel testo. Le chiedi di usare uno strumento di calcolo, come un foglio o un programma, poi rifai la somma per un'altra strada. E controlli quali righe ha incluso: doppioni, righe saltate, importi vuoti. Un modello può anche sommare bene, ma non offre garanzie; dire che i token spiegano da soli l'errore sarebbe troppo." }
      ],
      casi: [
        { d: "Una rivista chiede a una IA l'anno di nascita di un pittore poco noto. Risponde 1871. Il redattore rifà la domanda dieci volte e ottiene sempre 1871, quindi lo stampa. Che cosa ne pensi, e quale informazione manca?", r: "Dieci risposte uguali dicono che per quel modello 1871 è molto più probabile delle altre continuazioni. Non dicono che sia l'anno giusto: di un pittore poco noto può aver letto poco, o un testo sbagliato, o la data di un omonimo. Manca la fonte: un catalogo, un archivio, un atto. Manca anche quale domanda ha fatto: se conteneva già un indizio, come il secolo, la risposta può esserne influenzata." },
        { d: "Una radio fa scrivere a una IA cinque versioni dello stesso annuncio meteo. Quattro dicono «possibili temporali», una dice «temporali certi». Un redattore vuole tenere «possibili» perché ha vinto quattro a uno. È un buon motivo?", r: "No. Il conteggio dice quale frase è più probabile per il modello, e qui conta che cosa prevede il bollettino. Se il bollettino dice «certi», la versione rimasta in minoranza è quella giusta. Le cinque versioni contengono però un segnale utile: su questo punto il testo di partenza era ambiguo, oppure non c'era. L'informazione che manca è proprio il bollettino." }
      ]
    },
    async prepara() {
      const json = async u => { const r = await fetch(u); if (!r.ok) throw new Error(u); return r.json(); };
      [D.probabilita, D.catena, D.puntata] = await Promise.all([json("dati/probabilita.json"), json("dati/catena.json"), json("dati/puntata-01.json")]);
    }
  };
  SETTIMANE.push(S);
}

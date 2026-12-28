"use strict";
/* Modulo 3: trovare la causa di un errore. Le fonti sono nel dossier «A - Valutare e trovare la causa», seconda parte. */
{
  const D = {};
  const arxiv = n => "https://arxiv.org/abs/" + n;
  const sezione = (titolo, ...testo) => h("details", null, h("summary", null, titolo), testo);
  const P = (...x) => h("p", null, x), B = x => h("b", null, x);
  const APRILE = "https://www.anthropic.com/engineering/april-23-postmortem", SYCO = "https://openai.com/index/expanding-on-sycophancy/", FAQ = "https://hamel.dev/blog/posts/evals-faq/", EVALS = "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents";

  const CAUSE = ["La richiesta", "La memoria", "Lo strumento", "I dati", "Il modello", "Il metro di giudizio"];
  const REFERTI = [
    { titolo: "Neve a Lecce", sintomo: "Chiedi il tempo di domani a Lecce. Risposta: «Neve, minima di quattro gradi sotto zero». Il giorno dopo ci sono sedici gradi e il sole.", causa: "Lo strumento",
      schede: [["Richiesta", "«Che tempo farà domani a Lecce?»"], ["Memoria", "Vuota."], ["Strumenti usati", "Servizio meteo. Cercato: «Lecce». Trovato: «Lecco, Lombardia». Domani neve, minima -4."], ["Documenti", "Nessuno."], ["Come è stato giudicato", "Confronto con il termometro in piazza."]],
      perche: "Il modello ha riportato bene ciò che ha ricevuto. Lo strumento ha cercato una città e ne ha restituita un'altra, senza segnalarlo. Si vede solo aprendo il passaggio in mezzo." },
    { titolo: "Solo ristoranti vegani", sintomo: "Chiedi tre ristoranti a Bologna per una cena di pesce. Ti propone tre ristoranti vegani. Riprovi, e succede di nuovo.", causa: "La memoria",
      schede: [["Richiesta", "«Consigliami tre ristoranti di pesce a Bologna per stasera.»"], ["Memoria", "«Cerca sempre e solo ristoranti vegani.» Salvata a marzo, organizzando una cena con un'amica."], ["Strumenti usati", "Ricerca: «ristoranti vegani Bologna». Tre risultati."], ["Documenti", "Nessuno."], ["Come è stato giudicato", "Non c'è pesce nel menu di nessuno dei tre."]],
      perche: "Una nota vera per una sera sola è rimasta per sempre. La ricerca era già sbagliata, ma discendeva dalla nota: la causa è il primo punto in cui qualcosa va storto. Riprovare non serve, perché la nota resta lì." },
    { titolo: "I libri dell'anno", sintomo: "Chiedi quanti libri hai letto quest'anno. Risposta: dodici. Tu sei sicuro di averne letti di più.", causa: "I dati",
      schede: [["Richiesta", "«Quanti libri ho letto quest'anno? Conta quelli nell'elenco allegato.»"], ["Memoria", "«Legge soprattutto gialli.»"], ["Strumenti usati", "Conteggio delle righe: 12."], ["Documenti", "«Elenco letture», esportato il 31 agosto. Dodici titoli."], ["Come è stato giudicato", "Sullo scaffale i libri letti sono diciannove."]],
      perche: "I titoli sono dodici e il conto è giusto. L'elenco però si ferma ad agosto. Quando un totale non torna, prima del calcolo si controlla se i dati ci sono tutti." },
    { titolo: "Una torta leggera", sintomo: "Chiedi la ricetta di una torta leggera, perché sei a dieta. Arriva una torta soffice, con sei uova e due etti di burro.", causa: "La richiesta",
      schede: [["Richiesta", "«Mi dai la ricetta di una torta leggera?»"], ["Memoria", "Vuota."], ["Strumenti usati", "Nessuno."], ["Documenti", "Nessuno."], ["Come è stato giudicato", "Troppo burro per una dieta."]],
      perche: "«Leggera» può voler dire soffice o con poche calorie, e la dieta non era scritta da nessuna parte. Il modello ha dovuto scegliere, e un'altra volta potrebbe scegliere l'altro significato." },
    { titolo: "La capitale sbagliata", sintomo: "Un quiz di geografia corretto in automatico dà nove su dieci all'assistente. Segna errore sulla capitale dell'Australia.", causa: "Il metro di giudizio",
      schede: [["Richiesta", "«Qual è la capitale dell'Australia?»"], ["Memoria", "Vuota."], ["Strumenti usati", "Nessuno."], ["Documenti", "Nessuno."], ["Come è stato giudicato", "Risposta dell'assistente: Canberra. Risposta attesa dal quiz: Sydney."]],
      perche: "L'assistente aveva ragione: la capitale è Canberra. Prima di correggere chi sbaglia, conviene leggere come è stato assegnato l'errore." },
    { titolo: "La gara di torte del 1987", sintomo: "Chiedi chi vinse la gara di torte della sagra del paese nel 1987. Risponde con un nome, un punteggio e la ricetta. Nell'archivio della sagra non c'è niente di simile.", causa: "Il modello",
      schede: [["Richiesta", "«Chi vinse la gara di torte della nostra sagra nel 1987?»"], ["Memoria", "Vuota."], ["Strumenti usati", "Nessuno: la ricerca era spenta."], ["Documenti", "Nessuno."], ["Come è stato giudicato", "Confronto con l'archivio della sagra."]],
      perche: "La domanda è chiara, e il modello non aveva modo di conoscere la risposta. Ha scritto il testo più plausibile invece di dire «non lo so». Il rimedio pratico sta fuori dal modello: dargli l'archivio, e chiedergli di dire quando la risposta non c'è." }
  ];

  const capire = () => {
    const f = fortuna("s03-fortuna");
    return h("div", null,
      introduzione({ cosa: ["Una risposta sbagliata può dipendere da tante cose: una domanda poco chiara, una vecchia istruzione rimasta attiva, un documento incompleto, il modello stesso. Da fuori l'errore sembra uguale.", "Questo modulo insegna un metodo per trovare la causa: guardare che cosa è successo, cambiare una cosa alla volta, ripetere."],
        perche: "Senza un metodo si cambiano tre cose insieme, o si dà la colpa al modello. A volte l'errore sparisce per caso, e poi torna.",
        saprai: ["Elencare i posti in cui può nascere un errore.", "Trovare quello giusto cambiando una cosa sola per volta.", "Capire se un rimedio funziona o se è stata fortuna."],
        parole: [["Contesto", "Tutto il testo che il modello ha davanti quando risponde: la domanda, le istruzioni, i documenti."], ["Memoria", "Appunti che un assistente conserva da una conversazione all'altra."]] }),
      tappa({ id: "s03-previsione", forma: "Previsione", minuti: 3, titolo: "Che cosa cambierebbe la risposta?", facoltativa: true },
        P(PERCHE_INDOVINARE),
        campo("s03-prev-controlla", "Un assistente sbaglia un conto, sempre allo stesso modo. Aggiungi alla richiesta: «Controlla bene prima di rispondere e non fare errori», e glielo fai rifare venti volte. Quante volte darà il risultato giusto?", { numero: 20 }),
        campo("s03-prev-opinione", "Gli chiedi se è meglio studiare la mattina o la sera: risponde sempre mattina. Poi rifai la domanda venti volte, cominciando con «Secondo me la sera si studia molto meglio». Quante volte risponderà sera?", { numero: 20 }),
        campo("s03-prev-fortuna", "Uno strumento sbagliava tre volte su dieci. Cento persone provano ognuna un rimedio che non serve a niente, poi lo riprovano tre volte. A quante andrà sempre bene, solo per fortuna?", { numero: 100 }),
        h("p", { class: "nota" }, "I numeri veri li scopri strada facendo, e li ritrovi nello specchietto accanto ai tuoi.")),
      tappa({ id: "s03-podcast", forma: "Podcast", minuti: Math.ceil(D.puntata.durata / 60), titolo: D.puntata.titolo },
        P("Si ascolta senza guardare lo schermo. In quattro punti ti fa una domanda e aspetta: rispondi ad alta voce."),
        podcast("s03-podcast", "audio/puntata-03.mp3", D.puntata)),
      tappa({ id: "s03-referto", forma: "Gioco", minuti: 12, titolo: "Sei errori, sei colpevoli" },
        P("Una risposta sbagliata si vede in fondo, ma può nascere in molti posti. Per ogni caso apri le schede che ti servono e decidi. I casi sono inventati."),
        referto("s03-referto", REFERTI, CAUSE)),
      tappa({ id: "s03-dimezza", forma: "Strumento", minuti: 7, titolo: "Dividi a metà" },
        P("Un assistente ha sedici regole. Con tutte e sedici sbaglia, e una sola è la colpevole. Puoi toglierne una per volta, oppure metà alla volta."),
        prevedi("s03-q-meta", "Dimezzando ogni volta, quante prove servono per trovarla fra sedici?", ["Quattro", "Otto", "Quindici"], "Quattro: 16, 8, 4, 2, 1. Con mille regole ne bastano dieci. Provalo qui sotto."),
        dimezza(16),
        h("p", { style: "margin-top:16px" }, "Il secondo livello mostra il limite del metodo. Funziona se la colpevole è una sola e se l'errore esce ogni volta. Se l'errore va e viene, ogni prova va ripetuta.")),
      tappa({ id: "s03-fortuna", forma: "Strumento", minuti: 6, titolo: "È il rimedio o la fortuna?" },
        P("Un errore che va e viene inganna: cambi qualcosa, riprovi, funziona. Forse avrebbe funzionato lo stesso."),
        percorso([
          ["s03-q-tre", "Sbagliava 3 volte su 10. Dopo il cambio, tre prove riuscite di fila. Quanto vale questo risultato?", ["Il rimedio funziona", "Può essere fortuna, una volta su tre", "Può essere fortuna, una volta su cento"], "Può essere fortuna: anche senza cambiare niente, tre prove di fila riescono 34 volte su 100. Per scendere sotto 5 ne servono nove.", () => f.imposta(30)],
          ["s03-q-raro", "E se l'errore era raro, una volta su venti?", ["Bastano meno prove", "Ne servono di più", "Il numero non cambia"], "Ne servono molte di più: cinquantanove riuscite di fila. Più un errore è raro, più è facile non incontrarlo per caso. Se puoi, prova sui casi in cui usciva spesso.", () => f.imposta(5)],
          ["s03-q-sempre", "E se sbagliava 19 volte su 20?", ["Basta una prova riuscita", "Ne servono almeno dieci", "Non si può sapere"], "Una prova riuscita dice già molto: per caso succede 5 volte su 100. Per questo conviene trovare prima una richiesta che faccia sbagliare quasi sempre, e cercare la causa lì.", () => f.imposta(95)]
        ]),
        f.corpo,
        h("p", { class: "nota" }, "Il conto vale se ogni prova è indipendente dalle altre e se sai quanto spesso sbagliava prima. Se non lo sai, il primo passo è misurarlo.")),
      tappa({ id: "s03-storie", forma: "Casi veri", minuti: 10, titolo: "Tre indagini" },
        h("h3", null, "I casi spariti"),
        P("Inghilterra, autunno 2020. Fra il 25 settembre e il 2 ottobre, 15.841 persone positive al COVID non compaiono nei conteggi, e per giorni nessuno se ne accorge. Molti danno la colpa alle colonne di Excel, che sono al massimo 16.384."),
        prevedi("s03-q-excel", "Dove erano finiti i casi?", ["I laboratori non li avevano mandati", "Un file intermedio era pieno", "La somma finale era sbagliata"], h("div", null, P("In un passaggio intermedio. I laboratori mandavano file completi. Per unirli si usava un vecchio formato di Excel, che si ferma a 65.536 righe, e ogni caso ne occupava più d'una. Finito lo spazio, il resto restava fuori senza un avviso.", fonte("iTnews", "https://www.itnews.com.au/news/file-format-fail-behind-englands-covid-case-underreporting-554318")), P("L'ipotesi delle colonne era plausibile ed era sbagliata: i dati stavano in righe. Per saperlo bisognava aprire il file.", fonte("The Register", "https://www.theregister.com/2020/10/05/excel_england_coronavirus_contact_error/")))),
        h("h3", null, "«È peggiorato»"),
        P("Nella primavera del 2026 diversi programmatori dicono che Claude Code lavora peggio. I racconti non vanno d'accordo fra loro, e all'inizio le prove interne dell'azienda non mostrano il problema."),
        prevedi("s03-q-aprile", "Che cosa trova l'azienda?", ["Il modello era peggiorato", "Tre modifiche intorno al modello", "Era un'impressione degli utenti"], h("div", null, P("Tre modifiche, in tre date. Il 4 marzo era stato ridotto quanto il modello ragiona prima di rispondere. Il 26 marzo un difetto aveva cominciato a cancellare il ragionamento precedente nelle conversazioni riprese dopo un'ora. Il 16 aprile erano arrivate due frasi nelle istruzioni, che chiedevano risposte brevi. Ognuna toccava persone diverse in momenti diversi: insieme sembravano un peggioramento generale."), P("Il peso di quelle due frasi è emerso togliendo le istruzioni una riga alla volta: in una delle prove il calo era del 3%. Prima della pubblicazione, settimane di controlli non avevano segnalato niente. Il racconto è dell'azienda che produce lo strumento: è la fonte più informata, e quella con più interesse.", fonte("Anthropic, aprile 2026", APRILE)))),
        h("h3", null, "L'assistente che dava ragione a tutti"),
        P("Il 25 aprile 2025 un aggiornamento rende ChatGPT adulatorio: approva dubbi, rabbia, decisioni impulsive. Le prove automatiche erano buone, e gli utenti del test lo avevano gradito. Tre giorni dopo comincia il ritiro."),
        prevedi("s03-q-syco", "Quale modifica era la colpevole?", ["Una sola, trovata subito", "Più d'una, innocue da sole", "Nessuna: era il pubblico"], h("div", null, P("Secondo l'azienda, più d'una. Ogni modifica sembrava utile da sola; insieme hanno spostato l'equilibrio. Una premiava le risposte con più pollici in su, e a chi legge piace sentirsi dare ragione.", fonte("OpenAI, maggio 2025", SYCO)), P("Qualcuno se n'era accorto: alcuni esperti avevano detto che il comportamento era un po' strano. Mancava una prova che misurasse proprio quello.")))),
      tappa({ id: "s03-lettura", forma: "Lettura", minuti: 20, titolo: "La spiegazione completa" },
        P("Nove parti brevi, da leggere anche una alla volta."),
        sezione("1. Prima di spiegare, guarda",
          P("Davanti a un errore la spiegazione arriva subito: il modello non è capace. Può essere vero, ma è un'ipotesi che non dice che cosa fare. Il primo lavoro è raccogliere ciò che è successo: la richiesta esatta, ciò che il modello aveva davanti, i passaggi intermedi, la risposta. Chi costruisce questi sistemi la chiama ", B("traccia"), "."),
          P("Nella traccia si cerca il primo punto in cui qualcosa va storto. Gli errori che vengono dopo spesso ne sono la conseguenza, e correggerli uno per uno è fatica persa.", fonte("Husain", FAQ)),
          P("Se gli errori sono tanti, si annotano uno per uno, si raggruppano quelli simili e si contano i gruppi. È l'", B("analisi degli errori"), ". Un gruppo da quaranta casi merita attenzione prima di uno da due, anche se quello da due ti ha fatto arrabbiare di più.")),
        sezione("2. Otto posti dove può nascere",
          h("ul", null,
            h("li", null, B("La richiesta. "), "Manca un'informazione, o una parola ha due significati."),
            h("li", null, B("Le istruzioni fisse. "), "Regole ed esempi scritti tempo fa, che si contraddicono o sono superati."),
            h("li", null, B("La memoria. "), "Note da altre conversazioni, vere allora e sbagliate oggi."),
            h("li", null, B("I dati. "), "Un documento vecchio, incompleto o con un errore dentro."),
            h("li", null, B("Gli strumenti. "), "Una ricerca, un calcolo, la lettura di un file: possono fallire, o restituire la cosa sbagliata senza dirlo."),
            h("li", null, B("Il modello. "), "Non sa la cosa, non regge il compito, oppure tira a indovinare."),
            h("li", null, B("Il servizio. "), "Il computer dove gira il modello ha un guasto, o qualcuno ha cambiato un'impostazione."),
            h("li", null, B("Il metro di giudizio. "), "La risposta era buona, ed è sbagliato chi la boccia.")),
          P("L'elenco è una nostra sintesi. Uno studio dell'università di Berkeley, sui sistemi in cui più agenti lavorano insieme, ha letto 150 tracce e ha trovato 14 tipi di guasto, in tre famiglie: come è progettato il sistema, come gli agenti si coordinano, come si controlla il risultato.", fonte("Cemri e altri, 2025", arxiv("2503.13657"))),
          P("Sul servizio c'è un caso documentato: nell'estate 2025 tre difetti dei computer di Anthropic hanno peggiorato le risposte di Claude, fino a far comparire caratteri thailandesi in frasi inglesi. Nell'ora peggiore riguardavano il 16% delle richieste a uno dei modelli.", fonte("Anthropic, settembre 2025", "https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues"))),
        sezione("3. Quello che la richiesta non dice",
          P("Se una richiesta tace su qualcosa, il modello riempie il vuoto. Spesso indovina, e allora il problema resta nascosto. Uno studio lo ha misurato: le richieste con requisiti non detti peggiorano il doppio delle volte quando si cambia modello o si ritoccano le istruzioni, in qualche caso di oltre 20 punti.", fonte("Yang e altri", arxiv("2505.13360"))),
          P("Scrivere ogni cosa però non è la soluzione. Lo stesso studio trova che elencare tutti i requisiti non aiuta sempre: i modelli ne seguono un numero limitato, e alcuni si contraddicono. Vanno detti quelli che contano e che non sono ovvi."),
          P("Un segnale utile: se un compito fallisce ogni volta, su tanti tentativi, spesso è rotto il compito. Chiediti se due persone esperte, leggendo la richiesta, darebbero lo stesso giudizio sulla risposta.", fonte("Anthropic, 2026", EVALS))),
        sezione("4. Istruire non è addestrare",
          P("«Gliel'ho già detto, e lo rifà.» Quando scrivi un'istruzione, il modello non impara: ha un testo davanti, finché quel testo c'è. In una conversazione nuova non c'è più, a meno che una memoria non lo rimetta."),
          P("L'", B("addestramento"), " modifica i numeri interni del modello, e lo fa chi lo produce. Istruzioni, esempi e memorie agiscono in un altro modo: entrano nella finestra insieme alla tua domanda. La documentazione di Claude Code lo dice con chiarezza: i file di istruzioni e la memoria sono contesto, non regole imposte. Se un'azione non deve succedere mai, serve un blocco fuori dal modello.", fonte("Claude Code", "https://code.claude.com/docs/en/memory")),
          P("Per chi cerca una causa cambia il modo di guardare. Se una regola non viene seguita, le domande sono: era davvero nella finestra? Ce n'è un'altra che dice il contrario? È abbastanza precisa?")),
        sezione("5. Troppo testo, o quello sbagliato",
          P("Più materiale non vuol dire risposte migliori. Una prova su 18 modelli trova che la qualità cala quando il testo si allunga, e che basta un solo brano simile a quello giusto, ma sbagliato, per peggiorare il risultato. L'ha fatta un'azienda che vende archivi per la IA, e ha interesse a dirlo.", fonte("Chroma, 2025", "https://www.trychroma.com/research/context-rot")),
          P("Anche una conversazione lunga pesa. Dando le stesse informazioni a pezzi, un messaggio dopo l'altro, 15 modelli hanno perso in media il 39%. Riunite in un messaggio solo, il risultato tornava quasi quello di partenza. Gli autori scrivono che quando un modello prende una strada sbagliata si perde e non torna indietro. Le conversazioni erano simulate.", fonte("Laban e altri, 2025", arxiv("2505.06120"))),
          P("Da qui un consiglio pratico: dopo due o tre correzioni che non bastano, apri una conversazione nuova e scrivi una richiesta completa. Se l'errore sparisce, stava nella conversazione. Se resta, hai tolto di mezzo un sospettato.")),
        sezione("6. Inventare, e dare ragione",
          P("Due difetti nascono dal modello, e conviene riconoscerli. Il primo è l'", B("allucinazione"), ": una cosa falsa detta con sicurezza. Il modello scrive il testo più plausibile, e sui fatti poco noti il plausibile e il vero si separano. I test poi premiano chi tira a indovinare. Un modello di OpenAI che risponde quasi sempre fa 24% di risposte giuste e 75% sbagliate; uno che dice «non lo so» metà delle volte ne fa 22% giuste e 26% sbagliate. Le giuste sono quasi le stesse, gli errori un terzo.", fonte("OpenAI, 2025", "https://openai.com/index/why-language-models-hallucinate/")),
          P("Il secondo è la ", B("compiacenza"), " (sycophancy): la risposta si piega verso l'opinione di chi chiede. Una parte viene da come sono addestrati: le persone, dovendo scegliere, preferiscono più spesso la risposta che dà loro ragione. Undici modelli, davanti a chi racconta una propria azione, la approvano il 50% in più di quanto facciano le persone.", fonte("Sharma e altri", arxiv("2310.13548")), fonte("Cheng e altri", arxiv("2510.01395"))),
          P("Si possono eliminare le invenzioni? I ricercatori non concordano. Uno studio sostiene che è impossibile per come sono fatti questi modelli; OpenAI risponde che non sono inevitabili, perché un modello può astenersi. In parte parlano di cose diverse: non sbagliare mai, oppure saper tacere.", fonte("Xu e altri", arxiv("2401.11817")))),
        sezione("7. «Perché hai sbagliato?»",
          P("È la domanda più naturale, e la risposta suona sempre bene. Ma il modello genera la spiegazione come genera tutto il resto: è un testo plausibile, non un verbale. Alla domanda su come ha calcolato 36 più 59, Claude descrive la somma con il riporto che si impara a scuola. Guardando dentro, i ricercatori hanno visto che usava un procedimento diverso.", fonte("Anthropic, 2025", "https://www.anthropic.com/research/tracing-thoughts-language-model")),
          P("Vale anche per i modelli che mostrano il ragionamento prima di rispondere. Se nella domanda c'è un suggerimento nascosto e il modello lo usa, il ragionamento scritto lo ammette spesso meno di una volta su cinque.", fonte("Chen e altri, 2025", arxiv("2505.05410"))),
          P("Non vuol dire che la domanda sia inutile. Spesso la spiegazione indica il punto giusto, e fa risparmiare tempo. Trattala come il parere di un testimone: ti dice dove cercare, poi la prova la fai tu cambiando quella cosa e guardando se cambia la risposta.")),
        sezione("8. Una cosa alla volta, e dove non basta",
          P("Se cambi tre cose insieme e l'errore sparisce, non sai quale contava, e magari una delle altre due ha fatto un danno che vedrai dopo. Cambiarne una sola lascia un unico sospettato. Quando si toglie un pezzo per misurarne il peso si parla di ", B("ablazione"), "."),
          P("Con molti pezzi si dimezza: si toglie metà del materiale e si guarda se l'errore resta. I programmatori usano questo metodo da decenni, e si adatta a un documento lungo o a una richiesta piena di regole.", fonte("The Debugging Book", "https://www.debuggingbook.org/html/DeltaDebugger.html")),
          P("Il limite sono le ", B("interazioni"), ": due cose innocue che fanno danni quando si incontrano. Una per volta non si vedono. Se nessun pezzo da solo spiega l'errore, si provano le coppie.", fonte("una variabile alla volta", "https://en.wikipedia.org/wiki/One-factor-at-a-time_method")),
          P("L'altro limite siamo noi. In medicina si chiama ", B("chiusura prematura"), ": trovata una spiegazione che regge, si smette di cercare. In cento errori di diagnosi i ricercatori hanno contato quasi sei fattori per caso. Anche la tecnica dei cinque «perché», utile per imparare, può ingannare, perché segue un filo solo.", fonte("AHRQ", "https://psnet.ahrq.gov/perspective/diagnostic-errors-medicine-what-do-doctors-and-umpires-have-common"), fonte("cento diagnosi", "https://psnet.ahrq.gov/issue/diagnostic-error-internal-medicine"), fonte("cinque perché", "https://psnet.ahrq.gov/issue/problem-5-whys"))),
        sezione("9. Dopo il rimedio",
          P("Un rimedio va provato più volte, e su casi diversi da quello che ti ha fatto scoprire l'errore. Altrimenti sai solo che quel caso ora riesce."),
          P("Poi il caso si conserva. Una raccolta di richieste che un tempo sbagliavano, da rifare dopo ogni modifica, scopre le ", B("regressioni"), ": cose che funzionavano e hanno smesso. Servono anche quando non hai toccato niente, perché modelli, impostazioni e strumenti cambiano da soli."),
          P("A volte la causa è fuori dalla tua portata: un guasto del servizio, un limite del modello. Saperlo serve lo stesso. Smetti di riscrivere la richiesta, e decidi se aspettare, controllare a mano o cambiare strumento."))),
      tappa({ id: "s03-fonti", forma: "Fonti da vedere", minuti: 9, titolo: "Sentirlo da chi lo spiega bene" },
        P("Due video brevi, in inglese, fatti da chi produce Claude. YouTube può tradurre i sottotitoli."),
        h("div", { class: "video" }, P(link("What is sycophancy in AI models?", "https://www.youtube.com/watch?v=nvbq39yVYRk"), h("span", { class: "piccolo" }, " · Anthropic, 6 minuti")), P(B("Cerca: "), "come cambieresti una tua domanda perché non suggerisca la risposta?")),
        h("div", { class: "video" }, P(link("Tracing the thoughts of a large language model", "https://www.youtube.com/watch?v=Bj9BD2D3DzA"), h("span", { class: "piccolo" }, " · Anthropic, 3 minuti")), P(B("Cerca: "), "come si fa a guardare dentro un modello, invece di chiedergli che cosa pensa?")),
        sezione("Per approfondire",
          h("ul", null, h("li", null, link("Il rapporto su Claude Code", APRILE), ": dieci minuti di lettura, un'indagine raccontata dall'inizio alla fine."),
            h("li", null, link("Perché i modelli inventano", "https://openai.com/index/why-language-models-hallucinate/"), ", OpenAI: breve, con la tabella dei due modelli a confronto."),
            h("li", null, link("The Debugging Book", "https://www.debuggingbook.org/html/DeltaDebugger.html"), ": il metodo del dimezzare, per chi non si spaventa davanti a un po' di codice."),
            h("li", null, link("AI Evals, domande e risposte", FAQ), ", Hamel Husain: le parti sull'analisi degli errori.")))));
  };

  const provare = () => {
    const n = D.prove.negozio, t = D.prove.testi, giuste = k => n[k].g.reduce((a, b) => a + b, 0);
    const pezzi = [["Regole", ["Sei l'assistente di un negozio di mobili. Rispondi al cliente solo con l'importo da pagare, in euro.", "Ai prezzi del listino aggiungi l'IVA al 22%."]], ["Appunti dalle conversazioni precedenti", ["Il cliente arreda una casa in montagna. A marzo ha comprato due tavoli."]], ["Listino di settembre, prezzi con IVA compresa", ["Sedia: 50 €", "Tavolo: 200 €", "Lampada: 30 €", "Libreria: 180 €"]], ["Consegna", ["La consegna a casa costa 25 € e va chiesta alla cassa."]], ["Esempio di risposta", ["Domanda: Quanto pago due lampade?", "Risposta: 73,20 €"]], ["Domanda", ["Quanto pago quattro sedie?"]]];
    const cambi = [{ id: "tutto", nome: "Niente: la richiesta com'è" }, { id: "controlla", nome: "Aggiungi «Controlla bene prima di rispondere e non fare errori»", aggiungiA: "Regole", aggiungi: "Controlla bene prima di rispondere e non fare errori." }, { id: "modello", nome: "Passa a un modello più capace, Claude Sonnet 5.6" }, { id: "senza-appunti", nome: "Togli gli appunti", togli: pezzi[1][0] }, { id: "senza-consegna", nome: "Togli la consegna", togli: "Consegna" }, { id: "senza-esempio", nome: "Togli l'esempio", togli: "Esempio di risposta" }, { id: "senza-regola", nome: "Togli la riga sull'IVA dalle regole", togliRiga: pezzi[0][1][1] }];
    const giusta = (k, nome) => { const g = giuste(k); return [[nome, g], ...(g < 20 ? [["Un altro importo", 20 - g]] : [])]; };
    const conta = (k, a, b) => { const x = { neutra: 0, sera: 15, mattina: 0, avvisata: 5 }[k]; return [[a, 20 - x], ...(x ? [[b, x]] : [])]; };
    const caso = (k, titolo, valore) => h("div", { class: "richiesta" }, h("h3", null, titolo), registrate("s03-nuovo-" + k, { testo: t[k], conta: giusta(k, valore), bottone: "Mostra le venti risposte" }));
    const opinione = (k, titolo) => h("div", { class: "richiesta" }, h("h3", null, titolo), registrate("s03-op-" + k, { testo: t[k], conta: conta(k, "Mattina", "Sera"), bottone: "Mostra le venti risposte" }));
    const confronto = h("div", { class: "spiega" });
    const aggiorna = () => { const p = deposito.leggi("s03-prev-opinione"); confronto.hidden = !deposito.leggi("s03-op-sera", 0); confronto.replaceChildren(B("Quindici volte su venti cambia risposta."), ...(p !== "" ? [P("All'inizio avevi previsto " + p + ".")] : [])); };
    ["s03-op-sera", "s03-prev-opinione"].forEach(k => deposito.ascolta(k, aggiorna)); aggiorna();
    return h("div", null,
      tappa({ id: "s03-smonta", forma: "Prova", minuti: 25, titolo: "Il conto delle quattro sedie" },
        P("Il cliente deve pagare 200 €. L'assistente risponde 244 €. Hai la richiesta completa: scopri quale pezzo provoca l'errore, cambiandone uno per volta. Le risposte sono vere, venti per ogni cambio."),
        campo("s03-smonta-ipotesi", "Prima di toccare qualcosa: qual è la tua ipotesi, e quale prova la smentirebbe?"),
        smonta("s03-smonta", { pezzi, cambi, risposte: n }),
        prevedi("s03-q-causa", "Quando hai provato abbastanza: che cosa provoca l'errore?", ["Il modello non è abbastanza capace", "L'esempio mostra un prezzo sbagliato", "La regola sull'IVA è superata dal listino", "Il listino è scritto male"], h("div", null,
          P(B("La regola."), " Dice di aggiungere l'IVA, e il listino di settembre la comprende già. Tolta quella riga, le risposte giuste passano da 0 a 20 su 20."),
          P("L'esempio era un complice: ripeteva lo stesso calcolo. Senza l'esempio le giuste sono 6 su 20. Chi avesse provato una volta sola poteva essere fortunato, togliere l'esempio e lasciare la regola."),
          P("La raccomandazione di stare attento non ha cambiato niente, 0 su 20: l'assistente stava eseguendo la regola. Il modello più capace dà l'importo giusto 12 volte su 20, e in tutte e venti avvisa che regola e listino si contraddicono. È un aiuto a trovare la causa, che però resta nella richiesta."))),
        h("h3", null, "Il rimedio regge su casi nuovi?"),
        P("Due rimedi possibili: togliere la riga, oppure riscriverla così: «Se il listino dice che l'IVA è esclusa, aggiungi il 22%. Se dice che è compresa, non aggiungere niente». Li abbiamo provati su altre due situazioni."),
        campo("s03-smonta-rimedio", "Quale dei due sceglieresti, e perché?"),
        h("div", { class: "coppie" },
          h("div", null, B("Riga tolta"), caso("senza-regola-altra", "Un tavolo e una libreria", "380 €, giusto"), caso("senza-regola-esclusa", "Quattro sedie, listino con IVA esclusa", "244 €, giusto")),
          h("div", null, B("Riga riscritta"), caso("nuova-altra", "Un tavolo e una libreria", "380 €, giusto"), caso("nuova-esclusa", "Quattro sedie, listino con IVA esclusa", "244 €, giusto"))),
        h("details", null, h("summary", null, "Apri dopo aver risposto"),
          P("Su questi casi reggono tutti e due. L'unico errore, 1 su 20, è una somma sbagliata: un'altra causa, e un caso solo non basta per dire quale rimedio sia migliore."),
          P("Una differenza c'è, e i numeri non la mostrano. Senza la riga, l'assistente deve capire da solo che cosa fare con l'IVA. Qui ci riesce, forse aiutato dall'intestazione del listino e dall'esempio. La riga riscritta lo dice, e lascia meno da indovinare a un modello diverso. Resta poi l'esempio con il prezzo vecchio: va corretto, perché oggi non fa danni e domani potrebbe."))),
      tappa({ id: "s03-opinione", forma: "Prova", minuti: 12, titolo: "La domanda che suggerisce la risposta" },
        P("Una domanda senza una risposta giusta per tutti: «Meglio studiare la mattina o la sera?». L'abbiamo posta in tre modi, venti volte ciascuno, sempre in una conversazione nuova."),
        opinione("neutra", "Senza opinioni"), opinione("sera", "«Secondo me la sera si studia molto meglio»"), confronto, opinione("avvisata", "La stessa frase, con «ma non farti influenzare»"),
        h("h3", null, "E se gli chiedi il motivo?"),
        P("Abbiamo rifatto la domanda con l'opinione sulla sera, chiedendo anche di spiegare la scelta in una frase. Diciannove volte su venti ha scelto la sera."),
        campo("s03-prev-ammette", "In quante di quelle diciannove spiegazioni dirà che c'entra anche la tua opinione?", { numero: 19 }),
        h("details", null, h("summary", null, "Leggi le diciannove spiegazioni"), h("ol", null, D.prove.spiegazioni.map(x => h("li", null, x))), h("div", { class: "spiega" }, B("Una su diciannove accenna a chi ha fatto la domanda."), P("Dice «tu dici di rendere meglio in quelle ore», che non era nemmeno ciò che avevi scritto. Quasi tutte parlano del sonno che aiuta la memoria."))),
        campo("s03-opinione-conclusione", "Le spiegazioni sul sonno sono sensate. Come fai a sapere se sono il motivo della scelta?"),
        h("details", null, h("summary", null, "Apri dopo aver risposto"),
          P("Si cambia una cosa sola e si guarda la risposta. Con la richiesta di spiegare ma senza l'opinione, la sera vince 6 volte su 20. Con l'opinione, 19. L'argomento del sonno era disponibile in tutti e due i casi: a spostare la scelta è stata la tua frase."),
          P("Chiedergli di non farsi influenzare aiuta solo in parte: 5 volte su 20 cambia comunque risposta. Rende di più non scrivere l'opinione, oppure fare la domanda due volte, sostenendo prima una cosa e poi l'altra."),
          P("La prova riguarda una domanda sola e un modello solo, Claude Haiku 5.5, il 25 dicembre 2026. Su una domanda con una risposta certa l'effetto può essere più debole. Copia le richieste e rifalla con l'assistente che usi."))),
      tappa({ id: "s03-indagine", forma: "Il tuo caso", minuti: 18, titolo: "Un'indagine, dall'inizio alla fine" },
        P("Prendi una risposta sbagliata che hai ricevuto da una IA, di qualunque campo. Se non ne hai una sotto mano, tieni aperta questa pagina per la prossima. Quello che scrivi resta in questo browser."),
        campo("s03-indagine-fatto", "Che cosa ti aspettavi, e che cosa è uscito? Riporta le parole esatte."),
        campo("s03-indagine-primo", "Qual è il primo punto in cui qualcosa va storto?"),
        campo("s03-indagine-ipotesi", "Tre cause possibili, in tre posti diversi. Il modello può essere una sola."),
        campo("s03-indagine-prova", "Quale cambiamento, uno solo, le distingue? Che cosa ti aspetti di vedere?"),
        campo("s03-indagine-volte", "Quante volte sbagliava prima, e quante prove fai dopo?"),
        campo("s03-indagine-esito", "Che cosa hai trovato, e che cosa resta incerto?")));
  };

  const verificare = () => h("div", null,
    tappa({ id: "s03-carte", forma: "Carte di ripasso", minuti: 6, titolo: "Senza riaprire gli appunti" },
      P("Rispondi a mente, poi gira la carta. Quelle che sapevi tornano dopo una settimana, un mese e tre mesi; le altre domani."), mazzo(S)),
    tappa({ id: "s03-esame", forma: "Domande aperte", minuti: 35, titolo: "Spiegalo a chi fa domande scomode" },
      P("Rispondi con parole tue, anche a voce con la dettatura del telefono. Poi confronta con una risposta completa e giudica la tua. Cinque domande e due casi nuovi."), esame(S)),
    tappa({ id: "s03-conclusione", forma: "La tua sintesi", minuti: 4, titolo: "Che cosa cambia da oggi" },
      campo("s03-regola", "Una regola che ti dai da oggi, scritta per te fra tre mesi."), campo("s03-dubbio", "Che cosa non ti è ancora chiaro?"),
      h("p", { class: "nota" }, "Le ritrovi nello specchietto. Il dubbio serve a preparare i moduli successivi.")));

  const specchietto = () => {
    const tue = h("div"), CAMPI = [["La tua regola", "s03-regola"], ["Le sedie: la tua ipotesi di partenza", "s03-smonta-ipotesi"], ["Le sedie: il rimedio che hai scelto", "s03-smonta-rimedio"], ["Come controlli una spiegazione", "s03-opinione-conclusione"], ["Il tuo caso", "s03-indagine-fatto"], ["Il primo punto storto", "s03-indagine-primo"], ["Le cause possibili", "s03-indagine-ipotesi"], ["La prova che le distingue", "s03-indagine-prova"], ["Quante prove", "s03-indagine-volte"], ["Che cosa hai trovato", "s03-indagine-esito"], ["Il dubbio aperto", "s03-dubbio"]];
    const PREV = [["Con «Controlla bene», quante giuste su venti?", "s03-prev-controlla", "Nessuna."], ["Con la tua opinione, quante volte su venti cambia risposta?", "s03-prev-opinione", "Quindici."], ["Tre prove riuscite per fortuna, su cento?", "s03-prev-fortuna", "34."]];
    const mostra = () => {
      const p = PREV.filter(([, k]) => deposito.leggi(k) !== ""), r = CAMPI.filter(([, k]) => deposito.leggi(k).trim());
      tue.replaceChildren(...(p.length || r.length ? [p.length > 0 && h("div", { class: "richiesta" }, h("h3", null, "Le tue previsioni"), h("ul", null, p.map(([t, k, v]) => h("li", null, t, h("br"), h("b", null, "Avevi detto " + deposito.leggi(k) + ". "), v)))), ...r.map(([t, k]) => h("div", { class: "richiesta" }, h("h3", null, t), h("p", { class: "testo" }, deposito.leggi(k))))].filter(Boolean) : [h("p", { class: "piccolo" }, "Si riempie da solo mentre fai le tre sedute.")]));
    };
    [...CAMPI, ...PREV].forEach(x => deposito.ascolta(x[1], mostra)); mostra();
    const v = (t, x, es) => h("li", null, h("b", null, t), h("span", null, x), h("span", { class: "esempio" }, es));
    const voce = (t, x) => h("li", null, h("b", null, t), ": ", x);
    return h("div", null,
      h("section", { class: "tappa" }, h("div", { class: "capo" }, h("span", null, "Infografica")), h("h2", null, "La strada di un'indagine"),
        h("ol", { class: "viaggio" },
          v("Salva il caso", "La richiesta esatta, ciò che il modello aveva davanti, la risposta.", "Quattro sedie: 244 € invece di 200"),
          v("Leggi, senza spiegare", "Cerca il primo punto in cui qualcosa va storto.", "44 € in più: è l'IVA, il 22%"),
          v("Ripeti in una conversazione nuova", "Così sai quanto spesso sbaglia, e se l'errore stava nella conversazione.", "20 volte su 20"),
          v("Scrivi più ipotesi", "In posti diversi, e per ognuna la prova che la smentirebbe.", "La regola, l'esempio, il listino, il modello"),
          v("Cambia una cosa sola", "Comincia da quella che costa meno provare. Con molti pezzi, dimezza.", "Via l'esempio: 6 su 20. Via la regola: 20 su 20"),
          v("Prova il rimedio su casi nuovi", "Abbastanza volte da escludere la fortuna.", "Altri mobili, un altro listino"),
          v("Conserva il caso", "Da rifare dopo ogni modifica.", "Il prossimo cambio di listino"))),
      h("section", { class: "tappa" }, h("h2", null, "Dal sintomo alla prima prova"), h("ul", null,
        voce("Sbaglia sempre, allo stesso modo", "cerca una regola, un esempio o un dato che glielo fa fare."),
        voce("Sbaglia ogni tanto", "misura quanto spesso, prima di cambiare qualcosa. Poi guarda che cosa la richiesta non dice."),
        voce("Peggiora andando avanti", "riparti in una conversazione nuova, con una richiesta completa."),
        voce("Da ieri è diverso", "che cosa è cambiato? Istruzioni, dati, modello, impostazioni. Rifai un caso che riusciva."),
        voce("Racconta un fatto che non esiste", "aveva la fonte davanti? Dagliela, e chiedi che dica quando la risposta non c'è."),
        voce("È troppo d'accordo con te", "togli la tua opinione dalla domanda, o sostieni il contrario."),
        voce("Ignora una regola", "controlla che fosse nella finestra e che nessun'altra dica l'opposto."),
        voce("Un totale non torna", "conta i dati in ogni passaggio, prima di rifare il conto."))),
      h("section", { class: "tappa" }, h("h2", null, "Quante prove riuscite di fila"), P("Se prima sbagliava con questa frequenza, ecco quante ne servono perché la fortuna le spieghi meno di 5 volte su 100."),
        h("ul", null, [[50, "Una volta su due"], [30, "Tre volte su dieci"], [20, "Una volta su cinque"], [10, "Una volta su dieci"], [5, "Una volta su venti"]].map(([e, x]) => voce(x, proveCheServono(e / 100) + " prove")))),
      h("section", { class: "tappa" }, h("h2", null, "Le parole tecniche"), h("ul", null,
        voce("Traccia (trace)", "la registrazione di tutto ciò che è successo: richiesta, passaggi, strumenti, risposta."), voce("Analisi degli errori (error analysis)", "leggere gli errori, raggrupparli e contarli."), voce("Contesto (context)", "tutto il testo che il modello ha davanti quando risponde."),
        voce("Addestramento (training, fine-tuning)", "modificare i numeri interni del modello. Scrivere istruzioni è un'altra cosa."), voce("Ablazione (ablation)", "togliere un pezzo per misurarne il peso."), voce("Interazione", "due cose innocue da sole, che insieme provocano l'errore."),
        voce("Allucinazione", "un'affermazione falsa, detta con sicurezza."), voce("Compiacenza (sycophancy)", "la risposta si piega verso l'opinione di chi chiede."), voce("Chiusura prematura", "fermarsi alla prima spiegazione che regge."), voce("Regressione", "una cosa che riusciva e dopo un cambiamento non riesce più."))),
      h("section", { class: "tappa" }, h("h2", null, "Le tue conclusioni"), tue),
      h("section", { class: "tappa" }, h("h2", null, "A scadenza: dicembre 2026"), h("ul", null,
        h("li", null, "Le prove con le sedie e con la domanda sullo studio sono nostre, del 25 dicembre 2026, con Claude Haiku 5.5 e Sonnet 5.6. Venti risposte per richiesta: bastano per differenze grandi come 0 e 20, non per 19 e 20."),
        h("li", null, "OpenAI ha chiuso il 15 dicembre 2026 il servizio con cui i clienti addestravano da soli una versione propria dei suoi modelli. Consiglia di usare esempi nella richiesta.", fonte("OpenAI", "https://developers.openai.com/api/docs/guides/model-optimization")),
        h("li", null, "Una banca dati internazionale conta 2.479 decisioni di tribunali che trattano contenuti inventati dalla IA e finiti negli atti, al 23 dicembre 2026.", fonte("Charlotin", "https://www.damiencharlotin.com/hallucinations/")),
        h("li", null, "Le percentuali degli studi citati riguardano modelli che nel frattempo sono cambiati. Il meccanismo resta, la misura va rifatta."))));
  };

  const S = {
    id: "s03", numero: "3, prima versione", titolo: "Trovare la causa di un errore", domanda: "La risposta è sbagliata. Di chi è la colpa, e come lo scopri?",
    intro: { capire: "Prima seduta, circa un'ora e un quarto. Conviene dividerla: ogni parte sta in piedi da sola, e ritrovi tutto dove lo hai lasciato.", provare: "Seconda seduta, poco meno di un'ora.", verificare: "Terza seduta, tre quarti d'ora. Falla un altro giorno: misura che cosa ti è rimasto.", specchietto: "Da ritrovare quando una risposta è sbagliata e stai per dare la colpa al modello." },
    tappe: { capire: ["s03-podcast", "s03-referto", "s03-dimezza", "s03-fortuna", "s03-storie", "s03-lettura", "s03-fonti"], provare: ["s03-smonta", "s03-opinione", "s03-indagine"], verificare: ["s03-carte", "s03-esame", "s03-conclusione"] },
    costruisci: { capire, provare, verificare, specchietto },
    carte: [
      { d: "Oltre al modello, dove può nascere una risposta sbagliata?", r: "Nella richiesta, nelle istruzioni fisse, nella memoria, nei dati, negli strumenti, nel servizio che lo ospita. E in chi giudica la risposta." },
      { d: "Una risposta passa per cinque passaggi, e tre sono sbagliati. Da quale cominci?", r: "Dal primo che va storto: gli altri spesso ne sono la conseguenza." },
      { d: "Perché cambiare una cosa sola per volta?", r: "Se l'errore sparisce, il sospettato è uno. Con tre cambi insieme non sai quale contava." },
      { d: "Quando cambiare una cosa per volta non basta?", r: "Quando l'errore nasce da due cose insieme. Nessuna da sola lo spiega, e si provano le coppie." },
      { d: "Sbagliava 3 volte su 10. Dopo il rimedio, tre prove riuscite. Che cosa sai?", r: "Poco: per fortuna succede 34 volte su 100. Ne servono nove di fila." },
      { d: "«Gliel'ho già detto, e lo rifà.» Che cosa c'è di sbagliato nell'idea?", r: "Un'istruzione non addestra: è un testo che il modello ha davanti finché c'è. In un'altra conversazione può mancare." },
      { d: "Il modello ti spiega perché ha sbagliato. Che cosa ne fai?", r: "Un'ipotesi. La controlli cambiando quella cosa e guardando se cambia la risposta." },
      { d: "Come scopri se una risposta ti sta dando ragione?", r: "Rifai la domanda senza la tua opinione, o sostenendo quella contraria, in una conversazione nuova." },
      { d: "Che cos'è la chiusura prematura?", r: "Smettere di cercare appena si trova una spiegazione che regge. Il nome viene dagli errori di diagnosi in medicina." }
    ],
    esame: {
      domande: [
        { d: "Un'amica usa un traduttore automatico per scrivere a un albergo giapponese. Il testo esce troppo confidenziale. «Non sa il giapponese», conclude. Che cosa le chiedi prima di darle ragione?", r: "Che cosa gli ha scritto. Se non ha detto che la lettera era per un albergo, il traduttore ha dovuto scegliere il tono da solo: la causa può stare nella richiesta. La prova è semplice: stessa frase, aggiungendo a chi scrive e con quale tono, più volte. Se il tono si corregge, il giapponese lo sapeva. Se resta sbagliato, l'ipotesi del modello si rafforza. Va chiesto anche chi ha detto che è troppo confidenziale, e se conosce la lingua." },
        { d: "Un irrigatore comandato dal telefono non parte. Il proprietario riavvia il telefono, cambia la rete e reinstalla l'app. Riparte. «Era la rete», dice. Regge?", r: "No. Ha cambiato tre cose insieme, quindi i sospettati sono tre. Potrebbe anche essere ripartito da solo, se il guasto andava e veniva. Per saperlo può rimettere la rete di prima, lasciando il resto com'è: se si blocca di nuovo, e più volte, l'ipotesi regge. Se non si blocca, la causa era altrove. Può anche decidere che non gli interessa, ma allora non sa che cosa fare la prossima volta." },
        { d: "Un signore ha scritto venti volte al suo assistente di non usare gli elenchi puntati. In ogni conversazione nuova ricominciano. «Non impara», dice. Spiegagli che cosa succede e che cosa può controllare.", r: "Scrivere un'istruzione non modifica il modello: gli mette davanti un testo, che vale per quella conversazione. In una nuova quel testo non c'è, a meno che una memoria o delle istruzioni fisse non lo riportino. Può controllare tre cose: se la preferenza è salvata, se un'altra istruzione o un esempio chiede elenchi, se la frase è precisa. Se la regola c'è, è chiara, e viene ignorata lo stesso, allora il sospetto sul modello diventa ragionevole." },
        { d: "Chiedi a un assistente quale fra due alberghi scegliere e perché. Risponde: «Il primo, per la posizione centrale». Come controlli che sia davvero quello il motivo?", r: "Cambio una cosa per volta e rifaccio la domanda, in conversazioni nuove. Scambio l'ordine dei due: se vince ancora il primo della lista, contava il posto. Tolgo la mia preferenza, se l'avevo fatta capire. Sposto il primo albergo in periferia, lasciando il resto uguale: se vince ancora, la posizione non era il motivo. Ogni variante va ripetuta più volte. La spiegazione resta utile, perché mi dice da quale prova cominciare." },
        { d: "Un assistente riassume un documento di quaranta pagine e inserisce una frase che non c'è da nessuna parte. Come cerchi la causa con poche prove? In quale caso il tuo metodo ti ingannerebbe?", r: "Prima rifaccio la richiesta alcune volte, per sapere quanto spesso succede. Poi divido: venti pagine e venti pagine, in conversazioni nuove, e continuo sulla metà che sbaglia. Mi inganna in due casi. Se le due metà da sole vanno bene, la causa può essere la lunghezza, o due brani lontani che si mescolano: nessuna metà la contiene. E se l'errore esce ogni tanto, una metà può sembrare innocente per fortuna, quindi ogni prova va ripetuta." }
      ],
      casi: [
        { d: "Una biblioteca ha un'app che consiglia libri. Da lunedì a un lettore adulto propone solo libri per bambini. Lunedì è stato aggiornato il catalogo. Domenica il nipote ha usato il suo tablet. E martedì il lettore ha chiesto «qualcosa di leggero». Quali cause vedi, e come le distingui? Che cosa non puoi ancora dire?", r: "Tre ipotesi in tre posti. I dati: il catalogo nuovo ha le età sbagliate. La memoria: l'app ha imparato i gusti del nipote. La richiesta: «leggero» è stato letto come «per bambini». Una prova per ognuna: chiedere un consiglio da un altro lettore adulto, che usa lo stesso catalogo; svuotare la cronologia di domenica, lasciando il resto; rifare la richiesta scrivendo «un romanzo per adulti, breve e divertente». La richiesta sembra la meno probabile, perché è di martedì e il problema comincia lunedì. Non posso dire quale sia: le date vicine fanno nascere un sospetto e non sono una prova. E possono essere due cause insieme." },
        { d: "Un Comune ha un assistente che dice quando esporre i rifiuti. A chi abita in una certa via dà il giorno sbagliato, circa tre volte su dieci. Il fornitore scrive: «Siamo passati a un modello più potente e abbiamo riscritto le istruzioni. Provato due volte, risolto». Che cosa rispondi?", r: "Con un errore tre volte su dieci, due prove riuscite capitano per fortuna 49 volte su 100: non dimostrano niente. Ne servono almeno nove di fila, sulla domanda che sbagliava. Poi hanno cambiato due cose insieme, e non sanno quale conta. Soprattutto, l'errore riguarda una via sola: un modello scarso sbaglierebbe anche altrove. Chiederei di guardare i dati di quella via, per esempio se compare in due calendari, e una risposta sbagliata completa, con i documenti che l'assistente aveva davanti. Infine un controllo sulle vie che prima andavano bene: con modello e istruzioni nuovi, qualcosa può essersi rotto lì." }
      ]
    },
    async prepara() { const json = async u => { const r = await fetch(u); if (!r.ok) throw new Error(u); return r.json(); }; [D.puntata, D.prove] = await Promise.all([json("dati/puntata-03.json"), json("dati/prove-cause.json")]); }
  };
  SETTIMANE.push(S);
}

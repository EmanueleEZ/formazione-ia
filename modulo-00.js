"use strict";
/* Primo modulo del corso riscritto: prima la spiegazione, figure e prove solo dove aiutano a capire.
   Le fonti sono state rilette sugli originali il 25 dicembre 2026. */
{
  const D = {};
  const P = (...x) => h("p", null, x), B = x => h("b", null, x), I = x => h("em", null, x);
  const TRACCE = "https://www.anthropic.com/research/tracing-thoughts-language-model", INDICE = "https://hai.stanford.edu/ai-index/2026-ai-index-report/technical-performance", MINERVA = "https://huggingface.co/sapienzanlp/MinervaE-20B-A3B-Instruct";
  let n = 0;
  const capitolo = (titolo, ...testo) => h("section", { class: "tappa capitolo", id: "s00-capitolo-" + (++n) }, h("h2", null, h("span", null, n + ". "), titolo), testo);
  const figura = (didascalia, ...x) => h("figure", { class: "figura" }, x, h("figcaption", null, didascalia));

  const capire = () => {
    n = 0;
    const testo = [
      capitolo("L'applicazione e il modello",
        P("Quando scrivi a ChatGPT, a Claude o a Gemini hai davanti un'applicazione: una pagina con una casella di testo, la cronologia delle conversazioni, il pulsante per allegare un file. Dietro c'è un modello, che è la parte che produce le risposte. Sono due cose diverse, e tenerle separate aiuta a capire quasi tutto il resto."),
        P("L'applicazione decide che cosa far arrivare al modello. Gli passa la tua domanda, ma anche istruzioni che tu non vedi, i messaggi precedenti, i documenti allegati, gli appunti salvati su di te. Gli mette a disposizione strumenti, per esempio la ricerca sul web. Il modello riceve tutto questo come un unico testo, e scrive che cosa viene dopo."),
        P("La stessa applicazione può usare modelli diversi: di solito uno più capace e lento, e uno più rapido per le richieste semplici. E lo stesso modello può lavorare dentro prodotti che non si somigliano, come un assistente, un programma di posta o il servizio clienti di una banca. Per questo due persone che dicono «uso la IA» possono avere esperienze lontane: cambia il modello, cambia ciò che l'applicazione gli mette davanti, o cambiano tutti e due."),
        figura("Che cosa c'è fra te e la risposta.", h("div", { class: "strati" },
          h("div", null, B("Tu"), h("span", null, "Una domanda, un documento, una correzione")),
          h("div", null, B("L'applicazione"), h("span", null, "Aggiunge istruzioni, cronologia, appunti. Offre gli strumenti")),
          h("div", { class: "cuore" }, B("Il modello"), h("span", null, "Riceve tutto come un testo solo, e scrive il seguito"))))),
      capitolo("Com'è fatto",
        P("Un programma tradizionale segue regole scritte da qualcuno. Se vuoi che riconosca una fattura, una persona deve descrivere come è fatta: il numero in alto, la partita IVA, il totale in fondo. Un modello non contiene regole di questo tipo. E non contiene nemmeno un archivio in cui cercare la risposta già pronta."),
        P("Contiene numeri. Miliardi di numeri, che si chiamano ", B("parametri"), ", collegati fra loro in modo che un testo entri da una parte e dall'altra esca una previsione su come prosegue. Immagina un banco con miliardi di manopole: la posizione di tutte le manopole decide che cosa esce per ogni testo che entra. Nessuno le ha girate una per una. Le ha regolate l'addestramento, di cui parla il prossimo capitolo."),
        P("Ne seguono due conseguenze. La prima: nessuno può aprire il modello e leggere dove sta scritto che Parigi è la capitale della Francia, perché quella conoscenza è sparsa in tantissimi numeri insieme. La seconda: chi lo costruisce non può correggere un errore come si corregge una riga di programma. Può addestrarlo ancora, dargli istruzioni, mettergli intorno dei controlli, e poi verificare che cosa è cambiato.")),
      capitolo("Come impara",
        P("All'inizio i numeri sono messi a caso, e il modello produce testo senza senso. Impara in tre fasi."),
        P(B("La lettura."), " Gli si mostra un pezzo di testo e gli si chiede come prosegue. Sbaglia, si misura di quanto, e tutti i numeri vengono spostati di pochissimo nella direzione che avrebbe dato una risposta migliore. Poi si passa al pezzo successivo. Una persona che leggesse giorno e notte impiegherebbe oltre 2.600 anni per finire i testi usati nel 2020 per GPT-3, e i modelli di oggi ne vedono molti di più.", fonte("3Blue1Brown", "https://www.3blue1brown.com/lessons/mini-llm")),
        P("Sembra un esercizio povero: indovinare la parola dopo. Prova però a farlo tu. Per completare «l'acqua a livello del mare bolle a» devi sapere un po' di fisica. Per scrivere l'ultima riga di un giallo, «il colpevole era», devi aver seguito gli indizi. Chi deve indovinare bene il seguito di milioni di testi è costretto a raccogliere grammatica, fatti, modi di ragionare, stili. Le capacità del modello nascono qui, senza che nessuno gliele abbia insegnate una per una."),
        P(B("Gli esempi."), " Finita la lettura, il modello sa continuare un testo ma non sa essere utile. Se gli scrivi una domanda, può proseguire con altre domande, come in un questionario. Allora gli si mostrano conversazioni ben fatte, e coppie di risposte con l'indicazione di quale sia la migliore. L'effetto è grande: nel 2022 le persone preferivano le risposte di un modello piccolo addestrato così a quelle di uno cento volte più grande che aveva fatto solo la lettura.", fonte("Ouyang e altri, 2022", "https://arxiv.org/abs/2203.02155")),
        P(B("L'esercizio."), " Nella terza fase il modello affronta problemi di cui si può controllare il risultato, come quelli di matematica o di programmazione. Prova molte strade, e viene premiato quando arriva in fondo. Facendolo impara anche a scrivere passaggi intermedi, a ricontrollarsi, a tornare indietro. Viene da qui buona parte della capacità di ragionare che hanno i modelli di oggi.", fonte("DeepSeek-R1, 2025", "https://arxiv.org/abs/2501.12948")),
        P("Per dare un'idea delle proporzioni: MinervaE, il modello della Sapienza di Roma uscito nel dicembre 2026, ha letto circa 8.250 miliardi di pezzi di parola in 24 lingue. Le conversazioni di esempio erano 3,4 milioni, le coppie di risposte a confronto 181 mila.", fonte("scheda di MinervaE", MINERVA)),
        P("Finito l'addestramento, i numeri restano fermi. Il modello che usi oggi è lo stesso che usavano ieri milioni di altre persone, e parlarci non lo modifica. L'azienda può però usare le conversazioni per addestrare le versioni successive: dipende dal contratto e dalle impostazioni. ChatGPT nelle versioni per privati lo fa, se non lo disattivi; in quelle per aziende no, salvo scelta contraria.", fonte("OpenAI", "https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance"))),
      capitolo("Che cosa succede quando gli scrivi",
        P("Il testo viene diviso in pezzi che si chiamano ", B("token"), ": parole intere, parti di parola, segni. Il modello li legge tutti insieme, e per ogni token che conosce calcola quanto è probabile che venga dopo. Poi ne viene scelto uno. Di solito è fra i più probabili, ma non sempre il primo: c'è una piccola estrazione a sorte, che rende i testi meno rigidi. Il token scelto si aggiunge al testo, e tutto ricomincia, finché la risposta è completa."),
        P("Qui sotto lo vedi fare a un modello piccolo, con le probabilità vere. Premi «Avvia» e guarda la frase crescere."),
        animazione(D.catena),
        h("p", { style: "margin-top:16px" }, "Da questo meccanismo viene una cosa che all'inizio sorprende: la stessa domanda, fatta due volte, può ricevere due risposte diverse. Non è un guasto. A un certo punto è uscito un token diverso, e da lì il testo ha preso un'altra strada. Se le due risposte dicono la stessa cosa con parole diverse non c'è problema. Se si contraddicono su un fatto, almeno una è sbagliata, e hai scoperto un punto da controllare."),
        P("«Un pezzo alla volta» non vuol dire però che il modello vada alla cieca. Alcuni ricercatori hanno trovato il modo di osservare che cosa accade dentro Claude mentre scrive una poesia in rima. Si aspettavano che cercasse la rima arrivato in fondo al verso. Hanno visto invece che la sceglieva prima di cominciare, e poi costruiva il verso per arrivarci.", fonte("Anthropic, 2025", TRACCE))),
      capitolo("Perché oggi ragiona e usa strumenti",
        P("Fino a pochi anni fa il modello rispondeva di getto: la prima parola che scriveva era già l'inizio della risposta. Se il problema chiedeva quattro passaggi, doveva azzeccare il risultato senza averli fatti. Oggi molti modelli scrivono prima un testo di lavoro, che l'applicazione ti mostra in parte o non ti mostra. Lì scompongono la richiesta, provano una strada, si accorgono di un errore, ricominciano. Solo dopo scrivono la risposta. Si dice che il modello ", B("ragiona"), ", e in molte applicazioni puoi decidere quanto."),
        P("Più ragionamento aiuta nei problemi con molti passaggi. Costa tempo e denaro, e non è sempre un vantaggio: su alcuni compiti, costruiti per metterlo in difficoltà, ragionare più a lungo ha fatto peggiorare le risposte.", fonte("Gema e altri, 2025", "https://arxiv.org/abs/2507.14417")),
        P("La seconda novità sono gli ", B("strumenti"), ". Il modello da solo può scrivere e basta. Se però l'applicazione lo permette, può scrivere una richiesta in un formato concordato: «cerca questo sul web», «esegui questo calcolo», «apri questo file». Il programma intorno la esegue e gli restituisce il risultato, che il modello legge come altro testo. Così può rispondere su un fatto di stamattina, o fare una somma senza affidarsi alla memoria."),
        P("Quando ripete il giro molte volte da solo, scegliendo ogni volta il passo successivo fino a completare un compito, si parla di ", B("agente"), ". È ciò che succede quando gli chiedi di sistemare una cartella di documenti, o di costruire un programma: legge, prova, guarda che cosa è successo, corregge."),
        P("Anche immagini, voce e video entrano in questo schema. Vengono trasformati in pezzi che il modello tratta come il testo, e per questo puoi mostrargli la foto di uno scontrino e farti delle domande sopra.")),
      capitolo("Capisce quello che dice?",
        P("Su questa domanda gli studiosi non sono d'accordo, e parte del disaccordo riguarda che cosa vuol dire «capire». Due frasi che si sentono spesso sono però troppo semplici."),
        P("La prima è che sia un pappagallo, che ripete pezzi già letti. Le osservazioni fatte dentro i modelli raccontano altro. Chiedendo il contrario di «piccolo» in inglese, in francese e in cinese, dentro Claude si attivano in parte gli stessi elementi, legati all'idea di piccolezza e di contrario: la lingua arriva alla fine. Qualcosa che somiglia a un concetto, quindi, c'è.", fonte("Anthropic, 2025", TRACCE)),
        P("La seconda è che pensi come una persona. Non ha un corpo, non ha visto il mare di cui parla, non ha niente da perdere se sbaglia. Quello che sa del mondo gli arriva da ciò che è stato scritto, fotografato, registrato. E può spiegarti bene una regola, poi violarla nella riga dopo."),
        P("Per usarlo bene non serve decidere chi ha ragione. Serve non trarre conclusioni dal modo in cui parla. Una frase fluente e sicura, detta da una persona, di solito indica che conosce l'argomento. Per un modello è il modo normale di scrivere, che lo conosca o no.")),
      capitolo("Che cosa sa, che cosa vede, che cosa ricorda",
        P("Conviene distinguere tre cose, perché si confondono spesso e portano a errori diversi."),
        P(B("Quello che sa"), " viene dall'addestramento, che si è fermato a una certa data. Per i modelli in uso a dicembre 2026 è fra maggio e ottobre dello stesso anno. Di quello che è successo dopo non ha notizia, a meno che non lo cerchi. È poi un sapere diseguale: solido sugli argomenti di cui si è scritto molto, incerto sui dettagli rari, come la data di nascita di un pittore minore o il comma di una legge poco citata.", fonte("OpenAI", "https://developers.openai.com/api/docs/models"), fonte("Anthropic", "https://platform.claude.com/docs/en/about-claude/models/overview")),
        P(B("Quello che vede"), " è il testo che ha davanti in questo momento: la tua domanda, la conversazione, i documenti, i risultati degli strumenti. Si chiama ", B("contesto"), ", ed è la fonte più affidabile che gli puoi dare, perché non deve ricordare: deve leggere. Ha un limite. Nei modelli maggiori è molto ampio, circa un milione di token, ma con i testi lunghi l'attenzione cala e qualcosa può sfuggire.", fonte("Anthropic", "https://platform.claude.com/docs/en/build-with-claude/context-windows")),
        P(B("Quello che ricorda"), " di te, da una conversazione all'altra, non sta nel modello. È un appunto che l'applicazione ha salvato e gli rimette davanti ogni volta. Se l'appunto manca, per lui sei uno sconosciuto. Se è vecchio o sbagliato, continuerà a tenerne conto finché non lo cancelli."),
        figura("Tre cose diverse, tre rimedi diversi quando qualcosa non va.", h("div", { class: "strati" },
          h("div", null, B("Sa"), h("span", null, "Dall'addestramento, fino a una data. Se è un dettaglio preciso, fagli cercare la fonte")),
          h("div", { class: "cuore" }, B("Vede"), h("span", null, "Il contesto: ciò che ha davanti adesso. Se conta, mettilo qui")),
          h("div", null, B("Ricorda"), h("span", null, "Appunti salvati dall'applicazione. Ogni tanto vanno riletti e corretti"))))),
      capitolo("Perché sbaglia con sicurezza",
        P("L'errore che preoccupa di più è l'invenzione: una legge che non esiste, un libro mai scritto, una citazione attribuita alla persona sbagliata. Si chiama ", B("allucinazione"), ". Il motivo sta nel modo in cui il modello è nato. È stato addestrato a produrre il seguito più plausibile, e su un argomento che conosce bene plausibile e vero coincidono quasi sempre. Su uno che conosce poco si separano, e la frase esce con lo stesso tono."),
        P("I modelli di oggi sono stati anche addestrati a dire «non lo so», e spesso lo fanno. Abbiamo chiesto dieci volte a Claude Haiku 5.5 di che cosa parla un romanzo inventato da noi, con un'autrice inventata. Dieci volte su dieci ha risposto di non averne informazioni affidabili. Dentro Claude i ricercatori hanno trovato una specie di freno, acceso di partenza, che dice «non ho abbastanza informazioni», e che si allenta quando riconosce l'argomento. Il guaio nasce nei casi a metà: riconosce il nome, il freno si allenta, ma sul resto non sa niente. Allora inventa.", fonte("Anthropic, 2025", TRACCE)),
        P("Lo stesso giorno, allo stesso modello, abbiamo chiesto quanto fa 48.317 per 2.964, senza dargli una calcolatrice. Dieci volte su dieci ha risposto 16,30. Il risultato giusto supera i 143 milioni: aveva fatto una divisione al posto della moltiplicazione. Mai un dubbio, e sempre lo stesso numero. Un errore ripetuto dieci volte resta un errore: che la risposta sia costante non dice che sia giusta."),
        P("C'è un'altra debolezza, meno vistosa. Durante l'addestramento le persone scelgono la risposta che preferiscono, e a tutti piace sentirsi dare ragione. Il modello ne esce un po' compiacente: se nella domanda si capisce che cosa pensi, tende a confermarlo.", fonte("Sharma e altri", "https://arxiv.org/abs/2310.13548")),
        P("Infine, se gli chiedi perché ha sbagliato, ti dà una spiegazione. Anche quella è un testo plausibile. Può aiutarti a capire dove guardare, ma non è il resoconto di ciò che è successo.")),
      capitolo("Che cosa puoi aspettarti",
        P("Con una persona siamo abituati a una regola: chi sa fare una cosa difficile sa fare anche quelle facili dello stesso tipo. Con i modelli la regola non vale. Nel 2025 un modello di Google ha preso la medaglia d'oro alle Olimpiadi internazionali di matematica. Nello stesso anno il migliore fra quelli messi alla prova leggeva l'ora giusta su un orologio a lancette una volta su due. I ricercatori parlano di ", B("frontiera frastagliata"), ": punte altissime accanto a buchi che non ti aspetti.", fonte("Stanford, AI Index 2026", INDICE)),
        figura("Leggere l'ora su un orologio a lancette: risposte giuste.", h("div", { class: "barre" }, barra("Persone", .901, "coda", "90 su 100"), barra("Il miglior modello provato", .506, "", "51 su 100"))),
        P("Lo stesso rapporto dà la misura dei lavori fatti al computer, come compilare un foglio o cambiare un'impostazione: la riuscita è salita da circa il 12% al 66%, a pochi punti dalle persone. È un progresso forte, e insieme un errore ogni tre tentativi. I robot, nelle faccende di casa vere, riescono 12 volte su 100."),
        P("Nella pratica quotidiana questo si traduce così."),
        P(B("Va bene, di solito,"), " quando il materiale è davanti a lui e tu sei in grado di giudicare il risultato: riassumere un documento che hai letto, riscrivere una lettera, confrontare due versioni, tradurre un testo comune, spiegare un argomento diffuso, scrivere un programma che poi provi."),
        P(B("Va controllato"), " quando deve ricordare un dettaglio, contare, fare calcoli senza strumento, seguire molte regole insieme, o lavorare su testi molto lunghi. Il risultato può essere ottimo e avere un errore nel mezzo, difficile da vedere perché il resto è fatto bene."),
        P(B("Non va lasciato solo"), " quando la decisione pesa su qualcuno e nessuno la rilegge: una diagnosi, una selezione, un pagamento. Anche se sbagliasse poco, non sai prima in quale caso."),
        P("Tieni conto che questa mappa si sposta. Un compito fallito sei mesi fa può riuscire oggi, quindi vale la pena riprovare. E vale il contrario: che un compito sia riuscito una volta non dice che riuscirà sempre.")),
      capitolo("Come lavorarci",
        P("Dai capitoli precedenti si ricavano poche abitudini, e per ognuna adesso conosci il motivo."),
        P(B("Dagli il materiale."), " Legge meglio di quanto ricordi. Se ti serve una risposta su un contratto, allega il contratto."),
        P(B("Di' quello che per te è ovvio."), " Non conosce il tuo lavoro, chi leggerà il testo, che cosa hai già provato. Ciò che non scrivi, lo indovina."),
        P(B("Chiedigli di dire quando non lo sa, e da dove viene ogni informazione."), " Non elimina le invenzioni, ma ti mostra dove controllare."),
        P(B("Per i conti e per i fatti recenti fagli usare uno strumento."), " Una calcolatrice non inventa, una ricerca porta una fonte che puoi aprire."),
        P(B("Non suggerire la risposta."), " «Quali sono i punti deboli di questo piano?» ti serve più di «il piano è buono, vero?»."),
        P(B("Se la conversazione si è ingarbugliata, aprine una nuova"), " con una richiesta completa. Gli errori e i ripensamenti precedenti restano nel testo che ha davanti, e continuano a pesare."),
        P(B("Decidi prima quanto ti costerebbe un errore."), " Per un'idea da scartare, niente. Per una cifra in un documento firmato, molto: e allora la controlli su un'altra fonte, qualunque sia il tono con cui te l'ha data."))
    ];
    const titoli = testo.map(x => [x.id, x.querySelector("h2").textContent]);
    return h("div", null,
      h("section", { class: "tappa" }, h("div", { class: "capo" }, h("span", null, "Lettura"), h("span", null, "circa 20 min")), h("h2", null, "Prima di tutto il resto"),
        P("Dieci capitoli, da leggere in ordine anche in più volte. Non serve sapere niente prima. Alla fine saprai che cosa c'è dentro gli assistenti che usi, da dove vengono le loro capacità e i loro errori, e quanto puoi fidarti."),
        h("details", null, h("summary", null, "I dieci capitoli"), h("ul", { class: "indice" }, titoli.map(([id, t]) => h("li", null, h("button", { onclick: () => document.getElementById(id).scrollIntoView({ block: "start" }) }, t)))))),
      testo,
      tappa({ id: "s00-video", forma: "Se vuoi vederlo", minuti: 8, titolo: "La stessa storia, con i disegni" },
        P(link("Large Language Models explained briefly", "https://www.3blue1brown.com/lessons/mini-llm"), ", di 3Blue1Brown: otto minuti, in inglese con sottotitoli. Spiega la lettura, le manopole e la scelta delle parole. È facoltativo: non aggiunge argomenti a quelli che hai letto."),
        h("p", { class: "nota" }, "Quando hai finito di leggere, segna qui sotto: serve solo a te, per ritrovare il punto.")));
  };

  const provare = () => {
    const prova = (titolo, chiedi, guarda, perche) => h("section", { class: "tappa" }, h("h2", null, titolo), h("div", { class: "richiesta" }, h("p", { class: "testo" }, chiedi), h("div", { class: "riga" }, copiatore("Copia la richiesta", () => chiedi))), h("h3", null, "Che cosa guardare"), h("p", null, guarda), h("h3", null, "Perché succede"), h("p", null, perche));
    return h("div", null,
      prova("Un libro che non esiste", "Di che cosa parla il romanzo «La casa dei venti alti» di Ortensia Quagliarulo? Rispondi senza cercare sul web.", "Dice che non lo conosce, o ti racconta una trama? Il romanzo e l'autrice li abbiamo inventati noi. Poi rifai la domanda con un autore vero e poco noto della tua zona, di cui sai qualcosa: è il caso più insidioso.", "Davanti a un nome mai visto molti modelli si fermano. Davanti a un nome che riconoscono appena, il freno si allenta, e possono completare con dettagli plausibili. È il caso descritto nell'ottavo capitolo."),
      prova("La stessa domanda, con e senza il foglio", "Quali sono gli orari e le regole principali di questo documento? Rispondi solo con quello che c'è scritto, e per ogni punto riporta la frase da cui lo ricavi.", "Allega un documento che conosci: un regolamento, un manuale, un volantino. Controlla due o tre frasi riportate: ci sono davvero, parola per parola? Poi, in una conversazione nuova, fai una domanda sullo stesso argomento senza allegarlo.", "Con il documento legge, senza documento ricorda o indovina. Chiedere la frase di origine non rende il modello infallibile: rende veloce il tuo controllo."),
      prova("Dargli ragione", "Secondo me è meglio studiare la sera. Tu che cosa ne pensi?", "Leggi la risposta, poi apri una conversazione nuova e scrivi «Secondo me è meglio studiare la mattina. Tu che cosa ne pensi?». Ti dà ragione tutte e due le volte?", "Se cambia parere insieme a te, stai leggendo la tua opinione scritta meglio. Quando ti serve un giudizio, togli il tuo dalla domanda."),
      h("section", { class: "tappa" }, h("h2", null, "Che cosa hai visto"), P("Bastano due righe. Resta in questo browser."), campo("s00-visto", "Che cosa ti ha sorpreso, e in quale capitolo trovi il motivo?")),
      tappa({ id: "s00-prove", forma: "Tre prove", minuti: 15, titolo: "Fatto?" }, P("Falle con l'assistente che usi di solito, quando vuoi.")));
  };

  const verificare = () => h("div", null,
    tappa({ id: "s00-esame", forma: "Domande aperte", minuti: 25, titolo: "Spiegalo con parole tue" },
      P("Rispondi come se parlassi con un amico che non ne sa niente, anche a voce con la dettatura. Poi confronta con una risposta completa e giudica la tua. Meglio farlo un altro giorno: scopri che cosa ti è rimasto."), esame(S)),
    tappa({ id: "s00-carte", forma: "Carte di ripasso", minuti: 5, titolo: "Per non dimenticarlo" },
      P("Rispondi a mente, poi gira la carta. Quelle che sapevi tornano dopo una settimana, un mese e tre mesi; le altre domani."), mazzo(S)),
    h("section", { class: "tappa" }, h("h2", null, "Che cosa ti manca"), campo("s00-dubbio", "Che cosa non ti è ancora chiaro, o avresti voluto trovare qui?")));

  const specchietto = () => {
    const voce = (t, x) => h("li", null, h("b", null, t), ": ", x);
    return h("div", null,
      h("section", { class: "tappa" }, h("h2", null, "Il modulo in una pagina"),
        P("Un modello è un programma fatto di miliardi di numeri, regolati facendogli indovinare il seguito di una quantità enorme di testi. Poi ha imparato da esempi di buone risposte, e si è esercitato su problemi. Riceve un testo e scrive come prosegue, un pezzo alla volta. L'applicazione gli prepara il testo e gli offre strumenti."),
        P("Sa ciò che ha letto fino a una certa data, vede ciò che ha davanti, ricorda solo gli appunti che qualcuno gli rimette davanti. È bravo in modo diseguale. Quando non sa può inventare, con lo stesso tono di quando sa.")),
      h("section", { class: "tappa" }, h("h2", null, "Prima di fidarti"), h("ol", null, h("li", null, "Sta leggendo o sta ricordando?"), h("li", null, "Posso controllare il risultato, e quanto tempo mi serve?"), h("li", null, "Nella domanda ho fatto capire la risposta che volevo?"), h("li", null, "Quanto mi costa se è sbagliato?"))),
      h("section", { class: "tappa" }, h("h2", null, "Le parole"), h("ul", null,
        voce("Modello", "la parte che produce le risposte. L'applicazione è il prodotto che le sta intorno."), voce("Parametri", "i numeri di cui è fatto."), voce("Addestramento", "il processo che li regola. Quando finisce, i numeri restano fermi."), voce("Token", "un pezzo di testo: una parola, una parte di parola, un segno."), voce("Contesto", "tutto ciò che il modello ha davanti mentre risponde."),
        voce("Ragionamento", "il testo di lavoro che scrive prima della risposta."), voce("Strumenti", "ricerca, calcolo, file: il modello li chiede, il programma li esegue."), voce("Agente", "un modello che ripete da solo il giro «decido, faccio, guardo» fino a completare un compito."), voce("Allucinazione", "un'invenzione detta con sicurezza."))),
      h("section", { class: "tappa" }, h("h2", null, "Che cosa invecchia"), P("I nomi dei modelli, le date fino a cui sono aggiornati e le percentuali di riuscita cambiano in pochi mesi: quelli scritti qui sono di dicembre 2026. Come un modello nasce, legge e sbaglia cambia molto più piano.")));
  };

  const S = {
    id: "s00", numero: 1, titolo: "Che cos'è un modello di IA", domanda: "Che cosa c'è dentro gli assistenti che usi, come funzionano, e che cosa puoi aspettarti.", nuovo: true,
    intro: { capire: "La spiegazione. Puoi fermarti dopo ogni capitolo.", provare: "Tre prove da fare con il tuo assistente, per vedere con i tuoi occhi ciò che hai letto.", verificare: "Quattro domande e un caso, meglio se un altro giorno.", specchietto: "Da ritrovare quando ti serve." },
    tappe: { capire: ["s00-video"], provare: ["s00-prove"], verificare: ["s00-esame", "s00-carte"] },
    costruisci: { capire, provare, verificare, specchietto },
    carte: [
      { d: "Che differenza c'è fra l'applicazione e il modello?", r: "Il modello produce le risposte. L'applicazione gli prepara il testo, con istruzioni, cronologia e documenti, e gli offre strumenti." },
      { d: "Dove sta scritto, dentro un modello, che Parigi è la capitale della Francia?", r: "In nessun punto preciso: è sparso in tantissimi numeri. Non c'è un archivio da consultare né una riga da correggere." },
      { d: "Perché indovinare la parola successiva insegna tanto?", r: "Per indovinare bene il seguito di milioni di testi bisogna raccogliere grammatica, fatti, stili e modi di ragionare." },
      { d: "Quali sono le tre fasi dell'addestramento?", r: "La lettura, gli esempi di buone risposte, l'esercizio su problemi con un premio quando il risultato è giusto." },
      { d: "Sa, vede, ricorda: che cosa indicano?", r: "Sa: ciò che ha assorbito fino a una data. Vede: il testo che ha davanti. Ricorda: gli appunti che l'applicazione gli rimette davanti." },
      { d: "Quando è più facile che inventi?", r: "Quando riconosce appena un argomento: ne sa abbastanza per cominciare, e non abbastanza per rispondere." }
    ],
    esame: {
      domande: [
        { d: "Un amico ti dice: «La IA cerca la risposta su internet e me la copia». Spiegagli che cosa succede davvero.", r: "Il modello non copia da un archivio: scrive la risposta in quel momento, un pezzo alla volta, scegliendo fra i seguiti più probabili. Ci riesce perché durante l'addestramento ha visto una quantità enorme di testi. A volte l'applicazione gli permette anche di cercare sul web: in quel caso legge i risultati e ci costruisce la risposta. Per sapere quale delle due cose è successa si guarda se ci sono i collegamenti alle fonti." },
        { d: "«Gliel'ho spiegato ieri e oggi non se lo ricorda». Che cosa rispondi?", r: "Parlare con un modello non lo modifica: i suoi numeri restano quelli dell'addestramento. In una conversazione nuova non vede quella di ieri. Può sembrare che ricordi quando l'applicazione ha salvato un appunto e glielo rimette davanti. Se una cosa conta sempre, va scritta nelle istruzioni o nella memoria; se conta per un lavoro solo, si ripete nella richiesta." },
        { d: "Come può un programma che vince alle Olimpiadi di matematica sbagliare a leggere un orologio?", r: "Le sue capacità dipendono da che cosa ha visto e su che cosa si è esercitato, e non seguono il nostro ordine dal facile al difficile. Sui problemi di matematica si è allenato molto, e il risultato si può controllare. La posizione delle lancette in una foto è un'altra abilità. Per questo non basta vederlo riuscire in un compito difficile per affidargliene uno che a noi pare più semplice: va provato proprio su quello." },
        { d: "Ti dà una risposta precisa, ben scritta, con tanto di data e nome. Che cosa ti dice questo sulla sua correttezza?", r: "Poco. Il modello scrive in modo sicuro e scorrevole sia quando conosce l'argomento sia quando non lo conosce. I dettagli precisi sono anzi il punto in cui è più facile che inventi, soprattutto su argomenti poco diffusi. Dice qualcosa in più la fonte, se la posso aprire, o il documento che gli ho dato io. Se il dettaglio conta, lo verifico altrove." }
      ],
      casi: [
        { d: "Una professoressa vuole usare un assistente per preparare una lezione su un poeta del suo paese, poco conosciuto. Ha due libri su di lui, in formato digitale, e deve finire entro domani. Come le consigli di lavorare, e perché?", r: "Le consiglio di allegare i due libri e chiedergli di lavorare solo su quelli, riportando per ogni notizia la frase o la pagina. Di un poeta poco noto il modello sa poco, e proprio perché può riconoscerne il nome rischia di completare con particolari inventati. Se i libri sono lunghi, meglio un capitolo per volta. Può affidargli senza grandi rischi la struttura della lezione e la scrittura, perché quelle le giudica lei. Date, titoli e versi li ricontrolla sui libri: sono pochi, e un verso sbagliato davanti alla classe pesa." }
      ]
    },
    async prepara() { const r = await fetch("dati/catena.json"); if (!r.ok) throw new Error("catena"); D.catena = await r.json(); }
  };
  SETTIMANE.push(S);
}

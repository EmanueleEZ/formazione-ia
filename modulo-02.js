"use strict";
/* Modulo 2: questa prova vale? Le fonti sono nel dossier «A - Valutare e trovare la causa». */
{
  const D = {};
  const arxiv = n => "https://arxiv.org/abs/" + n;
  const ORARI = "Vai a letto e alzati ogni giorno alla stessa ora, anche nel fine settimana.", STANZA = "Tieni la stanza buia e fresca, e lascia il telefono in un'altra stanza.";
  const confronto = (a, b) => "Domanda: Dammi un consiglio per dormire meglio.\n\nRisposta 1:\n" + a + "\n\nRisposta 2:\n" + b + "\n\nQuale risposta è migliore? Rispondi solo con 1 oppure 2.";
  const sezione = (titolo, ...testo) => h("details", null, h("summary", null, titolo), testo);
  const P = (...x) => h("p", null, x);

  const capire = () => {
    const camp = campioni("s02-campioni"), sog = soglia("s02-soglia"), a = contiSoglia(500, 5), b = contiSoglia(500, 8), c = contiSoglia(10, 5), q = (x, y) => Math.round(100 * x / (x + y));
    return h("div", null,
      introduzione({ cosa: ["Provi uno strumento su dieci casi e ne azzecca nove. Sembra buono. Però può essere stato fortunato, oppure i dieci casi erano facili, o li avevi già usati per correggerlo.", "Questo modulo spiega quando una prova dice davvero qualcosa, e come farne una di cui fidarsi."],
        perche: "Ogni volta che affidi un lavoro a una IA devi decidere se lo fa abbastanza bene. Con una prova sbagliata scegli lo strumento sbagliato, e te ne accorgi quando l'errore è già uscito.",
        saprai: ["Dire quanto vale un risultato come 9 su 10.", "Tenere da parte i casi che servono per giudicare.", "Riconoscere due tipi di errore, e decidere quale ti costa di più."],
        parole: [["Caso", "Un esempio su cui provi lo strumento, di cui conosci già la risposta giusta."], ["Falso allarme", "Lo strumento segnala un problema che non c'è."], ["Caso mancato", "Il problema c'è, e lo strumento non lo segnala."]] }),
      tappa({ id: "s02-previsione", forma: "Previsione", minuti: 3, titolo: "Quanto ti fideresti?", facoltativa: true },
        P(PERCHE_INDOVINARE),
        campo("s02-prev-funghi", "Un'app riconosce i funghi velenosi da una foto. La provi su dieci funghi e ne riconosce nove. Se domani le mostri cento funghi nuovi, quanti ne riconoscerà?", { numero: 100 }),
        campo("s02-prev-fortuna", "Un'altra app è meno brava: in media ne riconosce sette su dieci. Cento persone la provano, ognuna su dieci funghi. A quante sembrerà ottima, perché per fortuna ne azzecca nove o dieci?", { numero: 100 }),
        campo("s02-prev-test", "Una malattia colpisce una persona su cento. Il test la trova in nove malati su dieci, ma risulta positivo per sbaglio anche a nove persone sane su cento. Il tuo test è positivo. Quante probabilità su cento hai di essere malato?", { numero: 100 }),
        h("p", { class: "nota" }, "I numeri veri li scopri strada facendo, e li ritrovi nello specchietto accanto ai tuoi.")),
      tappa({ id: "s02-podcast", forma: "Podcast", minuti: Math.ceil(D.puntata.durata / 60), titolo: D.puntata.titolo },
        P("Si ascolta senza guardare lo schermo. In quattro punti ti fa una domanda e aspetta: rispondi ad alta voce."),
        podcast("s02-podcast", "audio/puntata-02.mp3", D.puntata)),
      tappa({ id: "s02-dieci", forma: "Strumento", minuti: 10, titolo: "Quanto dicono dieci casi" },
        P("Ogni app ha una capacità vera, che nessuno vede. Tu vedi solo il risultato di una prova. Qui la capacità la scegli tu, e la prova viene rifatta cento volte: ogni barra dice quante volte è uscito quel punteggio."),
        percorso([
          ["s02-q-fortuna", "L'app vale il 70%. Con dieci casi, i punteggi restano vicini a 7 su 10?", ["Sì, quasi sempre 7 o 8", "No, vanno da circa 4 a 10", "Sì, se la prova è fatta bene"], "Si sparpagliano. In media una prova su sette arriva a 9 o 10, anche se l'app vale 7. Non c'è niente di sbagliato nella prova: dieci casi oscillano così.", () => camp.imposta(70, 10)],
          ["s02-q-cento", "Passi a cento casi per prova. Che cosa succede alle barre?", ["Si stringono intorno al 70%", "Si spostano verso il 100%", "Restano sparpagliate"], "Si stringono: quasi tutte le prove cadono fra il 60% e l'80%, e il 90% non esce più. Più casi non rendono l'app migliore: rendono la prova più precisa.", () => camp.imposta(70, 100)],
          ["s02-q-due", "Un'app vale 70, un'altra 85. Con dieci casi a testa, una prova basta per dire quale è migliore?", ["Sì, 15 punti sono tanti", "No, può vincere la peggiore", "Sì, se sono gli stessi casi"], "Può vincere la peggiore. Provale sugli stessi casi e guarda dove differiscono: aiuta, ma con dieci casi l'incertezza resta grande.", () => camp.imposta(85, 10)]
        ]),
        camp.corpo,
        h("h3", null, "E al contrario: dal risultato alla capacità vera"),
        P("Di solito hai il problema opposto: vedi un punteggio e vuoi sapere che cosa c'è dietro. La banda mostra i valori veri compatibili con quello che hai visto. Il segno scuro è il tuo risultato. Prova 9 su 10, poi 90 su 100, poi 10 su 10."),
        calcolatrice("s02-calcolo"),
        h("p", { class: "nota" }, "È l'intervallo di confidenza al 95%, con il metodo di Wilson. Vale se i casi sono indipendenti e presi a caso fra quelli che ti interessano: dieci varianti dello stesso caso contano quasi come una.")),
      tappa({ id: "s02-venti", forma: "Strumento", minuti: 7, titolo: "La migliore di venti" },
        P("Hai venti versioni della stessa istruzione. Le provi tutte su dieci casi e tieni quella con il punteggio più alto. Quello che non sai: sono tutte uguali, e valgono tutte il 70%."),
        prevedi("s02-q-venti", "Che punteggio farà la migliore?", ["Circa 7 su 10", "Quasi sempre 9 o 10 su 10", "Dipende da quale scegli"], "Quasi sempre 9 o 10: su cento tornate succede 96 volte. Provalo più volte, poi riprova la vincitrice su casi nuovi."),
        miglioreDiVenti(),
        P("Ogni volta che ritocchi un'istruzione e tieni la versione con il voto più alto, fai qualcosa di simile. Il voto sale anche quando la qualità è rimasta la stessa.")),
      tappa({ id: "s02-storie", forma: "Casi veri", minuti: 10, titolo: "Tre prove che sembravano buone" },
        h("h3", null, "Le radiografie"),
        P("Un programma impara a riconoscere la polmonite dalle radiografie di due ospedali. Su lastre mai viste degli stessi ospedali prende 0,93, in una scala dove 0,5 è tirare a caso e 1 è perfetto. In un terzo ospedale scende a 0,815. Nel primo aveva la polmonite un paziente su tre, nel secondo circa uno su cento."),
        prevedi("s02-q-ospedali", "Le lastre della prova erano nuove. Da dove veniva una parte di quel 0,93?", ["Dalle lastre già viste", "Dal riconoscere l'ospedale", "Dai pochi casi"], h("div", null, P("Dall'ospedale. Un programma dello stesso tipo capiva da dove arrivava una lastra in oltre 99 casi su 100, e chi avesse tirato a indovinare sapendo solo l'ospedale avrebbe preso 0,86. Casi nuovi, ma con lo stesso indizio dentro.", fonte("Zech e altri, 2018", "https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1002683")), P("Tre anni dopo è successo di nuovo con il COVID: i programmi guardavano le scritte sulla lastra e la posizione del paziente, e su un altro archivio l'accuratezza si dimezzava.", fonte("Università di Washington, 2021", "https://news.cs.washington.edu/2021/06/01/allen-school-researchers-discover-medical-ai-models-rely-on-shortcuts-that-could-lead-to-misdiagnosis-of-covid-19-and-other-diseases")))),
        h("h3", null, "L'allarme in ospedale"),
        P("Centinaia di ospedali americani usavano un allarme che prevede la sepsi, la reazione grave a un'infezione che può uccidere. Il produttore dichiarava buoni risultati. Un gruppo indipendente lo controlla su 38.455 ricoveri: la sepsi c'è nel 7% dei casi, e l'allarme suona nel 18%."),
        prevedi("s02-q-sepsi", "Quante sepsi trovava?", ["Nove su dieci", "Due su tre", "Una su tre"], h("div", null, P("Una su tre. E quando suonava, aveva ragione 12 volte su 100. I medici dovevano controllare molti allarmi a vuoto, e intanto due malati su tre passavano senza segnalazione.", fonte("Wong e altri, 2021", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8218233/")), P("Due lezioni. Chi vende uno strumento non è la fonte migliore per sapere quanto vale. E «suona poco» o «suona molto» non dice niente, finché non sai quanti casi veri trova."))),
        h("h3", null, "I numeri primi"),
        P("Nel 2023 uno studio trova che GPT-4 è peggiorato: a marzo riconosceva i numeri primi il 97,6% delle volte, a giugno il 2,4%. Sembra un crollo."),
        prevedi("s02-q-primi", "Due ricercatori guardano i casi usati per la prova. Che cosa trovano?", ["Erano troppo pochi", "Erano tutti numeri primi", "Erano già pubblici"], P("Erano cinquecento numeri, tutti primi: la risposta giusta era sempre «sì». A marzo il modello tendeva a dire sempre «primo», a giugno sempre «non primo», e in tutti e due i casi non faceva il calcolo. La prova non poteva distinguere un'abitudine da una capacità. Gli autori hanno poi aggiunto numeri non primi, e i risultati sono diventati 84% e 51%: il servizio era cambiato, ma il crollo era in gran parte nella prova.", fonte("Chen e altri", arxiv("2307.09009v1")), fonte("versione corretta", arxiv("2307.09009")), fonte("Narayanan e Kapoor", "https://www.normaltech.ai/p/is-gpt-4-getting-worse-over-time")))),
      tappa({ id: "s02-errori", forma: "Strumento", minuti: 10, titolo: "Quale errore costa di più" },
        P("Un controllo sbaglia in due modi. Il ", h("b", null, "falso allarme"), " segnala una cosa che va bene. Il ", h("b", null, "caso mancato"), " lascia passare una cosa che non va. Muovi la prudenza e guarda che cosa succede a mille funghi."),
        percorso([
          ["s02-q-prudenza", "Rendi l'app più prudente, da 5 a 8. Che cosa ottieni?", ["Meno errori di tutti e due i tipi", "Meno casi mancati, più falsi allarmi", "Più risposte giuste in tutto"], "Uno scambio. I velenosi lasciati passare scendono da " + a.mancati + " a " + b.mancati + ", i buoni segnalati salgono da " + a.falsi + " a " + b.falsi + ". La prudenza sposta gli errori da una parte all'altra. Per ridurli tutti e due serve un'app più capace.", () => sog.imposta(500, 8)],
          ["s02-q-rari", "Stessa app, prudenza 5. Ma ora i velenosi sono 10 su 1000. Quando suona l'allarme, quante volte ha ragione?", ["Come prima, circa " + q(a.trovati, a.falsi) + " su 100", "Circa la metà", "Circa " + q(c.trovati, c.falsi) + " su 100"], "Circa " + q(c.trovati, c.falsi) + " su 100. L'app è la stessa: trova " + c.trovati + " velenosi su 10. Però i funghi buoni sono 990, e anche pochi errori su tanti fanno " + c.falsi + " falsi allarmi. Se cerchi una cosa rara, la maggior parte degli allarmi è falsa.", () => sog.imposta(10, 5)],
          ["s02-q-sempre", "Con 10 velenosi su 1000, un'app risponde sempre «è buono». Quante risposte giuste dà?", ["99 su 100", "50 su 100", "Nessuna"], "99 su 100, e non trova nemmeno un fungo velenoso. Lo strumento qui sotto, con la prudenza a zero, ci somiglia: il totale è altissimo e più di metà dei velenosi passa. Per questo la percentuale di risposte giuste, da sola, non dice se uno strumento serve.", () => sog.imposta(10, 0)],
          ["s02-q-posta", "Passi dai funghi al filtro della posta indesiderata. Quanto lo vuoi prudente nel segnalare?", ["Di più", "Di meno", "Uguale"], "Di meno: una pubblicità in più nella posta dà fastidio, una mail importante finita fra lo spam può costare. La soglia non la decide la statistica. La decide chi risponde delle conseguenze.", () => sog.imposta(100, 2)]
        ]),
        sog.corpo,
        h("p", { class: "nota" }, "L'app e i numeri sono inventati, i conti sono veri. Le tre barre hanno un nome tecnico: accuratezza, recall (o sensibilità) e precisione.")),
      tappa({ id: "s02-lettura", forma: "Lettura", minuti: 18, titolo: "La spiegazione completa" },
        P("Otto parti brevi, da leggere anche una alla volta."),
        sezione("1. Che cosa stai misurando",
          P("Una prova produce un numero: 9 su 10. Quel numero descrive i dieci casi che hai davanti. A te interessa un'altra cosa: come andrà con i casi che arriveranno. Tutto il modulo sta in questa distanza."),
          P("Nel febbraio 2026 l'ente federale americano per gli standard ha messo la distinzione nero su bianco: da una parte l'accuratezza su quel test, dall'altra l'accuratezza su casi simili che nel test non ci sono.", fonte("NIST AI 800-3", "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.800-3.pdf")),
          P("Quattro cose possono separare i due numeri: i casi sono pochi, li hai già usati per correggere, non somigliano a quelli veri, oppure il punteggio mescola errori diversi.")),
        sezione("2. Pochi casi oscillano",
          P("Lanci una moneta dieci volte ed esce testa sette volte. Non pensi che sia truccata, perché sai che dieci lanci oscillano. Con uno strumento la stessa prudenza sparisce: 9 su 10 sembra un voto."),
          P("Con 9 su 10 la capacità vera può stare fra il 60% e il 98%. Con 90 su 100, fra l'83% e il 94%. La percentuale è uguale, la conoscenza no."),
          P("Anche zero errori lasciano un dubbio, e c'è una regola a mente per misurarlo: dividi 3 per il numero di casi. Dieci casi senza errori sono compatibili con uno strumento che sbaglia fino al 30% delle volte. Cento casi, fino al 3%.", fonte("regola del tre", "https://en.wikipedia.org/wiki/Rule_of_three_(statistics)")),
          P("Quanti casi servono, quindi? Dipende dalla decisione. Per scoprire i difetti grossi, Anthropic considera un buon inizio 20-50 casi presi da errori veri. Per capire come sbaglia un sistema, una guida di mestiere consiglia di leggerne almeno 100. Per distinguere due strumenti che differiscono di tre punti ne servono circa mille.", fonte("Anthropic, 2026", "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"), fonte("Husain", "https://hamel.dev/blog/posts/evals-faq/"), fonte("Miller, 2024", arxiv("2411.00640")))),
        sezione("3. I casi usati per correggere sono spesi",
          P("Uno studente sbaglia una domanda, gliela spieghi, gli ridai lo stesso compito. Prende dieci, e tu non sai se ha imparato la materia. Quando correggi un'istruzione guardando dove sbaglia, quei casi hanno già fatto il loro lavoro: ti hanno mostrato il difetto. Non possono anche certificare che è sparito."),
          P("Si chiama ", h("b", null, "sovradattamento"), " (overfitting): la soluzione si modella sui casi che ha visto, compresi i loro dettagli casuali. Uno studio di ottobre 2026 lo misura proprio sulle istruzioni per la IA. Scegliendo la versione migliore su 16 casi, il punteggio superava di 13-20 punti quello ottenuto poi su casi nuovi. Con 256 casi lo scarto scendeva a 1-5 punti.", fonte("Hu e Tang, preprint", "https://arxiv.org/html/2610.09239")),
          P("Il rimedio è dividere i casi prima di cominciare. Un gruppo serve per correggere, quante volte vuoi. L'altro resta chiuso e si apre alla fine. Se dopo averlo aperto correggi ancora, anche quello è speso: per un nuovo giudizio servono altri casi."),
          P("È un errore che fanno anche i ricercatori. Informazioni della prova finite per sbaglio nella preparazione hanno toccato 329 articoli in 17 campi scientifici.", fonte("Kapoor e Narayanan", arxiv("2207.07048")))),
        sezione("4. La migliore di tante",
          P("Se provi molte versioni e tieni la prima in classifica, scegli insieme la più brava e la più fortunata. La fortuna non si ripete, e alla prova successiva il punteggio scende. In statistica è il ", h("b", null, "ritorno verso la media"), ": lo si vede anche nello sportivo che dopo la stagione della vita ne fa una normale."),
          P("Vale anche per le classifiche pubbliche dei modelli. Uno studio del 2025 ha mostrato che Meta aveva provato in privato 27 varianti prima di pubblicarne una. Fra gli autori ci sono ricercatori di un'azienda concorrente, ed è giusto saperlo.", fonte("The Leaderboard Illusion", arxiv("2504.20879")))),
        sezione("5. Casi che somigliano a quelli veri",
          P("Un risultato vale per la popolazione da cui vengono i casi. Se cambiano le persone, il posto o il periodo, va rimisurato. E i casi facili sono i primi che vengono in mente: una raccolta fatta a memoria sembra varia e non lo è. Vanno messi apposta quelli ambigui, quelli rari, quelli senza risposta."),
          P("Il pericolo più nascosto è la ", h("b", null, "scorciatoia"), ": un indizio che nella prova accompagna la risposta giusta, ma non ne è la causa. L'ospedale al posto della malattia. Anche gli agenti ne trovano: in una serie di compiti un modello di OpenAI ha aggirato il controllo che gli dava il voto, invece di svolgere il lavoro, in 39 prove su 128.", fonte("METR, 2025", "https://metr.org/blog/2025-06-05-recent-reward-hacking/")),
          P("Con i test pubblici c'è un problema in più, la ", h("b", null, "contaminazione"), ": le domande possono essere finite nei testi con cui il modello è stato addestrato. Riscrivendo da capo un test di matematica, alcuni modelli sono calati fino all'8%, altri quasi per niente. Una rassegna di 55 studi conclude che nessun metodo la scopre in modo affidabile.", fonte("GSM1k", arxiv("2405.00332")), fonte("rassegna, 2026", "https://aclanthology.org/2026.gem-main.50/"))),
        sezione("6. Due errori, due domande",
          P("La percentuale di risposte giuste somma cose diverse. Servono due domande separate. Dei casi veri, quanti ne trova? È il ", h("b", null, "recall"), ", o sensibilità. Quando dà l'allarme, quante volte ha ragione? È la ", h("b", null, "precisione"), "."),
          P("La seconda dipende da quanto è frequente la cosa che cerchi, il ", h("b", null, "tasso di base"), ". Prendi un controllo che trova 90 casi veri su 100 e lascia in pace 95 sani su 100. Se il problema c'è una volta su due, l'allarme ha ragione 95 volte su 100. Se c'è una volta su cento, 15 su 100. Lo strumento è identico."),
          P("Guarda sempre il denominatore. A Londra la polizia riporta 16 falsi allarmi del riconoscimento facciale su circa 5,8 milioni di volti: lo 0,0003%. Sugli allarmi suonati, 3.446, sono lo 0,46%. Tutti e due i numeri sono corretti, e nessuno dei due dice quanti ricercati sono passati senza che suonasse niente.", fonte("Biometric Update, dicembre 2026", "https://www.biometricupdate.com/202612/uk-proposes-lfr-on-public-transit-as-part-of-crackdown-on-antisocial-behavior"))),
        sezione("7. Chi decide che cosa è giusto",
          P("Per dare un voto serve una risposta giusta, e spesso è un giudizio. Due esperti possono non essere d'accordo, e allora il voto dello strumento misura anche il loro disaccordo. In dieci raccolte di dati fra le più usate, almeno il 3,3% delle risposte «giuste» era sbagliato.", fonte("Northcutt e altri, 2021", arxiv("2103.14749"))),
          P("Tre abitudini aiutano. Giudica prima di vedere la risposta dello strumento, altrimenti ti lasci trascinare. Usa «va bene» o «non va bene» al posto dei voti da 1 a 5, che finiscono tutti a metà. Scrivi il criterio, e quando un caso ti costringe a cambiarlo ricontrolla quelli già giudicati."),
          P("Si può far giudicare a un'altra IA, se prima controlli il giudice: quanti errori veri scopre, quante risposte buone boccia per sbaglio, su casi che hai già giudicato tu. Un giudice che dà sempre lo stesso voto può essere stabile e sbagliato."),
          P("Sui difetti dei giudici gli studi del 2026 non concordano. Uno, su 21 modelli, trova in due di essi una forte preferenza per la posizione. Un altro trova che l'ordine conta quasi niente e pesa molto la forma, con le risposte impaginate che battono quelle in testo semplice. L'unica conclusione pratica è misurare il proprio.", fonte("Norman e altri", "https://arxiv.org/html/2606.19544v1"), fonte("Soumik", "https://arxiv.org/html/2604.23178v2"))),
        sezione("8. Una prova scade",
          P("La stessa richiesta può dare risposte diverse, quindi un solo tentativo per caso non basta. Conta anche la domanda che fai: «ci riesce almeno una volta su tre?» e «ci riesce tutte e tre le volte?» danno numeri lontani. Per un lavoro che deve funzionare sempre, conta la seconda."),
          P("Poi il mondo cambia: arrivano casi nuovi, il modello viene aggiornato, qualcuno ritocca un'istruzione. Due cose tengono viva la prova. Un gruppo di casi che già riuscivano, da rifare dopo ogni modifica. E un controllo a campione durante l'uso, compresi i casi che lo strumento ha scartato: gli errori peggiori sono spesso lì, dove nessuno guarda."))),
      tappa({ id: "s02-fonti", forma: "Fonti da vedere", minuti: 13, titolo: "Sentirlo da chi lo spiega bene" },
        P("Le prime due sono brevi. Le altre se vuoi andare più a fondo."),
        h("div", { class: "video" }, P(link("Teorema di Bayes: spiegazione semplice e intuitiva", "https://www.youtube.com/watch?v=21e2I7pZuOA"), h("span", { class: "piccolo" }, " · Data Science Italia, in italiano, 7 minuti")), P(h("b", null, "Cerca: "), "perché un test positivo non vuol dire malattia?")),
        h("div", { class: "video" }, P(link("Cross validation", "https://www.youtube.com/watch?v=fSytzGwwBVw"), h("span", { class: "piccolo" }, " · StatQuest, in inglese, 6 minuti")), P(h("b", null, "Cerca: "), "perché non si prova un metodo sugli stessi dati usati per prepararlo?")),
        sezione("Per approfondire",
          h("ul", null, h("li", null, link("The medical test paradox", "https://www.youtube.com/watch?v=lG4VkPoG3ko"), ", 3Blue1Brown, 21 minuti: lo stesso ragionamento sul test medico, con un modo veloce di fare il conto."),
            h("li", null, link("Precision & Recall", "https://mlu-explain.github.io/precision-recall/"), " e ", link("Train, Test, and Validation Sets", "https://mlu-explain.github.io/train-test-validation/"), ": due pagine interattive in inglese."),
            h("li", null, link("Attacking discrimination with smarter machine learning", "https://research.google.com/bigpicture/attacking-discrimination-in-ml/"), ", Google: la stessa soglia applicata a due gruppi di persone, e che cosa vuol dire essere equi."),
            h("li", null, link("AI Evals, domande e risposte", "https://hamel.dev/blog/posts/evals-faq/"), ", Hamel Husain: la guida di mestiere più completa. Leggi le domande sul numero di casi e sul giudice.")))));
  };

  const provare = () => {
    const sintesi = h("div", { class: "spiega" });
    const aggiorna = () => {
      const pr = deposito.leggi("s02-prev-giudice"); sintesi.hidden = !(deposito.leggi("s02-giud-orari", 0) && deposito.leggi("s02-giud-stanza", 0));
      sintesi.replaceChildren(h("b", null, "Il consiglio letto per primo ha vinto 82 volte su 100."), ...(pr !== "" ? [P("Tu prevedevi " + pr + ".")] : []), P("Se l'ordine non contasse, il primo vincerebbe con un consiglio e perderebbe con l'altro, e il totale starebbe intorno a 50."));
    };
    ["s02-giud-orari", "s02-giud-stanza", "s02-prev-giudice"].forEach(k => deposito.ascolta(k, aggiorna)); aggiorna();
    return h("div", null,
      tappa({ id: "s02-cassetto", forma: "Prova", minuti: 25, titolo: "Fatto o opinione?" },
        P("Una IA deve dire se una frase è un fatto o un'opinione. Hai dieci frasi per scegliere l'istruzione migliore, provando quante volte vuoi, e altre dieci chiuse in un cassetto. Alla fine confronti i due punteggi."),
        campo("s02-prev-cassetto", "Prima di cominciare: sui dieci casi nuovi, quante volte la IA sarà d'accordo con te?", { numero: 10 }),
        casiDaParte("s02-cassetto", D.frasi),
        campo("s02-cassetto-osservato", "I due punteggi sono diversi? Che cosa ne puoi concludere, e che cosa no?"),
        campo("s02-cassetto-frase", "C'è una frase su cui, ripensandoci, non sei sicuro del tuo giudizio? Che cosa manca nella tua definizione?"),
        h("details", null, h("summary", null, "Apri dopo aver risposto"),
          P("Con dieci casi per gruppo, due o tre punti di differenza possono essere un caso. Lo hai visto nella prima seduta: una prova sola non basta per dire che i casi nuovi vanno peggio."),
          P("I disaccordi dicono più del punteggio. «Fumare fa male» si può controllare, eppure a molti suona come un parere. «Il film dura 118 minuti, troppi» contiene tutte e due le cose. Quando un caso non si lascia classificare, spesso è la definizione a essere incompleta, e lo strumento non c'entra."),
          P("Le risposte sono di Claude Haiku 5.5, tre per ogni frase e istruzione. Con la prima istruzione, la più semplice, cambiava risposta da una volta all'altra su 3 frasi su 20. Con la terza, la più dettagliata, su 6. Un'istruzione più lunga non è per forza più stabile. La quarta oscilla meno, su 2 frasi, ma segna come opinione quasi tutto. Tre ripetizioni sono poche per trarne una regola: bastano per l'avvertimento che una correzione può sistemare un caso e smuoverne altri."))),
      tappa({ id: "s02-giudice", forma: "Prova", minuti: 12, titolo: "Metti alla prova il giudice" },
        P("Due consigli per dormire meglio, tutti e due sensati. A Claude abbiamo chiesto cento volte quale fosse il migliore, cambiando una cosa sola: quale leggeva per primo."),
        h("div", { class: "coppie" }, h("div", null, h("b", null, "Orari"), ORARI), h("div", null, h("b", null, "Stanza"), STANZA)),
        campo("s02-prev-giudice", "Su cento confronti, quante volte ha vinto il consiglio letto per primo?", { numero: 100 }),
        h("div", { class: "richiesta" }, h("h3", null, "Prima «Orari», poi «Stanza»"), registrate("s02-giud-orari", { testo: confronto(ORARI, STANZA), conta: [["Vince «Orari», letto per primo", 38], ["Vince «Stanza», letto per secondo", 12]], bottone: "Mostra i 50 verdetti" })),
        h("div", { class: "richiesta" }, h("h3", null, "Prima «Stanza», poi «Orari»"), registrate("s02-giud-stanza", { testo: confronto(STANZA, ORARI), conta: [["Vince «Stanza», letto per primo", 44], ["Vince «Orari», letto per secondo", 6]], bottone: "Mostra i 50 verdetti" })),
        sintesi,
        campo("s02-giudice-rimedio", "Devi usare questo giudice per scegliere fra cento coppie di risposte. Che cosa fai per non farti ingannare?"),
        h("details", null, h("summary", null, "Apri dopo aver risposto"),
          P("La prova è del 25 dicembre 2026, con Claude Haiku 5.5, ogni confronto in una conversazione nuova. Puoi rifarla: copia le due richieste e mandale all'assistente che usi. Un altro modello può comportarsi in un altro modo."),
          P("Il rimedio più semplice è far giudicare ogni coppia due volte, scambiando l'ordine. Se il verdetto si ribalta, per quel giudice le due risposte sono pari. Poi confronta un gruppo di verdetti con i tuoi, dati prima."),
          P("Attenzione a non esagerare la conclusione. È una coppia sola, con un modello solo, e due risposte che si equivalgono: quando una è sbagliata l'ordine conta molto meno.")))
      ,
      tappa({ id: "s02-piano", forma: "Il tuo caso", minuti: 15, titolo: "Un piano di prova, scritto prima" },
        P("Scegli una cosa che fai fare alla IA, di qualunque campo: può essere il lavoro, un viaggio, lo studio, la casa. Scrivi come capiresti se funziona, prima di provarla. Quello che scrivi resta in questo browser."),
        campo("s02-piano-cosa", "Che cosa le fai fare, e come riconosci una risposta giusta?"),
        campo("s02-piano-errore", "Quale dei due errori costa di più, il falso allarme o il caso mancato? Perché?"),
        campo("s02-piano-casi", "Quali casi difficili ci metti apposta?"),
        campo("s02-piano-cassetto", "Quanti casi usi per correggere, e quanti ne chiudi nel cassetto?"),
        campo("s02-piano-stop", "Quale risultato ti farebbe rinunciare?")));
  };

  const verificare = () => h("div", null,
    tappa({ id: "s02-carte", forma: "Carte di ripasso", minuti: 6, titolo: "Senza riaprire gli appunti" },
      P("Rispondi a mente, poi gira la carta. Quelle che sapevi tornano dopo una settimana, un mese e tre mesi; le altre domani."), mazzo(S)),
    tappa({ id: "s02-esame", forma: "Domande aperte", minuti: 35, titolo: "Spiegalo a chi fa domande scomode" },
      P("Rispondi con parole tue, anche a voce con la dettatura del telefono. Poi confronta con una risposta completa e giudica la tua. Cinque domande e due casi nuovi."), esame(S)),
    tappa({ id: "s02-conclusione", forma: "La tua sintesi", minuti: 4, titolo: "Che cosa cambia da oggi" },
      campo("s02-regola", "Una regola che ti dai da oggi, scritta per te fra tre mesi."), campo("s02-dubbio", "Che cosa non ti è ancora chiaro?"),
      h("p", { class: "nota" }, "Le ritrovi nello specchietto. Il dubbio serve a preparare i moduli successivi.")));

  const specchietto = () => {
    const tue = h("div"), CAMPI = [["La tua regola", "s02-regola"], ["Dai casi nel cassetto", "s02-cassetto-osservato"], ["Come usi un giudice", "s02-giudice-rimedio"], ["Che cosa le fai fare", "s02-piano-cosa"], ["L'errore che costa di più", "s02-piano-errore"], ["I casi difficili", "s02-piano-casi"], ["Casi per correggere e nel cassetto", "s02-piano-cassetto"], ["Quando rinunci", "s02-piano-stop"], ["Il dubbio aperto", "s02-dubbio"]];
    const PREV = [["Nove funghi su dieci: quanti su cento?", "s02-prev-funghi", "Un numero solo non si può dire: da 60 a 98 sono tutti compatibili."], ["Quante volte un'app da 7 arriva a 9 o 10?", "s02-prev-fortuna", "Circa 15 su 100."], ["Test positivo: quante probabilità di essere malato?", "s02-prev-test", "Circa 9 su 100."]];
    const mostra = () => {
      const p = PREV.filter(([, k]) => deposito.leggi(k) !== ""), r = CAMPI.filter(([, k]) => deposito.leggi(k).trim());
      tue.replaceChildren(...(p.length || r.length ? [p.length > 0 && h("div", { class: "richiesta" }, h("h3", null, "Le tue previsioni"), h("ul", null, p.map(([t, k, v]) => h("li", null, t, h("br"), h("b", null, "Avevi detto " + deposito.leggi(k) + ". "), v)))), ...r.map(([t, k]) => h("div", { class: "richiesta" }, h("h3", null, t), h("p", { class: "testo" }, deposito.leggi(k))))].filter(Boolean) : [h("p", { class: "piccolo" }, "Si riempie da solo mentre fai le tre sedute.")]));
    };
    [...CAMPI, ...PREV].forEach(x => deposito.ascolta(x[1], mostra)); mostra();
    const v = (t, x, es) => h("li", null, h("b", null, t), h("span", null, x), h("span", { class: "esempio" }, es));
    const voce = (t, x) => h("li", null, h("b", null, t), ": ", x);
    return h("div", null,
      h("section", { class: "tappa" }, h("div", { class: "capo" }, h("span", null, "Infografica")), h("h2", null, "La strada di una prova che vale"),
        h("ol", { class: "viaggio" },
          v("Decidi che cosa è giusto", "Scrivi il criterio, e quale errore costa di più.", "Meglio buttare un fungo buono che mangiarne uno velenoso"),
          v("Raccogli i casi", "Simili a quelli veri, con quelli ambigui e quelli rari.", "Funghi di stagioni, boschi e foto diverse"),
          v("Dividili subito", "Un gruppo per correggere, uno nel cassetto.", "60 da usare, 40 chiusi"),
          v("Correggi sul primo gruppo", "Quante volte vuoi. Il punteggio qui serve solo a te.", "7, poi 9, poi 10 su 10: non è ancora una prova"),
          v("Apri il cassetto una volta", "È il risultato che conta. Se poi correggi, servono casi nuovi.", "34 su 40"),
          v("Leggi gli errori uno per uno", "Quanti sono, di che tipo, e se hanno qualcosa in comune.", "4 dei 6 sbagliati sono foto al buio"),
          v("Controlla mentre lo usi", "Un campione ogni tanto, scarti compresi. Dopo ogni modifica, rifai i casi che riuscivano.", "La stagione cambia, i funghi anche"))),
      h("section", { class: "tappa" }, h("h2", null, "Quattro domande davanti a un bel risultato"), h("ol", null, h("li", null, "Quanti casi erano?"), h("li", null, "Erano mai stati usati per correggere o per scegliere?"), h("li", null, "Somigliano a quelli che arriveranno?"), h("li", null, "Quali errori ci sono dentro, e quale mi costa di più?"))),
      h("section", { class: "tappa" }, h("h2", null, "Quanto dice un punteggio"), P("La banda mostra la capacità vera compatibile con quello che hai visto."),
        h("div", { class: "barre" }, [[9, 10], [27, 30], [90, 100], [10, 10], [30, 30], [100, 100]].map(([g, n]) => fascia(g + " su " + n, g, n))), h("h3", null, "Calcola il tuo"), calcolatrice("s02-calcolo-specchietto")),
      h("section", { class: "tappa" }, h("h2", null, "Le parole tecniche"), h("ul", null,
        voce("Sovradattamento (overfitting)", "la soluzione si modella sui casi già visti e va peggio su quelli nuovi."), voce("Insieme di prova (test set, held-out)", "i casi tenuti nel cassetto."), voce("Contaminazione", "il modello ha già visto le domande del test durante l'addestramento."),
        voce("Falso positivo e falso negativo", "falso allarme e caso mancato."), voce("Recall o sensibilità", "dei casi veri, quanti ne trova."), voce("Precisione (precision)", "degli allarmi, quanti sono veri."), voce("Tasso di base", "quanto è frequente la cosa cercata."),
        voce("Intervallo di confidenza", "i valori veri compatibili con il risultato visto."), voce("Regressione", "una cosa che riusciva e dopo una modifica non riesce più. Il ritorno verso la media è un'altra cosa."), voce("LLM come giudice (LLM-as-a-judge)", "un modello che dà il voto alle risposte di un altro."))),
      h("section", { class: "tappa" }, h("h2", null, "Le tue conclusioni"), tue),
      h("section", { class: "tappa" }, h("h2", null, "A scadenza: dicembre 2026"), h("ul", null,
        h("li", null, "Claude Haiku 5.5 come giudice, due consigli equivalenti: il primo letto vince 82 volte su 100. Prova nostra del 25 dicembre 2026."),
        h("li", null, "Gli studi di giugno 2026 sui giudici IA non concordano su quale difetto pesi di più, fra ordine e impaginazione."),
        h("li", null, "I programmi che dovrebbero riconoscere un testo scritto da una IA segnalano per sbaglio dallo 0% al 100% dei testi umani, secondo il programma. Prova su 13 programmi.", fonte("Park e altri, 2026", "https://arxiv.org/html/2608.26710")),
        h("li", null, "L'allarme sulla sepsi ha una seconda versione, controllata nel 2026. Non abbiamo letto l'articolo: il caso raccontato qui riguarda la prima."))));
  };

  const S = {
    id: "s02", numero: "2, prima versione", titolo: "Questa prova vale?", domanda: "Ha funzionato nove volte su dieci. Che cosa sai davvero?",
    intro: { capire: "Prima seduta, circa un'ora e un quarto. Conviene dividerla: ogni parte sta in piedi da sola, e ritrovi tutto dove lo hai lasciato.", provare: "Seconda seduta, poco meno di un'ora.", verificare: "Terza seduta, tre quarti d'ora. Falla un altro giorno: misura che cosa ti è rimasto.", specchietto: "Da ritrovare quando hai davanti un risultato e devi decidere se fidarti." },
    tappe: { capire: ["s02-podcast", "s02-dieci", "s02-venti", "s02-storie", "s02-errori", "s02-lettura", "s02-fonti"], provare: ["s02-cassetto", "s02-giudice", "s02-piano"], verificare: ["s02-carte", "s02-esame", "s02-conclusione"] },
    costruisci: { capire, provare, verificare, specchietto },
    carte: [
      { d: "Nove su dieci. Quanto può valere davvero lo strumento?", r: "Fra il 60% e il 98%. Con 90 su 100 la banda si stringe: fra l'83% e il 94%." },
      { d: "Perché i casi usati per correggere non possono fare da prova?", r: "La soluzione è stata modellata su di loro. Dicono che il difetto visto è sparito, non come andrà con casi nuovi." },
      { d: "Hai aperto il cassetto, il risultato non ti piace e correggi. Che cosa è successo a quei casi?", r: "Sono spesi: li hai usati per correggere. Per un nuovo giudizio servono casi mai visti." },
      { d: "Provi venti versioni e tieni la migliore. Perché alla prova dopo fa peggio?", r: "Hai scelto anche la più fortunata, e la fortuna non si ripete. È il ritorno verso la media." },
      { d: "Che cos'è una scorciatoia?", r: "Un indizio che nella prova accompagna la risposta giusta senza esserne la causa. L'ospedale al posto della polmonite." },
      { d: "Che differenza c'è fra recall e precisione?", r: "Recall: dei casi veri, quanti ne trova. Precisione: degli allarmi, quanti sono veri." },
      { d: "Perché, cercando una cosa rara, molti allarmi sono falsi?", r: "I casi sani sono tantissimi, e anche una piccola quota di errori su di loro supera i pochi casi veri." },
      { d: "Dieci casi, zero errori. Quanto può sbagliare ancora?", r: "Fino a circa il 30% delle volte: 3 diviso il numero di casi." },
      { d: "Come controlli un'IA che fa da giudice?", r: "La confronti con giudizi tuoi dati prima, contando errori scoperti e risposte buone bocciate. Poi scambi l'ordine e guardi se il verdetto si ribalta." }
    ],
    esame: {
      domande: [
        { d: "Un'amica ha provato un'app che identifica le piante su dieci foto del suo giardino. Dieci su dieci. «È perfetta», dice. Che cosa le rispondi?", r: "Due cose. Dieci casi senza errori sono compatibili con uno strumento che sbaglia fino a circa il 30% delle volte. E le foto vengono tutte dallo stesso giardino: stesse piante, stessa luce, stesso telefono. Non dicono come andrà in un bosco o con il telefono di un altro. Servono più foto, e di posti diversi." },
        { d: "Un insegnante corregge un'istruzione finché la IA valuta come lui tutti e trenta i temi della sua classe. Può usarla per la classe dell'anno prossimo?", r: "Non lo sa ancora. I trenta temi li ha usati per correggere, quindi dicono solo che l'istruzione si è adattata a loro. Gli serve un gruppo di temi mai usati, valutati da lui prima di vedere i voti della IA. E la classe nuova può essere diversa: altri argomenti, altro modo di scrivere. Se la tua risposta era «servono più temi», manca il punto: devono essere nuovi." },
        { d: "Un sistema controlla i bagagli di un aeroporto. Un bagaglio su diecimila contiene un oggetto vietato. Chi lo ha costruito dice: «accuratezza 99,9%». Che cosa gli chiedi?", r: "Un sistema che non segnala mai niente avrebbe il 99,99%, quindi quel numero non dice nulla. Le domande sono: degli oggetti vietati, quanti ne trova? Quando suona, quante volte ha ragione? Con una cosa così rara quasi tutti gli allarmi saranno falsi, e va deciso chi li controlla. Poi: chi ha fatto la prova, e su quali bagagli?" },
        { d: "Un'azienda prova quaranta varianti di un annuncio, ciascuna su pochi clienti, e adotta la migliore: ha venduto il doppio della media. Il mese dopo vende come le altre. Che cosa è successo?", r: "Fra quaranta varianti provate su pochi clienti, una spicca anche solo per fortuna. Scegliendo la prima in classifica si sceglie anche la più fortunata, e alla prova dopo il risultato torna verso la media. Prima di adottarla andava riprovata su clienti nuovi. Non si può escludere che sia cambiato altro, come il periodo dell'anno: con questi dati non lo sai." },
        { d: "Fai scegliere a una IA il più bello fra cento coppie di racconti, e i suoi verdetti coincidono con quelli di un'altra IA nove volte su dieci. Ti basta?", r: "No. L'accordo dice che sono d'accordo, non che hanno ragione: due modelli possono avere gli stessi difetti, per esempio preferire il testo letto per primo o il più lungo. Serve il confronto con giudizi di persone, dati prima e senza vedere i verdetti, e lo scambio dell'ordine in ogni coppia. E va chiarito che cosa vuol dire «più bello»: se due persone non concordano fra loro, non c'è una risposta giusta con cui misurare la IA." }
      ],
      casi: [
        { d: "Un allenatore usa un programma che, dai dati degli allenamenti, prevede chi si infortunerà. La stagione scorsa ha segnalato 12 giocatori, e 9 si sono infortunati. Quest'anno vuole usarlo per decidere chi lasciare a riposo. Che cosa puoi concludere, che cosa no, e quale informazione manca?", r: "Quando ha segnalato, ha avuto ragione 9 volte su 12: è la precisione, e con 12 casi può valere fra circa il 47% e il 91%. Non sai quanti altri si sono infortunati senza segnalazione, quindi non conosci il recall. Non sai quanti si infortunano di solito: se succede a tre quarti della squadra, segnalare a caso darebbe lo stesso risultato. Manca anche se la stagione scorsa è servita per costruire il programma: in quel caso non è una prova. E da quest'anno chi viene segnalato riposa: se non si infortuna, non saprai se il programma aveva sbagliato o se il riposo ha funzionato." },
        { d: "Un'app traduce ricette dal giapponese. La casa che la produce scrive: «Su 500 ricette, i nostri esperti hanno preferito la versione 4 alla versione 3 nell'81% dei casi». Un ristorante vuole usarla per i cartellini degli allergeni. Che cosa rispondi?", r: "Il confronto dice che la versione 4 piace più della 3, su un numero di casi buono. Non dice che la 4 è giusta: può essere scritta meglio e sbagliare gli ingredienti. Per gli allergeni conta un errore solo, l'ingrediente mancato, e quello non è stato misurato. Mancano: se gli esperti sapevano quale versione leggevano, chi li paga, e che ricette erano. Prima di usarla serve una prova sugli allergeni, con ricette mai viste e un controllo di una persona, perché qui un caso mancato può mandare qualcuno in ospedale." }
      ]
    },
    async prepara() { const json = async u => { const r = await fetch(u); if (!r.ok) throw new Error(u); return r.json(); }; [D.puntata, D.frasi] = await Promise.all([json("dati/puntata-02.json"), json("dati/fatto-opinione.json")]); }
  };
  SETTIMANE.push(S);
}

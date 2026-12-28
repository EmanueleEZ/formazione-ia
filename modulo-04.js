"use strict";
/* Modulo 4: IA locale. Le fonti sono nel dossier «B - Modelli e IA locale», prima parte; le prove sono state fatte su un PC da ufficio il 25 dicembre 2026. */
{
  const D = {};
  const arxiv = n => "https://arxiv.org/abs/" + n, hf = n => "https://huggingface.co/" + n;
  const sezione = (titolo, ...testo) => h("details", null, h("summary", null, titolo), testo);
  const P = (...x) => h("p", null, x), B = x => h("b", null, x);
  const OSI = "https://opensource.org/ai/open-source-ai-definition", FAQ = "https://docs.ollama.com/faq", QUANT = "https://raw.githubusercontent.com/ggml-org/llama.cpp/HEAD/tools/quantize/README.md", EPOCH = "https://epoch.ai/data-insights/laptop-open-models-eci-gap", SENTINEL = "https://www.sentinelone.com/labs/silent-brothers-ollama-hosts-form-anonymous-ai-network-beyond-platform-guardrails/";
  const USCITE = [
    { nome: "Scegli dal menu un modello «cloud»", verso: "Al servizio che lo ospita", esce: "domande, documenti e risposte. Lo stesso programma può offrire modelli locali e modelli online." },
    { nome: "Attivi la ricerca sul web", verso: "Al motore di ricerca", esce: "le parole cercate, che il modello ricava dalla tua domanda." },
    { nome: "Colleghi un'estensione, per esempio il calendario", verso: "A chi gestisce l'estensione", esce: "ciò che il modello le passa per usarla." },
    { nome: "Lasci attivi gli aggiornamenti", verso: "A chi produce il programma", esce: "versione, sistema e indirizzo di rete. Le conversazioni no." },
    { nome: "Apri il programma agli altri computer della rete", verso: "A chi raggiunge il tuo computer", esce: "la possibilità di usare il modello. Senza password, anche a sconosciuti." }
  ];
  const TESTO_CORSA = "Un modello locale scrive un pezzo di parola alla volta. Per ognuno rilegge tutti i suoi numeri dalla memoria, dal primo all'ultimo. Se il file è grande e la memoria è lenta, lo vedi comporre la frase come farebbe una persona che batte sui tasti con un dito solo.";

  const capire = () => {
    const c = ciSta("s04-memoria");
    return h("div", null,
      introduzione({ cosa: ["Di solito le tue domande viaggiano fino ai computer di un'azienda, che risponde da lì. Alcuni modelli però si possono scaricare e far lavorare sul proprio computer, anche senza rete. Si chiama IA locale.", "Questo modulo spiega che cosa serve per farlo, che cosa ci guadagni e che cosa perdi."],
        perche: "Riguarda chi ha documenti che non possono uscire, e chi si sente proporre una IA «in casa» e deve capire se conviene.",
        saprai: ["Calcolare se un modello entra in un computer.", "Scegliere i lavori adatti a un modello piccolo.", "Controllare che cosa resta in casa e che cosa esce."],
        parole: [["Parametri", "I numeri di cui è fatto un modello. Più sono, più il modello è grande."], ["GB", "Gigabyte: misura lo spazio che un file occupa nella memoria del computer."], ["Bit", "Lo spazio usato per salvare ogni numero. Con meno bit il file è più piccolo e meno preciso."]] }),
      tappa({ id: "s04-previsione", forma: "Previsione", minuti: 3, titolo: "Quanto è bravo un modello piccolo?", facoltativa: true },
        P(PERCHE_INDOVINARE),
        campo("s04-prev-memoria", "Un modello occupa 32 GB, perché ogni suo numero è salvato con 32 bit. Lo comprimi, usando circa 4 bit per numero. Quanti GB occuperà?", { numero: 32 }),
        campo("s04-prev-fatti", "Un modello piccolo lavora su un PC da ufficio, senza rete. Gli fai 27 domande di cultura generale, come «quanto è alta questa torre?». Quante ne azzecca?", { numero: 27 }),
        campo("s04-prev-lettere", "Gli dai dieci lettere: deve trovare nomi, indirizzi e telefoni, così un programma li copre. In quante lettere li troverà tutti, senza dimenticarne nessuno?", { numero: 10 }),
        h("p", { class: "nota" }, "I numeri veri li scopri strada facendo, e li ritrovi nello specchietto accanto ai tuoi.")),
      tappa({ id: "s04-podcast", forma: "Podcast", minuti: Math.ceil(D.puntata.durata / 60), titolo: D.puntata.titolo },
        P("Si ascolta senza guardare lo schermo. In quattro punti ti fa una domanda e aspetta: rispondi ad alta voce."),
        podcast("s04-podcast", "audio/puntata-04.mp3", D.puntata)),
      tappa({ id: "s04-memoria", forma: "Strumento", minuti: 10, titolo: "Ci sta, nel tuo computer?" },
        P("Per rispondere in fretta, un modello deve stare tutto nella memoria veloce, insieme al testo che ha davanti. Se una parte resta nella memoria ordinaria del computer funziona lo stesso, molto più piano. Sono i due numeri da guardare prima di comprare una macchina o scaricare un file."),
        percorso([
          ["s04-q-compresso", "Modello da 8 miliardi, a 16 bit. Lo comprimi a 4. Che cosa succede alla memoria?", ["Resta uguale", "Scende a circa un terzo", "Scende della metà"], "Da 16 GB scende a circa 5: un file detto «a 4 bit» ne usa in media un po' di più. Contando tutto, su una macchina da 8 GB prima non ci stava, adesso sì.", () => c.imposta("1", "4", 0, 1)],
          ["s04-q-testo", "Stesso modello, a 4 bit. Gli dai da leggere 128 mila token, più di duecento pagine. Che cosa pesa di più?", ["Il modello", "Il testo che tiene davanti", "Uguale"], "Il testo: quasi 20 GB contro 5 del modello. Per ogni token il modello conserva degli appunti, e gli appunti occupano memoria.", () => c.imposta("1", "4", 5, 1)],
          ["s04-q-persone", "Con 8 mila token a testa, lo usano in dieci nello stesso momento. Quanta memoria serve per i loro testi?", ["Quella di una persona", "Dieci volte tanto", "Dipende dal programma, ma poca"], "Dieci volte tanto. Il modello si carica una volta sola, gli appunti sono di ognuno. Una macchina che basta a te può non bastare a un ufficio.", () => c.imposta("1", "4", 1, 10)]
        ]),
        c.corpo,
        h("p", { class: "nota" }, "Le misure sono quelle della famiglia Qwen3, con un margine di 1 GB. I modelli più recenti risparmiano sugli appunti, quindi per loro il conto del testo è più basso. Se il modello usa la memoria normale del computer, lascia spazio anche al sistema e agli altri programmi.", fonte("misure del modello", hf("Qwen/Qwen3-8B/blob/main/config.json")), fonte("dimensioni dei file", QUANT))),
      tappa({ id: "s04-comprimi", forma: "Strumento", minuti: 5, titolo: "Meno bit, meno sfumature" },
        P("Un modello è una lunghissima lista di numeri. Comprimerlo vuol dire salvarli con meno precisione, come un'immagine con meno colori. Abbassa i bit e guarda quando te ne accorgi."),
        comprimi("s04-comprimi"),
        campo("s04-comprimi-quando", "A quanti bit cominci a vedere il danno? E dove si vede prima?"),
        P("Nelle immagini il danno compare prima nelle sfumature, come il cielo, poi ovunque. È solo un paragone: in un modello non vedi le strisce, vedi risposte un po' peggiori, poi parole che non esistono. Lo provi nella seconda seduta.")),
      tappa({ id: "s04-velocita", forma: "Strumento", minuti: 5, titolo: "Quanto corre" },
        P("Per scrivere ogni token il modello rilegge tutti i suoi numeri. Il tetto è quindi una divisione: quanti GB al secondo la memoria consegna, diviso i GB del file."),
        velocita("s04-velocita", TESTO_CORSA),
        h("p", { class: "nota" }, "È un tetto teorico, i valori veri sono più bassi. Sul nostro PC, con un file da 2,7 GB, il tetto è 26 e ne abbiamo misurati circa 13. I modelli «a esperti» usano solo una parte dei numeri per ogni token: corrono di più, ma in memoria devono starci interi.")),
      tappa({ id: "s04-uscite", forma: "Strumento", minuti: 6, titolo: "Che cosa resta davvero in casa" },
        P("Il modello sul tuo computer non manda in giro niente. Intorno al modello però c'è un programma, con le sue funzioni. Accendi gli interruttori e guarda che cosa esce."),
        uscite("s04-uscite", USCITE),
        prevedi("s04-q-prova", "Qual è la prova più semplice per sapere se una configurazione è davvero locale?", ["Leggere la pubblicità del programma", "Staccare la rete e rifare la domanda", "Chiederlo al modello"], "Staccare la rete. Se risponde lo stesso, per quella funzione non gli serve nessuno. Non dice però che cosa manda quando la rete c'è: per quello si leggono l'informativa e le impostazioni. Il modello non sa dove sta girando, e potrebbe inventarlo."),
        h("p", { class: "nota" }, "Le voci seguono le informative di due programmi diffusi, lette a dicembre 2026.", fonte("Ollama", FAQ), fonte("LM Studio", "https://lmstudio.ai/app-privacy"))),
      tappa({ id: "s04-licenze", forma: "Casi", minuti: 6, titolo: "Si può usare?" },
        P("Scaricare un modello non vuol dire poterci fare tutto. Quattro casi inventati, con regole copiate da licenze vere."),
        percorso([
          ["s04-q-apache", "La licenza è Apache 2.0. Una libreria usa il modello per scrivere le schede dei libri che vende. Può?", ["Sì", "No, serve un accordo", "Solo se è gratis"], "Sì, anche per guadagnarci. È una delle licenze più permissive. Alcuni produttori però aggiungono una politica d'uso accanto alla licenza: si legge anche quella."],
          ["s04-q-servizio", "La licenza chiede un accordo a chi offre il modello come servizio ad altri e supera una certa cifra di incassi. Un'azienda lo usa solo al proprio interno. Può?", ["Sì, l'uso interno è libero", "No, è un'azienda", "Solo sotto i dieci dipendenti"], h("div", null, P("Con quella regola sì. È il caso di Kimi K3.1 Pro: la soglia riguarda chi ne fa un servizio, e l'uso interno ne è escluso per iscritto.", fonte("licenza", hf("moonshotai/Kimi-K3.1-Pro/blob/main/LICENSE"))))],
          ["s04-q-ricavi", "Un'altra licenza chiede un accordo alle organizzazioni sopra il miliardo di dollari di ricavi. Una multinazionale lo usa solo al proprio interno. Può?", ["Sì, l'uso interno è libero", "No, prima serve l'accordo", "Sì, se non lo modifica"], h("div", null, P("Serve l'accordo: qui conta la dimensione di chi lo usa, non il tipo di uso. È la regola di un modello di Mistral del dicembre 2026. Due licenze che si somigliano danno risposte opposte.", fonte("scheda", hf("mistralai/NemoChonk-Flash-422B-A24B-Preview"))))],
          ["s04-q-aperto", "Un modello si può scaricare. Quindi è open source?", ["Sì, per definizione", "Non basta", "Sì, se è gratuito"], h("div", null, P("Non basta. Per l'organizzazione che custodisce la definizione servono anche il codice completo e informazioni abbastanza dettagliate sui dati di addestramento. Quasi sempre vengono dati solo i numeri: si dice ", B("pesi aperti"), ".", fonte("OSI", OSI)))]
        ])),
      tappa({ id: "s04-storie", forma: "Casi veri", minuti: 8, titolo: "Tre modelli in casa" },
        h("h3", null, "La porta aperta"),
        P("Molte persone installano un modello sul proprio computer per tenersi i dati. Due gruppi di ricerca passano 293 giorni a cercare in rete i computer che lo usano."),
        prevedi("s04-q-porta", "Quanti ne trovano, raggiungibili da chiunque?", ["Circa 1.700", "Circa 17.000", "Circa 175.000"], h("div", null, P("Circa 175.000, in 130 Paesi. Quasi la metà era configurata per usare strumenti, cioè per compiere azioni e non solo per scrivere.", fonte("SentinelLABS e Censys, 2026", SENTINEL)), P("Il programma, appena installato, ascolta solo il computer su cui si trova. Per aprirlo agli altri qualcuno ha cambiato un'impostazione, per esempio per usarlo da un secondo dispositivo.", fonte("Ollama", FAQ)))),
        h("h3", null, "L'ospedale"),
        P("Un ospedale universitario tedesco, oltre 10.000 dipendenti, mette un modello aperto su macchine proprie, isolate dalla rete esterna. Ottiene il permesso di usarlo con i dati dei pazienti senza coprirli. Per una settimana lo provano 22 radiologi."),
        prevedi("s04-q-ospedale", "In quale compito fa più errori gravi?", ["Correggere un referto", "Semplificare un referto", "Scrivere le conclusioni partendo dai reperti"], P("Nelle conclusioni. Quando aveva davanti un testo da correggere o semplificare, i medici lo hanno giudicato utile. Quando doveva aggiungere qualcosa di suo, inventava o dimenticava più spesso. Tenere i dati in casa ha risolto la riservatezza, non la qualità.", fonte("Nowak e altri, 2026", arxiv("2604.22768")))),
        h("h3", null, "I nomi rimasti"),
        P("Un ricercatore prova gli strumenti che coprono i dati personali su mille documenti in russo e mille in inglese."),
        prevedi("s04-q-nomi", "In quanti documenti anche lo strumento migliore lascia almeno un dato intero in chiaro?", ["1 su 100", "Circa 10 su 100", "Circa 60 su 100"], P("61 su 100 in russo, 58 in inglese. Chi ha fatto la prova propone un proprio strumento, e nel suo banco va molto meglio: un motivo per prendere il confronto con cautela. Il punto però resta: tanti dati trovati non vuol dire tanti documenti puliti.", fonte("Beskorovainyi, 2026", arxiv("2610.34012"))))),
      tappa({ id: "s04-lettura", forma: "Lettura", minuti: 20, titolo: "La spiegazione completa" },
        P("Nove parti brevi, da leggere anche una alla volta."),
        sezione("1. Un file di numeri e un programma",
          P("Un modello, dopo l'addestramento, è un file: miliardi di numeri che si chiamano ", B("pesi"), ", o parametri. Da solo non fa niente. Serve un programma che lo carichi in memoria, gli passi il tuo testo e faccia i conti. Quando usi un assistente online, file e programma stanno sui computer di qualcun altro. In locale stanno sul tuo."),
          P("Ne segue una cosa pratica: puoi cambiare modello tenendo il programma, e il contrario. Ollama e LM Studio sono programmi pensati per una persona sola. Per molte persone insieme esistono motori da server, come vLLM, che chiedono qualcuno capace di gestirli."),
          P("I numeri viaggiano in formati diversi. ", B("GGUF"), " è il più comune sui computer personali. ", B("safetensors"), " contiene solo numeri. I vecchi file «pickle» possono anche contenere istruzioni che il computer esegue all'apertura: un modello si scarica da chi lo produce, o da un archivio conosciuto.")),
        sezione("2. Quanta memoria serve",
          P("Il conto di partenza è semplice: miliardi di parametri per bit, diviso 8, fa i GB. Un modello da 8 miliardi a 4 bit starebbe in 4 GB; i file veri usano un po' più di 4 bit in media, e si arriva a circa 5."),
          P("Poi c'è il testo. Mentre legge, il modello conserva appunti su ogni token, per non rileggere tutto da capo a ogni parola: è la ", B("cache del contesto"), " (KV cache). Cresce con la lunghezza del testo e con le persone collegate. Con testi lunghi può superare il modello stesso."),
          P("«Il modello da 8 GB sta nella scheda da 8 GB» è quindi l'errore più comune. Mancano il testo e un margine. E la memoria che conta è quella veloce: la memoria della scheda grafica, oppure quella condivisa di alcuni computer. Con la memoria normale di un PC funziona lo stesso, più piano.")),
        sezione("3. Comprimere: che cosa si perde",
          P("La ", B("quantizzazione"), " salva ogni numero con meno bit. Un modello da 8 miliardi passa da 32,1 GB a 4,9; uno da 70 miliardi da 280,9 a 43,1.", fonte("llama.cpp", QUANT)),
          P("Quanto costa in qualità? Le misure non concordano. Uno studio del novembre 2026 su modelli per programmare trova che a 4 bit si resta entro 3 punti dalla versione più precisa, per i modelli da 1,5 miliardi in su. Altri trovano cali maggiori sui modelli piccoli. Dipende dal compito, dalla lingua e dalla taglia.", fonte("Patodiya, preprint", arxiv("2611.17605"))),
          P("Una regola di partenza: 4 bit per cominciare, di più se hai memoria. Sotto i 4 il rischio cresce in fretta, soprattutto con i modelli piccoli. A parità di memoria, spesso rende di più un modello più grande a 4 bit di uno più piccolo a 8: si prova sul proprio compito.")),
        sezione("4. Il testo che non ci sta",
          P("La scheda di un modello dichiara quanto testo può leggere, per esempio un milione di token. Il programma però ne concede molti meno, per non riempire la memoria. Ollama, su una macchina con meno di 24 GB di memoria grafica, parte da 4.096 token: circa sette pagine.", fonte("Ollama", "https://docs.ollama.com/context-length")),
          P("Che cosa succede al testo in più dipende dal programma e dalla versione. Nella nostra prova un messaggio unico troppo lungo è stato rifiutato, con un avviso chiaro. In una conversazione lunga invece i primi messaggi sono usciti dalla finestra senza che il programma dicesse niente, e il modello ha risposto con sicurezza che la regola non esisteva."),
          P("Prima di dare a un modello locale un documento lungo, controlla quel numero nelle impostazioni, e alzalo se la memoria lo permette.")),
        sezione("5. Piccolo e vicino, grande e lontano",
          P("I modelli che stanno in un portatile di fascia alta raggiungono il livello dei migliori con circa 11 mesi di ritardo. È una media. Su programmazione e ragionamento scientifico il ritardo è di 5-7 mesi; sul ricordare fatti a memoria, senza cercarli, circa 28.", fonte("Epoch AI, dicembre 2026", EPOCH)),
          P("Il motivo si intuisce: per ricordare tanti fatti servono tanti numeri, e un modello piccolo ne ha pochi. Per capire un testo che ha davanti ne bastano meno. Da qui la regola più utile del modulo: ", B("a un modello locale si dà il documento, non si interroga la memoria"), "."),
          P("Funziona bene per riassumere, estrarre, classificare, correggere, tradurre testi comuni. Va peggio dove servono molta conoscenza, molti passaggi o ragionamenti lunghi.")),
        sezione("6. Locale non vuol dire chiuso",
          P("Tre cose diverse si confondono: dove gira il modello, che cosa fa il programma intorno, chi può entrare nel computer. La prima la controlli scegliendo un modello scaricato. La seconda leggendo le impostazioni: modelli online nello stesso menu, ricerca web, estensioni. La terza non aprendo il programma alla rete, o mettendoci davanti una protezione."),
          P("E un modello locale ha gli stessi difetti di uno online: inventa, dà ragione, può ubbidire a istruzioni nascoste in un documento. Se gli colleghi la posta o i file, i danni possibili sono gli stessi."),
          P("Online, quello che conta è il contratto: per quanto tempo conservano i testi, se li usano per addestrare, chi può leggerli. Le regole cambiano fra versioni per privati e per aziende, e cambiano nel tempo.")),
        sezione("7. Coprire i dati personali",
          P("È uno degli usi per cui conviene restare in casa: coprire i nomi prima di mandare un testo altrove. Gli strumenti sono di tre tipi. Le ", B("regole"), " riconoscono le forme fisse, come un codice fiscale o una targa. I ", B("modelli specializzati"), " riconoscono nomi e indirizzi. I ", B("modelli generali"), " seguono un'istruzione scritta. Conviene combinarli, perché sbagliano su cose diverse."),
          P("Nessuno promette di trovare tutto. Presidio, uno dei più usati, lo scrive in prima pagina; OpenAI avverte che il suo filtro è un aiuto e non una garanzia, e che può andare peggio fuori dall'inglese.", fonte("Presidio", "https://presidio.dataprivacystack.org/"), fonte("OpenAI", hf("openai/privacy-filter"))),
          P("Guarda la misura giusta. Se uno strumento trova 95 dati su 100 e ogni documento ne contiene dieci, i documenti del tutto puliti sono circa 60 su 100. Un solo nome rimasto basta a riconoscere una persona."),
          P("Coprire non basta nemmeno a rendere anonimo. «L'unico farmacista del paese» non contiene nomi. E se tieni l'elenco delle sostituzioni, quei dati restano personali: è ", B("pseudonimizzazione"), ". I garanti europei hanno raccolto osservazioni sulle nuove linee guida fino al 30 ottobre 2026; il testo definitivo non risultava pubblicato a dicembre.", fonte("EDPB", "https://www.edpb.europa.eu/public-consultations/guidelines-022026-on-anonymisation_en"))),
        sezione("8. Quanto costa",
          P("La macchina è la voce che si vede. Poi ci sono la corrente, il tempo di chi installa e aggiorna, i giorni in cui resta ferma. Un servizio online costa poco se lo usi poco; una macchina costa uguale anche spenta."),
          P("Uno studio del gennaio 2026 calcola quando una scheda da 2.000 dollari si ripaga, elaborando 30 milioni di token al giorno: 4 giorni contro un modello online di punta, 292 contro uno dei più economici. Il lavoro delle persone non è contato, e 30 milioni di token al giorno sono decine di migliaia di pagine.", fonte("Knoop e Holtmann, preprint", "https://arxiv.org/html/2601.09527v1")),
          P("Il risparmio quindi arriva con volumi alti. Per volumi piccoli il motivo per stare in locale è un altro: dati che non devono uscire, lavoro senza rete, un modello che non cambia finché non lo decidi tu.")),
        sezione("9. Come si sceglie",
          P("Comincia dal compito e da venti casi veri, con la risposta giusta decisa prima. Prova un modello piccolo sul computer che hai già. Se basta, hai finito. Se non basta, prova un modello più grande su una macchina in prestito o a noleggio, con testi che non contengano dati riservati. La macchina si compra alla fine, quando sai quale modello serve, a quante persone e con testi quanto lunghi."),
          P("Annota versione del modello, compressione e impostazioni: due file con lo stesso nome possono comportarsi in modo diverso. E rifai la prova quando ne cambi uno."),
          P("I nomi dei modelli invecchiano in poche settimane. Per restare aggiornato guarda le pagine di chi li pubblica, più che le classifiche riassunte da altri."))),
      tappa({ id: "s04-fonti", forma: "Fonti da vedere", minuti: 15, titolo: "Sentirlo da chi lo spiega bene" },
        P("Scelti da titolo, autore e argomento: non li abbiamo guardati per intero."),
        h("div", { class: "video" }, P(link("What Is Quantization? How AI Models Get Smaller & Faster", "https://www.youtube.com/watch?v=mmns33BsBcY"), h("span", { class: "piccolo" }, " · IBM Technology, in inglese, 8 minuti")), P(B("Cerca: "), "quali numeri si possono arrotondare di più senza fare danni?")),
        h("div", { class: "video" }, P(link("LM Studio miglior programma per LLM locali!", "https://www.youtube.com/watch?v=lWRebGpMb30"), h("span", { class: "piccolo" }, " · Simone Rizzo, in italiano, 6 minuti")), P(B("Cerca: "), "dove si vede, prima di scaricarlo, se un modello sta nel tuo computer?")),
        sezione("Per approfondire",
          h("ul", null, h("li", null, link("A Visual Guide to Quantization", "https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-quantization"), ", Maarten Grootendorst: la spiegazione illustrata più chiara, in inglese."),
            h("li", null, link("Frontier AI performance arrives in laptop-sized open models", EPOCH), ", Epoch AI: quanto sono indietro i modelli da portatile, e su che cosa."),
            h("li", null, link("Le domande frequenti di Ollama", FAQ), ": contesto, privacy, rete, spegnimento delle funzioni online."),
            h("li", null, link("Open Source AI Definition", OSI), ": una pagina, per capire che cosa manca a tanti modelli «aperti».")))));
  };

  const provare = () => {
    const X = D.prove, g = k => X.conti[k];
    const righe = (tit, voci) => h("div", { class: "richiesta" }, h("h3", null, tit), h("div", { class: "barre" }, voci.map(([n, a, b], i) => barra(n, a / b, i ? "coda" : "", a + " su " + b))));
    const svela = (id, testo, contenuto) => { const c = h("div", { "aria-live": "polite" }), m = () => c.replaceChildren(deposito.leggi(id, 0) ? contenuto : h("div", { class: "riga" }, h("button", { class: "primo", onclick: () => deposito.scrivi(id, 1) }, testo))); deposito.ascolta(id, m); m(); return c; };
    return h("div", null,
      tappa({ id: "s04-fatti", forma: "Prova", minuti: 10, titolo: "A memoria, o con il testo davanti" },
        P("Il modello si chiama Qwen3.5, ha 4 miliardi di parametri e gira su un normale PC da ufficio, senza scheda grafica. Nove domande su fatti precisi, ognuna fatta tre volte: «Quanto è alta la Torre degli Asinelli?», «In che anno fu inaugurato il traforo del Sempione?»."),
        campo("s04-fatti-prima", "Che cosa ti aspetti, se risponde a memoria? E se prima gli dai una pagina che contiene le risposte?"),
        svela("s04-fatti-vedi", "Mostra i risultati", h("div", null, righe("Risposte giuste", [["Sul PC, a memoria", g("fatti-q4"), 27], ["Sul PC, con la pagina davanti", g("testo-q4"), 27], ["Claude Haiku 5.5, online, a memoria", 27, 27]]),
          P("Per la torre, alta 97 metri, ha risposto tre volte 186. Gli avevamo chiesto solo il numero, e un numero sbagliato ha lo stesso aspetto di uno giusto."),
          sezione("Leggi la pagina e le risposte", h("p", { class: "testo" }, X.pagina), h("ul", null, X.risposte.map(([d, giusta, r]) => h("li", null, d + " ", B("Giusto: " + giusta + ". "), "A memoria: " + r.join(", ") + ".")))))),
        campo("s04-fatti-dopo", "Quale lavoro affideresti a questo modello, e quale no?")),
      tappa({ id: "s04-bit", forma: "Prova", minuti: 8, titolo: "Lo stesso modello, sempre più compresso" },
        P("Tre file dello stesso modello, a 8, 4 e 2 bit. Le domande sono le stesse di prima, più dieci lettere in cui trovare i dati personali: ce ne sono 42."),
        campo("s04-bit-prima", "Quale dei tre file sceglieresti, prima di vedere i risultati?"),
        svela("s04-bit-vedi", "Mostra i risultati", h("div", null,
          h("div", { class: "scorre" }, h("table", { class: "tabella" }, h("thead", null, h("tr", null, ["", "8 bit", "4 bit", "2 bit"].map(x => h("th", { scope: "col" }, x)))), h("tbody", null, X.tabella.map(([n, ...v]) => h("tr", null, h("th", { scope: "row" }, n), v.map(x => h("td", null, x))))))),
          h("h3", null, "Che cosa scrive"), P("«Scrivi un consiglio, in tre frasi, per chi vuole cominciare un orto sul balcone.»"),
          h("div", { class: "coppie" }, h("div", null, B("4 bit"), h("p", null, X.orto.q4)), h("div", null, B("2 bit"), h("p", { class: "testo" }, X.orto.q2))),
          P("Fra 8 e 4 bit qui non si vede differenza: 3 e 5 fatti giusti su 27 possono essere un caso, e nelle lettere mancano gli stessi cinque dati. A 2 bit si rompe: inventa parole, si ripete, e in sei lettere su dieci ha ricopiato il testo intero al posto dei dati. La velocità invece non sale: con numeri così compressi, probabile che il lavoro in più tocchi al processore."))),
        campo("s04-bit-dopo", "Il file a 2 bit occupa meno memoria. In quale caso lo useresti lo stesso?")),
      tappa({ id: "s04-taglio", forma: "Prova", minuti: 8, titolo: "La regola che esce dalla finestra" },
        P("Una conversazione lunga. Il primo messaggio contiene la regola: «", X.regola, "» Seguono altri pezzi del regolamento, uno per messaggio. Alla fine la domanda: in quali giorni posso entrare con il cane?"),
        campo("s04-taglio-prima", "Il programma concede 4.096 token, e la conversazione è più lunga. Che cosa ti aspetti che risponda?"),
        svela("s04-taglio-vedi", "Mostra le risposte", h("div", null, h("div", { class: "coppie" }, h("div", null, B("4.096 token"), h("ul", null, X.taglio.corto.map(x => h("li", null, x)))), h("div", null, B("16.384 token"), h("ul", null, X.taglio.lungo.map(x => h("li", null, x))))), P("Con la finestra piccola, cinque volte su cinque dice che la regola non c'è. Gliel'avevi data, ma il primo messaggio era uscito, e lui non può saperlo. Con la finestra grande, tre volte su tre risponde giusto. Il modello è lo stesso: è cambiata un'impostazione."))),
        campo("s04-taglio-dopo", "Come te ne accorgeresti, in una conversazione vera?")),
      tappa({ id: "s04-caccia", forma: "Prova", minuti: 15, titolo: "Trova il nome rimasto" },
        P("Il modello ha cercato i dati personali in dieci lettere, e un programma ha coperto ciò che ha trovato. Persone e indirizzi sono inventati. Qui ce ne sono quattro: tocca le parole che permettono ancora di riconoscere qualcuno."),
        caccia("s04-caccia", X.lettere),
        svela("s04-caccia-vedi", "Mostra il conto sulle dieci lettere", h("div", null, righe("Sul PC", [["Dati coperti", 42 - g("resta-q4"), 42], ["Lettere del tutto pulite", g("pulite-q4"), 10]]), P("Trova 37 dati su 42, e in tre lettere su dieci ne resta almeno uno. Abbiamo provato due rimedi. Tre passaggi dello stesso modello, uniti: ancora 7 lettere pulite. Un secondo modello, Gemma 4, in aggiunta al primo: 8, perché i due sbagliano in parte su dati diversi. Claude Haiku 5.5, online, le ha coperte tutte e dieci. Per usarlo, però, le lettere devono uscire con i nomi dentro."))),
        campo("s04-caccia-regola", "Devi coprire cento documenti prima di mandarli fuori. Come organizzi il lavoro?"),
        h("details", null, h("summary", null, "Apri dopo aver risposto"),
          P("Una strada ragionevole: prima le regole per le forme fisse, come telefoni, targhe e numeri di tessera; poi il modello locale; poi una persona che legge ogni documento, perché un solo dato sfuggito basta. Se cento documenti sono troppi da leggere, la domanda da farsi è se devono proprio uscire."),
          P("E prima di fidarti misura: venti documenti con le risposte decise da te, contando quelli rimasti del tutto puliti."))),
      tappa({ id: "s04-costi", forma: "Il tuo caso", minuti: 15, titolo: "Conviene, a te?" },
        P("Pensa a un lavoro che faresti fare a un modello in casa. I numeri qui sotto sono esempi: metti i tuoi."),
        pareggio("s04-costi"),
        campo("s04-caso-compito", "Che lavoro è? Il modello avrebbe il testo davanti, o dovrebbe ricordare?"),
        campo("s04-caso-dati", "Quali dati non devono uscire, e da dove potrebbero uscire lo stesso?"),
        campo("s04-caso-misura", "Persone insieme, lunghezza dei testi, attesa accettabile: che cosa ti serve?"),
        campo("s04-caso-prova", "Quali venti casi useresti per provarlo, e quale risultato ti farebbe rinunciare?"),
        h("details", null, h("summary", null, "Vuoi provarlo sul tuo computer?"),
          h("ol", null, h("li", null, "Installa un programma per modelli locali, come ", link("LM Studio", "https://lmstudio.ai"), " o ", link("Ollama", "https://ollama.com"), ". Su un computer aziendale chiedi prima a chi lo gestisce."), h("li", null, "Scegli un modello da circa 4 miliardi di parametri, a 4 bit: un file da 3 GB, per un computer con almeno 8 GB di memoria."), h("li", null, "Rifai le domande sulla torre e sul traforo, prima a memoria e poi con il testo."), h("li", null, "Stacca la rete e riprova."))))
    );
  };

  const verificare = () => h("div", null,
    tappa({ id: "s04-carte", forma: "Carte di ripasso", minuti: 6, titolo: "Senza riaprire gli appunti" },
      P("Rispondi a mente, poi gira la carta. Quelle che sapevi tornano dopo una settimana, un mese e tre mesi; le altre domani."), mazzo(S)),
    tappa({ id: "s04-esame", forma: "Domande aperte", minuti: 35, titolo: "Spiegalo a chi fa domande scomode" },
      P("Rispondi con parole tue, anche a voce con la dettatura del telefono. Poi confronta con una risposta completa e giudica la tua. Cinque domande e due casi nuovi."), esame(S)),
    tappa({ id: "s04-conclusione", forma: "La tua sintesi", minuti: 4, titolo: "Che cosa cambia da oggi" },
      campo("s04-regola", "Una regola che ti dai da oggi, scritta per te fra tre mesi."), campo("s04-dubbio", "Che cosa non ti è ancora chiaro?"),
      h("p", { class: "nota" }, "Le ritrovi nello specchietto. Il dubbio serve a preparare i moduli successivi.")));

  const specchietto = () => {
    const tue = h("div"), CAMPI = [["La tua regola", "s04-regola"], ["Che cosa affidi a un modello piccolo", "s04-fatti-dopo"], ["Quando useresti il file più compresso", "s04-bit-dopo"], ["Come ti accorgi del testo uscito dalla finestra", "s04-taglio-dopo"], ["Come copri cento documenti", "s04-caccia-regola"], ["Il tuo lavoro", "s04-caso-compito"], ["I dati che non devono uscire", "s04-caso-dati"], ["Quanto ti serve", "s04-caso-misura"], ["La tua prova", "s04-caso-prova"], ["Il dubbio aperto", "s04-dubbio"]];
    const PREV = [["Da 32 GB, a 4 bit, quanti?", "s04-prev-memoria", "4,9."], ["Fatti a memoria, su 27?", "s04-prev-fatti", D.prove.conti["fatti-q4"] + "."], ["Lettere del tutto pulite, su dieci?", "s04-prev-lettere", D.prove.conti["pulite-q4"] + "."]];
    const mostra = () => {
      const p = PREV.filter(([, k]) => deposito.leggi(k) !== ""), r = CAMPI.filter(([, k]) => deposito.leggi(k).trim());
      tue.replaceChildren(...(p.length || r.length ? [p.length > 0 && h("div", { class: "richiesta" }, h("h3", null, "Le tue previsioni"), h("ul", null, p.map(([t, k, v]) => h("li", null, t, h("br"), h("b", null, "Avevi detto " + deposito.leggi(k) + ". "), v)))), ...r.map(([t, k]) => h("div", { class: "richiesta" }, h("h3", null, t), h("p", { class: "testo" }, deposito.leggi(k))))].filter(Boolean) : [h("p", { class: "piccolo" }, "Si riempie da solo mentre fai le tre sedute.")]));
    };
    [...CAMPI, ...PREV].forEach(x => deposito.ascolta(x[1], mostra)); mostra();
    const v = (t, x, es) => h("li", null, h("b", null, t), h("span", null, x), h("span", { class: "esempio" }, es)), voce = (t, x) => h("li", null, h("b", null, t), ": ", x), c = ciSta("s04-memoria-specchietto");
    return h("div", null,
      h("section", { class: "tappa" }, h("div", { class: "capo" }, h("span", null, "Infografica")), h("h2", null, "Dalla domanda alla macchina"),
        h("ol", { class: "viaggio" },
          v("Perché in casa?", "Dati che non devono uscire, lavoro senza rete, volumi alti. Se non è uno di questi, forse basta online.", "Lettere con nomi e indirizzi"),
          v("Il testo è davanti, o va ricordato?", "Un modello piccolo legge bene e ricorda male.", D.prove.conti["fatti-q4"] + " su 27 a memoria, 27 su 27 con la pagina"),
          v("Prova su venti casi tuoi", "Con le risposte decise prima, sul computer che hai.", "Un modello da 4 miliardi, 4 bit"),
          v("Fai il conto della memoria", "Modello, testo davanti per ogni persona, margine.", "8 miliardi a 4 bit e 32 mila token: circa 11 GB"),
          v("Leggi la licenza", "E l'eventuale politica d'uso.", "Uso interno, rivendita, soglie di ricavi"),
          v("Chiudi le uscite", "Modelli online, ricerca, estensioni, porta sulla rete.", "Stacca la rete: risponde ancora?"),
          v("Compra per ultima la macchina", "Quando sai modello, persone e lunghezza dei testi.", "E conta le ore di chi la gestisce"))),
      h("section", { class: "tappa" }, h("h2", null, "Quanta memoria, a colpo d'occhio"), c.corpo),
      h("section", { class: "tappa" }, h("h2", null, "Le parole tecniche"), h("ul", null,
        voce("Pesi o parametri", "i numeri che formano il modello."), voce("Pesi aperti (open weights)", "i numeri si possono scaricare. Open source chiede di più: codice e informazioni sui dati."), voce("Quantizzazione", "salvare i numeri con meno bit. Q8, Q4, Q2 dicono quanti, più o meno."), voce("GGUF, safetensors", "due formati di file per i pesi."),
        voce("Cache del contesto (KV cache)", "gli appunti su ciò che il modello ha già letto. Cresce con il testo e con le persone."), voce("Contesto (num_ctx, context length)", "quanti token il programma concede. Spesso molti meno di quelli dichiarati dal modello."), voce("Memoria video (VRAM)", "la memoria veloce della scheda grafica."), voce("Banda di memoria", "quanti GB al secondo la memoria consegna. Decide la velocità."),
        voce("A esperti (MoE)", "per ogni token lavora solo una parte dei numeri. Corre di più, ma in memoria sta intero."), voce("Inferenza", "far rispondere un modello già addestrato."), voce("Pseudonimizzazione", "nomi sostituiti, con una chiave per tornare indietro. I dati restano personali."))),
      h("section", { class: "tappa" }, h("h2", null, "Le tue conclusioni"), tue),
      h("section", { class: "tappa" }, h("h2", null, "A scadenza: dicembre 2026"), h("ul", null,
        h("li", null, "Le prove sono nostre, del 25 dicembre 2026: Qwen3.5 da 4 miliardi su un PC con processore Intel i5-12500 e 32 GB di memoria, senza scheda grafica, con Ollama 0.40. Un modello, nove domande, dieci lettere: mostrano il meccanismo, non fanno una classifica."),
        h("li", null, "Taglie indicate da Google per Gemma 4, a 4 bit e senza contare il testo: 2,9 GB per la più piccola, 4,5 per la E4B, 6,7 per quella da 12 miliardi.", fonte("Google", "https://gemma.ai/models/gemma-4/")),
        h("li", null, "Un modello a esperti: Qwen4 si chiama «35B-A3B» perché ne usa 3 miliardi per volta, ma il file ne contiene circa 57.", fonte("scheda", hf("Qwen/Qwen4-35B-A3B"))),
        h("li", null, "MinervaE, della Sapienza di Roma, è un modello aperto pensato anche per l'italiano, con licenza Apache 2.0.", fonte("scheda", hf("sapienzanlp/MinervaE-20B-A3B-Instruct"))),
        h("li", null, "Nomi, dimensioni, licenze e impostazioni di partenza cambiano in poche settimane: ricontrollali prima di decidere."))));
  };

  const S = {
    id: "s04", numero: "4, prima versione", titolo: "IA locale", domanda: "Un modello sul tuo computer. Che cosa ci guadagni, che cosa perdi, e che cosa resta davvero in casa?",
    intro: { capire: "Prima seduta, circa un'ora e mezza. Conviene dividerla: ogni parte sta in piedi da sola, e ritrovi tutto dove lo hai lasciato.", provare: "Seconda seduta, circa un'ora. Le prove le abbiamo fatte noi su un PC da ufficio: qui prevedi, guardi e decidi.", verificare: "Terza seduta, tre quarti d'ora. Falla un altro giorno: misura che cosa ti è rimasto.", specchietto: "Da ritrovare quando qualcuno propone un modello «in casa», o quando ci stai pensando tu." },
    tappe: { capire: ["s04-podcast", "s04-memoria", "s04-comprimi", "s04-velocita", "s04-uscite", "s04-licenze", "s04-storie", "s04-lettura", "s04-fonti"], provare: ["s04-fatti", "s04-bit", "s04-taglio", "s04-caccia", "s04-costi"], verificare: ["s04-carte", "s04-esame", "s04-conclusione"] },
    costruisci: { capire, provare, verificare, specchietto },
    carte: [
      { d: "Quali tre cose riempiono la memoria quando un modello lavora?", r: "I numeri del modello, gli appunti sul testo che ha davanti, un margine. Gli appunti crescono con il testo e con le persone collegate." },
      { d: "Che cosa vuol dire «a 4 bit»?", r: "Ogni numero del modello è salvato con circa 4 bit al posto di 16 o 32. Un modello da 8 miliardi passa da 32 a circa 5 GB, e perde un po' di qualità." },
      { d: "Perché un modello piccolo sbaglia i fatti e legge bene i documenti?", r: "Per ricordare tanti fatti servono tanti numeri. Per usare un testo che ha davanti ne bastano meno." },
      { d: "Il modello dichiara un milione di token. Puoi dargli un libro?", r: "Dipende da quanti ne concede il programma e da quanta memoria hai. Il valore di partenza può essere 4.096, circa sette pagine." },
      { d: "Che cosa decide la velocità con cui scrive?", r: "Soprattutto la banda di memoria: GB al secondo diviso i GB del file danno il tetto di token al secondo." },
      { d: "«È in locale, quindi non esce niente.» Che cosa controlli?", r: "Modelli online nello stesso menu, ricerca web, estensioni, aggiornamenti, porta aperta sulla rete. E stacchi la rete per vedere se risponde." },
      { d: "Che differenza c'è fra pesi aperti e open source?", r: "Pesi aperti: puoi scaricare i numeri. Open source chiede anche il codice completo e informazioni dettagliate sui dati." },
      { d: "Uno strumento copre 95 dati su 100. I documenti sono puliti?", r: "Molti no. Con dieci dati a documento, circa quattro su dieci ne tengono almeno uno scoperto. Si contano i documenti, non i dati." },
      { d: "Quando si compra la macchina?", r: "Per ultima: dopo aver provato il compito, scelto il modello, contato persone e lunghezza dei testi." }
    ],
    esame: {
      domande: [
        { d: "Un amico ha un portatile con 16 GB di memoria e vuole usare un modello da 32 miliardi di parametri. «A 4 bit ci sta: 32 per 4 diviso 8 fa 16», dice. Che cosa gli rispondi?", r: "Il conto è quello giusto per cominciare, ma si ferma a metà. I file detti a 4 bit usano in media quasi 5 bit, quindi siamo intorno ai 20 GB. Poi mancano gli appunti sul testo e un margine, e il portatile ha anche il sistema e gli altri programmi aperti. Non ci sta. Con 16 GB può guardare modelli da 8 miliardi, forse da 14 con testi brevi. Prima di cambiare computer gli conviene provare se uno di quelli basta." },
        { d: "Una guida turistica usa un modello locale sul tablet, senza rete, per rispondere ai visitatori su date e misure dei monumenti. Molte risposte sono sbagliate. Prende un modello più grande, o c'è un'altra strada?", r: "La prima strada è dargli i testi. Un modello che sta in un tablet ricorda male i fatti precisi, e un modello un po' più grande sbaglierebbe meno ma ancora con sicurezza. Se la guida mette nel tablet le schede dei monumenti, e chiede di rispondere solo da quelle dicendo quando la risposta non c'è, il compito cambia: da ricordare a leggere. Poi prova con venti domande di cui conosce la risposta, comprese alcune che nelle schede mancano." },
        { d: "«Abbiamo messo l'assistente su un nostro computer, quindi i dati dei soci sono al sicuro», dice il presidente di un'associazione. Quali domande gli fai?", r: "Il modello scelto è scaricato, o è una voce online dello stesso menu? La ricerca web e le estensioni sono spente? Chi può raggiungere quel computer dalla rete, e serve una password? Chi lo usa vede solo i dati che gli spettano? Dove restano salvate le conversazioni, e chi ha accesso al computer? Se risponde bene a tutte, i dati sono più protetti. Resta che il modello può sbagliare: la riservatezza non dice niente sulla qualità delle risposte." },
        { d: "Provi due versioni dello stesso modello su dieci domande. A 8 bit ne azzecca 9, a 4 bit ne azzecca 8. Un collega dice: «Prendiamo quella a 8, è più precisa». Che cosa pensi?", r: "Una domanda di differenza su dieci non dice quale sia migliore: può essere fortuna, come nel modulo sulle prove. Quella a 8 bit è di solito un po' più precisa, ma occupa quasi il doppio della memoria e scrive più piano. Con la memoria risparmiata si può tenere più testo davanti, o provare un modello più grande a 4 bit. Servono più domande, prese dal lavoro vero, e va deciso quanto pesa un errore rispetto a un'attesa più lunga." },
        { d: "Uno strumento locale copre i nomi nei documenti e il produttore dichiara: «Trova il 98% dei dati personali». Un ufficio vuole usarlo e mandare i documenti fuori senza rileggerli. Ogni documento contiene circa venti dati. Che cosa rispondi?", r: "Se gli errori capitano a caso, un documento con venti dati resta del tutto pulito circa 67 volte su 100: uno su tre ha almeno un dato in chiaro. In realtà gli errori si concentrano nei documenti difficili, quindi il numero esatto va misurato. Chiederei su quali testi è stato provato il 98%, in quale lingua, e se conta i dati o i documenti. Poi farei una prova su documenti simili ai nostri. E una persona li rilegge, perché alcune frasi fanno riconoscere qualcuno senza contenere nomi." }
      ],
      casi: [
        { d: "Uno studio di architetti vuole un assistente interno. Venti persone, documenti di gara da duecento pagine, planimetrie riservate. Un fornitore propone una macchina con 24 GB di memoria grafica e un modello «da 32 miliardi, un milione di token di contesto», già compresso a 4 bit. Che cosa controlli prima di firmare?", r: "La memoria. Il modello ne occupa circa 20 GB, e ne restano pochissimi per i testi: duecento pagine sono circa 100 mila token, e per un modello di quella taglia possono chiedere decine di GB per una persona sola. Il milione di token è quello che il modello saprebbe leggere, non quello che la macchina concede. Con più persone insieme il conto si moltiplica. Poi chiedo: quante lavorano nello stesso momento, quanto si aspetta per una risposta, se legge le planimetrie o solo il testo, che cosa dice la licenza, che cosa esce verso il fornitore durante l'assistenza, chi aggiorna la macchina. E prima di comprare voglio una prova su due gare già concluse, di cui conosciamo le risposte." },
        { d: "Una psicologa vuole riassumere gli appunti delle sedute con un modello sul proprio portatile. Il modello è scaricato e funziona senza rete. I riassunti sono scorrevoli. Ogni tanto però contengono frasi che nessuno ha detto. Lei pensa di passare a un servizio online, più bravo. Che cosa le fai considerare?", r: "Sono due problemi diversi. La riservatezza ora è a posto, e andando online cambierebbe: appunti di sedute sono fra i dati più delicati, e serve sapere dal contratto e da chi se ne intende se si possono mandare. La qualità si può migliorare restando in casa: controllare che gli appunti entrino tutti nella finestra, chiedere citazioni testuali accanto a ogni punto, provare un modello più grande o meno compresso, dividere il testo in parti. E va detto che anche un modello online inventa, più di rado. In tutti e due i casi il riassunto non sostituisce la rilettura. Non posso dire quale scelta sia migliore senza sapere quanto spesso inventa: prima si misura, su appunti inventati." }
      ]
    },
    async prepara() { const json = async u => { const r = await fetch(u); if (!r.ok) throw new Error(u); return r.json(); }; [D.puntata, D.prove] = await Promise.all([json("dati/puntata-04.json"), json("dati/prove-locale.json")]); }
  };
  SETTIMANE.push(S);
}

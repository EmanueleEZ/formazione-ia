# Formazione IA

Un corso sulla IA a moduli, in italiano, per chi la usa e vuole capire che cosa c'è dietro. Si apre senza registrarsi. Le risposte di chi studia restano nel suo browser.

## Come è fatto

Pagine statiche, senza installazioni: `index.html` carica `nucleo.js` (navigazione, salvataggio, forme comuni), `strumenti-prove.js`, `strumenti-cause.js` e `strumenti-locale.js` (strumenti interattivi) e un file per modulo. Dati, audio e carattere stanno nella cartella.

Le prove usano risposte registrate di un modello, con data e numero di ripetizioni indicati nella pagina. Le voci dei podcast sono sintetiche.

## Le misure del corso

Il modulo «Trovare la causa di un errore» (da `causa-a.js` a `causa-g.js`; laboratorio, progetto e ordine delle lezioni in `causa-e.js`) usa un centro corsi, un'associazione e una biblioteca inventati, e le risposte registrate di Claude Haiku 5.5 con controlli su Sonnet 5.6, raccolte il 27 dicembre 2026. Risultati ed esempi stanno in `dati/rimborsi.json`.

Il modulo «Questa prova vale?» (da `valutare-a.js` a `valutare-f.js`; laboratorio, progetto e ordine delle lezioni in `valutare-e.js`) usa casi inventati e risposte registrate di Claude Haiku 5.5, con controlli su Sonnet 5.6 e Opus 5.6, raccolte il 27 dicembre 2026. I casi e le risposte stanno in `dati/segnalazioni.json`, e gli strumenti della pagina pescano da lì.

Il modulo «Come funziona un modello» (da `modello-a.js` a `modello-e.js`; l'ordine delle lezioni sta nell'ultimo) usa un modello in miniatura calcolato nella pagina, prove su Claude Haiku 5.5 e Sonnet 5.6, e misure fatte su Qwen3-1.7B-Base (Apache 2.0), rifacendo il calcolo del modello un'operazione alla volta. I valori stanno in `dati/misure-modello.json` e `dati/dentro-qwen.json`; il modello non è incluso. `corso-01.js` è la versione precedente, superata.

## Materiali di terzi

| Materiale | Origine | Licenza |
|---|---|---|
| Carattere Google Sans Flex | Google Fonts | SIL Open Font License 1.1, testo in `caratteri/OFL.txt` |
| Vocabolario o200k_base | OpenAI, tiktoken | MIT |
| Voci dei podcast | modello Kokoro | Apache 2.0 |
| Probabilità dei token | misurate su Gemma 3 1B di Google | valori misurati, il modello non è incluso |

Le fonti dei contenuti sono collegate accanto a ogni affermazione.

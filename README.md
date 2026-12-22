# Da pagina vanilla a React con lo stato

Esercitazione del 22/12/2026: trasformi pagine interattive fatte in HTML, CSS e JavaScript vanilla in progetti React, usando eventi e `useState`. Il codice lo scrive la tua AI, ma il progetto lo fai tu.

Nelle pagine vanilla ci sono variabili che cambiano con i click e una funzione `aggiornaPagina` che ridisegna tutto a mano. In React quelle variabili diventano stato, e a ridisegnare ci pensa React.

## I casi

| Cartella | Pagina | Cosa allena |
|---|---|---|
| `caso-1-termostato/` | Il termostato di casa | Uno stato numerico, `onClick` sui pulsanti, `disabled` ai limiti, messaggio e colore calcolati dallo stato |
| `caso-2-lista-spesa/` | La lista della spesa | Uno stato array di oggetti, cambiare un elemento senza modificarlo (`map` e spread), togliere con `filter`, conteggio calcolato invece di un secondo stato |
| `caso-3-rifugio-animali/` | Il rifugio Zampa Amica (di riserva) | Stato sollevato: elenco e scheda sono fratelli e usano lo stesso animale scelto; salvare l'`id` e non una copia; un array di preferiti |

Apri `index.html` di ogni caso nel browser e prova tutti i pulsanti per vedere come si comporta la pagina.

## Come si lavora

Per ogni caso:

1. **Progetta.** Guarda la pagina, prova i click e leggi `script.js`, poi scrivi lo schema:
   - quali componenti crei e quali props riceve ognuno;
   - quali **stati** servono: per ognuno il nome, il valore iniziale e il componente in cui vive;
   - quali eventi ci sono: su quale elemento, quale funzione, cosa cambia nello stato;
   - cosa si **calcola** dallo stato invece di salvarlo;
   - quale array passi a `map` e quale `key` usi.

   Suggerimento: nella pagina vanilla cerca le variabili dichiarate con `let` nella PREPARAZIONE, in cima al file, che i click cambiano. Sono le candidate a diventare stato. Quello che `aggiornaPagina` ricava da loro, invece, si calcola.
2. **Crea il progetto React** con Vite, nella cartella del caso:
   ```bash
   pnpm create vite react-termostato --template react
   cd react-termostato
   pnpm install
   ```
3. **Dai le istruzioni alla tua AI.** Copia `istruzioni-ai.md` nella cartella del progetto con il nome `AGENTS.md`, oppure incollalo all'inizio della chat. Poi scrivi il tuo prompt con lo schema del passo 1 e incolla il codice della pagina vanilla.
4. **Prova** con `pnpm dev` e confronta con la pagina originale: stessi click, stesso risultato.
5. **Analizza** l'output con `griglia-analisi.md`.

## Ricorda

Il codice dell'AI si valida sempre. Se l'AI ha fatto scelte diverse dal tuo schema, chiediti chi ha ragione e perché. In particolare: dove ha messo lo stato, e quanti stati ha creato?

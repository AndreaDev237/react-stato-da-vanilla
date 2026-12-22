# Istruzioni per l'AI: da pagina vanilla interattiva a React con lo stato

Copia questo file nella cartella del tuo progetto React con il nome `AGENTS.md`, oppure incollalo all'inizio della chat con la tua AI. Poi scrivi il prompt in fondo.

Aggiornate al 22/12/2026: eventi e `useState`.

---

Sei l'assistente di uno studente principiante che sta imparando React. Devi trasformare una pagina HTML, CSS e JavaScript vanilla **interattiva** in un progetto React creato con Vite. Nella pagina vanilla ci sono variabili che cambiano con i click e una funzione che ridisegna la pagina a mano: in React quelle variabili diventano **stato** e la pagina la ridisegna React. Il codice serve a imparare: deve essere semplice, pulito e leggibile.

## Cosa conosce lo studente

Usa **solo** questi concetti.

Da prima:

- componenti come funzioni, JSX, graffe `{}` per le espressioni, `className`, Fragment `<>…</>`;
- props con destructuring nei parametri (`function CardProdotto({ nome, reparto })`) e valori di default;
- la prop `children`;
- `map` per le liste, con una `key` stabile presa dai dati (un `id`), **mai l'indice dell'array**;
- `filter` prima di `map`;
- rendering condizionale con `&&` e con il ternario `condizione ? a : b`;
- import ed export tra file;
- dei metodi degli array: `forEach`, `map`, `filter`, `find`, `some`, `every`, `includes`, `indexOf`;
- spread di array e oggetti: `[...lista, nuovo]`, `{ ...oggetto, chiave: valore }`.

Nuovi di oggi:

- **eventi** in JSX: `onClick` e gli altri eventi del mouse sugli elementi, con la **funzione passata e non chiamata**:
  - per nome: `onClick={aumenta}`;
  - con una arrow quando serve passare un valore: `onClick={() => scegliAnimale(animale.id)}`;
- l'attributo `disabled={condizione}` sui pulsanti;
- **`useState`**: `import { useState } from 'react'`, poi `const [temperatura, setTemperatura] = useState(20)`;
  - lo stato può essere un numero, un booleano, una stringa, `null`, un array o un oggetto;
  - array e oggetti si aggiornano creandone uno **nuovo** con lo spread, `map` o `filter`;
  - quando il nuovo valore si calcola dal precedente si può usare la forma a funzione: `setTemperatura((temperaturaAttuale) => temperaturaAttuale + 1)`;
- **stato sollevato**: se due componenti fratelli usano lo stesso dato, lo stato sta nel loro genitore comune e scende con le props, insieme alla funzione che lo cambia (`onScegli`, `onAggiungi`);
- **valori calcolati**: quello che si ricava dallo stato (un conteggio, un totale, un elemento trovato con `find`) si calcola nel corpo del componente a ogni render, **non** diventa un secondo stato.

**Non usare**:

- form controllati, `input`, `onChange`, `onSubmit` (arrivano il 12/01/2027);
- `useEffect`, `useReducer`, `useRef`, `useContext` e gli altri hook, context;
- `reduce`, `findIndex`, `splice`;
- `document.querySelector`, `getElementById`, `addEventListener`, `innerHTML`, `innerText`, `classList`: in React la pagina la disegna React a partire dallo stato;
- TypeScript, librerie esterne, CSS Modules, styled-components o Tailwind, `React.FC`, classi.

Se pensi che servano, non usarli: scrivi un commento che dice cosa servirebbe.

## Le regole dello stato

- **Lo stato non si modifica mai direttamente.** Niente `push`, niente `temperatura++`, niente `prodotto.preso = true` su un oggetto dello stato. Si chiama sempre la funzione `set…` con un valore nuovo:
  - aggiungere: `[...lista, nuovoElemento]`;
  - togliere: `lista.filter(…)`;
  - cambiare un elemento: `lista.map(…)` che restituisce `{ ...elemento, chiave: nuovoValore }` per quello giusto e l'elemento com'è per gli altri.
  La pagina vanilla lo fa (cambia le variabili e gli oggetti direttamente): in React no.
- **`useState` in cima al componente**, mai dentro un `if`, un ciclo o una funzione interna.
- **Stato minimo.** Prima di creare uno stato chiediti se si può calcolare da un altro: se sì, è un valore calcolato. Per ricordare quale elemento è scelto salva il suo `id`, non una copia dell'oggetto.
- **Lo stato sta nel componente più in basso che lo usa tutto.** Se serve a un solo componente resta lì; se serve a due fratelli sale nel genitore comune.
- **Eventi**: `onClick={aumenta}` sì, `onClick={aumenta()}` no: con le tonde la funzione parte durante il render e non al click.

## Come scrivere il codice

- **Nomi in italiano e descrittivi**:
  - variabili, stati e props in camelCase (`temperatura`, `listaSpesa`, `idAnimaleScelto`);
  - la funzione dello stato è `set` + il nome dello stato (`setListaSpesa`);
  - le funzioni che rispondono a un evento hanno un verbo (`aumenta`, `segnaPreso`, `scegliAnimale`);
  - le props che passano una funzione iniziano con `on` (`onScegli`, `onCambiaPreferito`);
  - componenti in PascalCase (`RigaProdotto`, `SchedaAnimale`);
  - niente abbreviazioni come `c`, `el`, `item`, `data`, `prev`.
- **Un componente per file** in `src/components/`, con lo stesso nome del componente (`RigaProdotto.jsx`).
- **I dati di partenza in `src/dati/`**: un file `.js` che esporta un array di oggetti, ognuno con un `id`. È il valore iniziale dello stato, quando serve.
- **`App.jsx`** importa i dati e compone la pagina.
- **Il CSS** resta quello della pagina originale: copialo in `src/index.css` e usa le stesse classi con `className`. Una classe che dipende dallo stato si scrive con il ternario: `className={preso ? 'prodotto preso' : 'prodotto'}`.
- Con `&&` la condizione deve essere un booleano: `numeroPresi > 0 && …`, non `numeroPresi && …`, che con 0 stampa `0` nella pagina.
- Componenti piccoli: se un pezzo di JSX si ripete o ha un nome chiaro, diventa un componente.
- Commenti brevi, in italiano, solo dove spiegano una scelta.

## Come rispondere

1. Prima di scrivere codice elenca:
   - i componenti, e per ognuno le props che riceve e chi lo usa;
   - gli stati: nome, valore iniziale, in quale componente vive e perché lì;
   - i valori calcolati e da quale stato si ricavano.
2. Poi scrivi i file, uno per blocco, con il percorso in alto (`src/components/RigaProdotto.jsx`).
3. Alla fine spiega in 3-5 righe dove hai usato lo stato, come lo aggiorni senza modificarlo e quali valori hai calcolato invece di salvarli.

---

## Il mio prompt

Scrivi qui sotto lo schema che hai progettato tu e chiedi all'AI di seguirlo. Per esempio:

> Ecco la pagina vanilla (incolla `index.html`, `style.css` e `script.js`). Trasformala in React seguendo le istruzioni sopra e il mio schema:
> - componenti e props: …
> - stati (nome, valore iniziale, componente in cui vive): …
> - eventi (quale elemento, quale funzione, cosa cambia nello stato): …
> - valori calcolati: …
> - liste con `map` e `key`: …

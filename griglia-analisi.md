# Griglia per analizzare il codice dell'AI

Il codice dell'AI non si accetta perché "funziona": si legge e si valida. Per ogni output rispondi a queste domande.

## 1. Gira?

- `pnpm dev` parte senza errori?
- La pagina è uguale all'originale vanilla, e **si comporta** allo stesso modo? Rifai a mano tutti i click della pagina originale, compresi i casi limite: il pulsante spento al minimo o all'ultimo elemento, la lista vuota, nessun elemento scelto.
- Nella console del browser ci sono errori o avvisi? Cerca in particolare `Each child in a list should have a unique "key" prop` e `Too many re-renders`.

## 2. Ha seguito il tuo schema?

- Ha creato i componenti che avevi progettato? Se ne ha creati altri, o ne ha uniti due, ha senso?
- Gli stati sono quelli che avevi previsto, con lo stesso valore iniziale?

## 3. Dove vive lo stato?

- Per ogni `useState`: in quale componente sta? Chi lo legge e chi lo cambia?
- Se lo usano due componenti fratelli, è nel loro genitore comune? Scende con le props insieme alla funzione che lo cambia (`onScegli`, `onCambia…`)?
- Al contrario: c'è uno stato in `App` che serve a un solo componente? Potrebbe stare più in basso?

## 4. Stato duplicato o calcolabile?

- C'è uno stato che si può ricavare da un altro? Per esempio un `numeroPresi` salvato con `useState` accanto alla lista: chi lo tiene d'accordo con la lista quando cambia?
- Per l'elemento scelto ha salvato l'`id` o una copia dell'oggetto? Cosa succede alla copia se l'oggetto nella lista cambia?
- I valori calcolati (conteggi, messaggi, l'elemento trovato con `find`) sono nel corpo del componente, prima del `return`?

## 5. Lo stato viene modificato direttamente?

- Cerca `push`, `splice`, `++`, `--` e assegnamenti come `prodotto.preso = …` su qualcosa che viene dallo stato. La pagina vanilla lo fa: l'AI l'ha copiato?
- Ogni `set…` riceve un valore **nuovo**: un array fatto con spread, `map` o `filter`, un oggetto fatto con `{ ...oggetto, chiave: valore }`?
- Dove il nuovo valore dipende dal precedente, ha usato la forma a funzione? Sapresti spiegare quando serve davvero?

## 6. Gli eventi

- Gli `onClick` ricevono una funzione: `onClick={aumenta}` o `onClick={() => scegli(id)}`?
- C'è un `onClick={aumenta()}`, con le tonde? Cosa succede al caricamento della pagina e cosa al click?
- Ha usato `addEventListener`, `querySelector` o `innerText` come nella pagina vanilla? In React chi aggiorna la pagina?

## 7. Liste e `key`

- La `key` è un `id` preso dai dati? Se usa l'indice dell'array, cosa succede quando si toglie un elemento dalla lista?
- La `key` sta sull'elemento più esterno restituito dal `map` (il componente, non un tag dentro)?

## 8. Ha usato solo quello che conosciamo?

- C'è `useEffect`, `useReducer`, un `input` con `onChange`, `reduce`, TypeScript, una libreria? Se sì: a cosa serve lì? Era davvero necessario?

## 9. È codice che un collega capisce?

- I nomi sono in italiano e dicono cosa contengono? Le funzioni degli eventi hanno un verbo, le props con una funzione iniziano con `on`?
- Ci sono commenti inutili, o manca un commento dove una scelta non è ovvia?

## Confronto

Metti a confronto due output diversi della classe per lo stesso caso: dove hanno messo lo stato? Quanti stati hanno creato? Quale preferisci e perché?

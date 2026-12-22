/*
STEPS
1. Preparo la lista della spesa: ogni prodotto ha un id, un nome, un reparto e "preso" vero o falso.
2. Prendo dalla pagina il conteggio, i messaggi, l'elenco e il pulsante "Togli".
3. Per ogni prodotto creo una riga con il nome, il reparto e un pulsante:
   "Preso" se è ancora da prendere, "Rimetti" se è già nel carrello.
4. Quando si clicca il pulsante di una riga, il prodotto passa da preso a non preso e viceversa.
5. Quando si clicca "Togli dalla lista quelli presi", nella lista restano solo quelli da prendere.
6. Dopo ogni click ridisegno la pagina:
   - conto i prodotti presi e scrivo "Nel carrello X su Y";
   - se sono tutti presi mostro "Tutto preso: si va alla cassa!";
   - se la lista è vuota mostro il messaggio della lista vuota;
   - il pulsante "Togli" si spegne se non c'è niente di preso.
*/

// PREPARAZIONE
// Questa lista cambia a ogni click.
let listaSpesa = [
  { id: 1, nome: 'Latte', reparto: 'Frigo', preso: false },
  { id: 2, nome: 'Pane', reparto: 'Forno', preso: false },
  { id: 3, nome: 'Mele', reparto: 'Frutta e verdura', preso: true },
  { id: 4, nome: 'Pasta', reparto: 'Dispensa', preso: false },
  { id: 5, nome: 'Yogurt', reparto: 'Frigo', preso: false },
  { id: 6, nome: 'Pomodori', reparto: 'Frutta e verdura', preso: false },
];

const conteggio = document.getElementById('conteggio');
const messaggioFinito = document.getElementById('messaggio-finito');
const elencoProdotti = document.getElementById('elenco-prodotti');
const messaggioListaVuota = document.getElementById('lista-vuota');
const pulsanteTogliPresi = document.getElementById('pulsante-togli-presi');

// Ridisegna tutta la pagina partendo da listaSpesa.
// Va chiamata a mano dopo ogni cambio: se ce ne dimentichiamo, la pagina resta indietro.
function aggiornaPagina() {
  // ELABORAZIONE: questi valori si ricavano dalla lista, non si salvano a parte
  const numeroPresi = listaSpesa.filter((prodotto) => prodotto.preso).length;
  const tuttiPresi = listaSpesa.length > 0 && numeroPresi === listaSpesa.length;

  // OUTPUT: riepilogo e messaggi
  conteggio.innerText = `Nel carrello ${numeroPresi} su ${listaSpesa.length}`;
  messaggioFinito.hidden = !tuttiPresi;
  messaggioListaVuota.hidden = listaSpesa.length > 0;
  pulsanteTogliPresi.disabled = numeroPresi === 0;

  // OUTPUT: le righe, rifatte da zero
  elencoProdotti.innerHTML = '';
  listaSpesa.forEach((prodotto) => {
    const riga = document.createElement('li');
    riga.className = 'prodotto';
    if (prodotto.preso) {
      riga.classList.add('preso');
    }

    let testoPulsante = 'Preso';
    if (prodotto.preso) {
      testoPulsante = 'Rimetti';
    }

    riga.innerHTML = `
      <div>
        <p class="nome-prodotto">${prodotto.nome}</p>
        <p class="reparto">${prodotto.reparto}</p>
      </div>
      <button class="pulsante-prodotto" type="button">${testoPulsante}</button>
    `;

    // RACCOLTA DATI: il click dice quale prodotto cambiare
    const pulsanteProdotto = riga.querySelector('.pulsante-prodotto');
    pulsanteProdotto.addEventListener('click', () => {
      // In JS vanilla cambiamo direttamente l'oggetto dentro la lista
      prodotto.preso = !prodotto.preso;
      aggiornaPagina();
    });

    elencoProdotti.append(riga);
  });
}

// RACCOLTA DATI: il pulsante in fondo toglie i prodotti già presi
pulsanteTogliPresi.addEventListener('click', () => {
  listaSpesa = listaSpesa.filter((prodotto) => !prodotto.preso);
  aggiornaPagina();
});

// Primo disegno, all'apertura della pagina
aggiornaPagina();

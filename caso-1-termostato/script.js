/*
STEPS
1. Fisso i limiti del termostato (16 e 26 gradi) e parto da 20 gradi.
2. Prendo dalla pagina il riquadro, il numero, il messaggio e i due pulsanti.
3. Quando si clicca "−" abbasso di un grado, quando si clicca "+" alzo di un grado.
4. Dopo ogni click ridisegno la pagina:
   - scelgo il messaggio e il colore in base alla temperatura;
   - scrivo la temperatura e il messaggio;
   - spengo il pulsante che porterebbe fuori dai limiti.
*/

// PREPARAZIONE
const temperaturaMinima = 16;
const temperaturaMassima = 26;

// Questo numero cambia a ogni click.
let temperatura = 20;

const riquadroTermostato = document.getElementById('termostato');
const valoreTemperatura = document.getElementById('valore-temperatura');
const messaggioComfort = document.getElementById('messaggio-comfort');
const pulsanteAbbassa = document.getElementById('pulsante-abbassa');
const pulsanteAlza = document.getElementById('pulsante-alza');

// Ridisegna la pagina partendo dalla variabile temperatura.
// Va chiamata a mano dopo ogni cambio: se ce ne dimentichiamo, la pagina resta indietro.
function aggiornaPagina() {
  // ELABORAZIONE: messaggio e colore dipendono solo dalla temperatura
  let messaggio = 'Si sta bene';
  let classeComfort = 'giusto';
  if (temperatura < 19) {
    messaggio = 'Fa freschino';
    classeComfort = 'fresco';
  } else if (temperatura > 22) {
    messaggio = 'Fa caldo';
    classeComfort = 'caldo';
  }

  // OUTPUT
  valoreTemperatura.innerText = `${temperatura} °C`;
  messaggioComfort.innerText = messaggio;
  riquadroTermostato.className = `termostato ${classeComfort}`;
  pulsanteAbbassa.disabled = temperatura === temperaturaMinima;
  pulsanteAlza.disabled = temperatura === temperaturaMassima;
}

// RACCOLTA DATI: il click dice se abbassare o alzare
pulsanteAbbassa.addEventListener('click', () => {
  temperatura = temperatura - 1;
  aggiornaPagina();
});

pulsanteAlza.addEventListener('click', () => {
  temperatura = temperatura + 1;
  aggiornaPagina();
});

// Primo disegno, all'apertura della pagina
aggiornaPagina();

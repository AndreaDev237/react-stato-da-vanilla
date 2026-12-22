/*
STEPS
1. Preparo gli animali del rifugio. All'inizio nessun animale è scelto e non ci sono preferiti.
2. Prendo dalla pagina il contatore dei preferiti, l'elenco e le parti della scheda.
3. Nell'elenco creo un pulsante per ogni animale: cliccandolo, quell'animale diventa quello scelto.
   L'animale scelto è evidenziato; accanto ai preferiti c'è un cuore.
4. Nella scheda:
   - se nessun animale è scelto scrivo "Scegli un animale dall'elenco";
   - altrimenti mostro emoji, nome, specie, età e descrizione;
   - il pulsante del cuore aggiunge o toglie l'animale dai preferiti;
   - "Precedente" e "Successivo" scelgono l'animale prima o dopo, e si spengono agli estremi.
5. Nell'intestazione scrivo quanti preferiti ci sono.
6. Dopo ogni click ridisegno elenco, scheda e intestazione.
*/

// PREPARAZIONE
const animali = [
  { id: 1, nome: 'Briciola', specie: 'Cane', emoji: '🐶', eta: 3, descrizione: 'Piccola e curiosa: ama le passeggiate brevi e i biscotti.' },
  { id: 2, nome: 'Ombra', specie: 'Gatto', emoji: '🐱', eta: 5, descrizione: 'Timida i primi giorni, poi non ti lascia più.' },
  { id: 3, nome: 'Tuono', specie: 'Cane', emoji: '🐕', eta: 8, descrizione: 'Grande e tranquillo, perfetto per chi ha un giardino.' },
  { id: 4, nome: 'Pepe', specie: 'Gatto', emoji: '🐈', eta: 1, descrizione: 'Gioca con tutto, anche con i lacci delle scarpe.' },
  { id: 5, nome: 'Nuvola', specie: 'Coniglio', emoji: '🐰', eta: 2, descrizione: 'Mangia carote e si fa accarezzare solo sulla testa.' },
  { id: 6, nome: 'Fulmine', specie: 'Cane', emoji: '🐩', eta: 1, descrizione: 'Ha tantissima energia: cerca una famiglia sportiva.' },
];

// Queste due variabili cambiano con i click.
let idAnimaleScelto = null; // null: nessun animale scelto
let idPreferiti = [];

const contatorePreferiti = document.getElementById('contatore-preferiti');
const listaAnimali = document.getElementById('elenco-animali');
const schedaVuota = document.getElementById('scheda-vuota');
const schedaDettaglio = document.getElementById('scheda-dettaglio');
const schedaEmoji = document.getElementById('scheda-emoji');
const schedaNome = document.getElementById('scheda-nome');
const schedaSpecieEta = document.getElementById('scheda-specie-eta');
const schedaDescrizione = document.getElementById('scheda-descrizione');
const pulsantePreferito = document.getElementById('pulsante-preferito');
const pulsantePrecedente = document.getElementById('pulsante-precedente');
const pulsanteSuccessivo = document.getElementById('pulsante-successivo');

// Ridisegna elenco, scheda e intestazione partendo dalle due variabili.
// Va chiamata a mano dopo ogni cambio: se ce ne dimentichiamo, la pagina resta indietro.
function aggiornaPagina() {
  // ELABORAZIONE: l'animale scelto e la sua posizione si ricavano dall'id
  const animaleScelto = animali.find((animale) => animale.id === idAnimaleScelto);
  const posizioneScelto = animali.indexOf(animaleScelto);

  // OUTPUT: intestazione
  if (idPreferiti.length === 0) {
    contatorePreferiti.innerText = 'Non hai ancora scelto nessun preferito';
  } else {
    contatorePreferiti.innerText = `❤ Preferiti: ${idPreferiti.length}`;
  }

  // OUTPUT: elenco, rifatto da zero
  listaAnimali.innerHTML = '';
  animali.forEach((animale) => {
    const voce = document.createElement('li');
    const pulsanteAnimale = document.createElement('button');
    pulsanteAnimale.type = 'button';
    pulsanteAnimale.className = 'pulsante-animale';
    if (animale.id === idAnimaleScelto) {
      pulsanteAnimale.classList.add('scelto');
    }

    let cuore = '';
    if (idPreferiti.includes(animale.id)) {
      cuore = ' ❤';
    }
    pulsanteAnimale.innerText = `${animale.emoji} ${animale.nome}${cuore}`;

    // RACCOLTA DATI: il click dice quale animale scegliere
    pulsanteAnimale.addEventListener('click', () => {
      idAnimaleScelto = animale.id;
      aggiornaPagina();
    });

    voce.append(pulsanteAnimale);
    listaAnimali.append(voce);
  });

  // OUTPUT: scheda
  if (animaleScelto === undefined) {
    schedaVuota.hidden = false;
    schedaDettaglio.hidden = true;
    return;
  }

  let testoEta = `${animaleScelto.eta} anni`;
  if (animaleScelto.eta === 1) {
    testoEta = '1 anno';
  }

  let testoPreferito = '♡ Aggiungi ai preferiti';
  if (idPreferiti.includes(animaleScelto.id)) {
    testoPreferito = '❤ Togli dai preferiti';
  }

  schedaVuota.hidden = true;
  schedaDettaglio.hidden = false;
  schedaEmoji.innerText = animaleScelto.emoji;
  schedaNome.innerText = animaleScelto.nome;
  schedaSpecieEta.innerText = `${animaleScelto.specie} · ${testoEta}`;
  schedaDescrizione.innerText = animaleScelto.descrizione;
  pulsantePreferito.innerText = testoPreferito;
  pulsantePrecedente.disabled = posizioneScelto === 0;
  pulsanteSuccessivo.disabled = posizioneScelto === animali.length - 1;
}

// RACCOLTA DATI: i pulsanti della scheda
pulsantePreferito.addEventListener('click', () => {
  if (idPreferiti.includes(idAnimaleScelto)) {
    idPreferiti = idPreferiti.filter((id) => id !== idAnimaleScelto);
  } else {
    idPreferiti.push(idAnimaleScelto);
  }
  aggiornaPagina();
});

pulsantePrecedente.addEventListener('click', () => {
  const animaleScelto = animali.find((animale) => animale.id === idAnimaleScelto);
  const posizioneScelto = animali.indexOf(animaleScelto);
  idAnimaleScelto = animali[posizioneScelto - 1].id;
  aggiornaPagina();
});

pulsanteSuccessivo.addEventListener('click', () => {
  const animaleScelto = animali.find((animale) => animale.id === idAnimaleScelto);
  const posizioneScelto = animali.indexOf(animaleScelto);
  idAnimaleScelto = animali[posizioneScelto + 1].id;
  aggiornaPagina();
});

// Primo disegno, all'apertura della pagina
aggiornaPagina();

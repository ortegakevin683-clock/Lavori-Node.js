const EventEmitter = require('events');

class Blog extends EventEmitter {
  constructor() {
    super();
    this.articoli = [];
  }
  
  pubblicaArticolo(titolo, autore) {
    const articolo = {
      id: this.articoli.length + 1,
      titolo,
      autore,
      data: new Date()
    };
    
    this.articoli.push(articolo);
    
    // TODO: Emetti l'evento 'nuovo-articolo' con i dati dell'articolo
  this.emit('nuovo-articolo', articolo);
  }
}

// TODO: Crea un'istanza di Blog
	
	let blog = new Blog();

// TODO: Aggiungi un listener che invia email 
// blog.on('nuovo-articolo', (articolo) => { ... });

	blog.on('nuovo-articolo', (articolo) => {console.log('Email inviata per : ' + articolo.titolo)});

// TODO: Aggiungi un listener che aggiorna il contatore
// blog.on('nuovo-articolo', (articolo) => { ... });
	let cont =0 ;
	blog.on('nuovo-articolo', (articolo) => {cont = cont + 1; console.log('Contatore aggiornato, num cont: ' + cont)});
// TODO: Aggiungi un listener che registra nel log
// blog.on('nuovo-articolo', (articolo) => { ... });

	blog.on('nuovo-articolo',(articolo) => {console.log('Data: '+ articolo.data+ " Titolo dell'articolo : " + articolo.titolo)});

// TODO: Pubblica alcuni articoli

	blog.pubblicaArticolo('Guida a Node.js', 'Mario Verdi');
	blog.pubblicaArticolo('Gli eventi in JavaScript', 'Giulia Rossi');
	blog.pubblicaArticolo('Programmazione asincrona', 'Luca Bianchi');

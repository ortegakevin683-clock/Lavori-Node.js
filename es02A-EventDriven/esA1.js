//Creare un codice che permette di sommare,sottrarre,dividere e moltiplicare i numeri 10 e 2
//Bisogna usare la tipologia di funzioni arrow =>
const somma = () => {
	return 10+2;
	}

const sott = () => {
	return 10-2;
	}

const molt = () => {
	return 10*2;
	}

const div= () => {
	return 10/2;
	}
//Dichiariazione array con all'interno le variabili create prima
const operazioni = [somma,sott,molt,div];
//Ciclo for che stampa i risultati delle variabili di tipo funzione
	for(let i=0; i<operazioni.length;i++){
		console.log(operazioni[i]());
		}


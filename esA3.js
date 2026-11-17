//creare un array contenente le seguenti due funzioni anonime:
//funzione che stampa su console â'lavoro completato!'
//funzione che stampa su console â'Non sono capace!'
//Scrivere un ciclo for che esegua le due funzioni definite all'interno dell'array

const funzioni = [
	() => {
	  console.log("lavoro completato!");
	},
	() => {
	 console.log("Non sono capace!");
	}

];

for(let i=0;i<funzioni.length;i++){
	funzioni[i]();
}


#!/usr/bin/env node
/**
* Programma che prende numeri e operazioni  come argomento e stampa il risultato
*
* Utilizzo:
* node calcolatrice.js 3 add 9
* node calcolatrice.js 9 min 3
* node calcolatrice.js 3 mul 9
* node calcolatrice.js 3 div 9
*
*
* processe.argv contiene gli argomenti da riga di comando 
* [0] = primo numero
* [1] = operazione
* [2] = argomenti passati dall'utente
*
*/

 function operazione(){
	//Ottiene gli argomenti da linea comando che vengono inseriti in un array
 	const args = process.argv.slice(2);
	
	//Verifica se e' stato passato almeno un argomento
	if(args.length === 0) {
	console.log(' Errore: devi fornire dei parametri!');
	}
	//Verifica se sono stati passati piu' di 3 parametri
	if(args.length < 3) {
        console.log('Errore: devi fornire 3 parametri! Es: node calcolatrice.js 3 add 9');
        return;
	}
	//Operazioni da eseguire in base alla richiesta
	if(args[1] == 'add' ){
	console.log(Number(args[0]) + Number(args[2]));
	}
	if(args[1] == 'min'){
        console.log(Number(args[0]) - Number(args[2]));
	}
	if(args[1] == 'mul'){
        console.log(Number(args[0]) * Number(args[2]));
        }
	if(args[1] == 'div'){
        console.log(Number(args[0]) / Number(args[2]));
        }
 }
 //Esecuzione della funzione
 operazione();

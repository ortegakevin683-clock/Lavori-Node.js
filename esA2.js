//Creare una funzione che permette di scrivere una funzione arrow (hoFinito
//scrivere una funzione arrow (nonRiesco) che stampa “Non sono capace!”
//scrivere la funzione  pippo(callback); che stampa i numeri da 1 a 1o e poi
//invocare la funzione pippo passando come callback le due funzioni arrow de


const hoFinito = () => {
        console.log("lavoro completato!");
        };
const nonRiesco = () => {
        console.log("Non sono capace!");
        };
const pippo = (callback) => {
        for(let i=1;i<11;i++){
                console.log(i);
                }
         callback();
        }
//Invochiamo le funzioni tramite callback
pippo(hoFinito);
pippo(nonRiesco);

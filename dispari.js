
//     Ciao ragazzi,
//         Esercizio di oggi:
// nome repo: ** js - paliedispari **

// ** Palidroma **
//     Chiedere all’utente di inserire una parola
// Creare una funzione per capire se la parola inserita è palindroma(NON usare split, reverse e join)

//     ** Pari e Dispari **
//         L’utente sceglie pari o dispari e inserisce un numero da 1 a 5.
// Generiamo un numero random(sempre da 1 a 5) per il computer(usando una funzione).
// Sommiamo i due numeri
// Stabiliamo se la somma dei due numeri è pari o dispari(usando una funzione)
// Dichiariamo chi ha vinto.

// ** Consigli del giorno **
//     1. Scriviamo sempre in italiano i passaggi che vogliamo fare
// 2. Scriviamo sempre solo un pezzetto di codice alla volta, se funziona allora andiamo avanti.

// ** Domande da  farsi quando si crea una funzione:**
//     1. Come dovrebbe chiamarsi ?
//         2. Ho bisogno di parametri ?
//             3. Devo restituire un valore ?
//                 4. Se sì, di che tipo ?

//                     Buon lavoro e buon divertimento! 🙂



// Esercizio 1: Polidroma

//Iniziamo con il chiedere all'utente di inserire una parola
//Poi creeremo una funzione che definirà se la parola è polindroma
//Se risulta Palindroma allora faremo stampare alla console la parola scritta dall'utente con sotto la verifica true se e palindroma
//Se non risulta Palindorma allora stamperemo la parola inserita dal utente con sotto un ulteriore stampa che darà "questa parola non e Palindroma"

// function isPalindrome(parola){
//     //convertiamo la parola in minuscolo 
//     parola = parola.toLowerCase();
    
//     //ora prendiamo la lunghezza della parola
//     const lunghezza = parola.length;

//     //ora andremo a confrontare i caratteri dall'inizio e dalla fine

//     for (let i = 0 ; i <Math.floor(lunghezza / 2 ); i++){
//         if (parola[i] !==parola[lunghezza -1 -i]){
//             return false;
//         }
//     }
//     return true;    


// //ora passiamo alla gestione dell'output
// }

// const parola = (prompt("Inserisci una parola e verificherò se è Polindroma"))
// if (isPalindrome(parola)){
//     console.log(`"${parola}" è un Polindroma`)
// }
// else{
//     console.log(`"${parola}" non è un Polindroma`)
// }




 // ** Pari e Dispari **
//         L’utente sceglie pari o dispari e inserisce un numero da 1 a 5.
// Generiamo un numero random(sempre da 1 a 5) per il computer(usando una funzione).
// Sommiamo i due numeri
// Stabiliamo se la somma dei due numeri è pari o dispari(usando una funzione)
// Dichiariamo chi ha vinto.


//Iniziamo con il far scegliere all'utente 1 numero da 1 a 5
//Poi andremo a generare un numero random per il computer sempre compreso tra 1 e 5
//poi andremo a sommare i due numeri, una volta sommati i numeri dobbiamo stabilire se la somma dei numeri è pari o dispari


//Funzione per generare un numero random tra 1 e 5
function generaNumeroCasuale(){
    return Math.floor(Math.random() * 5)+1;
}

//funzione per determinare se la somma e pari o dispari

function isPari(somma){
    if (somma % 2 ===0){
        return "pari"
    }
    else{
        return "dispari"
    }
}

//funzione matrice del gioco

//qui andremo a verificare se la scelta è pari o dispari
let scelta = prompt("Scegli tra pari o dispari").toLowerCase().trim();
while (scelta !== `pari` && scelta !== `dispari`){
    scelta = prompt("Errore: scegli 'pari' o 'dispari': ").toLowerCase().trim();
}

//qui andremo a vericiare se il numero e valido
let num = Number(prompt("Inserisci un numero da 1 a 5"));
while (isNaN(num) || num < 1 || num > 5){
    num= Number(prompt("ERROR;inserisci un numero valido tra 1 e 5"))
} 

//qui invochiamo la funzione del generatore casuale per il computer
const pcNum = generaNumeroCasuale();
const somma = num + pcNum;
const risultato = isPari(somma);

    //gestione logging
    console.log(`Hai scelto: ${scelta}`);
    console.log(`Tuo numero: ${num}, Numero computer: ${pcNum}`);
    console.log(`Somma: ${somma} (${risultato})`);  
    

    if(risultato === scelta){
        console.log("hai vinto")
    } else{
        console.log("il computer ha vinto")
    }

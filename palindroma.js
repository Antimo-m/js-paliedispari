function isPalindrome(parola){
    //convertiamo la parola in minuscolo 
    parola = parola.toLowerCase();
    
    //ora prendiamo la lunghezza della parola
    const lunghezza = parola.length;

    //ora andremo a confrontare i caratteri dall'inizio e dalla fine

    for (let i = 0 ; i <Math.floor(lunghezza / 2 ); i++){
        if (parola[i] !==parola[lunghezza -1 -i]){
            return false;
        }
    }
    return true;    
}

const parola = (prompt("Inserisci una parola e verificherò se è Polindroma"))

if (isPalindrome(parola)){
    console.log(`"${parola}" è un Polindroma`)
} else{
    console.warn(`"${parola}" non è un Polindroma`)
}


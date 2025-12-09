/**
 * Escopo
 * 
 * 2 tipo de escopo: Global e Loc
 */

let escopoGlobal = "Global" // Váriavel Global

function escopoLocal ( ) {
    let escopoLocalInterno = "local" // variável local
    console.log(escopoLocalInterno) // acessível aqui
 }
escopoLocal()
console.log(escopoGlobal) // Acessível aqui
//console.log(escopoLocalInterno) Erro! Não acessível aqui
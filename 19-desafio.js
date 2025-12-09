// Desafio 1 - Array
let frutas = ["maçã", "banana", "abacaxi", "uva", "melão" , "melancia"]
console.log(frutas.length)
// Desafio 1 - for
for (let i = 0; i < frutas.length; i++) {
    console.log(frutas[i])
}
// Desafio 2 - for in
let database1 = {
    nome: "Lucas",
    email: "example@mail.com",
}
for (let dados in database1){console.log(dados + ": " + database1[dados])}
// desafio xx - for of
for (let fruta of frutas) {
    console.log(fruta)
}

function encontrarFrutas (fruta) {
    for (let i = 0; i <frutas.length; i++) {
        if (frutas[i] === fruta) {return "fruta encontrada"}
        else {return "fruta não encontrada"}
    }
}


console.log(encontrarFrutas("banana"))
console.log(encontrarFrutas("jambo"))

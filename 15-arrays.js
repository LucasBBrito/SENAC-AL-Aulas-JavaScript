// Arrays são objetos que armazenam listas de valores em uma variável

// Declaração de um Array (os indices dentro do array  )
let frutas = ["maçã", "uva", "abacaxi", "laranja"]

// Acessando o conteudo de um Array
console.log(frutas[0]) // maçã
console.log(frutas[1]) // uva
console.log(frutas)// todas

// Adicionando um elemento ao final de um Array

frutas.push("banana","morango")//pode se adicionar um ou mais indices ao array, desde que sejam separados com virgula
console.log(frutas)// ["maçã", "uva", "abacaxi", "laranja","banana","morango"]

// Removendo o ultimo elemento de um Array
let ultimaFruta = frutas.pop()
console.log(ultimaFruta)
console.log(frutas)


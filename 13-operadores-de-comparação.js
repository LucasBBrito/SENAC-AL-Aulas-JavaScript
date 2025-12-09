/*
Operadores de Comparação
Em JavaScript, os operadores de comparação são usados para comparar dois valores e retornar um valor booleano (true ou false) com base na comparação.

aqui estão os principais operadores de comparação:

*Igualdade (==): verifica se os dois valores são iguais, realizando coerção de tipo se necessário

*Estritamente Igual (===): verifica se os dois valores são iguais sem coerção de tipo

*Desigualdade (=!) Verifica se os dois valores são desiguais, realizando coerção de tipo se ncessário.

*Estritamente desigual (!==): Verifica se os dois valores são desiguais sem coerção de tipo:

*Maior que (>): Verifica se o valor a esquerda é maior que o valor a direita

*Menor que (<): Verifica se o valor a esquerda é  menor que o valor a direita

*Maior ou igual (>=): Verifica se o valor a esquerda é maior ou igual que o valor a direita

*Menor ou igual (<=): Verifica se o valor a esquerda é menor ou igual que o valor a direita
*/

//Igual (==)
console.log("Igual (==)")
console.log(5 == "5") // true, porque realiza coerção de tipo
console.log(5 == 5)// true
console.log(5 == 10)//false

//Estritamente Igual (===)
console.log("Igual (===)")
console.log(5 === "5") // False, porque não realiza coerção de tipo
console.log(5 === 5) //true
console.log(5 === 10)//false

//Desigualdade (!=)
console.log("Desigual (!=)")
console.log(5 != "5") // False, porque realiza coerção de tipo
console.log(5 != 10) //true
console.log(5 != 5)//false

//Estritamente Desigual (!==)
console.log("Estritamente Desigual (!==)")
console.log(5 !== "5") // False, porque não realiza coerção de tipo
console.log(5 !== 10) //true
console.log(5 !== 5)//false

//Maior que (>)
console.log("Maior que (>)")
console.log(10 > 5) // true
console.log(5 > 10) //false
console.log(5 > 5)//false

//Menor que (<)
console.log("Menor que (<)")
console.log(5 < 10) // true
console.log(10 < 5) //false
console.log(5 < 5)//false

//Maior ou Igual (>=)
console.log("Maior ou Igual (>=)")
console.log(10 >= 5) //true
console.log(5 >= 10) //false
console.log(5 >= 5)//false

//Menor ou Igual (<=)
console.log("Menor ou Igual (<=)")
console.log(5 <= 10) //true
console.log(10 <= 5) //false
console.log(5 <= 5)//true


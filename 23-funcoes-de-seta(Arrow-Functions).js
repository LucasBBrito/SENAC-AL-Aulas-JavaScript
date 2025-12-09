/**
 * Funções de seta (Arrow Functions) são uma sintaxe mais curta para escrever funções em JS.
 * Elas não possuem seu próprio contexto de 'this', o que pode ser útil em certas situações
 */

// Exemplo 1: Função de seta simples
const saudacao = () => {
    return "Olá, mundo"
}
console.log(saudacao())

//Exemplo 2:
const soma = (a, b) => {
    return a + b
}
console.log(soma(5, 3))

//Exemplo 3: omissão das chaves e do 'return' para funções de uma unica linha
const multiplicacao = (a, b) => a * b
console.log(multiplicacao(5, 2))
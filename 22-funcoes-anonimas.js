/**
 * Funções anonimas
 * são funções que não possuem um nome definido. Elas são frequentemente usadas como argumentos para outras funções ou atribuidas a variáveis
 */

//Exemplo 1: função anônima atribuida a uma variável
const saudacao = function (nome) {
    return `Olá, ${nome} `
}
console.log(saudacao("Lucas"))

//Exemplo 2: função anônima como argumento para outra função

setTimeout (function(){console.log("Essa mensagem é exibida após 2 segundos")},2000)
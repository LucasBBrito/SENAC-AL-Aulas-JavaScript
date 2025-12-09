/**
 * map() - ele percorre um array e aplica uma função a cada um dos seus elementos
 */

const pessoas = [
    {nome: "Lucas", idade: 28},
    {nome: "Barros", idade: 28},
    {nome: "Adele", idade: 18},
    {nome: "Maria", idade: 17},
]

const nomes = pessoas.map((pessoa) => {return{nome: pessoa.nome}})

console.log(nomes)

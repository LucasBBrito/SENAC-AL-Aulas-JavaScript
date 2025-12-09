/**
 * filter()
 */
const pessoas = [
    {nome: "Lucas", idade: 28},
    {nome: "Barros", idade: 28},
    {nome: "Adele", idade: 18},
    {nome: "Maria", idade: 17},
]

const ComMaisDe18Anos = pessoas.filter((filtrado) => filtrado.idade >=18)

console.log(ComMaisDe18Anos)
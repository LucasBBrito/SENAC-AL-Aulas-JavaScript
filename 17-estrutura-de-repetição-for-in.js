/** 
 * Estrutura de repetição - Parte 2
 * 
 * for in - Percorre os índices ou chaves do objeto/array
 * 
*/

const pessoa = {
    nome: "Lucas",
    idade: 28,
    profissão: "Dev junior",
}
for (const atributo in pessoa) {
    console.log("O atributo " + atributo + " = " + pessoa[atributo])
}
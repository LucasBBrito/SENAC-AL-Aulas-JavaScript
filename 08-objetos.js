// Objetos são coleções de propriedades, onde cada propriedade é uma associação entre uma chave (ou nome) e um valor
let pessoa = {
    nome: "Lucas Barros",
    idade: 28,
    profissao: "desenvolvedor",
    empregado: false,
    saudacao: function () {
        console.log("olá, meu nome é " + this.nome)
    }
}

console.log(pessoa.nome) // Aecssando a propriedade 'nome'
console.log(pessoa.idade)// vendo que tem dentro da propriendade 'idade'
console.log(pessoa.profissao)
console.log(pessoa.empregado)
console.log(pessoa.saudacao)
console.log(pessoa)

pessoa.saudacao()
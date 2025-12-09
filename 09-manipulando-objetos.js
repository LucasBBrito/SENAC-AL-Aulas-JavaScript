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

pessoa.idade = 30 // alterei o valor
pessoa.profissao = "dev senior"

console.log(pessoa)
pessoa.cidade = "arapiraca" // adiciona uma nova propriedade

console.log(pessoa)

delete pessoa.cidade
delete pessoa.saudação
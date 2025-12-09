/**
 * Estrutura de Repetição - parte 3
 * 
 * for of - permite iterar sobre elementos iteráveis (arrays, strings, maps, sets, etc...)
 */

const listaDeEmails = [
    "joao.silva@example.com",
    "maria.alves@example.org,",
    "contato@empresa-exemplo.example.net",
    "suporte+br@example.com",
    "vendas@loja-teste.example.org",
    "ana.moura1988@example.net",
    "rh@recursoshumanos.example.com",
    "dev.team@subdominio.example.org",
    "pedro_oliveira@example.com",
    "notificacoes@servico-teste.example.net",
]

for (let email of listaDeEmails)
    console.log(`Enviando email para ${email}`)

const nome = "Lucas Barros"
for (let char of nome) {
    console.log(char)
}

// obs: for of não funciona com numeros sendo conteudo dos 
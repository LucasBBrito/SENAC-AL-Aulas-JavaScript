/**
 * Estrutura de Repetição - Parte 1
 * 
 *  for
 */
// Inicialização; Condição de parada; Incremento/Decremento

for(let i = 0; i < 5; i++) {
    console.log("Executando o For")
}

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
console.log(listaDeEmails.length)
for (let i = 0; i < listaDeEmails.length; i++) {console.log(`Enviando email para ${listaDeEmails[i]}`)}

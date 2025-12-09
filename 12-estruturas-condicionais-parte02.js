/*
- Estruturas Condicionais - Parte 2

 - switch
 
*/

let fruta = "Jaca"
let frutas = "Maçã"

switch (fruta) {
    case "Maçã": console.log("O valor da maçã é R$ 2,00");
    break;
    case "Banana": console.log("O valor da banana é R$ 1,50");
    break;
    case "Jaca":
    case "Melancia": console.log("O valor da jaca e da melancia é R$ 3,00")
    break;
    default:
        console.log("Desculpa, não temos a fruta");
}
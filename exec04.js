const leia = require("readline-sync");

const nome = leia.question("Digite o seu nome: ")
console.log(`Bem vindo, ${nome}!`);


let numero1 = leia.questionFloat("\nDigite o 1 numero: ");
let numero2 = leia.questionFloat("\nDigite o 2 numero: ");

console.log("\n1 - Soma");
console.log("\n2 - Subtração");
console.log("\n3 - Multiplicação");
console.log("\n4 - Divisão");

let operacao = leia.questionInt("Operacao: ");

let resultado;

switch (operacao) {
    case 1:
        resultado = numero1 + numero2;
        console.log(`${numero1} + ${numero2} = ${resultado}`);
        break;
    case 2:
        resultado = numero1 - numero2;
        console.log(`${numero1} - ${numero2} = ${resultado}`);
        break;
    case 3:
        resultado = numero1 * numero2;
        console.log(`${numero1} * ${numero2} = ${resultado}`);
        break;
    case 4:
        if (numero2 !== 0) {
            resultado = numero1 / numero2;
            console.log(`${numero1} / ${numero2} = ${resultado}`);
        } else {
            console.log("\nNão é possível dividir por zero!");
        }
        break;
    default:
        console.log("\nOperação Inválida!");
}

console.log(`\nObrigado, ${nome}. Até a próxima!`)
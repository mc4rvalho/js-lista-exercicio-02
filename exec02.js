const leia = require("readline-sync");

const nome = leia.question("Digite o seu nome: ")
console.log(`Bem vindo, ${nome}!`);


let numero = leia.questionInt("\nDigite um numero: ");

let parOuImpar;
if (numero % 2 === 0) {
    parOuImpar = "par";
} else {
    parOuImpar = "ímpar";
}

let positivoOuNegativo;
if (numero >= 0) {
    positivoOuNegativo = "positivo";
} else {
    positivoOuNegativo = "negativo";
}

console.log(`\nO Número ${numero} é ${parOuImpar} e ${positivoOuNegativo}!`);

console.log(`\nObrigado, ${nome}. Até a próxima!`)
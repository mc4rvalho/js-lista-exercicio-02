const leia = require("readline-sync");

const nome = leia.question("Digite o seu nome: ")
console.log(`Bem vindo, ${nome}!`);


let a = leia.questionInt("\nDigite o numero A: ");
let b = leia.questionInt("\nDigite o numero B: ");
let c = leia.questionInt("\nDigite o numero C: ");

let soma = a + b;

if (soma > c) {
    console.log(`${a} + ${b} = ${soma} > ${c}`);
    console.log("\nA Soma de A + B é Maior do que C");
} else if (soma < c) {
    console.log(`${a} + ${b} = ${soma} < ${c}`);
    console.log("\nA Soma de A + B é Menor do que C");
} else {
    console.log(`${a} + ${b} = ${soma} = ${c}`);
    console.log("\nA Soma de A + B é Igual a C");
}

console.log(`\nObrigado, ${nome}. Até a próxima!`)
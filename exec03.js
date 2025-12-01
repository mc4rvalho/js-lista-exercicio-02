const leia = require("readline-sync");

const nome = leia.question("Digite o seu nome: ")
console.log(`Bem vindo, ${nome}!`);


console.log("\n1 - Cachorro Quente (R$ 10.00)");
console.log("\n2 - X-Salada (R$ 15.00)");
console.log("\n3 - X-Bacon (R$ 18.00)");
console.log("\n4 - Bauru (R$ 12.00)");
console.log("\n5 - Refrigerante (R$ 8.00)");
console.log("\n6 - Suco de laranja (R$ 13.00)");

let codigo = leia.questionInt("\nCodigo do Produto: ");
let quantidade = leia.questionInt("\nQuantidade: ");

let produto;
let preco;

switch (codigo) {
    case 1:
        produto = "Cachorro Quente";
        preco = 10.00;
        break;
    case 2:
        produto = "X-Salada";
        preco = 15.00;
        break;
    case 3:
        produto = "X-Bacon";
        preco = 18.00;
        break;
    case 4:
        produto = "Bauru";
        preco = 12.00;
        break;
    case 5:
        produto = "Refrigerante";
        preco = 8.00;
        break;
    case 6:
        produto = "Suco de laranja";
        preco = 13.00;
        break;
    default:
        console.log("\nOpção inválida!");
        process.exit(0);
}

let valorTotal = quantidade * preco;

console.log(`\nProduto: ${produto}`);
console.log(`\nValor total: R$ ${valorTotal.toFixed(2)}`);

console.log(`\nObrigado, ${nome}. Até a próxima!`)
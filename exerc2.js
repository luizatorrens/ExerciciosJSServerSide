const readline = require("readline");

// Funções de conversão
function cincunferencia(raio) {
  return 2 * Math.PI * raio
}

function area(raio) {
  return Math.PI * (raio ** 2);
}

// Interface para entrada de dados
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("O que vc deseja calcular?:");
console.log("1 - Circunferência");
console.log("2 - Área");

rl.question("Digite a opção (1 ou 2): ", (opcao) => {
  if (opcao === "1") {
    rl.question("Digite o raio do círculo: ", (raio) => {
      console.log(`Circunferência = ${cincunferencia(raio)}`);
      rl.close();
    });
  } else if (opcao === "2") {
    rl.question("Digite o raio do círculo: ", (raio) => {
      console.log(`Área = ${area(raio)}`);
      rl.close();
    });
  } else {
    console.log("Opção inválida!");
    rl.close();
  }
});

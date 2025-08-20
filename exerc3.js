const readline = require("readline");

function inverterNumero(num) {
    return Number(String(num).split("").reverse().join(""));
  }

// Interface para entrada de dados
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Digite o número que deseja inverter: ", (numero) => {
      console.log(`Número ao contrário: ${inverterNumero(numero)}`);
      rl.close();
});
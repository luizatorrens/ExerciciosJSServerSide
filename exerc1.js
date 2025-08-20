const readline = require("readline");

// Funções de conversão
function celsiusParaFahrenheit(celsius) {
  return (celsius * 9 / 5) + 32;
}

function fahrenheitParaCelsius(fahrenheit) {
  return (fahrenheit - 32) * 5 / 9;
}

// Interface para entrada de dados
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("Escolha o tipo de conversão:");
console.log("1 - Celsius para Fahrenheit");
console.log("2 - Fahrenheit para Celsius");

rl.question("Digite a opção (1 ou 2): ", (opcao) => {
  if (opcao === "1") {
    rl.question("Digite a temperatura em Celsius: ", (celsius) => {
      console.log(`${celsius}°C = ${celsiusParaFahrenheit(parseFloat(celsius)).toFixed(2)}°F`);
      rl.close();
    });
  } else if (opcao === "2") {
    rl.question("Digite a temperatura em Fahrenheit: ", (fahrenheit) => {
      console.log(`${fahrenheit}°F = ${fahrenheitParaCelsius(parseFloat(fahrenheit)).toFixed(2)}°C`);
      rl.close();
    });
  } else {
    console.log("Opção inválida!");
    rl.close();
  }
});

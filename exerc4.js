const readline = require("readline");

function ehPalindromo(palavra) {
    const limpa = palavra.toLowerCase().replace(/\s+/g, '');
    const invertida = limpa.split('').reverse().join('');
    
    return limpa === invertida;
}

// Interface para entrada de dados
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Digite a palavra e te direi se é um palíndromo!", (palavra) => {
    if (ehPalindromo(palavra)) {
        console.log(`é um palíndromo`);
    } else {
        console.log(`não é um palíndromo`);
    }
    rl.close();
});
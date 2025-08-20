const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
  });
  
  // Função para converter hora de 24h para 12h
  function converterPara12Horas(hora24, minuto) {
    let periodo = 'A'; // A = AM, P = PM
    let hora12 = hora24;
  
    if (hora24 === 0) {
      hora12 = 12; // meia-noite
    } else if (hora24 === 12) {
      periodo = 'P';
      hora12 = 12; // meio-dia
    } else if (hora24 > 12) {
      periodo = 'P';
      hora12 = hora24 - 12;
    }
  
    return { hora: hora12, minuto, periodo };
  }
  
  // Função para exibir o resultado
  function exibirHora12({ hora, minuto, periodo }) {
    console.log(`${hora}:${minuto.toString().padStart(2, '0')} ${periodo}.M.`);
  }
  
  // Loop principal
  function perguntarHora() {
    readline.question('Digite a hora (0-23): ', horaInput => {
      const hora = parseInt(horaInput);
  
      readline.question('Digite os minutos (0-59): ', minutoInput => {
        const minuto = parseInt(minutoInput);
  
        const horaConvertida = converterPara12Horas(hora, minuto);
        exibirHora12(horaConvertida);
  
        readline.question('Deseja converter outra hora? (s/n): ', resposta => {
          if (resposta.toLowerCase() === 's') {
            perguntarHora(); // repete o loop
          } else {
            console.log('Programa encerrado.');
            readline.close();
          }
        });
      });
    });
  }
  
  // Inicia o programa
  perguntarHora();
  
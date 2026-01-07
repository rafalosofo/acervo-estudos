// Define o tempo total em segundos (10 minutos * 60 segundos)
let tempoRestante = 10 * 60;

// Pega o elemento da tela onde o tempo será mostrado
const timerElement = document.getElementById('timer');

// Função que atualiza o contador a cada segundo
function atualizarContador() {
    // Calcula minutos e segundos restantes
    const minutos = Math.floor(tempoRestante / 60);
    let segundos = tempoRestante % 60;

    // Adiciona um zero na frente se os segundos forem menores que 10 (ex: 09, 08...)
    segundos = segundos < 10 ? '0' + segundos : segundos;

    // Mostra o tempo formatado na tela (MM:SS)
    timerElement.textContent = `${minutos}:${segundos}`;

    // Diminui 1 segundo do tempo total
    tempoRestante--;

    // Se o tempo acabar, para o contador
    if (tempoRestante < 0) {
        clearInterval(intervalo);
        timerElement.textContent = "00:00";
        // Opcional: Você poderia mudar a cor do texto aqui para cinza, por exemplo.
        timerElement.style.color = "#999";
    }
}

// Inicia a contagem regressiva, chamando a função 'atualizarContador' a cada 1000 milissegundos (1 segundo)
const intervalo = setInterval(atualizarContador, 1000);

// Chama a função uma vez imediatamente para não esperar 1 segundo para aparecer o tempo inicial
atualizarContador();
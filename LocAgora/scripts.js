// Seleciona elementos existentes no HTML
const circulo = document.querySelector(".circulo");
const botoes = document.querySelectorAll("button"); // Todos os botões, incluindo WhatsApp e Contato

/**
 * Função para mudar a cor do círculo e dos botões
 * @param {string} cor - cor desejada em hex, rgb ou hsl
 */
function mudarCor(cor) {
    // Altera a cor do círculo
    circulo.style.backgroundColor = cor;

    // Altera a cor de todos os botões da página
    botoes.forEach(botao => {
        botao.style.backgroundColor = cor;
    });
}

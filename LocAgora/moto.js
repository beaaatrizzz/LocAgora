const circulo = document.querySelector(".circulo");
const cards = document.querySelectorAll(".card-produto");
const botoesAdicionar = document.querySelectorAll(".btn-adicionar");

// ⭐ Efeito do círculo mudando de cor ao passar o mouse
cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        const cor = card.getAttribute("data-cor");
        circulo.style.backgroundColor = cor;
        circulo.style.clipPath = "circle(230px at 0% 0%)";
    });
    
    card.addEventListener("mouseleave", () => {
        circulo.style.backgroundColor = "#017143";
        circulo.style.clipPath = "circle(180px at 0% 0%)";
    });
});

// ⭐ Função de pedir via WhatsApp
botoesAdicionar.forEach(botao => {
    botao.addEventListener("click", () => {
        const moto = botao.getAttribute("data-moto");
        const numeroWhatsApp = "5531984775133"; // <-- COLOQUE SEU NÚMERO AQUI
        const mensagem = `Olá! Gostaria da moto ${moto}.`;

        const url = `https://wa.me/${5531984775133}?text=${encodeURIComponent(mensagem)}`;
        window.open(url, "_blank");
    });
});

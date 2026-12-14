// FUNCIONALIDADES DO SITE YAHWEH SEGUROS

console.log("Yahweh Seguros: site iniciado!");

// MENU PARA CELULAR

const botaoMenu = document.getElementById("botao-menu");
const menu = document.getElementById("menu");

if (botaoMenu && menu) {

    botaoMenu.addEventListener("click", function() {

        menu.classList.toggle("ativo");

        const menuAberto = menu.classList.contains("ativo");

        botaoMenu.textContent = menuAberto ? "✕" : "☰";

        botaoMenu.setAttribute("aria-expanded", menuAberto ? "true" : "false");
        botaoMenu.setAttribute("aria-label", menuAberto ? "Fechar menu" : "Abrir menu");

    });

    // FECHAR MENU AO CLICAR EM UM LINK

    menu.querySelectorAll("a").forEach(function(link) {

        link.addEventListener("click", function() {

            menu.classList.remove("ativo");
            botaoMenu.textContent = "☰";
            botaoMenu.setAttribute("aria-expanded", "false");
            botaoMenu.setAttribute("aria-label", "Abrir menu");

        });

    });

}
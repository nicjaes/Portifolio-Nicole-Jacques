const botaoTema = document.querySelector("#botao-tema");
const botaoIdioma = document.querySelector("#botao-idioma");

const temaSalvo = localStorage.getItem("tema");

if (temaSalvo === "escuro") {
    document.body.classList.add("tema-escuro");
}

function atualizarBotaoTema() {
    if (document.body.classList.contains("tema-escuro")) {
        botaoTema.textContent = "☀";
        botaoTema.setAttribute("aria-label", "Ativar modo claro");
    } else {
        botaoTema.textContent = "☾";
        botaoTema.setAttribute("aria-label", "Ativar modo escuro");
    }
}

atualizarBotaoTema();

botaoTema.addEventListener("click", function () {
    document.body.classList.toggle("tema-escuro");

    const estaEscuro = document.body.classList.contains("tema-escuro");
    localStorage.setItem("tema", estaEscuro ? "escuro" : "claro");
    atualizarBotaoTema();
});

function aplicarIdioma(idioma) {
    const textos = document.querySelectorAll("[data-pt][data-en]");

    textos.forEach(function (elemento) {
        if (idioma === "en") {
            elemento.textContent = elemento.dataset.en;
        } else {
            elemento.textContent = elemento.dataset.pt;
        }
    });

    document.documentElement.lang = idioma === "en" ? "en" : "pt-BR";
    botaoIdioma.textContent = idioma === "en" ? "PT" : "EN";
    botaoIdioma.setAttribute("aria-label", idioma === "en" ? "Mudar para português" : "Switch to English");
    localStorage.setItem("idioma", idioma);
}

aplicarIdioma(localStorage.getItem("idioma") || "pt");

botaoIdioma.addEventListener("click", function () {
    const idiomaAtual = document.documentElement.lang;
    aplicarIdioma(idiomaAtual === "pt-BR" ? "en" : "pt");
});

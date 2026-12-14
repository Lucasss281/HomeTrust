/* =====================================================
   MODO CLARO / ESCURO (usado nas três páginas)
   1. Ao abrir: usa o modo que a pessoa escolheu da última vez
   2. Botão do header: troca de modo

   É carregado no <head>, antes de a página aparecer, para
   não se ver um clarão branco quando o modo é o escuro.
   As cores de cada modo estão no css/estilo.css (claro)
   e no css/tema.css (escuro).
===================================================== */


/* Guardar escolhas no browser (localStorage). Se o browser não deixar,
   o site funciona na mesma, só não se lembra da escolha. */
function lerEscolha(nome) {
    try { return localStorage.getItem(nome); } catch (erro) { return null; }
}

function guardarEscolha(nome, valor) {
    try { localStorage.setItem(nome, valor); } catch (erro) { /* fica por guardar */ }
}


/* -----------------------------------------------------
   1. AO ABRIR A PÁGINA
----------------------------------------------------- */

function aplicarTema(tema) {
    document.documentElement.dataset.tema = tema;
}

aplicarTema(lerEscolha("tema") === "escuro" ? "escuro" : "claro");


/* -----------------------------------------------------
   2. BOTÃO DO HEADER
   O botão só existe depois de a página ser lida, por isso
   espera-se pelo DOMContentLoaded.
----------------------------------------------------- */

/* círculo que começa no botão e cresce até tapar a página toda */
function abrirCirculo(botao) {

    const caixa = botao.getBoundingClientRect();
    const x = caixa.left + caixa.width / 2;
    const y = caixa.top + caixa.height / 2;

    /* distância do botão até ao canto mais longe (teorema de Pitágoras) */
    const raio = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
    );

    const centro = " at " + x + "px " + y + "px)";

    document.documentElement.animate(
        { clipPath: ["circle(0px" + centro, "circle(" + raio + "px" + centro] },
        { duration: 900, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" }
    );

    /* o sol ou a lua roda enquanto aparece */
    botao.querySelectorAll(".icone").forEach(function (icone) {
        icone.animate(
            { transform: ["rotate(-120deg) scale(0.3)", "none"] },
            { duration: 700, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
    });
}

document.addEventListener("DOMContentLoaded", function () {

    const botao = document.getElementById("botao-tema");

    function atualizarBotao() {
        botao.setAttribute("aria-pressed", document.documentElement.dataset.tema === "escuro");
    }

    atualizarBotao();

    botao.addEventListener("click", function () {

        const novo = document.documentElement.dataset.tema === "escuro" ? "claro" : "escuro";

        function trocar() {
            aplicarTema(novo);
            atualizarBotao();
        }

        guardarEscolha("tema", novo);

        /* sem animação: se o browser não souber fazer ou se a pessoa
           tiver pedido menos movimento no computador */
        const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (!document.startViewTransition || semMovimento) {
            trocar();
            return;
        }

        /* O browser tira uma "fotografia" da página antiga e põe a nova
           por cima. A nova só se vê dentro de um círculo, que cresce. */
        document.startViewTransition(trocar).ready.then(function () {
            abrirCirculo(botao);
        }).catch(function () { /* animação interrompida: o modo muda na mesma */ });
    });
});

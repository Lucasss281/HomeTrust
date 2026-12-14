/* =====================================================
   SCRIPT DO SITE (usado nas três páginas)
   1. Marcar no header a secção que está a ser vista
   2. Separadores "Sou inquilino / Sou senhorio"
   3. Animações ao fazer scroll
   4. Passos que se desenham
   5. Números a contar
   6. Sombra do header
   7. Menu nos ecrãs pequenos
===================================================== */


/* -----------------------------------------------------
   1. MENU DO HEADER
   Só os links que começam por "#" (secções desta página).
----------------------------------------------------- */

const linksMenu = document.querySelectorAll('.menu a[href^="#"]');

const observadorMenu = new IntersectionObserver(function (entradas) {

    entradas.forEach(function (entrada) {

        if (entrada.isIntersecting) {

            linksMenu.forEach(function (link) {
                link.classList.remove("atual");

                if (link.getAttribute("href") === "#" + entrada.target.id) {
                    link.classList.add("atual");
                }
            });
        }
    });

}, { rootMargin: "-40% 0px -55% 0px" });

linksMenu.forEach(function (link) {
    const secao = document.querySelector(link.getAttribute("href"));

    if (secao) {
        observadorMenu.observe(secao);
    }
});


/* -----------------------------------------------------
   2. SEPARADORES
----------------------------------------------------- */

const separadores = document.querySelectorAll(".separador");

separadores.forEach(function (botao) {

    botao.addEventListener("click", function () {

        separadores.forEach(function (outro) {
            outro.classList.remove("ativo");
            outro.setAttribute("aria-selected", "false");
            document.getElementById(outro.dataset.painel).hidden = true;
        });

        botao.classList.add("ativo");
        botao.setAttribute("aria-selected", "true");
        document.getElementById(botao.dataset.painel).hidden = false;
    });
});


/* -----------------------------------------------------
   3. ANIMAÇÕES AO FAZER SCROLL
   Os elementos começam invisíveis (classe "animar") e
   aparecem quando entram no ecrã (classe "visivel").
----------------------------------------------------- */

/* Se o computador pedir menos movimento, não animamos nada */
const menosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Grupos de cartões: dentro de cada grupo entram um a um */
const grupos = [
    ".bloco-cabecalho",
    ".faixa > div",
    ".separadores",
    ".passos-nota li",
    ".fiabilidade .papeis li",
    ".docs-nota",
    ".criterios-titulo",
    ".criterios > *",
    ".nota",
    ".destaques > div",
    ".funcoes li",
    ".faixa-inquilino",
    ".planos",
    ".areas > article",
    ".projeto",
    ".equipa article"
];

const observadorAnimar = new IntersectionObserver(function (entradas) {

    entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            observadorAnimar.unobserve(entrada.target);
        }
    });

}, { threshold: 0.15 });

if (!menosMovimento) {

    grupos.forEach(function (seletor) {

        document.querySelectorAll(seletor).forEach(function (elemento) {

            /* posição do elemento entre os irmãos (0, 1, 2...) para o atraso */
            const posicao = Array.from(elemento.parentElement.children).indexOf(elemento);

            elemento.classList.add("animar");
            elemento.style.setProperty("--atraso", Math.min(posicao, 7) * 0.08 + "s");

            observadorAnimar.observe(elemento);
        });
    });
}


/* -----------------------------------------------------
   4. PASSOS QUE SE DESENHAM
   Quando a linha de passos aparece, os números crescem e
   a linha entre eles desenha-se. Ao mudar de separador
   a animação repete-se.
----------------------------------------------------- */

const observadorPassos = new IntersectionObserver(function (entradas) {

    entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("desenhar");
        }
    });

}, { threshold: 0.3 });

document.querySelectorAll(".linha-passos").forEach(function (lista) {
    if (menosMovimento) {
        lista.classList.add("desenhar");
    } else {
        observadorPassos.observe(lista);
    }
});

separadores.forEach(function (botao) {

    botao.addEventListener("click", function () {

        const painel = document.getElementById(botao.dataset.painel);

        painel.classList.remove("desenhar");
        void painel.offsetWidth;          /* obriga o browser a "reiniciar" a animação */
        painel.classList.add("desenhar");
    });
});


/* -----------------------------------------------------
   5. NÚMEROS A CONTAR
   Ex.: <strong data-contar="85">85</strong> conta de 0 até 85.
   Só muda o primeiro texto (o "/100" fica igual).
----------------------------------------------------- */

function contar(elemento) {

    const final = Number(elemento.dataset.contar);
    const texto = elemento.firstChild;
    const duracao = 1200;   /* milissegundos */
    let inicio = null;

    function passo(agora) {

        if (inicio === null) inicio = agora;

        const progresso = Math.min((agora - inicio) / duracao, 1);
        const suave = 1 - Math.pow(1 - progresso, 3);   /* abranda no fim */

        texto.nodeValue = Math.round(final * suave);

        if (progresso < 1) {
            requestAnimationFrame(passo);
        }
    }

    requestAnimationFrame(passo);
}

const observadorContar = new IntersectionObserver(function (entradas) {

    entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
            contar(entrada.target);
            observadorContar.unobserve(entrada.target);
        }
    });

}, { threshold: 0.6 });

if (!menosMovimento) {
    document.querySelectorAll("[data-contar]").forEach(function (numero) {
        numero.firstChild.nodeValue = "0";
        observadorContar.observe(numero);
    });
}


/* -----------------------------------------------------
   6. SOMBRA DO HEADER
----------------------------------------------------- */

const cabecalho = document.querySelector(".cabecalho");

function atualizarCabecalho() {
    cabecalho.classList.toggle("com-sombra", window.scrollY > 10);
}

window.addEventListener("scroll", atualizarCabecalho);
atualizarCabecalho();


/* -----------------------------------------------------
   7. MENU NOS ECRÃS PEQUENOS
   O botão das três riscas abre e fecha o menu. No
   computador o botão está escondido (css/responsivo.css).
----------------------------------------------------- */

const menu = document.getElementById("menu");
const botaoMenu = document.getElementById("botao-menu");

function abrirMenu(aberto) {
    menu.classList.toggle("aberto", aberto);
    botaoMenu.setAttribute("aria-expanded", aberto);
}

botaoMenu.addEventListener("click", function () {
    abrirMenu(!menu.classList.contains("aberto"));
});

/* fecha ao escolher um link, ao carregar fora e na tecla Esc */
document.addEventListener("click", function (evento) {
    if (evento.target.closest("#menu a") || !evento.target.closest("#menu, #botao-menu")) abrirMenu(false);
});

document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && menu.classList.contains("aberto")) {
        abrirMenu(false);
        botaoMenu.focus();
    }
});

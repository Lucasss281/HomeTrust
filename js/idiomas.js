/* =====================================================
   IDIOMAS (usado nas três páginas)
   1. Idiomas que o site tem
   2. Traduzir uma frase e um preço
   3. Traduzir a página
   4. Botão do header

   As traduções estão no js/textos.js. O HTML está sempre em
   português: este ficheiro troca as frases, sem recarregar
   a página. O idioma escolhido fica guardado no browser.
===================================================== */


/* -----------------------------------------------------
   1. IDIOMAS
   "lugar" é a posição da tradução dentro de cada linha do
   js/textos.js. O português não tem, porque é o original.
----------------------------------------------------- */

const IDIOMAS = {
    pt: { codigo: "pt-PT" },
    en: { codigo: "en-GB", lugar: 0 },
    fr: { codigo: "fr-FR", lugar: 1 },
    es: { codigo: "es-ES", lugar: 2 }
};

/* lerEscolha vem do js/tema.js */
let idioma = IDIOMAS[lerEscolha("idioma")] ? lerEscolha("idioma") : "pt";


/* -----------------------------------------------------
   2. TRADUZIR UMA FRASE E UM PREÇO
   t("Faltam {n} pontos", { n: 10 }) dá "Faltam 10 pontos"
   em português e "10 points short" em inglês.
----------------------------------------------------- */

function t(frase, valores) {

    let texto = frase;

    if (idioma !== "pt" && TEXTOS[frase]) {
        texto = TEXTOS[frase][IDIOMAS[idioma].lugar];
    }

    for (const nome in valores) {
        texto = texto.replace("{" + nome + "}", valores[nome]);
    }

    /* em francês há um espaço antes destes sinais:   é um espaço
       que não deixa o sinal cair sozinho na linha de baixo */
    if (idioma === "fr") texto = texto.replace(/ ([?:%€])/g, " $1");

    return texto;
}

/* "1 150 €" escreve-se "€1,150" em inglês e "1.150 €" em espanhol */
function preco(valor) {
    if (idioma === "en") return "€" + valor.replace(" €", "").replace(" ", ",");
    if (idioma === "es") return valor.replace(/(\d) (\d)/, "$1.$2");
    return valor;
}


/* -----------------------------------------------------
   3. TRADUZIR A PÁGINA
   Ao abrir, procura todas as frases que estão no TEXTOS e
   guarda-as com o original em português. Para mudar de
   idioma basta percorrer essa lista.
----------------------------------------------------- */

const frasesDaPagina = [];

/* o HTML tem mudanças de linha e espaços a mais: fica só a frase */
function limpar(texto) {
    return texto.trim().replace(/\s+/g, " ");
}

function juntarTextos() {

    const visita = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);

    while (visita.nextNode()) {

        const no = visita.currentNode;
        const frase = limpar(no.nodeValue);

        if (TEXTOS[frase]) {
            /* o original guarda os espaços à volta, para as palavras não colarem */
            const original = no.nodeValue;
            frasesDaPagina.push({
                frase: frase,
                escrever: function (texto) {
                    no.nodeValue = original.match(/^\s*/)[0] + texto + original.match(/\s*$/)[0];
                }
            });
        }
    }
}

/* textos que não se veem no ecrã ou que estão dentro dos campos */
function juntarAtributos() {

    ["aria-label", "aria-description", "placeholder", "alt", "content"].forEach(function (atributo) {

        document.querySelectorAll("[" + atributo + "]").forEach(function (elemento) {

            const frase = elemento.getAttribute(atributo);

            if (TEXTOS[frase]) {
                frasesDaPagina.push({
                    frase: frase,
                    escrever: function (texto) { elemento.setAttribute(atributo, texto); }
                });
            }
        });
    });
}

function traduzirPagina() {

    frasesDaPagina.forEach(function (item) {
        item.escrever(t(item.frase));
    });

    document.documentElement.lang = IDIOMAS[idioma].codigo;
    document.getElementById("idioma-atual").textContent = idioma.toUpperCase();

    document.querySelectorAll("[data-idioma]").forEach(function (botao) {
        botao.setAttribute("aria-pressed", botao.dataset.idioma === idioma);
    });
}

juntarTextos();
juntarAtributos();
traduzirPagina();


/* -----------------------------------------------------
   4. BOTÃO DO HEADER
----------------------------------------------------- */

const listaIdiomas = document.getElementById("idiomas");

document.querySelectorAll("[data-idioma]").forEach(function (botao) {

    botao.addEventListener("click", function () {

        idioma = botao.dataset.idioma;
        guardarEscolha("idioma", idioma);
        traduzirPagina();

        /* avisa o inicio.js e o senhorio.js, que têm textos feitos pelo JavaScript */
        document.dispatchEvent(new Event("idioma"));

        listaIdiomas.open = false;
        listaIdiomas.querySelector("summary").focus();
    });
});

/* fecha a lista ao carregar fora dela ou na tecla Esc */
document.addEventListener("click", function (evento) {
    if (!listaIdiomas.contains(evento.target)) listaIdiomas.open = false;
});

document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && listaIdiomas.open) {
        listaIdiomas.open = false;
        listaIdiomas.querySelector("summary").focus();
    }
});

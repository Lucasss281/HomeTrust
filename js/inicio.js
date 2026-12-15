/* =====================================================
   INÍCIO INTERATIVO (só na página hometrust.html)
   1. Escolher a casa: muda a fotografia e os dados
   2. Marcar documentos: muda a nota
   3. Comparar a nota com a que o senhorio pede
   As casas e os pontos vêm do js/casas.js.
===================================================== */

const miniaturas = document.querySelectorAll(".miniaturas button");
const fotografias = document.querySelectorAll(".fundo-foto");
const documentos = document.querySelectorAll(".documentos input");

let casaEscolhida = CASAS[0];
let notaNoEcra = 0;          /* o número que se está a ver enquanto conta */
let contagem = null;


/* -----------------------------------------------------
   1. ESCOLHER A CASA
   data-casa liga a miniatura, a fotografia e a lista CASAS.
----------------------------------------------------- */

function escolherCasa(id) {

    casaEscolhida = CASAS.find(function (casa) { return casa.id === id; });

    miniaturas.forEach(function (botao) {
        const ativa = botao.dataset.casa === id;
        botao.classList.toggle("ativa", ativa);
        botao.setAttribute("aria-pressed", ativa);
    });

    /* as três fotografias estão umas por cima das outras: só se vê a ativa */
    fotografias.forEach(function (foto) {
        foto.classList.toggle("ativa", foto.dataset.casa === id);
    });

    document.getElementById("placa-nome").textContent = t(casaEscolhida.nome);
    document.getElementById("placa-local").textContent = casaEscolhida.local + " · " + t(casaEscolhida.detalhe);
    document.getElementById("placa-renda").textContent = preco(casaEscolhida.renda) + t("/mês");
    document.getElementById("placa-area").textContent = casaEscolhida.area;
    document.getElementById("placa-quartos").textContent = parseInt(casaEscolhida.quartos);
    document.getElementById("placa-minima").textContent = casaEscolhida.minima;

    comparar();
}

miniaturas.forEach(function (botao) {
    botao.addEventListener("click", function () {
        escolherCasa(botao.dataset.casa);
    });
});


/* -----------------------------------------------------
   2. MARCAR DOCUMENTOS
   A nota é a taxa de esforço mais os documentos marcados.
----------------------------------------------------- */

function calcularNota() {

    let total = PONTOS.esforco;

    documentos.forEach(function (caixa) {
        if (caixa.checked) total += PONTOS[caixa.value];
    });

    return total;
}

documentos.forEach(function (caixa) {
    caixa.addEventListener("change", comparar);
});


/* -----------------------------------------------------
   3. COMPARAR COM A NOTA MÍNIMA
----------------------------------------------------- */

function comparar() {

    const nota = calcularNota();
    const falta = casaEscolhida.minima - nota;
    const resultado = document.getElementById("resultado");

    resultado.textContent = falta > 0 ? t("Faltam {n} pontos", { n: falta }) : t("Pode candidatar-se");
    resultado.classList.toggle("falta", falta > 0);

    document.getElementById("medidor-nota").style.width = nota + "%";
    document.getElementById("medidor-minima").style.left = casaEscolhida.minima + "%";

    contarAte(nota);
}

/* o número sobe ou desce até à nota nova */
function contarAte(final) {

    const sitio = document.getElementById("nota-inicio");
    const inicial = notaNoEcra;
    const duracao = 500;   /* milissegundos */
    let inicio = null;

    cancelAnimationFrame(contagem);

    /* menosMovimento vem do script.js */
    if (menosMovimento) {
        notaNoEcra = final;
        sitio.textContent = final;
        return;
    }

    function passo(agora) {
        if (inicio === null) inicio = agora;
        const progresso = Math.min((agora - inicio) / duracao, 1);
        notaNoEcra = Math.round(inicial + (final - inicial) * progresso);
        sitio.textContent = notaNoEcra;
        if (progresso < 1) contagem = requestAnimationFrame(passo);
    }

    contagem = requestAnimationFrame(passo);
}


/* Ao abrir a página: Cascais, com os documentos já marcados no HTML */
escolherCasa("cascais");

/* Ao mudar de idioma escreve outra vez os dados da casa (a função t está no js/idiomas.js) */
document.addEventListener("idioma", function () {
    escolherCasa(casaEscolhida.id);
});

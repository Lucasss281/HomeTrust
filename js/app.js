/* =====================================================
   DEMONSTRAÇÃO DA APLICAÇÃO (só na página app.html)
   1. Dados de exemplo
   2. Mudar de ecrã
   3. Lista de casas, procura e filtros
   4. Anúncio aberto
   5. Candidaturas
   6. Fotografar o IRS (a nota sobe)
   7. Percurso em três passos
   8. Começar do zero
===================================================== */


/* -----------------------------------------------------
   1. DADOS DE EXEMPLO
   Para juntar uma casa basta copiar um bloco { ... }.
   A imagem pode ser um .svg ou uma fotografia .jpg.
----------------------------------------------------- */

const CASAS = [
    {
        id: "cascais", nome: "Moradia T3", tipo: "T3", local: "Cascais", renda: "1 150 €",
        area: "120 m²", quartos: "3 quartos", minima: 70, imagem: "img/casas/cascais.svg",
        texto: "Moradia com jardim e piscina, a poucos minutos da praia."
    },
    {
        id: "lisboa", nome: "Apartamento T2", tipo: "T2", local: "Lisboa", renda: "1 100 €",
        area: "78 m²", quartos: "2 quartos", minima: 90, imagem: "img/casas/lisboa.svg",
        texto: "Segundo andar num prédio de azulejo, perto do metro."
    },
    {
        id: "samora", nome: "Casa térrea T1", tipo: "T1", local: "Samora Correia", renda: "650 €",
        area: "55 m²", quartos: "1 quarto", minima: 50, imagem: "img/casas/samora.svg",
        texto: "Casa caiada com quintal, numa rua calma."
    }
];

const PONTOS_IRS = 15;

/* O que muda durante a demonstração */
let nota = 85;
let irsEntregue = false;
let casaAberta = null;
let tipoEscolhido = "todas";
let candidaturas = [];       /* casas a que já se candidatou */
let passosFeitos = [];       /* passos do percurso já feitos */

/* Atalho para document.getElementById */
function el(id) {
    return document.getElementById(id);
}


/* -----------------------------------------------------
   2. MUDAR DE ECRÃ
   Um botão com data-ecra="nota" mostra o #ecra-nota.
----------------------------------------------------- */

const vidro = el("vidro");

function mostrarEcra(nome) {

    vidro.querySelectorAll(".ecra").forEach(function (ecra) {
        ecra.hidden = ecra.id !== "ecra-" + nome;
    });

    el("ecra-" + nome).scrollTop = 0;
    el("sucesso").hidden = true;

    /* o anúncio e a câmara ocupam o ecrã todo, sem barra em baixo */
    el("barra").hidden = nome === "anuncio" || nome === "camara";

    /* horas a branco nos ecrãs escuros */
    vidro.classList.toggle("barra-clara", nome === "camara" || nome === "nota");
    vidro.classList.toggle("fundo-sistema", ["casas", "candidaturas", "documentos"].includes(nome));

    vidro.querySelectorAll(".barra button").forEach(function (botao) {
        const ativo = botao.dataset.ecra === nome;
        botao.classList.toggle("ativo", ativo);
        botao.setAttribute("aria-pressed", ativo);
    });
}

vidro.querySelectorAll("[data-ecra]").forEach(function (botao) {
    botao.addEventListener("click", function () {
        mostrarEcra(botao.dataset.ecra);
    });
});


/* -----------------------------------------------------
   3. LISTA DE CASAS, PROCURA E FILTROS
----------------------------------------------------- */

/* tira os acentos e as maiúsculas, para "agua" encontrar "Água" */
function simplificar(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function desenharCasas() {

    const procura = simplificar(el("procura").value.trim());

    const visiveis = CASAS.filter(function (casa) {
        const tipoCerto = tipoEscolhido === "todas" || casa.tipo === tipoEscolhido;
        const textoCerto = simplificar(casa.nome + " " + casa.local).includes(procura);
        return tipoCerto && textoCerto;
    });

    el("lista-casas").innerHTML = visiveis.map(function (casa) {

        const falta = casa.minima - nota;
        const selo = falta > 0
            ? '<span class="selo-nota falta">Faltam ' + falta + " pontos</span>"
            : '<span class="selo-nota">Pode candidatar-se</span>';

        return '<button type="button" class="casa-cartao" data-casa="' + casa.id + '">'
            + '<span class="casa-foto"><img src="' + casa.imagem + '" alt="">' + selo + "</span>"
            + '<span class="casa-linha"><span>' + casa.nome + "</span><span>" + casa.renda + "</span></span>"
            + '<span class="casa-sub"><span>' + casa.local + "</span><span>por mês</span></span>"
            + "</button>";
    }).join("");

    el("sem-casas").hidden = visiveis.length > 0;
}

/* um só "click" na lista serve para todos os cartões */
el("lista-casas").addEventListener("click", function (evento) {
    const cartao = evento.target.closest("[data-casa]");
    if (cartao) abrirAnuncio(cartao.dataset.casa);
});

el("procura").addEventListener("input", desenharCasas);

const filtros = document.querySelectorAll("[data-filtro]");

function escolherTipo(tipo) {

    tipoEscolhido = tipo;

    filtros.forEach(function (filtro) {
        const ativo = filtro.dataset.filtro === tipo;
        filtro.classList.toggle("ativo", ativo);
        filtro.setAttribute("aria-pressed", ativo);
    });

    desenharCasas();
}

filtros.forEach(function (filtro) {
    filtro.addEventListener("click", function () {
        escolherTipo(filtro.dataset.filtro);
    });
});


/* -----------------------------------------------------
   4. ANÚNCIO ABERTO
   Compara a nota do inquilino com a nota mínima da casa.
----------------------------------------------------- */

function abrirAnuncio(id) {

    casaAberta = CASAS.find(function (casa) { return casa.id === id; });

    ["nome", "local", "quartos", "area", "renda", "texto"].forEach(function (campo) {
        el("anuncio-" + campo).textContent = casaAberta[campo];
    });

    el("anuncio-foto").src = casaAberta.imagem;

    const falta = casaAberta.minima - nota;
    const jaEnviada = candidaturas.includes(casaAberta);

    el("regua").classList.toggle("falta", falta > 0);
    el("regua-nota").style.width = nota + "%";
    el("regua-minima").style.left = casaAberta.minima + "%";
    el("regua-frase").textContent = falta > 0
        ? "O senhorio pede " + casaAberta.minima + ". Entregue o IRS para subir a nota."
        : "O senhorio pede " + casaAberta.minima + ". Pode candidatar-se.";

    el("candidatar").disabled = falta > 0 || jaEnviada;
    el("candidatar").textContent = jaEnviada ? "Já enviada" : "Candidatar-me";

    mostrarEcra("anuncio");
    el("anuncio-nome").focus({ preventScroll: true });

    if (id === "lisboa") marcarPasso(1);
}


/* -----------------------------------------------------
   5. CANDIDATURAS
----------------------------------------------------- */

function desenharCandidaturas() {

    /* as novas ficam em cima; a última é um exemplo que já lá estava */
    const lista = candidaturas.map(function (casa) {
        return { nome: casa.nome, local: casa.local, renda: casa.renda, imagem: casa.imagem, fase: 1 };
    }).reverse();

    lista.push({ nome: "Estúdio T0", local: "Benavente", renda: "480 €", imagem: "img/casas/samora.svg", fase: 2 });

    el("lista-candidaturas").innerHTML = lista.map(function (item) {

        const fases = ["Enviada", "Vista", "Resposta"].map(function (fase, posicao) {
            return "<li" + (posicao < item.fase ? ' class="feita"' : "") + ">" + fase + "</li>";
        }).join("");

        return '<article class="candidatura"><div class="candidatura-topo">'
            + '<img src="' + item.imagem + '" alt="">'
            + "<div><b>" + item.nome + "</b><small>" + item.local + ", " + item.renda + " por mês</small></div>"
            + '</div><ol class="fases">' + fases + "</ol></article>";
    }).join("");
}

el("candidatar").addEventListener("click", function () {

    candidaturas.push(casaAberta);
    desenharCandidaturas();

    el("sucesso").hidden = false;
    el("sucesso-titulo").focus({ preventScroll: true });

    if (casaAberta.id === "lisboa") marcarPasso(3);
});


/* -----------------------------------------------------
   6. FOTOGRAFAR O IRS
   A fotografia é a fingir: espera dois segundos, marca o
   documento como verificado e conta a nota de 85 até 100.
----------------------------------------------------- */

let temporizador = null;

function abrirCamara() {
    clearTimeout(temporizador);
    el("ecra-camara").classList.remove("a-analisar");
    el("camara-frase").textContent = "Ponha o documento dentro da moldura";
    el("disparar").disabled = false;
    mostrarEcra("camara");
}

el("abrir-camara").addEventListener("click", abrirCamara);

el("disparar").addEventListener("click", function () {

    el("ecra-camara").classList.add("a-analisar");
    el("camara-frase").textContent = "A verificar o documento…";
    el("disparar").disabled = true;

    temporizador = setTimeout(function () {

        /* se entretanto fechou a câmara, não faz nada */
        if (el("ecra-camara").hidden) return;

        irsEntregue = true;
        atualizarIrs();
        mostrarEcra("nota");
        subirNota(nota + PONTOS_IRS);
        marcarPasso(2);

    }, 2000);
});

function atualizarIrs() {
    el("irs-linha").classList.toggle("em-falta", !irsEntregue);
    el("irs-estado").textContent = irsEntregue ? "1 fotografia" : "Falta entregar, vale 15 pontos";
    el("irs-pontos").textContent = irsEntregue ? PONTOS_IRS : 0;
    el("irs-barra").style.setProperty("--cheio", irsEntregue ? "100%" : "0%");
    el("abrir-camara").hidden = irsEntregue;
}

/* escreve a nota em todos os sítios que têm data-nota */
function escreverNota(valor) {
    document.querySelectorAll("[data-nota]").forEach(function (sitio) {
        sitio.textContent = valor;
    });
    el("arco-valor").style.strokeDasharray = valor + " 200";
}

let animacao = null;

function subirNota(final) {

    const inicial = nota;
    const duracao = 1200;   /* milissegundos */
    let inicio = null;

    nota = final;           /* a nota nova conta logo; só o número é que sobe devagar */
    desenharCasas();

    /* menosMovimento vem do script.js: quem não quer animações vê logo o resultado */
    if (menosMovimento) {
        escreverNota(final);
        return;
    }

    function passo(agora) {
        if (inicio === null) inicio = agora;
        const progresso = Math.min((agora - inicio) / duracao, 1);
        const suave = 1 - Math.pow(1 - progresso, 3);   /* abranda no fim */
        escreverNota(Math.round(inicial + (final - inicial) * suave));
        if (progresso < 1) animacao = requestAnimationFrame(passo);
    }

    animacao = requestAnimationFrame(passo);
}


/* -----------------------------------------------------
   7. PERCURSO EM TRÊS PASSOS
   Cada passo leva ao ecrã certo e fica com um visto
   quando é feito, seja por aqui ou pelo telemóvel.
----------------------------------------------------- */

const passos = document.querySelectorAll("[data-passo]");

function marcarPasso(numero) {
    if (!passosFeitos.includes(numero)) passosFeitos.push(numero);
    desenharPercurso();
}

function desenharPercurso() {

    let encontrouAtual = false;

    passos.forEach(function (botao) {

        const linha = botao.parentElement;
        const feito = passosFeitos.includes(Number(botao.dataset.passo));
        const agora = !feito && !encontrouAtual;

        if (agora) encontrouAtual = true;

        linha.classList.toggle("feito", feito);
        linha.classList.toggle("agora", agora);
    });
}

passos.forEach(function (botao) {

    botao.addEventListener("click", function () {

        if (botao.dataset.passo === "2") {
            if (irsEntregue) {
                mostrarEcra("documentos");
            } else {
                abrirCamara();
            }
        } else {
            abrirAnuncio("lisboa");
        }
    });
});


/* -----------------------------------------------------
   8. COMEÇAR DO ZERO
   Serve ao abrir a página e no botão "Recomeçar".
----------------------------------------------------- */

function recomecar() {

    clearTimeout(temporizador);
    cancelAnimationFrame(animacao);

    nota = 85;
    irsEntregue = false;
    candidaturas = [];
    passosFeitos = [];
    el("procura").value = "";

    escreverNota(nota);
    atualizarIrs();
    escolherTipo("todas");
    desenharCandidaturas();
    desenharPercurso();
    mostrarEcra("casas");
}

el("recomecar").addEventListener("click", recomecar);

recomecar();

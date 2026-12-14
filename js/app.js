/* =====================================================
   DEMONSTRAÇÃO DA APLICAÇÃO (só na página app.html)
   Lado do inquilino. O lado do senhorio está no js/senhorio.js.
   1. Dados de exemplo
   2. Mudar de ecrã
   3. Lista de casas, procura e filtros
   4. Anúncio aberto
   5. Candidaturas
   6. Fotografar o IRS (a nota sobe)
   7. Percurso em três passos
   8. Entrar, criar conta e sair
   9. Começar do zero
   As funções t() e preco() traduzem e estão no js/idiomas.js.
===================================================== */


/* -----------------------------------------------------
   1. DADOS DE EXEMPLO
   As casas (CASAS) e os pontos (PONTOS) estão no js/casas.js.
----------------------------------------------------- */

const PONTOS_IRS = PONTOS.irs;

/* O que muda durante a demonstração */
const NOTA_INICIAL = PONTOS.esforco + PONTOS.recibos + PONTOS.contrato;   /* 80, falta o IRS */
let nota = NOTA_INICIAL;
let irsEntregue = false;
let casaAberta = null;
let tipoEscolhido = "todas";
let casas = [];              /* cópia da lista CASAS, para se poder juntar e editar */
let candidatos = [];         /* todas as candidaturas; as do inquilino têm "meu: true" */
let passosFeitos = [];       /* passos do percurso já feitos */

/* Atalho para document.getElementById */
function el(id) {
    return document.getElementById(id);
}

/* Texto escrito pelo utilizador: troca os sinais do HTML, para
   aparecer tal e qual e não estragar a página */
function seguro(texto) {
    return texto.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/* nota de um candidato: taxa de esforço mais os documentos entregues */
function notaDe(candidato) {
    return candidato.esforco
        + (candidato.recibos ? PONTOS.recibos : 0)
        + (candidato.contrato ? PONTOS.contrato : 0)
        + (candidato.irs ? PONTOS.irs : 0);
}

/* candidatos de uma casa com a nota mínima, do melhor para o pior */
function candidatosDe(casa) {
    return candidatos.filter(function (candidato) {
        return candidato.casa === casa.id && notaDe(candidato) >= casa.minima;
    }).sort(function (a, b) {
        return notaDe(b) - notaDe(a);
    });
}

/* o inquilino e o senhorio mexem nas mesmas listas: depois de
   cada mudança desenham-se os dois lados */
function atualizarListas() {
    desenharCasas();
    desenharCandidaturas();
    desenharAnuncios();
}


/* -----------------------------------------------------
   2. MUDAR DE ECRÃ
   Um botão com data-ecra="nota" mostra o #ecra-nota.
----------------------------------------------------- */

const vidro = el("vidro");

/* ecrãs que têm a barra de navegação em baixo */
const ECRAS_INQUILINO = ["casas", "candidaturas", "documentos", "nota"];
const ECRAS_SENHORIO = ["anuncios", "candidatos", "publicar"];

function mostrarEcra(nome) {

    vidro.querySelectorAll(".ecra").forEach(function (ecra) {
        ecra.hidden = ecra.id !== "ecra-" + nome;
    });

    el("ecra-" + nome).scrollTop = 0;
    el("sucesso").hidden = true;

    /* cada lado tem a sua barra; os outros ecrãs ocupam o telemóvel todo */
    el("barra").hidden = !ECRAS_INQUILINO.includes(nome);
    el("barra-senhorio").hidden = !ECRAS_SENHORIO.includes(nome);

    /* horas a branco nos ecrãs escuros */
    vidro.classList.toggle("barra-clara", ["entrar", "gerir", "candidato", "camara", "nota"].includes(nome));
    vidro.classList.toggle("fundo-sistema", ["casas", "candidaturas", "documentos"].concat(ECRAS_SENHORIO).includes(nome));

    vidro.querySelectorAll(".barra button").forEach(function (botao) {
        const ativo = botao.dataset.ecra === nome;
        botao.classList.toggle("ativo", ativo);
        botao.setAttribute("aria-pressed", ativo);
    });
}

/* leva o teclado e os leitores de ecrã para o título do ecrã novo, se ele tiver id */
function focarTitulo(nome) {
    const titulo = el(nome + "-titulo");
    if (titulo) titulo.focus({ preventScroll: true });
}

/* folha que sobe com um visto; o botão leva ao ecrã indicado */
function mostrarSucesso(titulo, texto, botao, ecra) {
    el("sucesso-titulo").textContent = titulo;
    el("sucesso-texto").textContent = texto;
    el("sucesso-botao").textContent = botao;
    el("sucesso-botao").dataset.ecra = ecra;
    el("sucesso").hidden = false;
    focarTitulo("sucesso");
}

vidro.querySelectorAll("[data-ecra]").forEach(function (botao) {
    botao.addEventListener("click", function () {
        mostrarEcra(botao.dataset.ecra);
        focarTitulo(botao.dataset.ecra);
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

    const visiveis = casas.filter(function (casa) {
        if (casa.arrendada || casa.retirada) return false;
        const tipoCerto = tipoEscolhido === "todas" || casa.tipo === tipoEscolhido;
        const textoCerto = simplificar(t(casa.nome) + " " + casa.local).includes(procura);
        return tipoCerto && textoCerto;
    });

    el("lista-casas").innerHTML = visiveis.map(function (casa) {

        const falta = casa.minima - nota;
        const selo = falta > 0
            ? '<span class="selo-nota falta">' + t("Faltam {n} pontos", { n: falta }) + "</span>"
            : '<span class="selo-nota">' + t("Pode candidatar-se") + "</span>";

        return '<button type="button" class="casa-cartao" data-casa="' + casa.id + '">'
            + '<span class="casa-foto"><img src="' + casa.imagem + '" alt="">' + selo + "</span>"
            + '<span class="casa-linha"><span>' + t(casa.nome) + "</span><span>" + preco(casa.renda) + "</span></span>"
            + '<span class="casa-sub"><span>' + seguro(casa.local) + "</span><span>" + t("por mês") + "</span></span>"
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

    casaAberta = casas.find(function (casa) { return casa.id === id; });

    el("anuncio-nome").textContent = t(casaAberta.nome);
    el("anuncio-local").textContent = casaAberta.local;
    el("anuncio-quartos").textContent = t(casaAberta.quartos);
    el("anuncio-area").textContent = casaAberta.area;
    el("anuncio-renda").textContent = preco(casaAberta.renda);

    /* as casas anunciadas na demonstração não têm texto: faz-se um com os dados */
    el("anuncio-texto").textContent = casaAberta.texto
        ? t(casaAberta.texto)
        : t("{nome} em {local}, com {area}.", { nome: t(casaAberta.nome), local: casaAberta.local, area: casaAberta.area });

    el("anuncio-foto").src = casaAberta.imagem;

    const falta = casaAberta.minima - nota;
    const jaEnviada = candidatos.some(function (candidato) {
        return candidato.meu && candidato.casa === id;
    });

    el("regua").classList.toggle("falta", falta > 0);
    el("regua-nota").style.width = nota + "%";
    el("regua-minima").style.left = casaAberta.minima + "%";
    el("regua-frase").textContent = falta > 0
        ? t("O senhorio pede {n}. Entregue o IRS para subir a nota.", { n: casaAberta.minima })
        : t("O senhorio pede {n}. Pode candidatar-se.", { n: casaAberta.minima });

    el("candidatar").disabled = falta > 0 || jaEnviada;
    el("candidatar").textContent = t(jaEnviada ? "Já enviada" : "Candidatar-me");

    mostrarEcra("anuncio");
    el("anuncio-nome").focus({ preventScroll: true });

    if (id === "cascais") marcarPasso(1);
}


/* -----------------------------------------------------
   5. CANDIDATURAS
----------------------------------------------------- */

function desenharCandidaturas() {

    /* quantas fases já passaram em cada estado */
    const FASE = { enviada: 1, vista: 2, aceite: 3, recusada: 3 };

    /* as novas ficam em cima; a última é um exemplo que já lá estava */
    const lista = candidatos.filter(function (candidato) {
        return candidato.meu;
    }).map(function (candidato) {
        const casa = casas.find(function (casa) { return casa.id === candidato.casa; });
        return { nome: casa.nome, local: casa.local, renda: casa.renda, imagem: casa.imagem, estado: candidato.estado };
    }).reverse();

    lista.push({ nome: "Estúdio T0", local: "Benavente", renda: "480 €", imagem: "img/casas/samora.jpg", estado: "vista" });

    el("lista-candidaturas").innerHTML = lista.map(function (item) {

        /* a última fase passa a "Aceite" ou "Recusada" quando o senhorio responde */
        let resposta = "Resposta";
        if (item.estado === "aceite") resposta = "Aceite";
        if (item.estado === "recusada") resposta = "Recusada";

        const fases = ["Enviada", "Vista", resposta].map(function (fase, posicao) {
            return "<li" + (posicao < FASE[item.estado] ? ' class="feita"' : "") + ">" + t(fase) + "</li>";
        }).join("");

        return '<article class="candidatura ' + item.estado + '"><div class="candidatura-topo">'
            + '<img src="' + item.imagem + '" alt="">'
            + "<div><b>" + t(item.nome) + "</b><small>" + seguro(item.local) + ", " + preco(item.renda) + " " + t("por mês") + "</small></div>"
            + '</div><ol class="fases">' + fases + "</ol></article>";
    }).join("");
}

el("candidatar").addEventListener("click", function () {

    /* entra na mesma lista que o senhorio vê */
    candidatos.push({
        id: "meu-" + casaAberta.id, casa: casaAberta.id, nome: nomes.inquilino, cor: "#A6E0D4",
        esforco: PONTOS.esforco, recibos: true, contrato: true, irs: irsEntregue,
        estado: "enviada", meu: true
    });

    atualizarListas();
    abrirAnuncio(casaAberta.id);     /* o botão passa a "Já enviada" */

    mostrarSucesso(t("Candidatura enviada"), t("O senhorio já a recebeu, com a sua nota de {n} pontos.", { n: nota }),
        t("Ver candidaturas"), "candidaturas");

    if (casaAberta.id === "cascais") marcarPasso(3);
});


/* -----------------------------------------------------
   6. FOTOGRAFAR O IRS
   A fotografia é a fingir: espera dois segundos, marca o
   documento como verificado e conta a nota de 80 até 100.
----------------------------------------------------- */

let temporizador = null;

function abrirCamara() {
    clearTimeout(temporizador);
    el("ecra-camara").classList.remove("a-analisar");
    el("camara-frase").textContent = t("Ponha o documento dentro da moldura");
    el("disparar").disabled = false;
    mostrarEcra("camara");
}

el("abrir-camara").addEventListener("click", abrirCamara);

el("disparar").addEventListener("click", function () {

    el("ecra-camara").classList.add("a-analisar");
    el("camara-frase").textContent = t("A verificar o documento…");
    el("disparar").disabled = true;

    temporizador = setTimeout(function () {

        /* se entretanto fechou a câmara, não faz nada */
        if (el("ecra-camara").hidden) return;

        irsEntregue = true;
        atualizarIrs();

        /* as candidaturas já enviadas também ficam com o IRS */
        candidatos.forEach(function (candidato) {
            if (candidato.meu) candidato.irs = true;
        });
        atualizarListas();

        mostrarEcra("nota");
        subirNota(nota + PONTOS_IRS);
        marcarPasso(2);

    }, 2000);
});

function atualizarIrs() {
    el("irs-linha").classList.toggle("em-falta", !irsEntregue);
    el("irs-estado").textContent = irsEntregue ? t("1 fotografia") : t("Falta entregar, vale {n} pontos", { n: PONTOS_IRS });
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
   Passos 1 a 3 para o inquilino, 4 a 6 para o senhorio.
   Cada passo leva ao ecrã certo e fica com um visto
   quando é feito, seja por aqui ou pelo telemóvel.
----------------------------------------------------- */

const passos = document.querySelectorAll("[data-passo]");

function marcarPasso(numero) {
    if (!passosFeitos.includes(numero)) passosFeitos.push(numero);
    desenharPercurso();
}

function desenharPercurso() {

    document.querySelectorAll(".percurso").forEach(function (lista) {

        let encontrouAtual = false;

        lista.querySelectorAll("[data-passo]").forEach(function (botao) {

            const linha = botao.parentElement;
            const feito = passosFeitos.includes(Number(botao.dataset.passo));
            const agora = !feito && !encontrouAtual;

            if (agora) encontrouAtual = true;

            linha.classList.toggle("feito", feito);
            linha.classList.toggle("agora", agora);
        });
    });
}

/* o que faz cada passo quando se carrega nele */
const ACOES_PASSOS = {
    1: function () { abrirAnuncio("cascais"); },
    2: function () { irsEntregue ? mostrarEcra("documentos") : abrirCamara(); },
    3: function () { abrirAnuncio("cascais"); },
    4: function () { prepararFormulario(null); },
    5: function () { mostrarEcra("candidatos"); },
    6: function () {
        /* abre o melhor candidato que ainda não tem resposta */
        const porResponder = candidatos.find(function (candidato) {
            const casa = casas.find(function (casa) { return casa.id === candidato.casa; });
            return casa.doSenhorio && !casa.arrendada && !casa.retirada
                && candidatosDe(casa).includes(candidato) && candidato.estado !== "recusada";
        });
        if (porResponder) {
            abrirCandidato(porResponder.id);
        } else {
            mostrarEcra("candidatos");
        }
    }
};

passos.forEach(function (botao) {
    botao.addEventListener("click", function () {
        ACOES_PASSOS[botao.dataset.passo]();

        /* nos ecrãs pequenos o telemóvel está por baixo dos passos: desce até lá */
        if (window.innerWidth <= 1000) document.querySelector(".palco").scrollIntoView();
    });
});


/* -----------------------------------------------------
   8. ENTRAR, CRIAR CONTA E SAIR
   É uma demonstração: não verifica nem guarda nada.
   Na versão final, o email e a palavra-passe são
   confirmados no servidor.
----------------------------------------------------- */

const PERFIS = {
    inquilino: { nome: "Rogério", email: "rogerio@exemplo.pt", ecra: "casas", nota: "Conta de exemplo: já vem com dois documentos entregues." },
    senhorio: { nome: "Helena", email: "helena@exemplo.pt", ecra: "anuncios", nota: "Conta de exemplo: já vem com uma casa anunciada." }
};

let perfil = "inquilino";
let nomes = {};              /* nome de cada um, escrito em "Olá, ..." */

const botoesPerfil = document.querySelectorAll("[data-perfil]");

/* a escolha vale para os dois ecrãs: entrar e criar conta */
function escolherPerfil(novo) {

    perfil = novo;

    botoesPerfil.forEach(function (botao) {
        const ativo = botao.dataset.perfil === novo;
        botao.classList.toggle("ativo", ativo);
        botao.setAttribute("aria-pressed", ativo);
    });

    document.querySelectorAll("[data-email]").forEach(function (campo) {
        campo.value = PERFIS[novo].email;
    });

    el("registar-nome").value = PERFIS[novo].nome;
    el("registar-nota").textContent = t(PERFIS[novo].nota);

    /* ao lado do telemóvel aparece o percurso deste perfil */
    el("percurso-inquilino").hidden = novo !== "inquilino";
    el("percurso-senhorio").hidden = novo !== "senhorio";
}

botoesPerfil.forEach(function (botao) {
    botao.addEventListener("click", function () {
        escolherPerfil(botao.dataset.perfil);
    });
});

function escreverNomes() {
    el("ola-nome").textContent = nomes.inquilino;
    el("ola-senhorio").textContent = nomes.senhorio;
}

/* o inquilino vai para as casas, o senhorio vai para os seus anúncios */
function entrarNaConta() {
    escreverNomes();
    mostrarEcra(PERFIS[perfil].ecra);
    focarTitulo(PERFIS[perfil].ecra);
}

el("entrar").addEventListener("click", entrarNaConta);

el("registar").addEventListener("click", function () {
    nomes[perfil] = el("registar-nome").value.trim() || PERFIS[perfil].nome;
    entrarNaConta();
});


/* -----------------------------------------------------
   9. COMEÇAR DO ZERO
   Serve ao abrir a página e no botão "Recomeçar".
----------------------------------------------------- */

function recomecar() {

    clearTimeout(temporizador);
    cancelAnimationFrame(animacao);

    nota = NOTA_INICIAL;
    irsEntregue = false;
    nomes = { inquilino: PERFIS.inquilino.nome, senhorio: PERFIS.senhorio.nome };

    /* cópias novas, para as listas do casas.js ficarem sempre iguais */
    casas = CASAS.map(function (casa) { return Object.assign({}, casa); });
    candidatos = CANDIDATOS.map(function (candidato) { return Object.assign({}, candidato); });

    passosFeitos = [];
    el("procura").value = "";

    escreverNota(nota);
    atualizarIrs();
    escolherTipo("todas");
    atualizarListas();
    desenharPercurso();
    escreverNomes();
    escolherPerfil(perfil);
    mostrarEcra("entrar");
}

el("recomecar").addEventListener("click", recomecar);

/* a primeira vez é chamada no fim do js/senhorio.js */

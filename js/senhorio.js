/* =====================================================
   LADO DO SENHORIO (só na página app.html)
   1. Os meus anúncios
   2. Anunciar e editar uma casa
   3. Lista de candidatos
   4. Um candidato: aceitar ou recusar
   5. Abrir a página

   Usa as listas "casas" e "candidatos" do js/app.js, que
   são as mesmas do inquilino. Por isso uma casa anunciada
   aqui aparece logo na procura do inquilino.
===================================================== */

let casaGerida = null;        /* casa aberta pelo senhorio */
let candidatoAberto = null;
let casaAEditar = null;       /* null quando o formulário é para uma casa nova */


/* -----------------------------------------------------
   1. OS MEUS ANÚNCIOS
----------------------------------------------------- */

function casasDoSenhorio() {
    return casas.filter(function (casa) { return casa.doSenhorio && !casa.retirada; });
}

function desenharAnuncios() {

    el("lista-anuncios").innerHTML = casasDoSenhorio().map(function (casa) {

        const total = candidatosDe(casa).length;
        let selo = total === 1 ? "1 candidato" : total + " candidatos";
        if (total === 0) selo = "Sem candidatos";
        if (casa.arrendada) selo = "Arrendada";

        return '<button type="button" class="casa-cartao" data-casa="' + casa.id + '">'
            + '<span class="casa-foto"><img src="' + casa.imagem + '" alt=""><span class="selo-nota">' + selo + "</span></span>"
            + '<span class="casa-linha"><span>' + casa.nome + "</span><span>" + casa.renda + "</span></span>"
            + '<span class="casa-sub"><span>' + seguro(casa.local) + "</span><span>mínimo " + casa.minima + " pontos</span></span>"
            + "</button>";
    }).join("") || '<p class="sem-casas">Ainda não tem casas anunciadas.</p>';

    desenharTodosCandidatos();
}

el("lista-anuncios").addEventListener("click", function (evento) {
    const cartao = evento.target.closest("[data-casa]");
    if (cartao) abrirCasaGerida(cartao.dataset.casa);
});

/* casa aberta: fotografia em cima e os candidatos por baixo */
function abrirCasaGerida(id) {

    casaGerida = casas.find(function (casa) { return casa.id === id; });
    const lista = candidatosDe(casaGerida);

    el("gerir-foto").src = casaGerida.imagem;
    el("gerir-titulo").textContent = casaGerida.nome;
    el("gerir-local").textContent = casaGerida.local + ", "
        + (casaGerida.arrendada ? "arrendada" : "mínimo " + casaGerida.minima + " pontos");
    el("editar").hidden = Boolean(casaGerida.arrendada);

    el("gerir-lista").innerHTML = lista.length
        ? lista.map(function (candidato) { return cartaoCandidato(candidato, "button"); }).join("")
        : '<li class="sem-candidatos">Ainda não há candidatos. Só aparecem aqui inquilinos com '
            + casaGerida.minima + " pontos ou mais.</li>";

    mostrarEcra("gerir");
    focarTitulo("gerir");
}


/* -----------------------------------------------------
   2. ANUNCIAR E EDITAR UMA CASA
   O mesmo formulário serve para as duas coisas.
----------------------------------------------------- */

/* Grupos de botões em que só um fica escolhido.
   O valor escolhido fica guardado em data-valor. */
const gruposFormulario = ["form-foto", "form-casa", "form-tipologia"];

function escolherNoGrupo(id, valor) {
    el(id).dataset.valor = valor;
    el(id).querySelectorAll("button").forEach(function (botao) {
        botao.classList.toggle("ativo", botao.value === valor);
        botao.setAttribute("aria-pressed", botao.value === valor);
    });
}

gruposFormulario.forEach(function (id) {
    el(id).addEventListener("click", function (evento) {
        const botao = evento.target.closest("button");
        if (botao) escolherNoGrupo(id, botao.value);
    });
});

function juntarFotografia(endereco) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.value = endereco;
    botao.setAttribute("aria-label", "A sua fotografia");
    botao.innerHTML = '<img src="' + endereco + '" alt="">';
    el("form-foto").insertBefore(botao, el("form-foto").querySelector("label"));
}

/* Fotografia do computador: só é mostrada nesta página, não é enviada para lado nenhum */
el("form-ficheiro").addEventListener("change", function () {
    const ficheiro = this.files[0];
    if (!ficheiro || !ficheiro.type.startsWith("image/")) return;
    const endereco = URL.createObjectURL(ficheiro);
    juntarFotografia(endereco);
    escolherNoGrupo("form-foto", endereco);
    this.value = "";
});

function escreverMinima() {
    const minima = el("form-minima").value;
    el("form-minima-valor").textContent = minima;
    el("form-minima-frase").textContent = minima === "0"
        ? "Recebe candidaturas de todos os inquilinos."
        : "Só recebe candidaturas com " + minima + " pontos ou mais.";
}

el("form-minima").addEventListener("input", escreverMinima);

/* mostra o erro por baixo do campo; texto vazio quer dizer que está certo */
function mostrarErro(id, texto) {
    el(id + "-erro").textContent = texto;
    el(id).setAttribute("aria-invalid", texto !== "");
}

/* fica só com os algarismos: "1 150 €" passa a 1150 */
function soNumeros(texto) {
    return Number(texto.replace(/\D/g, ""));
}

function prepararFormulario(casa) {

    casaAEditar = casa;

    el("publicar-titulo").textContent = casa ? "Editar anúncio" : "Anunciar casa";
    el("publicar").textContent = casa ? "Guardar alterações" : "Publicar anúncio";
    el("retirar").hidden = !casa;

    /* "Casa térrea T1" separa-se em "Casa térrea" e "T1" */
    escolherNoGrupo("form-foto", casa ? casa.imagem : "img/casas/lisboa.jpg");
    escolherNoGrupo("form-casa", casa ? casa.nome.replace(" " + casa.tipo, "") : "Apartamento");
    escolherNoGrupo("form-tipologia", casa ? casa.tipo : "T2");

    el("form-local").value = casa ? casa.local : "";
    el("form-renda").value = casa ? soNumeros(casa.renda) : "";
    el("form-area").value = casa ? parseInt(casa.area) : "";
    el("form-minima").value = casa ? casa.minima : 70;
    escreverMinima();

    ["form-local", "form-renda", "form-area"].forEach(function (id) { mostrarErro(id, ""); });

    mostrarEcra("publicar");
    focarTitulo("publicar");
}

document.querySelectorAll("[data-novo]").forEach(function (botao) {
    botao.addEventListener("click", function () { prepararFormulario(null); });
});

el("editar").addEventListener("click", function () { prepararFormulario(casaGerida); });

el("publicar").addEventListener("click", function () {

    const local = el("form-local").value.trim();
    const renda = soNumeros(el("form-renda").value);
    const area = soNumeros(el("form-area").value);

    mostrarErro("form-local", local ? "" : "Escreva a localidade.");
    mostrarErro("form-renda", renda > 0 ? "" : "Escreva a renda.");
    mostrarErro("form-area", area > 0 ? "" : "Escreva a área.");

    const campoErrado = el("ecra-publicar").querySelector('[aria-invalid="true"]');
    if (campoErrado) {
        campoErrado.focus();
        return;
    }

    const tipo = el("form-tipologia").dataset.valor;
    const quartos = Number(tipo.slice(1));          /* "T2" tem 2 quartos */
    const nome = el("form-casa").dataset.valor + " " + tipo;

    const dados = {
        nome: nome,
        tipo: tipo,
        local: local,
        renda: String(renda).replace(/\B(?=(\d{3})+$)/g, " ") + " €",   /* 1150 passa a "1 150 €" */
        area: area + " m²",
        quartos: quartos === 1 ? "1 quarto" : quartos + " quartos",
        minima: Number(el("form-minima").value),
        imagem: el("form-foto").dataset.valor
    };

    if (casaAEditar) {

        Object.assign(casaAEditar, dados);      /* troca os dados antigos pelos novos */
        atualizarListas();
        abrirCasaGerida(casaAEditar.id);

    } else {

        dados.id = "nova" + casas.length;
        dados.doSenhorio = true;
        dados.texto = nome + " em " + local + ", com " + area + " m².";
        casas.unshift(dados);                   /* a mais recente fica em primeiro */

        atualizarListas();
        mostrarEcra("anuncios");
        mostrarSucesso("Anúncio publicado", "A casa já aparece na procura dos inquilinos.", "Ver os meus anúncios", "anuncios");
        marcarPasso(4);
    }
});

el("retirar").addEventListener("click", function () {
    casaAEditar.retirada = true;
    atualizarListas();
    mostrarEcra("anuncios");
    focarTitulo("anuncios");
});


/* -----------------------------------------------------
   3. LISTA DE CANDIDATOS
----------------------------------------------------- */

/* etiqueta: "button" quando se pode abrir, "div" quando é só para ver */
function cartaoCandidato(candidato, etiqueta, frase) {

    const documentos = [candidato.recibos, candidato.contrato, candidato.irs].filter(Boolean).length;
    const nota = notaDe(candidato);

    frase = frase || documentos + " documentos verificados";
    if (candidato.estado === "aceite") frase = "Aceite";
    if (candidato.estado === "recusada") frase = "Recusado";

    /* iniciais do nome: "Inês R." passa a "IR" */
    const iniciais = candidato.nome.split(" ").map(function (parte) { return parte[0]; }).join("").slice(0, 2).toUpperCase();

    return "<li><" + etiqueta + (etiqueta === "button" ? ' type="button"' : "")
        + ' class="candidato" data-candidato="' + candidato.id + '">'
        + '<span class="retrato" style="--cor: ' + candidato.cor + '">' + seguro(iniciais) + "</span>"
        + '<span class="candidato-nome"><b>' + seguro(candidato.nome) + "</b><small>" + seguro(frase) + "</small></span>"
        + '<strong style="--nota: ' + nota + '">' + nota + "</strong></" + etiqueta + "></li>";
}

/* separador "Candidatos": junta os de todas as casas */
function desenharTodosCandidatos() {

    let html = "";

    casasDoSenhorio().forEach(function (casa) {
        candidatosDe(casa).forEach(function (candidato) {
            html += cartaoCandidato(candidato, "button", casa.tipo + " em " + casa.local);
        });
    });

    el("todos-candidatos").innerHTML = html || '<li class="sem-candidatos">Ainda não há candidatos.</li>';
}

["gerir-lista", "todos-candidatos"].forEach(function (id) {
    el(id).addEventListener("click", function (evento) {
        const cartao = evento.target.closest("[data-candidato]");
        if (cartao) abrirCandidato(cartao.dataset.candidato);
    });
});


/* -----------------------------------------------------
   4. UM CANDIDATO: ACEITAR OU RECUSAR
----------------------------------------------------- */

function abrirCandidato(id) {

    candidatoAberto = candidatos.find(function (candidato) { return candidato.id === id; });
    const casa = casas.find(function (casa) { return casa.id === candidatoAberto.casa; });
    const nota = notaDe(candidatoAberto);

    casaGerida = casa;
    if (candidatoAberto.estado === "enviada") candidatoAberto.estado = "vista";

    el("candidato-titulo").textContent = candidatoAberto.nome;
    el("candidato-casa").textContent = casa.nome + ", " + casa.local;
    el("candidato-nota").textContent = nota;
    el("candidato-nivel").textContent = "Fiabilidade " + (nota >= 75 ? "alta" : nota >= 50 ? "média" : "baixa");

    /* os mesmos critérios que o inquilino vê na sua nota */
    el("candidato-parcelas").innerHTML = [
        ["Taxa de esforço", candidatoAberto.esforco, PONTOS.esforco],
        ["Recibos de vencimento", candidatoAberto.recibos ? PONTOS.recibos : 0, PONTOS.recibos],
        ["Contrato de trabalho", candidatoAberto.contrato ? PONTOS.contrato : 0, PONTOS.contrato],
        ["Liquidação de IRS", candidatoAberto.irs ? PONTOS.irs : 0, PONTOS.irs]
    ].map(function (linha) {
        return "<li><span>" + linha[0] + "</span><b>" + linha[1] + "<small>/" + linha[2] + "</small></b>"
            + '<i style="--cheio: ' + (linha[1] / linha[2] * 100) + '%"></i></li>';
    }).join("");

    const respondido = candidatoAberto.estado === "aceite" || candidatoAberto.estado === "recusada";
    el("recusar").hidden = respondido;
    el("aceitar").hidden = respondido;
    el("candidato-estado").hidden = !respondido;
    el("candidato-estado").textContent = candidatoAberto.estado === "aceite" ? "Candidato aceite" : "Candidato recusado";

    atualizarListas();
    mostrarEcra("candidato");
    focarTitulo("candidato");
    marcarPasso(5);
}

el("voltar-candidatos").addEventListener("click", function () { abrirCasaGerida(casaGerida.id); });

el("recusar").addEventListener("click", function () {
    candidatoAberto.estado = "recusada";
    atualizarListas();
    abrirCasaGerida(casaGerida.id);
});

el("aceitar").addEventListener("click", function () {

    /* a casa fica arrendada e os outros candidatos recebem a resposta "recusada" */
    candidatos.forEach(function (candidato) {
        if (candidato.casa === casaGerida.id) candidato.estado = "recusada";
    });

    candidatoAberto.estado = "aceite";
    casaGerida.arrendada = true;

    atualizarListas();
    abrirCandidato(candidatoAberto.id);
    mostrarSucesso("Candidato aceite", candidatoAberto.nome + " recebe a resposta na app. A casa sai da procura.", "Ver os meus anúncios", "anuncios");
    marcarPasso(6);
});


/* -----------------------------------------------------
   5. ABRIR A PÁGINA
   Este ficheiro é o último a carregar, por isso é aqui
   que a demonstração começa (a função está no app.js).
----------------------------------------------------- */

/* telemóvel mais abaixo na página, só para ver */
el("candidatos-exemplo").innerHTML = CANDIDATOS.map(function (candidato) {
    return cartaoCandidato(candidato, "div");
}).join("");

recomecar();

/* =====================================================
   CASAS DE EXEMPLO E PONTOS
   Usado na página inicial (js/inicio.js) e na app
   (js/app.js). Mudar aqui muda nas duas.
   Nota: os textos da placa no hometrust.html são só o que
   aparece antes de o JavaScript correr.
===================================================== */

/* Para juntar uma casa à app basta copiar um bloco { ... } */
const CASAS = [
    {
        id: "cascais", nome: "Moradia T3", tipo: "T3", local: "Cascais", detalhe: "com jardim",
        renda: "1 150 €", area: "120 m²", quartos: "3 quartos", minima: 90,
        imagem: "img/casas/cascais.jpg",
        texto: "Moradia com jardim e piscina, a poucos minutos da praia."
    },
    {
        id: "lisboa", nome: "Apartamento T2", tipo: "T2", local: "Lisboa", detalhe: "perto do metro",
        renda: "1 100 €", area: "78 m²", quartos: "2 quartos", minima: 80,
        imagem: "img/casas/lisboa.jpg",
        texto: "Segundo andar num prédio de azulejo, perto do metro."
    },
    {
        id: "samora", nome: "Casa térrea T1", tipo: "T1", local: "Samora Correia", detalhe: "com quintal",
        renda: "650 €", area: "55 m²", quartos: "1 quarto", minima: 70,
        doSenhorio: true,    /* é a casa da senhoria da demonstração */
        imagem: "img/casas/samora.jpg",
        texto: "Casa caiada com quintal, numa rua calma."
    }
];

/* Pontos de cada critério (somam 100) */
const PONTOS = {
    esforco: 30,    /* taxa de esforço até 30% */
    recibos: 25,
    contrato: 25,
    irs: 20
};

/* Candidatos à casa de Samora Correia. A nota não se escreve:
   é a soma da taxa de esforço com os documentos entregues. */
const CANDIDATOS = [
    { id: "ines", casa: "samora", nome: "Inês R.", cor: "#F6C9B4", esforco: 25, recibos: true, contrato: true, irs: true, estado: "enviada" },     /* 95 */
    { id: "tiago", casa: "samora", nome: "Tiago M.", cor: "#BFD9F2", esforco: 30, recibos: true, contrato: true, irs: false, estado: "enviada" },  /* 80 */
    { id: "sara", casa: "samora", nome: "Sara L.", cor: "#F4DE9B", esforco: 25, recibos: true, contrato: false, irs: true, estado: "enviada" }     /* 70 */
];

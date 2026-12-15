/* =====================================================
   TRADUÇÕES (usado nas três páginas)

   Cada linha é:  "frase em português": ["inglês", "francês", "espanhol"]

   A frase em português tem de estar igual à que está no HTML
   ou no JavaScript. Se mudar uma, mude também a outra: uma
   frase que não esteja aqui aparece sempre em português.
   {n}, {nome}, {local}... são trocados pelo valor verdadeiro.

   1. Header, rodapé e textos comuns
   2. Página inicial
   3. Página da empresa
   4. Página da aplicação
   5. Dentro da app: inquilino
   6. Dentro da app: senhorio
   7. Casas de exemplo
===================================================== */

const TEXTOS = {

    /* -------------------------------------------------
       1. HEADER, RODAPÉ E TEXTOS COMUNS
    ------------------------------------------------- */

    "Como funciona": ["How it works", "Comment ça marche", "Cómo funciona"],
    "Fiabilidade": ["Reliability", "Fiabilité", "Fiabilidad"],
    "Funcionalidades e serviços": ["Features and services", "Fonctions et services", "Funciones y servicios"],
    "Planos": ["Plans", "Formules", "Planes"],
    "A empresa": ["The company", "L'entreprise", "La empresa"],
    "A aplicação": ["The app", "L'application", "La aplicación"],
    "Descarregar app": ["Download app", "Télécharger l'app", "Descargar app"],
    "Menu": ["Menu", "Menu", "Menú"],
    "Modo escuro": ["Dark mode", "Mode sombre", "Modo oscuro"],
    "Idioma": ["Language", "Langue", "Idioma"],
    "Logótipo HomeTrust": ["HomeTrust logo", "Logo HomeTrust", "Logotipo de HomeTrust"],

    "A plataforma de arrendamento que junta senhorios e inquilinos com mais transparência e confiança.": [
        "The renting platform that brings landlords and tenants together with more transparency and trust.",
        "La plateforme de location qui réunit propriétaires et locataires avec plus de transparence et de confiance.",
        "La plataforma de alquiler que une a propietarios e inquilinos con más transparencia y confianza."],
    "Aplicação": ["App", "Application", "Aplicación"],
    "Empresa": ["Company", "Entreprise", "Empresa"],
    "Sobre a DOMYRA": ["About DOMYRA", "À propos de DOMYRA", "Sobre DOMYRA"],
    "Equipa": ["Team", "Équipe", "Equipo"],
    "Contactos": ["Contact", "Contact", "Contacto"],
    "Seg. a sex., 9h00 – 18h00": ["Mon to Fri, 9 am – 6 pm", "Lun. au ven., 9h00 – 18h00", "Lun. a vie., 9:00 – 18:00"],
    "© 2026 HomeTrust · Uma solução": ["© 2026 HomeTrust · A solution by", "© 2026 HomeTrust · Une solution", "© 2026 HomeTrust · Una solución de"],
    "Privacidade": ["Privacy", "Confidentialité", "Privacidad"],
    "Termos": ["Terms", "Conditions", "Términos"],
    "Cookies": ["Cookies", "Cookies", "Cookies"],
    "Voltar ao topo ↑": ["Back to top ↑", "Retour en haut ↑", "Volver arriba ↑"],


    /* -------------------------------------------------
       2. PÁGINA INICIAL
    ------------------------------------------------- */

    "HomeTrust | A aplicação": ["HomeTrust | The app", "HomeTrust | L'application", "HomeTrust | La aplicación"],
    "HomeTrust - aplicação de arrendamento com pontuação de fiabilidade.": [
        "HomeTrust - renting app with a reliability score.",
        "HomeTrust - application de location avec une note de fiabilité.",
        "HomeTrust - aplicación de alquiler con puntuación de fiabilidad."],

    /* início */
    "Todo o arrendamento na": ["All your renting on", "Toute la location sur", "Todo el alquiler en"],
    "Pesquise casas, candidate-se e acompanhe a sua fiabilidade — tudo no mesmo sítio, do primeiro clique ao contrato assinado.": [
        "Search for homes, apply and keep track of your reliability — all in one place, from the first click to the signed contract.",
        "Cherchez un logement, postulez et suivez votre fiabilité — tout au même endroit, du premier clic au contrat signé.",
        "Busque casas, presente su solicitud y siga su fiabilidad — todo en un mismo sitio, del primer clic al contrato firmado."],
    "Ver como funciona": ["See how it works", "Voir comment ça marche", "Ver cómo funciona"],
    "Como é dada a nota": ["How the score works", "Comment la note est donnée", "Cómo se da la nota"],
    "Escolher a casa": ["Choose the home", "Choisir le logement", "Elegir la casa"],
    "Arrenda-se": ["To let", "À louer", "Se alquila"],
    "Renda": ["Rent", "Loyer", "Alquiler"],
    "Área": ["Area", "Surface", "Superficie"],
    "Quartos": ["Bedrooms", "Chambres", "Dormitorios"],
    "Nota mínima": ["Minimum score", "Note minimale", "Nota mínima"],
    "/mês": ["/month", "/mois", "/mes"],
    "Que documentos já tem?": ["Documents you have:", "Vos documents :", "¿Qué documentos tiene ya?"],
    "Recibos": ["Payslips", "Fiches de paie", "Nóminas"],
    "Contrato": ["Contract", "Contrat", "Contrato"],
    "IRS": ["Tax (IRS)", "Impôt (IRS)", "IRS"],
    "A sua fiabilidade": ["Your reliability", "Votre fiabilité", "Su fiabilidad"],
    "pontos": ["points", "points", "puntos"],
    "Faltam {n} pontos": ["{n} points short", "Il manque {n} points", "Faltan {n} puntos"],
    "Pode candidatar-se": ["You can apply", "Vous pouvez postuler", "Puede solicitarla"],

    /* como funciona */
    "Do anúncio à decisão, tudo dentro da aplicação. Os passos são diferentes para quem procura casa e para quem a arrenda. Escolha o seu caso.": [
        "From the listing to the decision, all inside the app. The steps are different for those looking for a home and those letting one. Choose your case.",
        "De l'annonce à la décision, tout se passe dans l'application. Les étapes changent selon que vous cherchez ou louez un logement. Choisissez votre cas.",
        "Del anuncio a la decisión, todo dentro de la aplicación. Los pasos son distintos para quien busca casa y para quien la alquila. Elija su caso."],
    "Sou inquilino": ["I'm a tenant", "Locataire", "Soy inquilino"],
    "Sou senhorio": ["I'm a landlord", "Propriétaire", "Soy propietario"],
    "Descarregue a aplicação e crie conta": ["Download the app and create an account", "Téléchargez l'application et créez un compte", "Descargue la aplicación y cree una cuenta"],
    "Basta um email e uma palavra-passe.": ["All you need is an email and a password.", "Il suffit d'un email et d'un mot de passe.", "Solo necesita un email y una contraseña."],
    "Complete o perfil de inquilino": ["Complete your tenant profile", "Complétez votre profil de locataire", "Complete su perfil de inquilino"],
    "Entregue os documentos e autorize a consulta dos dados.": ["Hand in your documents and allow your data to be checked.", "Remettez vos documents et autorisez la consultation des données.", "Entregue los documentos y autorice la consulta de los datos."],
    "Pesquise e candidate-se": ["Search and apply", "Cherchez et postulez", "Busque y presente su solicitud"],
    "Filtre por cidade, tipologia e renda máxima.": ["Filter by town, number of bedrooms and maximum rent.", "Filtrez par ville, type de logement et loyer maximum.", "Filtre por ciudad, tipo de vivienda y alquiler máximo."],
    "Acompanhe a candidatura": ["Follow your application", "Suivez votre candidature", "Siga su solicitud"],
    "Veja em que estado está e a resposta do senhorio.": ["See its status and the landlord's reply.", "Voyez où elle en est et la réponse du propriétaire.", "Vea en qué estado está y la respuesta del propietario."],
    "Crie conta e publique o anúncio": ["Create an account and publish the listing", "Créez un compte et publiez l'annonce", "Cree una cuenta y publique el anuncio"],
    "Fotografias, tipologia, área e renda num só formulário.": ["Photos, bedrooms, area and rent in a single form.", "Photos, type, surface et loyer dans un seul formulaire.", "Fotos, tipo, superficie y alquiler en un solo formulario."],
    "Escolha um destaque, se quiser": ["Choose to feature it, if you like", "Choisissez une mise en avant, si vous voulez", "Elija un destacado, si quiere"],
    "O anúncio sobe nas pesquisas durante o período escolhido.": ["The listing moves up in searches for the period you choose.", "L'annonce remonte dans les recherches pendant la période choisie.", "El anuncio sube en las búsquedas durante el periodo elegido."],
    "Receba candidaturas com pontuação": ["Receive applications with a score", "Recevez des candidatures avec une note", "Reciba solicitudes con puntuación"],
    "Cada candidato chega com a fiabilidade e os documentos validados.": ["Each applicant comes with a reliability score and verified documents.", "Chaque candidat arrive avec sa fiabilité et ses documents validés.", "Cada candidato llega con su fiabilidad y los documentos validados."],
    "Decida e feche o contrato": ["Decide and sign the contract", "Décidez et signez le contrat", "Decida y cierre el contrato"],
    "Pode contar com o nosso apoio para contratos e recibos.": ["You can count on our help with contracts and receipts.", "Vous pouvez compter sur notre aide pour les contrats et les quittances.", "Puede contar con nuestro apoyo para contratos y recibos."],

    /* fiabilidade */
    "Pontuação de fiabilidade": ["Reliability score", "Note de fiabilité", "Puntuación de fiabilidad"],
    "O inquilino fotografa os documentos dentro da aplicação. A HomeTrust analisa-os e atribui uma nota de 0 a 100, que o senhorio vê em cada candidatura.": [
        "Tenants photograph their documents inside the app. HomeTrust checks them and gives a score from 0 to 100, which the landlord sees on every application.",
        "Le locataire photographie ses documents dans l'application. HomeTrust les analyse et attribue une note de 0 à 100, que le propriétaire voit sur chaque candidature.",
        "El inquilino fotografía los documentos dentro de la aplicación. HomeTrust los analiza y da una nota de 0 a 100, que el propietario ve en cada solicitud."],
    "Fotografe os documentos": ["Photograph your documents", "Photographiez vos documents", "Fotografíe los documentos"],
    "Na aplicação, escolha o documento e tire uma fotografia com a câmara do telemóvel. Não é preciso digitalizar nada.": [
        "In the app, choose the document and take a photo with your phone camera. There is nothing to scan.",
        "Dans l'application, choisissez le document et prenez une photo avec votre téléphone. Pas besoin de scanner.",
        "En la aplicación, elija el documento y haga una foto con la cámara del móvil. No hace falta escanear nada."],
    "A aplicação analisa": ["The app checks them", "L'application analyse", "La aplicación analiza"],
    "A HomeTrust lê os documentos e confirma os dados. O rendimento serve para calcular a taxa de esforço.": [
        "HomeTrust reads the documents and confirms the details. Your income is used to work out the rent-to-income ratio.",
        "HomeTrust lit les documents et confirme les données. Le revenu sert à calculer le taux d'effort.",
        "HomeTrust lee los documentos y confirma los datos. Los ingresos sirven para calcular la tasa de esfuerzo."],
    "Recebe a sua nota": ["You get your score", "Vous recevez votre note", "Recibe su nota"],
    "A nota aparece no seu perfil e vai junto com cada candidatura. Quantos mais documentos entregar, mais pontos pode ter.": [
        "The score appears on your profile and goes with every application. The more documents you hand in, the more points you can get.",
        "La note apparaît sur votre profil et accompagne chaque candidature. Plus vous remettez de documents, plus vous pouvez avoir de points.",
        "La nota aparece en su perfil y acompaña a cada solicitud. Cuantos más documentos entregue, más puntos puede tener."],
    "Ecrã da aplicação com os documentos fotografados e a nota de fiabilidade de 80 em 100.": [
        "App screen with the photographed documents and a reliability score of 80 out of 100.",
        "Écran de l'application avec les documents photographiés et une note de fiabilité de 80 sur 100.",
        "Pantalla de la aplicación con los documentos fotografiados y una nota de fiabilidad de 80 sobre 100."],
    "A analisar": ["Being checked", "En cours d'analyse", "En análisis"],
    "Com o IRS sobe para": ["With the tax document it goes up to", "Avec l'avis d'imposition, elle monte à", "Con el IRS sube a"],
    "Critérios que a aplicação usa": ["Criteria used by the app", "Critères utilisés par l'application", "Criterios que usa la aplicación"],
    "Taxa de esforço": ["Rent-to-income ratio", "Taux d'effort", "Tasa de esfuerzo"],
    "Renda / rendimento": ["Rent / income", "Loyer / revenu", "Alquiler / ingresos"],
    "Pontos": ["Points", "Points", "Puntos"],
    "Até 30%": ["Up to 30%", "Jusqu'à 30 %", "Hasta el 30 %"],
    "Mais de 30% até 35%": ["Over 30% up to 35%", "Plus de 30 % jusqu'à 35 %", "Más del 30 % hasta el 35 %"],
    "Mais de 35% até 40%": ["Over 35% up to 40%", "Plus de 35 % jusqu'à 40 %", "Más del 35 % hasta el 40 %"],
    "Acima de 40%": ["Over 40%", "Plus de 40 %", "Más del 40 %"],
    "Documentos entregues": ["Documents handed in", "Documents remis", "Documentos entregados"],
    "Documento": ["Document", "Document", "Documento"],
    "Últimos 3 recibos de vencimento": ["Last 3 payslips", "3 dernières fiches de paie", "Últimas 3 nóminas"],
    "Alta": ["High", "Élevée", "Alta"],
    "Média": ["Medium", "Moyenne", "Media"],
    "Baixa": ["Low", "Faible", "Baja"],
    "75 a 100": ["75 to 100", "75 à 100", "75 a 100"],
    "50 a 74": ["50 to 74", "50 à 74", "50 a 74"],
    "abaixo de 50": ["below 50", "moins de 50", "menos de 50"],
    "Nota:": ["Note:", "Remarque :", "Nota:"],
    "critérios de exemplo, a confirmar na versão final da aplicação. O tratamento dos dados do inquilino exige o seu consentimento e o cumprimento da legislação de proteção de dados.": [
        "example criteria, to be confirmed in the final version of the app. Processing tenants' data requires their consent and compliance with data protection law.",
        "critères d'exemple, à confirmer dans la version finale de l'application. Le traitement des données du locataire exige son consentement et le respect de la loi sur la protection des données.",
        "criterios de ejemplo, por confirmar en la versión final de la aplicación. El tratamiento de los datos del inquilino exige su consentimiento y el cumplimiento de la ley de protección de datos."],

    /* destaques */
    "Mais transparência": ["More transparency", "Plus de transparence", "Más transparencia"],
    "Informação organizada para ajudar senhorios e inquilinos ao longo do processo.": [
        "Organised information to help landlords and tenants throughout the process.",
        "Des informations organisées pour aider propriétaires et locataires tout au long du processus.",
        "Información organizada para ayudar a propietarios e inquilinos durante todo el proceso."],
    "Mais confiança": ["More trust", "Plus de confiance", "Más confianza"],
    "Perfis, documentos e pontuação de fiabilidade para avaliar as candidaturas.": [
        "Profiles, documents and a reliability score to assess applications.",
        "Profils, documents et note de fiabilité pour évaluer les candidatures.",
        "Perfiles, documentos y puntuación de fiabilidad para valorar las solicitudes."],
    "Tudo num só lugar": ["Everything in one place", "Tout au même endroit", "Todo en un solo lugar"],
    "Anúncios, candidaturas e documentos centralizados na aplicação.": [
        "Listings, applications and documents together in the app.",
        "Annonces, candidatures et documents réunis dans l'application.",
        "Anuncios, solicitudes y documentos reunidos en la aplicación."],

    /* funcionalidades e serviços */
    "Tudo o que precisa para arrendar com confiança: as ferramentas que encontra na aplicação e os serviços que a HomeTrust presta a senhorios e inquilinos.": [
        "Everything you need to rent with confidence: the tools you find in the app and the services HomeTrust offers landlords and tenants.",
        "Tout ce qu'il faut pour louer en confiance : les outils de l'application et les services que HomeTrust propose aux propriétaires et aux locataires.",
        "Todo lo que necesita para alquilar con confianza: las herramientas de la aplicación y los servicios que HomeTrust ofrece a propietarios e inquilinos."],
    "Na aplicação": ["In the app", "Dans l'application", "En la aplicación"],
    "Serviço": ["Service", "Service", "Servicio"],
    "Pesquisa de imóveis": ["Property search", "Recherche de logements", "Búsqueda de viviendas"],
    "Filtre por cidade, tipologia, área e renda máxima.": ["Filter by town, bedrooms, area and maximum rent.", "Filtrez par ville, type, surface et loyer maximum.", "Filtre por ciudad, tipo, superficie y alquiler máximo."],
    "Candidaturas simples": ["Simple applications", "Candidatures simples", "Solicitudes sencillas"],
    "Candidate-se com o perfil já preenchido e acompanhe o estado.": ["Apply with your profile already filled in and follow the status.", "Postulez avec votre profil déjà rempli et suivez l'avancement.", "Presente su solicitud con el perfil ya relleno y siga su estado."],
    "Destaques dos anúncios": ["Featured listings", "Annonces mises en avant", "Anuncios destacados"],
    "O senhorio destaca o anúncio e ele sobe nas pesquisas.": ["The landlord features the listing and it moves up in searches.", "Le propriétaire met l'annonce en avant et elle remonte dans les recherches.", "El propietario destaca el anuncio y este sube en las búsquedas."],
    "Documentos por fotografia": ["Documents by photo", "Documents par photo", "Documentos por foto"],
    "Fotografe os documentos uma vez e use-os em todas as candidaturas.": ["Photograph your documents once and use them for every application.", "Photographiez vos documents une fois et utilisez-les pour toutes vos candidatures.", "Fotografíe los documentos una vez y úselos en todas las solicitudes."],
    "A aplicação dá a nota e mostra como a pode melhorar.": ["The app gives you a score and shows how to improve it.", "L'application donne la note et montre comment l'améliorer.", "La aplicación da la nota y muestra cómo puede mejorarla."],
    "Gestão de anúncios": ["Listing management", "Gestion des annonces", "Gestión de anuncios"],
    "Publicação, edição e destaque dos anúncios de imóveis.": ["Publishing, editing and featuring property listings.", "Publication, modification et mise en avant des annonces.", "Publicación, edición y destacado de los anuncios."],
    "Acompanhamento": ["Follow-up", "Suivi", "Seguimiento"],
    "Organização das candidaturas e do estado de cada uma.": ["Applications organised, each with its status.", "Organisation des candidatures et de leur état.", "Organización de las solicitudes y del estado de cada una."],
    "Apoio administrativo": ["Admin support", "Aide administrative", "Apoyo administrativo"],
    "Apoio com contratos e recibos de renda.": ["Help with contracts and rent receipts.", "Aide pour les contrats et les quittances de loyer.", "Apoyo con contratos y recibos de alquiler."],

    /* planos */
    "Planos para senhorios": ["Plans for landlords", "Formules pour propriétaires", "Planes para propietarios"],
    "Quem paga são os senhorios que publicam casas. Comece grátis e mude de plano quando quiser: quanto mais casas tiver para arrendar, mais compensa subscrever.": [
        "Only landlords who list homes pay. Start for free and change plan whenever you like: the more homes you have to let, the more a subscription pays off.",
        "Seuls les propriétaires qui publient des logements paient. Commencez gratuitement et changez de formule quand vous voulez : plus vous avez de logements à louer, plus l'abonnement est rentable.",
        "Solo pagan los propietarios que publican casas. Empiece gratis y cambie de plan cuando quiera: cuantas más casas tenga en alquiler, más le compensa suscribirse."],
    "É inquilino? Não paga nada.": ["Are you a tenant? You pay nothing.", "Vous êtes locataire ? Vous ne payez rien.", "¿Es inquilino? No paga nada."],
    "Pesquisar casas, candidatar-se e receber a nota de fiabilidade é sempre grátis.": [
        "Searching for homes, applying and getting your reliability score is always free.",
        "Chercher un logement, postuler et recevoir la note de fiabilité est toujours gratuit.",
        "Buscar casas, presentar solicitudes y recibir la nota de fiabilidad es siempre gratis."],
    "0 €": ["€0", "0 €", "0 €"],
    "29,99 €": ["€29.99", "29,99 €", "29,99 €"],
    "59,99 €": ["€59.99", "59,99 €", "59,99 €"],
    "Para senhorios": ["For landlords", "Pour propriétaires", "Para propietarios"],
    "Básico": ["Basic", "Basique", "Básico"],
    "Plus": ["Plus", "Plus", "Plus"],
    "Premium": ["Premium", "Premium", "Premium"],
    "Grátis. Só paga quando arrenda.": ["Free. You only pay when you let.", "Gratuit. Vous payez seulement quand vous louez.", "Gratis. Solo paga cuando alquila."],
    "Mais escolhido": ["Most popular", "Le plus choisi", "Más elegido"],
    "Casas ilimitadas e destaques incluídos.": ["Unlimited homes and featured listings included.", "Logements illimités et mises en avant incluses.", "Casas ilimitadas y destacados incluidos."],
    "Sem percentagem e com mais destaques.": ["No commission and more featured listings.", "Sans commission et avec plus de mises en avant.", "Sin comisión y con más destacados."],
    "Preço": ["Price", "Prix", "Precio"],
    "Percentagem sobre cada arrendamento": ["Commission on each letting", "Commission sur chaque location", "Comisión por cada alquiler"],
    "Paga": ["Yes", "Oui", "Sí"],
    "Não paga": ["None", "Aucune", "No paga"],
    "Casas para arrendar": ["Homes to let", "Logements à louer", "Casas en alquiler"],
    "Número limitado": ["Limited number", "Nombre limité", "Número limitado"],
    "Ilimitadas": ["Unlimited", "Illimités", "Ilimitadas"],
    "Pagos à parte": ["Paid separately", "Payées à part", "Se pagan aparte"],
    "2 grátis por mês": ["2 free per month", "2 gratuites par mois", "2 gratis al mes"],
    "8 grátis por mês": ["8 free per month", "8 gratuites par mois", "8 gratis al mes"],
    "+ 1 de oferta ao subscrever": ["+ 1 free when you subscribe", "+ 1 offerte à l'abonnement", "+ 1 de regalo al suscribirse"],
    "Ver a nota de fiabilidade dos candidatos": ["See applicants' reliability score", "Voir la note de fiabilité des candidats", "Ver la nota de fiabilidad de los candidatos"],
    "Publicar anúncios com fotografias": ["Publish listings with photos", "Publier des annonces avec photos", "Publicar anuncios con fotos"],
    "Começar grátis": ["Start for free", "Commencer à 0 €", "Empezar gratis"],
    "Subscrever o Plus": ["Subscribe to Plus", "S'abonner à Plus", "Suscribirse a Plus"],
    "Subscrever o Premium": ["Subscribe to Premium", "S'abonner à Premium", "Suscribirse a Premium"],
    "Preços por mês. Pode mudar de plano ou cancelar quando quiser. Os destaques fazem o anúncio subir nas pesquisas.": [
        "Prices per month. You can change plan or cancel whenever you like. Featured listings move up in searches.",
        "Prix par mois. Vous pouvez changer de formule ou annuler quand vous voulez. Les mises en avant font remonter l'annonce dans les recherches.",
        "Precios por mes. Puede cambiar de plan o cancelar cuando quiera. Los destacados hacen que el anuncio suba en las búsquedas."],


    /* -------------------------------------------------
       3. PÁGINA DA EMPRESA
    ------------------------------------------------- */

    "DOMYRA | Programação e Informática": ["DOMYRA | Software and IT", "DOMYRA | Programmation et informatique", "DOMYRA | Programación e informática"],
    "DOMYRA - Serviços de programação e informática.": ["DOMYRA - Software development and IT services.", "DOMYRA - Services de programmation et d'informatique.", "DOMYRA - Servicios de programación e informática."],
    "Sobre nós": ["About us", "À propos", "Sobre nosotros"],
    "Como trabalhamos": ["How we work", "Notre méthode", "Cómo trabajamos"],
    "Projeto HomeTrust": ["HomeTrust project", "Projet HomeTrust", "Proyecto HomeTrust"],
    "Tecnologia com confiança na": ["Technology you can trust at", "La technologie en confiance chez", "Tecnología con confianza en"],
    "Somos uma empresa de serviços de programação e informática, dedicada a criar soluções digitais simples e eficazes para os nossos clientes.": [
        "We are a software development and IT services company, dedicated to creating simple and effective digital solutions for our clients.",
        "Nous sommes une entreprise de programmation et de services informatiques, dédiée à créer des solutions numériques simples et efficaces pour nos clients.",
        "Somos una empresa de servicios de programación e informática, dedicada a crear soluciones digitales sencillas y eficaces para nuestros clientes."],
    "Conhecer a empresa": ["Get to know us", "Découvrir l'entreprise", "Conocer la empresa"],
    "Ver a aplicação HomeTrust": ["See the HomeTrust app", "Voir l'application HomeTrust", "Ver la aplicación HomeTrust"],
    "Ramo": ["Field", "Domaine", "Sector"],
    "Programação e informática": ["Software and IT", "Programmation et informatique", "Programación e informática"],
    "Clientes": ["Clients", "Clients", "Clientes"],
    "Empresas e particulares": ["Businesses and individuals", "Entreprises et particuliers", "Empresas y particulares"],
    "Atendimento": ["Service", "Accueil", "Atención"],
    "Presencial e online": ["In person and online", "Sur place et en ligne", "Presencial y en línea"],
    "Online": ["Online", "En ligne", "En línea"],
    "Horário": ["Opening hours", "Horaires", "Horario"],
    "Segunda a sexta, 9h00 – 18h00": ["Monday to Friday, 9 am – 6 pm", "Lundi au vendredi, 9h00 – 18h00", "Lunes a viernes, 9:00 – 18:00"],
    "Projeto principal": ["Main project", "Projet principal", "Proyecto principal"],
    "Desenvolvemos soluções digitais e apoiamos os nossos clientes em tudo o que diz respeito à tecnologia.": [
        "We develop digital solutions and support our clients in everything to do with technology.",
        "Nous développons des solutions numériques et accompagnons nos clients pour tout ce qui touche à la technologie.",
        "Desarrollamos soluciones digitales y apoyamos a nuestros clientes en todo lo relacionado con la tecnología."],
    "Programação": ["Software development", "Programmation", "Programación"],
    "Criação de websites, aplicações e software à medida das necessidades de cada cliente.": [
        "Websites, apps and software made to fit each client's needs.",
        "Création de sites web, d'applications et de logiciels adaptés aux besoins de chaque client.",
        "Creación de sitios web, aplicaciones y software a la medida de cada cliente."],
    "Websites institucionais": ["Corporate websites", "Sites web institutionnels", "Sitios web corporativos"],
    "Aplicações móveis": ["Mobile apps", "Applications mobiles", "Aplicaciones móviles"],
    "Software de gestão à medida": ["Custom management software", "Logiciels de gestion sur mesure", "Software de gestión a medida"],
    "Informática": ["IT services", "Informatique", "Informática"],
    "Suporte técnico, manutenção de equipamentos e consultoria para empresas e particulares.": [
        "Technical support, equipment maintenance and consultancy for businesses and individuals.",
        "Support technique, maintenance du matériel et conseil pour les entreprises et les particuliers.",
        "Soporte técnico, mantenimiento de equipos y consultoría para empresas y particulares."],
    "Suporte técnico": ["Technical support", "Support technique", "Soporte técnico"],
    "Manutenção de equipamentos": ["Equipment maintenance", "Maintenance du matériel", "Mantenimiento de equipos"],
    "Consultoria informática": ["IT consultancy", "Conseil informatique", "Consultoría informática"],
    "Do pedido à entrega, cada projeto segue as mesmas quatro fases, para o cliente saber sempre em que ponto está.": [
        "From request to delivery, every project goes through the same four stages, so clients always know where things stand.",
        "De la demande à la livraison, chaque projet suit les quatre mêmes étapes, pour que le client sache toujours où il en est.",
        "Del pedido a la entrega, cada proyecto sigue las mismas cuatro fases, para que el cliente sepa siempre en qué punto está."],
    "Conversa inicial": ["First talk", "Premier échange", "Conversación inicial"],
    "Ouvimos o que o cliente precisa e tiramos todas as dúvidas.": ["We listen to what the client needs and answer every question.", "Nous écoutons les besoins du client et répondons à toutes ses questions.", "Escuchamos lo que el cliente necesita y resolvemos todas las dudas."],
    "Proposta": ["Proposal", "Proposition", "Propuesta"],
    "Enviamos um orçamento com prazos e o que está incluído.": ["We send a quote with deadlines and what is included.", "Nous envoyons un devis avec les délais et ce qui est inclus.", "Enviamos un presupuesto con los plazos y lo que está incluido."],
    "Desenvolvimento": ["Development", "Développement", "Desarrollo"],
    "Construímos a solução e mostramos o progresso pelo caminho.": ["We build the solution and show the progress along the way.", "Nous construisons la solution et montrons les progrès au fur et à mesure.", "Construimos la solución y mostramos el progreso por el camino."],
    "Depois da entrega, continuamos disponíveis para apoio e manutenção.": ["After delivery, we remain available for support and maintenance.", "Après la livraison, nous restons disponibles pour l'assistance et la maintenance.", "Tras la entrega, seguimos disponibles para soporte y mantenimiento."],
    "A nossa plataforma de arrendamento. Junta senhorios e inquilinos numa só aplicação, com anúncios, candidaturas e uma pontuação de fiabilidade de 0 a 100.": [
        "Our renting platform. It brings landlords and tenants together in a single app, with listings, applications and a reliability score from 0 to 100.",
        "Notre plateforme de location. Elle réunit propriétaires et locataires dans une seule application, avec annonces, candidatures et une note de fiabilité de 0 à 100.",
        "Nuestra plataforma de alquiler. Une a propietarios e inquilinos en una sola aplicación, con anuncios, solicitudes y una puntuación de fiabilidad de 0 a 100."],
    "Aplicação móvel": ["Mobile app", "Application mobile", "Aplicación móvil"],
    "Base de dados": ["Database", "Base de données", "Base de datos"],
    "Site da aplicação": ["App website", "Site de l'application", "Sitio web de la aplicación"],
    "Ver a aplicação": ["See the app", "Voir l'application", "Ver la aplicación"],
    "Quem está por trás da DOMYRA: os três sócios da empresa.": ["The people behind DOMYRA: the company's three partners.", "Ceux qui sont derrière DOMYRA : les trois associés de l'entreprise.", "Quién está detrás de DOMYRA: los tres socios de la empresa."],
    "Sócio-Gerente": ["Managing partner", "Associé gérant", "Socio gerente"],
    "Serviços de programação e informática. Tem um projeto em mente ou precisa de apoio? Fale connosco.": [
        "Software development and IT services. Have a project in mind or need support? Talk to us.",
        "Services de programmation et d'informatique. Un projet en tête ou besoin d'aide ? Contactez-nous.",
        "Servicios de programación e informática. ¿Tiene un proyecto en mente o necesita apoyo? Hable con nosotros."],
    "Portugal · presencial e online": ["Portugal · in person and online", "Portugal · sur place et en ligne", "Portugal · presencial y en línea"],
    "© 2026 DOMYRA · Programação e informática": ["© 2026 DOMYRA · Software and IT", "© 2026 DOMYRA · Programmation et informatique", "© 2026 DOMYRA · Programación e informática"],


    /* -------------------------------------------------
       4. PÁGINA DA APLICAÇÃO
    ------------------------------------------------- */

    "HomeTrust | App em desenvolvimento": ["HomeTrust | App in development", "HomeTrust | App en développement", "HomeTrust | App en desarrollo"],
    "HomeTrust - aplicação em desenvolvimento. Experimente a demonstração.": ["HomeTrust - app in development. Try the demo.", "HomeTrust - application en développement. Essayez la démo.", "HomeTrust - aplicación en desarrollo. Pruebe la demostración."],
    "App em": ["App in", "App en", "App en"],
    "desenvolvimento": ["development", "développement", "desarrollo"],
    "Ainda não dá para descarregar a HomeTrust, mas já a pode experimentar. Carregue no telemóvel à vontade ou siga este percurso.": [
        "You can't download HomeTrust yet, but you can already try it. Tap around the phone freely or follow these steps.",
        "HomeTrust n'est pas encore téléchargeable, mais vous pouvez déjà l'essayer. Touchez le téléphone librement ou suivez ce parcours.",
        "Todavía no se puede descargar HomeTrust, pero ya puede probarla. Toque el móvil libremente o siga este recorrido."],
    "Abra a moradia em Cascais": ["Open the house in Cascais", "Ouvrez la maison à Cascais", "Abra el chalet de Cascais"],
    "Pede 90 pontos. Com 80, ainda não chega.": ["It asks for 90 points. With 80, it isn't enough yet.", "Elle demande 90 points. Avec 80, ce n'est pas encore assez.", "Pide 90 puntos. Con 80 todavía no llega."],
    "Fotografe a nota do IRS": ["Photograph the tax assessment", "Photographiez l'avis d'imposition", "Fotografíe la liquidación del IRS"],
    "A app verifica o documento e a nota sobe.": ["The app checks the document and the score goes up.", "L'app vérifie le document et la note monte.", "La app verifica el documento y la nota sube."],
    "Candidate-se": ["Apply", "Postulez", "Presente su solicitud"],
    "Volte à moradia: agora a nota já chega.": ["Go back to the house: now the score is enough.", "Retournez à la maison : la note suffit maintenant.", "Vuelva al chalet: ahora la nota ya llega."],
    "Anuncie uma casa": ["List a home", "Publiez un logement", "Anuncie una casa"],
    "Fotografia, renda e a nota mínima que pede.": ["Photo, rent and the minimum score you ask for.", "Photo, loyer et note minimale demandée.", "Foto, alquiler y la nota mínima que pide."],
    "Veja os candidatos": ["See the applicants", "Voyez les candidats", "Vea los candidatos"],
    "Abra um e veja como chegou à nota.": ["Open one and see how they got their score.", "Ouvrez-en un et voyez d'où vient sa note.", "Abra uno y vea cómo llegó a su nota."],
    "Aceite um candidato": ["Accept an applicant", "Acceptez un candidat", "Acepte a un candidato"],
    "O inquilino recebe a resposta na app.": ["The tenant gets the reply in the app.", "Le locataire reçoit la réponse dans l'app.", "El inquilino recibe la respuesta en la app."],
    "Recomeçar": ["Start again", "Recommencer", "Volver a empezar"],
    "Casas e dados de exemplo.": ["Example homes and data.", "Logements et données d'exemple.", "Casas y datos de ejemplo."],
    "Demonstração da aplicação HomeTrust": ["HomeTrust app demo", "Démo de l'application HomeTrust", "Demostración de la aplicación HomeTrust"],
    "O senhorio compara num só ecrã": ["Landlords compare on a single screen", "Le propriétaire compare sur un seul écran", "El propietario compara en una sola pantalla"],
    "Cada candidatura chega com a nota de fiabilidade e com os documentos já verificados pela HomeTrust. Só aparecem candidatos com a nota mínima que o senhorio pediu.": [
        "Every application comes with a reliability score and documents already verified by HomeTrust. Only applicants with the landlord's minimum score appear.",
        "Chaque candidature arrive avec la note de fiabilité et les documents déjà vérifiés par HomeTrust. Seuls les candidats ayant la note minimale demandée apparaissent.",
        "Cada solicitud llega con la nota de fiabilidad y los documentos ya verificados por HomeTrust. Solo aparecen candidatos con la nota mínima que pidió el propietario."],
    "Ver planos para senhorios": ["See plans for landlords", "Voir les formules", "Ver planes para propietarios"],
    "Ecrã do senhorio com três candidaturas, ordenadas pela nota": ["Landlord's screen with three applications, sorted by score", "Écran du propriétaire avec trois candidatures, triées par note", "Pantalla del propietario con tres solicitudes, ordenadas por nota"],
    "Samora Correia, mínimo 70 pontos": ["Samora Correia, minimum 70 points", "Samora Correia, minimum 70 points", "Samora Correia, mínimo 70 puntos"],


    /* -------------------------------------------------
       5. DENTRO DA APP: INQUILINO
    ------------------------------------------------- */

    /* entrar e criar conta */
    "Entrar": ["Log in", "Se connecter", "Entrar"],
    "Tipo de conta": ["Account type", "Type de compte", "Tipo de cuenta"],
    "Email": ["Email", "Email", "Email"],
    "Palavra-passe": ["Password", "Mot de passe", "Contraseña"],
    "Palavra-passe de exemplo": ["Example password", "Mot de passe d'exemple", "Contraseña de ejemplo"],
    "Ainda não tem conta?": ["Don't have an account?", "Pas encore de compte ?", "¿Aún no tiene cuenta?"],
    "Criar conta": ["Sign up", "Créer un compte", "Crear cuenta"],
    "Voltar a entrar": ["Back to log in", "Retour à la connexion", "Volver a entrar"],
    "Nome": ["Name", "Nom", "Nombre"],
    "Conta de exemplo: já vem com dois documentos entregues.": ["Example account: two documents are already handed in.", "Compte d'exemple : deux documents sont déjà remis.", "Cuenta de ejemplo: ya tiene dos documentos entregados."],
    "Conta de exemplo: já vem com uma casa anunciada.": ["Example account: one home is already listed.", "Compte d'exemple : un logement est déjà publié.", "Cuenta de ejemplo: ya tiene una casa anunciada."],
    "Olá,": ["Hello,", "Bonjour", "Hola,"],
    "Sair da conta": ["Log out", "Se déconnecter", "Cerrar sesión"],

    /* casas */
    "Encontre a sua próxima casa": ["Find your next home", "Trouvez votre prochain logement", "Encuentre su próxima casa"],
    "Cidade ou tipo de casa": ["Town or type of home", "Ville ou type de logement", "Ciudad o tipo de casa"],
    "Procurar por cidade ou tipo de casa": ["Search by town or type of home", "Chercher par ville ou type de logement", "Buscar por ciudad o tipo de casa"],
    "Filtrar por tipologia": ["Filter by type", "Filtrer par type", "Filtrar por tipo"],
    "Todas": ["All", "Tous", "Todas"],
    "por mês": ["per month", "par mois", "al mes"],
    "Nenhuma casa com esses filtros.": ["No homes match those filters.", "Aucun logement avec ces filtres.", "Ninguna casa con esos filtros."],

    /* anúncio */
    "Voltar às casas": ["Back to homes", "Retour aux logements", "Volver a las casas"],
    "A sua nota": ["Your score", "Votre note", "Su nota"],
    "O senhorio pede {n}. Entregue o IRS para subir a nota.": ["The landlord asks for {n}. Hand in your tax document to raise your score.", "Le propriétaire demande {n}. Remettez l'avis d'imposition pour monter.", "El propietario pide {n}. Entregue el IRS para subir la nota."],
    "O senhorio pede {n}. Pode candidatar-se.": ["The landlord asks for {n}. You can apply.", "Le propriétaire demande {n}. Vous pouvez postuler.", "El propietario pide {n}. Puede solicitarla."],
    "Candidatar-me": ["Apply", "Postuler", "Solicitar"],
    "Já enviada": ["Already sent", "Déjà envoyée", "Ya enviada"],
    "Candidatura enviada": ["Application sent", "Candidature envoyée", "Solicitud enviada"],
    "O senhorio já a recebeu, com a sua nota de {n} pontos.": ["The landlord has received it, with your score of {n} points.", "Le propriétaire l'a reçue, avec votre note de {n} points.", "El propietario ya la ha recibido, con su nota de {n} puntos."],
    "Ver candidaturas": ["See applications", "Voir les candidatures", "Ver solicitudes"],

    /* candidaturas */
    "Candidaturas": ["Applications", "Candidatures", "Solicitudes"],
    "Enviada": ["Sent", "Envoyée", "Enviada"],
    "Vista": ["Viewed", "Vue", "Vista"],
    "Resposta": ["Reply", "Réponse", "Respuesta"],
    "Aceite": ["Accepted", "Acceptée", "Aceptada"],
    "Recusada": ["Declined", "Refusée", "Rechazada"],

    /* documentos, câmara e nota */
    "Os meus documentos": ["My documents", "Mes documents", "Mis documentos"],
    "Recibos de vencimento": ["Payslips", "Fiches de paie", "Nóminas"],
    "Contrato de trabalho": ["Employment contract", "Contrat de travail", "Contrato de trabajo"],
    "Nota de liquidação de IRS": ["Tax assessment (IRS)", "Avis d'imposition (IRS)", "Liquidación del IRS"],
    "Liquidação de IRS": ["Tax assessment (IRS)", "Avis d'imposition (IRS)", "Liquidación del IRS"],
    "3 fotografias": ["3 photos", "3 photos", "3 fotos"],
    "2 fotografias": ["2 photos", "2 photos", "2 fotos"],
    "1 fotografia": ["1 photo", "1 photo", "1 foto"],
    "Verificado": ["Verified", "Vérifié", "Verificado"],
    "Falta entregar, vale {n} pontos": ["Not handed in, worth {n} points", "À remettre, vaut {n} points", "Falta entregar, vale {n} puntos"],
    "Fotografar o IRS": ["Photograph tax document", "Photographier l'avis", "Fotografiar el IRS"],
    "Os documentos servem para calcular a sua nota.": ["Your documents are used to work out your score.", "Vos documents servent à calculer votre note.", "Los documentos sirven para calcular su nota."],
    "Fechar a câmara": ["Close the camera", "Fermer l'appareil photo", "Cerrar la cámara"],
    "Nota de liquidação": ["Tax assessment", "Avis d'imposition", "Liquidación"],
    "Documento de exemplo": ["Example document", "Document d'exemple", "Documento de ejemplo"],
    "Tirar a fotografia": ["Take the photo", "Prendre la photo", "Hacer la foto"],
    "Ponha o documento dentro da moldura": ["Place the document inside the frame", "Placez le document dans le cadre", "Ponga el documento dentro del marco"],
    "A verificar o documento…": ["Checking the document…", "Vérification du document…", "Verificando el documento…"],
    "Taxa de esforço até 30%": ["Rent up to 30% of income", "Taux d'effort jusqu'à 30 %", "Tasa de esfuerzo hasta el 30 %"],
    "Fiabilidade alta": ["High reliability", "Fiabilité élevée", "Fiabilidad alta"],
    "Fiabilidade média": ["Medium reliability", "Fiabilité moyenne", "Fiabilidad media"],
    "Fiabilidade baixa": ["Low reliability", "Fiabilité faible", "Fiabilidad baja"],

    /* barra de navegação */
    "Ecrãs da aplicação": ["App screens", "Écrans de l'application", "Pantallas de la aplicación"],
    "Casas": ["Homes", "Logements", "Casas"],
    "Documentos": ["Documents", "Documents", "Documentos"],
    "Nota": ["Score", "Note", "Nota"],


    /* -------------------------------------------------
       6. DENTRO DA APP: SENHORIO
    ------------------------------------------------- */

    /* os meus anúncios */
    "Ecrãs do senhorio": ["Landlord's screens", "Écrans du propriétaire", "Pantallas del propietario"],
    "Os meus anúncios": ["My listings", "Mes annonces", "Mis anuncios"],
    "Anunciar outra casa": ["List another home", "Publier un autre logement", "Anunciar otra casa"],
    "Anúncios": ["Listings", "Annonces", "Anuncios"],
    "Anunciar": ["Add", "Publier", "Anunciar"],
    "Candidatos": ["Applicants", "Candidats", "Candidatos"],
    "1 candidato": ["1 applicant", "1 candidat", "1 candidato"],
    "{n} candidatos": ["{n} applicants", "{n} candidats", "{n} candidatos"],
    "Sem candidatos": ["No applicants", "Aucun candidat", "Sin candidatos"],
    "Arrendada": ["Let", "Loué", "Alquilada"],
    "arrendada": ["let", "loué", "alquilada"],
    "mínimo {n} pontos": ["minimum {n} points", "minimum {n} points", "mínimo {n} puntos"],
    "Ainda não tem casas anunciadas.": ["You have no homes listed yet.", "Vous n'avez pas encore d'annonce.", "Todavía no tiene casas anunciadas."],
    "Voltar aos anúncios": ["Back to listings", "Retour aux annonces", "Volver a los anuncios"],
    "Editar o anúncio": ["Edit the listing", "Modifier l'annonce", "Editar el anuncio"],

    /* formulário */
    "Anunciar casa": ["List a home", "Publier un logement", "Anunciar casa"],
    "Editar anúncio": ["Edit listing", "Modifier l'annonce", "Editar anuncio"],
    "Fotografia": ["Photo", "Photo", "Foto"],
    "Prédio de azulejo": ["Tiled building", "Immeuble en azulejos", "Edificio de azulejos"],
    "Moradia com piscina": ["House with a pool", "Maison avec piscine", "Chalet con piscina"],
    "Outra": ["Other", "Autre", "Otra"],
    "A sua fotografia": ["Your photo", "Votre photo", "Su foto"],
    "Tipo de casa": ["Type of home", "Type de logement", "Tipo de casa"],
    "Apartamento": ["Flat", "Appartement", "Apartamento"],
    "Moradia": ["House", "Maison", "Chalet"],
    "Casa térrea": ["Bungalow", "Plain-pied", "Casa baja"],
    "Tipologia": ["Bedrooms", "Chambres", "Dormitorios"],
    "Localidade": ["Town", "Ville", "Localidad"],
    "Por exemplo, Benavente": ["For example, Benavente", "Par exemple, Benavente", "Por ejemplo, Benavente"],
    "Renda por mês (€)": ["Monthly rent (€)", "Loyer mensuel (€)", "Alquiler al mes (€)"],
    "Área (m²)": ["Area (m²)", "Surface (m²)", "Superficie (m²)"],
    "Nota mínima do inquilino": ["Tenant's minimum score", "Note minimale du locataire", "Nota mínima del inquilino"],
    "Recebe candidaturas de todos os inquilinos.": ["You receive applications from all tenants.", "Vous recevez les candidatures de tous les locataires.", "Recibe solicitudes de todos los inquilinos."],
    "Só recebe candidaturas com {n} pontos ou mais.": ["You only receive applications with {n} points or more.", "Vous ne recevez que les candidatures de {n} points ou plus.", "Solo recibe solicitudes con {n} puntos o más."],
    "Publicar anúncio": ["Publish listing", "Publier l'annonce", "Publicar anuncio"],
    "Guardar alterações": ["Save changes", "Enregistrer", "Guardar cambios"],
    "Retirar anúncio": ["Remove listing", "Retirer l'annonce", "Retirar anuncio"],
    "Escreva a localidade.": ["Enter the town.", "Indiquez la ville.", "Escriba la localidad."],
    "Escreva a renda.": ["Enter the rent.", "Indiquez le loyer.", "Escriba el alquiler."],
    "Escreva a área.": ["Enter the area.", "Indiquez la surface.", "Escriba la superficie."],
    "Anúncio publicado": ["Listing published", "Annonce publiée", "Anuncio publicado"],
    "A casa já aparece na procura dos inquilinos.": ["The home now appears in tenants' searches.", "Le logement apparaît déjà dans les recherches des locataires.", "La casa ya aparece en la búsqueda de los inquilinos."],
    "Ver os meus anúncios": ["See my listings", "Voir mes annonces", "Ver mis anuncios"],

    /* candidatos */
    "{n} documentos verificados": ["{n} verified documents", "{n} documents vérifiés", "{n} documentos verificados"],
    "{tipo} em {local}": ["{tipo} in {local}", "{tipo} à {local}", "{tipo} en {local}"],
    "Ainda não há candidatos.": ["No applicants yet.", "Pas encore de candidats.", "Todavía no hay candidatos."],
    "Ainda não há candidatos. Só aparecem aqui inquilinos com {n} pontos ou mais.": [
        "No applicants yet. Only tenants with {n} points or more appear here.",
        "Pas encore de candidats. Seuls les locataires avec {n} points ou plus apparaissent ici.",
        "Todavía no hay candidatos. Aquí solo aparecen inquilinos con {n} puntos o más."],
    "Voltar à lista": ["Back to the list", "Retour à la liste", "Volver a la lista"],
    "Documentos verificados pela HomeTrust.": ["Documents verified by HomeTrust.", "Documents vérifiés par HomeTrust.", "Documentos verificados por HomeTrust."],
    "Recusar": ["Decline", "Refuser", "Rechazar"],
    "Aceitar": ["Accept", "Accepter", "Aceptar"],
    "Candidato aceite": ["Applicant accepted", "Candidat accepté", "Candidato aceptado"],
    "Candidato recusado": ["Applicant declined", "Candidat refusé", "Candidato rechazado"],
    "{nome} recebe a resposta na app. A casa sai da procura.": ["{nome} gets the reply in the app. The home leaves the search.", "{nome} reçoit la réponse dans l'app. Le logement quitte la recherche.", "{nome} recibe la respuesta en la app. La casa sale de la búsqueda."],


    /* -------------------------------------------------
       7. CASAS DE EXEMPLO
       T1, T2 e T3 são as tipologias portuguesas (o número
       de quartos), por isso ficam iguais em todos.
    ------------------------------------------------- */

    "Apartamento T1": ["T1 flat", "Appartement T1", "Apartamento T1"],
    "Apartamento T2": ["T2 flat", "Appartement T2", "Apartamento T2"],
    "Apartamento T3": ["T3 flat", "Appartement T3", "Apartamento T3"],
    "Moradia T1": ["T1 house", "Maison T1", "Chalet T1"],
    "Moradia T2": ["T2 house", "Maison T2", "Chalet T2"],
    "Moradia T3": ["T3 house", "Maison T3", "Chalet T3"],
    "Casa térrea T1": ["T1 bungalow", "Plain-pied T1", "Casa baja T1"],
    "Casa térrea T2": ["T2 bungalow", "Plain-pied T2", "Casa baja T2"],
    "Casa térrea T3": ["T3 bungalow", "Plain-pied T3", "Casa baja T3"],
    "Estúdio T0": ["T0 studio", "Studio T0", "Estudio T0"],
    "com jardim": ["with garden", "avec jardin", "con jardín"],
    "perto do metro": ["near the metro", "près du métro", "cerca del metro"],
    "com quintal": ["with yard", "avec cour", "con patio"],
    "1 quarto": ["1 bedroom", "1 chambre", "1 dormitorio"],
    "2 quartos": ["2 bedrooms", "2 chambres", "2 dormitorios"],
    "3 quartos": ["3 bedrooms", "3 chambres", "3 dormitorios"],
    "Moradia com jardim e piscina, a poucos minutos da praia.": ["House with a garden and pool, a few minutes from the beach.", "Maison avec jardin et piscine, à quelques minutes de la plage.", "Chalet con jardín y piscina, a pocos minutos de la playa."],
    "Segundo andar num prédio de azulejo, perto do metro.": ["Second-floor flat in a tiled building, near the metro.", "Deuxième étage d'un immeuble en azulejos, près du métro.", "Segundo piso en un edificio de azulejos, cerca del metro."],
    "Casa caiada com quintal, numa rua calma.": ["Whitewashed house with a yard, on a quiet street.", "Maison blanchie à la chaux avec cour, dans une rue calme.", "Casa encalada con patio, en una calle tranquila."],
    "{nome} em {local}, com {area}.": ["{nome} in {local}, {area}.", "{nome} à {local}, {area}.", "{nome} en {local}, de {area}."]
};

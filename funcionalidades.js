/* Listas fixas do sistema */
const CODIGO_MESTRE = "1234";

const CARGOS = {
    CEO: { nome: "CEO", cor: "bg-amber-500/20 text-amber-400 border-amber-500/40", direitos: ["equipa", "sobre", "codigos", "vip", "eliminar", "testes", "repor"] },
    CO_FOUNDER: { nome: "Co-Founder", cor: "bg-purple-500/20 text-purple-400 border-purple-500/40", direitos: ["sobre", "codigos", "vip", "eliminar", "testes"] },
    CTO: { nome: "CTO", cor: "bg-sky-500/20 text-sky-400 border-sky-500/40", direitos: ["vip", "testes", "repor"] },
    COO: { nome: "COO", cor: "bg-emerald-500/20 text-emerald-400 border-emerald-500/40", direitos: ["vip", "eliminar"] },
    COLABORADOR: { nome: "Colaborador", cor: "bg-slate-800 text-slate-300 border-slate-700", direitos: [] }
};

const SETORES = [
    "Tecnologia & Software", "ONGs & Impacto Social", "Logística & Supply Chain",
    "Marketing & Publicidade", "Energia & Sustentabilidade", "Finanças & Investimento",
    "Saúde & Biotecnologia", "Consultoria Empresarial", "Educação & Formação"
];

const INTERESSES = [
    "Parcerias Estratégicas B2B", "Investimento & Capital", "Fornecedores & Distribuição",
    "Vendas B2B & Clientes", "Outsourcing Tecnológico", "Projetos Sociais & ONGs",
    "Sustentabilidade & ESG", "Inovação & I&D"
];

const EMPRESAS_BASE = [
    { id: "emp_1", nome: "Apex Global Logistics", arroba: "@apexglobal", email: "contacto@apexglobal.pt", setor: "Logística & Supply Chain", bio: "Operador logístico internacional especializado em cadeia de frio.", local: "Lisboa, Portugal", site: "https://www.dhl.com", vip: true, destaqueAte: Date.now() + 28800000, foto: "https://images.unsplash.com/photo-1586528116311-ad8ed7c1590a?auto=format&fit=crop&w=400", interesses: ["Fornecedores & Distribuição", "Parcerias Estratégicas B2B"] },
    { id: "emp_2", nome: "TechNova Cloud", arroba: "@technova", email: "info@technova.pt", setor: "Tecnologia & Software", bio: "Infraestrutura cloud, cibersegurança e IA para PMEs.", local: "Porto, Portugal", site: "https://azure.microsoft.com", vip: false, destaqueAte: 0, foto: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400", interesses: ["Outsourcing Tecnológico", "Inovação & I&D"] },
    { id: "emp_3", nome: "Fundação Verde Futuro", arroba: "@verdefuturo", email: "parcerias@verdefuturo.org", setor: "ONGs & Impacto Social", bio: "ONG dedicada à reflorestação urbana e economia circular.", local: "Coimbra, Portugal", site: "https://www.wwf.pt", vip: true, destaqueAte: Date.now() + 86400000, foto: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=400", interesses: ["Projetos Sociais & ONGs", "Sustentabilidade & ESG"] },
    { id: "emp_4", nome: "Solaris Energia", arroba: "@solaris", email: "b2b@solaris.pt", setor: "Energia & Sustentabilidade", bio: "Instalação de centrais fotovoltaicas industriais.", local: "Faro, Portugal", site: "https://www.edp.pt", vip: false, destaqueAte: 0, foto: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=400", interesses: ["Sustentabilidade & ESG", "Investimento & Capital"] }
];

/* Memória principal do site */
let memoria = {
    conta: null,
    eAdmin: false,
    eVisitante: false,
    credencialAtiva: null,
    credencialNova: null,
    fotoNovaAdmin: null,
    admins: {
        "1261478": { cargo: "CEO", ativo: false },
        "2345678": { cargo: "CO_FOUNDER", ativo: false },
        "3456789": { cargo: "CTO", ativo: false },
        "4567890": { cargo: "COO", ativo: false },
        "7890123": { cargo: "COLABORADOR", ativo: false }
    },
    sobre: {
        nome: "NexFunder Technologies Lda.",
        estado: "Verificada",
        texto: "Plataforma de ligações empresariais B2B criada para aproximar empresas, startups, ONGs e investidores.",
        sede: "Porto, Portugal",
        horas: "320+ Horas",
        url: "https://www.nexfunder.pt"
    },
    empresas: [],
    pedidosVip: [],
    codigosVip: [{ codigo: "NEXVIP2026", usos: 5 }, { codigo: "PARCEIROVIP", usos: 3 }],
    posicaoCartao: 0,
    historico: [],
    ligacoes: [],
    grupos: [],
    conversas: {},
    chatAberto: null,
    perfilSelecionado: null,
    ultimaLigacao: null,
    setorExplorar: "todos",
    setorPesquisa: "todos",
    interessePesquisa: "todos",
    notificacoes: [],
    tempoSegundos: 0,
    seguidores: ["emp_1", "emp_3"],
    aSeguir: ["emp_2"],
    pedidosSeguir: [{ id: "emp_4", nome: "Solaris Energia", arroba: "@solaris", foto: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=400" }]
};

let tipoEntrada = "entrar";

/* Arranque do site */
window.onload = function () {
    const salvo = localStorage.getItem("nexfunder_pt_limpo");
    if (salvo) {
        memoria = { ...memoria, ...JSON.parse(salvo) };
    } else {
        memoria.empresas = JSON.parse(JSON.stringify(EMPRESAS_BASE));
        gravarMemoria();
    }

    carregarListas();

    if (memoria.conta || memoria.eVisitante) {
        entrarNoSite();
    }

    setInterval(() => {
        if (memoria.conta) {
            memoria.tempoSegundos++;
            if (memoria.tempoSegundos % 15 === 0) gravarMemoria();
            atualizarRelogioDestaque();
        }
    }, 1000);
};

function gravarMemoria() {
    localStorage.setItem("nexfunder_pt_limpo", JSON.stringify(memoria));
}

function carregarListas() {
    const listaSetor1 = document.getElementById("filtro-setor");
    const listaSetor2 = document.getElementById("edit-setor");
    listaSetor1.innerHTML = `<option value="todos">Todos os Setores</option>`;
    listaSetor2.innerHTML = "";
    SETORES.forEach(s => {
        listaSetor1.innerHTML += `<option value="${s}">${s}</option>`;
        listaSetor2.innerHTML += `<option value="${s}">${s}</option>`;
    });

    const listaCargos = document.getElementById("novo-cargo");
    listaCargos.innerHTML = "";
    Object.entries(CARGOS).forEach(([chave, info]) => {
        if (chave !== "CEO") listaCargos.innerHTML += `<option value="${chave}">${info.nome}</option>`;
    });

    desenharBotoesFiltro();
}

/* Funções auxiliares simples */
function mostrarAviso(mensagem, erro = false) {
    const caixa = document.getElementById("caixa-avisos");
    const aviso = document.createElement("div");
    aviso.className = `px-4 py-2.5 rounded-xl text-xs font-bold shadow-lg ${erro ? "bg-rose-500 text-white" : "bg-emerald-400 text-slate-950"}`;
    aviso.innerText = mensagem;
    caixa.appendChild(aviso);
    setTimeout(() => aviso.remove(), 2500);
}

function abrirJanela(id) {
    const janela = document.getElementById(id);
    janela.classList.remove("hidden");
    janela.classList.add("flex");
    if (id === "janela-sobre") atualizarSobre();
}

function fecharJanela(id) {
    const janela = document.getElementById(id);
    janela.classList.add("hidden");
    janela.classList.remove("flex");
}

function fazerPergunta(titulo, texto, pedirTexto, aoConfirmar) {
    document.getElementById("pergunta-titulo").innerText = titulo;
    document.getElementById("pergunta-texto").innerText = texto;
    const campo = document.getElementById("pergunta-campo");
    campo.value = "";
    campo.classList.toggle("hidden", !pedirTexto);

    document.getElementById("pergunta-confirmar").onclick = function () {
        const resposta = campo.value;
        fecharJanela("janela-pergunta");
        aoConfirmar(resposta);
    };
    abrirJanela("janela-pergunta");
}

function corrigirLink(endereco) {
    if (!endereco) return "";
    const limpo = endereco.trim();
    return /^https?:\/\//i.test(limpo) ? limpo : "https://" + limpo;
}

/* Entrada, Registo e Área Admin */
function mudarAbaEntrada(modo) {
    tipoEntrada = modo;
    const criar = modo === "registar";
    document.getElementById("aba-entrar").className = criar ? "flex-1 py-2 text-xs font-bold text-slate-500 rounded-lg" : "flex-1 py-2 text-xs font-bold bg-slate-800 text-emerald-400 rounded-lg";
    document.getElementById("aba-registar").className = criar ? "flex-1 py-2 text-xs font-bold bg-slate-800 text-emerald-400 rounded-lg" : "flex-1 py-2 text-xs font-bold text-slate-500 rounded-lg";
    document.getElementById("campo-nome-empresa").classList.toggle("hidden", !criar);
    document.getElementById("campo-nome-empresa").required = criar;
    document.getElementById("botao-entrada").innerText = criar ? "Criar Conta" : "Entrar";
}

function processarEntrada(evento) {
    evento.preventDefault();
    const email = document.getElementById("campo-email-entrada").value.trim();

    if (tipoEntrada === "registar") {
        const nome = document.getElementById("campo-nome-empresa").value.trim();
        const novaEmpresa = {
            id: "emp_" + Date.now(),
            nome: nome,
            arroba: "@" + nome.toLowerCase().replace(/[^a-z0-9]/g, ""),
            email: email,
            setor: SETORES[0],
            bio: "Nova empresa registada na NexFunder.",
            local: "Portugal",
            site: "https://www.nexfunder.pt",
            vip: false,
            destaqueAte: 0,
            foto: `https://placehold.co/400x400/0f172a/10b981?text=${encodeURIComponent(nome[0].toUpperCase())}`,
            interesses: ["Parcerias Estratégicas B2B"]
        };
        memoria.conta = novaEmpresa;
        memoria.empresas.push(novaEmpresa);
        mostrarAviso("Conta criada com sucesso!");
    } else {
        let encontrada = memoria.empresas.find(e => e.email === email);
        if (!encontrada) {
            const prefixo = email.split("@")[0];
            encontrada = {
                id: "emp_" + Date.now(),
                nome: prefixo.charAt(0).toUpperCase() + prefixo.slice(1) + " Lda",
                arroba: "@" + prefixo.toLowerCase().replace(/[^a-z0-9]/g, ""),
                email: email,
                setor: "Consultoria Empresarial",
                bio: "Empresa registada na NexFunder.",
                local: "Porto, Portugal",
                site: "https://www.nexfunder.pt",
                vip: false,
                destaqueAte: 0,
                foto: `https://placehold.co/400x400/0f172a/10b981?text=${encodeURIComponent(prefixo[0].toUpperCase())}`,
                interesses: ["Parcerias Estratégicas B2B"]
            };
            memoria.empresas.push(encontrada);
        }
        memoria.conta = encontrada;
        mostrarAviso("Sessão iniciada!");
    }

    memoria.eAdmin = false;
    memoria.eVisitante = false;
    memoria.credencialAtiva = null;
    gravarMemoria();
    entrarNoSite();
}

function entrarComoVisitante() {
    memoria.conta = null;
    memoria.eAdmin = false;
    memoria.eVisitante = true;
    gravarMemoria();
    entrarNoSite();
    mostrarAviso("Entraste como visitante.");
}

function pedirCodigoAdmin() {
    fazerPergunta("Acesso Restrito", "Escreve o código de acesso de administrador:", true, (codigo) => {
        if (codigo === CODIGO_MESTRE) {
            document.getElementById("ecra-entrada").classList.add("hidden");
            abrirJanela("ecra-admin-codigo");
        } else {
            mostrarAviso("Código incorreto.", true);
        }
    });
}

function voltarEntrada() {
    fecharJanela("ecra-admin-codigo");
    document.getElementById("ecra-entrada").classList.remove("hidden");
}

function verificarCredencialAdmin(evento) {
    evento.preventDefault();
    const numero = document.getElementById("campo-credencial").value.trim();
    const ficha = memoria.admins[numero];
    if (!ficha) return mostrarAviso("Credencial inválida.", true);

    if (!ficha.ativo) {
        memoria.credencialNova = numero;
        document.getElementById("etiqueta-cargo-novo").innerText = CARGOS[ficha.cargo].nome;
        fecharJanela("ecra-admin-codigo");
        abrirJanela("ecra-admin-novo");
        return;
    }

    memoria.eAdmin = true;
    memoria.eVisitante = false;
    memoria.credencialAtiva = numero;
    memoria.conta = ficha;
    gravarMemoria();
    fecharJanela("ecra-admin-codigo");
    entrarNoSite();
    mostrarAviso(`Olá, ${ficha.nome}!`);
}

function cancelarNovoAdmin() {
    fecharJanela("ecra-admin-novo");
    abrirJanela("ecra-admin-codigo");
}

function carregarFotoAdmin(evento) {
    const ficheiro = evento.target.files[0];
    if (!ficheiro) return;
    const leitor = new FileReader();
    leitor.onload = (e) => {
        memoria.fotoNovaAdmin = e.target.result;
        document.getElementById("foto-novo-admin").src = e.target.result;
    };
    leitor.readAsDataURL(ficheiro);
}

function guardarNovoAdmin(evento) {
    evento.preventDefault();
    const numero = memoria.credencialNova;
    const ficha = memoria.admins[numero];
    const nome = document.getElementById("novo-admin-nome").value.trim();
    let arroba = document.getElementById("novo-admin-arroba").value.trim();
    if (!arroba.startsWith("@")) arroba = "@" + arroba;

    const contaCompleta = {
        id: "adm_" + Date.now(),
        nome: nome,
        arroba: arroba,
        local: document.getElementById("novo-admin-local").value.trim(),
        email: document.getElementById("novo-admin-email").value.trim(),
        bio: document.getElementById("novo-admin-bio").value.trim(),
        cargo: ficha.cargo,
        cargoNome: CARGOS[ficha.cargo].nome,
        vip: true,
        eAdmin: true,
        ativo: true,
        site: "https://www.nexfunder.pt",
        foto: memoria.fotoNovaAdmin || `https://placehold.co/400x400/0f172a/38bdf8?text=${encodeURIComponent(nome[0].toUpperCase())}`
    };

    memoria.admins[numero] = contaCompleta;
    memoria.eAdmin = true;
    memoria.eVisitante = false;
    memoria.credencialAtiva = numero;
    memoria.conta = contaCompleta;
    gravarMemoria();
    fecharJanela("ecra-admin-novo");
    entrarNoSite();
    mostrarAviso("Conta de administrador criada!");
}

function voltarParaLogin() {
    fecharJanela("site-principal");
    document.getElementById("ecra-entrada").classList.remove("hidden");
}

function sairDaConta() {
    memoria.conta = null;
    memoria.eAdmin = false;
    memoria.eVisitante = false;
    memoria.credencialAtiva = null;
    gravarMemoria();
    voltarParaLogin();
    mostrarAviso("Sessão terminada.");
}

function entrarNoSite() {
    document.getElementById("ecra-entrada").classList.add("hidden");
    abrirJanela("site-principal");

    document.getElementById("btn-entrar-topo").classList.toggle("hidden", !memoria.eVisitante);
    document.getElementById("btn-notif-topo").classList.toggle("hidden", memoria.eVisitante);
    document.getElementById("caixa-perfil-topo").classList.toggle("hidden", memoria.eVisitante);

    if (memoria.conta) {
        document.getElementById("foto-topo").src = memoria.conta.foto;
        document.getElementById("nome-topo").innerText = memoria.conta.nome;
    }

    document.getElementById("menu-lado-admin").classList.toggle("hidden", !memoria.eAdmin);
    document.getElementById("menu-movel-admin").classList.toggle("hidden", !memoria.eAdmin);

    atualizarPontoNotif();
    mostrarSeccao("sec-explorar");
}

/* Navegação entre secções */
function mostrarSeccao(idSeccao) {
    if (memoria.eVisitante && (idSeccao === "sec-mensagens" || idSeccao === "sec-perfil")) {
        return fazerPergunta("Conta Necessária", "Inicia sessão ou cria uma conta para aceder a esta área.", false, () => voltarParaLogin());
    }

    const titulos = {
        "sec-explorar": "Explorar Empresas",
        "sec-procurar": "Procurar Empresas",
        "sec-mensagens": "Mensagens e Grupos",
        "sec-perfil": "O Meu Perfil",
        "sec-admin": "Painel de Administração"
    };
    document.getElementById("titulo-topo").innerText = titulos[idSeccao] || "NexFunder";

    document.querySelectorAll(".botao-menu").forEach(botao => {
        if (botao.id === "menu-lado-admin" && !memoria.eAdmin) return;
        const selecionado = botao.dataset.sec === idSeccao;
        const alinhar = botao.dataset.sec === "sec-mensagens" ? "justify-between" : "space-x-3";
        botao.className = selecionado
            ? `botao-menu w-full flex items-center ${alinhar} px-4 py-3 rounded-xl text-sm font-bold text-emerald-400 bg-emerald-500/10`
            : `botao-menu w-full flex items-center ${alinhar} px-4 py-3 rounded-xl text-sm font-bold text-slate-400 hover:text-white`;
    });

    document.querySelectorAll(".botao-movel").forEach(botao => {
        if (botao.id === "menu-movel-admin" && !memoria.eAdmin) return;
        botao.classList.toggle("text-emerald-500", botao.dataset.sec === idSeccao);
        botao.classList.toggle("text-slate-500", botao.dataset.sec !== idSeccao);
    });

    document.querySelectorAll("main section").forEach(sec => {
        sec.classList.add("hidden");
        sec.classList.remove("flex");
    });
    const alvo = document.getElementById(idSeccao);
    alvo.classList.remove("hidden");
    alvo.classList.add("flex");

    if (idSeccao === "sec-explorar") desenharCartao();
    if (idSeccao === "sec-procurar") pesquisarEmpresas();
    if (idSeccao === "sec-mensagens") {
        document.getElementById("aviso-msg-lado").classList.add("hidden");
        document.getElementById("aviso-msg-movel").classList.add("hidden");
        desenharMensagens();
    }
    if (idSeccao === "sec-perfil") desenharPerfil();
    if (idSeccao === "sec-admin") desenharAdmin();
}

/* Secção 1: Explorar Cartões */
function listaEmpresasBaralho() {
    return memoria.empresas.filter(e =>
        e.id !== memoria.conta?.id &&
        (memoria.setorExplorar === "todos" || e.setor === memoria.setorExplorar)
    );
}

function desenharCartao() {
    const zona = document.getElementById("zona-cartoes");
    const vazio = document.getElementById("sem-cartoes");
    zona.innerHTML = "";

    const lista = listaEmpresasBaralho();
    if (memoria.posicaoCartao >= lista.length) {
        vazio.classList.remove("hidden");
        return;
    }
    vazio.classList.add("hidden");

    const empresa = lista[memoria.posicaoCartao];
    const cartao = document.createElement("div");
    cartao.className = `w-full h-full bg-slate-900 rounded-3xl overflow-hidden relative cursor-pointer border ${empresa.vip ? "borda-vip" : "border-slate-800"}`;
    cartao.onclick = () => verPerfilCompleto(empresa);
    cartao.innerHTML = `
        ${empresa.vip ? `<div class="absolute top-4 left-4 bg-sky-400 text-slate-950 font-black text-[10px] px-3 py-1 rounded-full z-10"><i class="fa-solid fa-circle-check mr-1"></i> VIP VERIFICADO</div>` : ""}
        <img src="${empresa.foto}" class="w-full h-full object-cover">
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent"></div>
        <div class="absolute bottom-0 left-0 w-full p-6">
            <h2 class="text-2xl font-black text-white">${empresa.nome} ${empresa.vip ? '<i class="fa-solid fa-circle-check text-sky-400 text-lg"></i>' : ''}</h2>
            <p class="text-xs font-bold text-emerald-400 mb-2">${empresa.arroba} • ${empresa.setor}</p>
            <p class="text-xs text-slate-200 line-clamp-2 bg-slate-950/60 p-3 rounded-xl">${empresa.bio}</p>
        </div>
    `;
    zona.appendChild(cartao);
}

function escolherCartao(opcao) {
    const lista = listaEmpresasBaralho();
    if (memoria.posicaoCartao >= lista.length) return;
    const empresa = lista[memoria.posicaoCartao];

    memoria.historico.push(memoria.posicaoCartao);
    memoria.posicaoCartao++;

    if (opcao === "sim") {
        if (empresa.vip || Math.random() > 0.35) {
            guardarLigacao(empresa);
            memoria.ultimaLigacao = empresa.id;
            document.getElementById("ligacao-nome").innerText = empresa.nome;
            document.getElementById("ligacao-foto").src = empresa.foto;
            document.getElementById("aviso-msg-lado").classList.remove("hidden");
            document.getElementById("aviso-msg-movel").classList.remove("hidden");
            abrirJanela("janela-ligacao");
        } else {
            mostrarAviso(`Interesse enviado a ${empresa.nome}.`);
        }
    }
    desenharCartao();
}

function desfazerEscolha() {
    if (memoria.historico.length > 0) {
        memoria.posicaoCartao = memoria.historico.pop();
        desenharCartao();
    }
}

function recomecarBaralho() {
    memoria.posicaoCartao = 0;
    memoria.historico = [];
    desenharCartao();
}

function filtrarBaralho() {
    memoria.setorExplorar = document.getElementById("filtro-setor").value;
    recomecarBaralho();
}

function irParaDestaque() {
    if (!memoria.conta) return mostrarAviso("Inicia sessão primeiro.", true);
    mostrarSeccao("sec-perfil");
    mostrarAviso("Escolhe a duração do destaque no teu perfil!");
}

/* Secção 2: Procurar Empresas */
function desenharBotoesFiltro() {
    const caixaInt = document.getElementById("filtros-interesses");
    const caixaSet = document.getElementById("filtros-setores");

    caixaInt.innerHTML = `<button type="button" onclick="memoria.interessePesquisa='todos'; desenharBotoesFiltro(); pesquisarEmpresas();" class="px-2.5 py-1 rounded-full text-[10px] font-bold ${memoria.interessePesquisa === "todos" ? "bg-emerald-500 text-slate-950" : "bg-slate-950 text-slate-400"}">Todos</button>`;
    INTERESSES.forEach(item => {
        caixaInt.innerHTML += `<button type="button" onclick="memoria.interessePesquisa='${item}'; desenharBotoesFiltro(); pesquisarEmpresas();" class="px-2.5 py-1 rounded-full text-[10px] font-bold ${memoria.interessePesquisa === item ? "bg-emerald-500 text-slate-950" : "bg-slate-950 text-slate-300"}">${item}</button>`;
    });

    caixaSet.innerHTML = `<button type="button" onclick="memoria.setorPesquisa='todos'; desenharBotoesFiltro(); pesquisarEmpresas();" class="px-2.5 py-1 rounded-full text-[10px] font-bold ${memoria.setorPesquisa === "todos" ? "bg-sky-400 text-slate-950" : "bg-slate-950 text-slate-400"}">Todos</button>`;
    SETORES.forEach(setor => {
        caixaSet.innerHTML += `<button type="button" onclick="memoria.setorPesquisa='${setor}'; desenharBotoesFiltro(); pesquisarEmpresas();" class="px-2.5 py-1 rounded-full text-[10px] font-bold ${memoria.setorPesquisa === setor ? "bg-sky-400 text-slate-950" : "bg-slate-950 text-slate-300"}">${setor}</button>`;
    });
}

function limparPesquisa() {
    memoria.setorPesquisa = "todos";
    memoria.interessePesquisa = "todos";
    document.getElementById("caixa-pesquisa").value = "";
    desenharBotoesFiltro();
    pesquisarEmpresas();
}

function temDestaqueAtivo(empresa) {
    return empresa.vip && empresa.destaqueAte && empresa.destaqueAte > Date.now();
}

function pesquisarEmpresas() {
    const emDestaque = memoria.empresas.filter(temDestaqueAtivo);
    const barra = document.getElementById("barra-destaques");
    if (emDestaque.length > 0) {
        barra.classList.remove("hidden");
        const texto = emDestaque.map(e => `<span class="mx-4">⚡ ${e.nome} (${e.arroba}) • ${e.setor}</span>`).join("");
        document.getElementById("texto-destaques").innerHTML = texto + texto;
    } else {
        barra.classList.add("hidden");
    }

    const textoBusca = document.getElementById("caixa-pesquisa").value.trim().toLowerCase();
    let resultado = memoria.empresas.filter(e => e.id !== memoria.conta?.id);

    if (memoria.setorPesquisa !== "todos") resultado = resultado.filter(e => e.setor === memoria.setorPesquisa);
    if (memoria.interessePesquisa !== "todos") resultado = resultado.filter(e => (e.interesses || []).includes(memoria.interessePesquisa));
    if (textoBusca) {
        resultado = resultado.filter(e => e.nome.toLowerCase().includes(textoBusca) || e.arroba.toLowerCase().includes(textoBusca) || e.setor.toLowerCase().includes(textoBusca));
    }

    resultado.sort((a, b) => (temDestaqueAtivo(b) ? 2 : b.vip ? 1 : 0) - (temDestaqueAtivo(a) ? 2 : a.vip ? 1 : 0));

    document.getElementById("total-pesquisa").innerText = `${resultado.length} empresa(s) encontrada(s)`;
    const grelha = document.getElementById("grelha-empresas");
    grelha.innerHTML = "";

    resultado.forEach(empresa => {
        const jaSegue = memoria.aSeguir.includes(empresa.id);
        const cartao = document.createElement("div");
        cartao.className = `flex items-center justify-between p-3 bg-slate-900 rounded-2xl border cursor-pointer ${temDestaqueAtivo(empresa) ? "borda-vip" : "border-slate-800"}`;
        cartao.onclick = () => verPerfilCompleto(empresa);
        cartao.innerHTML = `
            <div class="flex items-center space-x-3 overflow-hidden">
                <img src="${empresa.foto}" class="w-12 h-12 rounded-xl object-cover shrink-0">
                <div class="overflow-hidden">
                    <h4 class="text-xs font-black text-white truncate">${empresa.nome} ${empresa.vip ? '<i class="fa-solid fa-circle-check text-sky-400"></i>' : ''}</h4>
                    <p class="text-[10px] font-bold text-emerald-400 truncate">${empresa.arroba}</p>
                    <p class="text-[10px] text-slate-400 truncate">${empresa.setor}</p>
                </div>
            </div>
            <button type="button" onclick="event.stopPropagation(); seguirEmpresa('${empresa.id}')" class="px-3 py-1.5 rounded-full text-[10px] font-black ${jaSegue ? "bg-slate-800 text-slate-300" : "bg-emerald-500/20 text-emerald-400"}">${jaSegue ? "A Seguir" : "Seguir"}</button>
        `;
        grelha.appendChild(cartao);
    });
}

/* Janela de Perfil Completo e Seguidores */
function verPerfilCompleto(perfil) {
    memoria.perfilSelecionado = perfil;
    document.getElementById("ver-foto").src = perfil.foto;
    document.getElementById("ver-nome").innerText = perfil.nome;
    document.getElementById("ver-arroba").innerText = perfil.arroba;
    document.getElementById("ver-info").innerText = `${perfil.cargoNome || perfil.setor} • ${perfil.local}`;
    document.getElementById("ver-bio").innerText = perfil.bio;

    document.getElementById("ver-tags").innerHTML = (perfil.interesses || []).map(i => `<span class="bg-slate-950 text-emerald-400 text-[10px] font-bold px-2.5 py-1 rounded-full border border-slate-800">${i}</span>`).join("");

    const botaoSite = document.getElementById("ver-site");
    const link = corrigirLink(perfil.site);
    botaoSite.href = link;
    botaoSite.classList.toggle("hidden", !link);

    const esconderBotoes = perfil.eAdmin || perfil.id === memoria.conta?.id;
    document.getElementById("ver-botoes").classList.toggle("hidden", esconderBotoes);
    if (!esconderBotoes) {
        document.getElementById("ver-btn-seguir").innerText = memoria.aSeguir.includes(perfil.id) ? "A Seguir" : "Seguir";
    }

    abrirJanela("janela-ver-perfil");
}

function seguirEmpresa(idEmpresa) {
    if (!memoria.conta) return mostrarAviso("Inicia sessão para seguir empresas.", true);
    const posicao = memoria.aSeguir.indexOf(idEmpresa);
    if (posicao > -1) {
        memoria.aSeguir.splice(posicao, 1);
        mostrarAviso("Deixaste de seguir.");
    } else {
        memoria.aSeguir.push(idEmpresa);
        mostrarAviso("Agora estás a seguir!");
    }
    gravarMemoria();
    pesquisarEmpresas();
    desenharPerfil();
}

function seguirNoPerfil() {
    if (!memoria.perfilSelecionado) return;
    seguirEmpresa(memoria.perfilSelecionado.id);
    document.getElementById("ver-btn-seguir").innerText = memoria.aSeguir.includes(memoria.perfilSelecionado.id) ? "A Seguir" : "Seguir";
}

function mensagemNoPerfil() {
    if (!memoria.conta) return mostrarAviso("Inicia sessão para enviar mensagens.", true);
    const empresa = memoria.perfilSelecionado;
    fecharJanela("janela-ver-perfil");
    guardarLigacao(empresa);
    abrirChat(empresa.id, false);
}

function verSeguidores(tipo) {
    document.getElementById("titulo-seguidores").innerText = tipo === "seguidores" ? "Seguidores" : "A Seguir";
    const ids = tipo === "seguidores" ? memoria.seguidores : memoria.aSeguir;
    const lista = document.getElementById("lista-seguidores");
    lista.innerHTML = ids.length === 0 ? `<p class="text-xs text-slate-500 text-center py-6">Lista vazia.</p>` : "";

    ids.forEach(id => {
        const emp = memoria.empresas.find(e => e.id === id);
        if (!emp) return;
        lista.innerHTML += `
            <div onclick="fecharJanela('janela-seguidores'); verPerfilCompleto(memoria.empresas.find(x => x.id === '${emp.id}'))" class="flex items-center space-x-3 p-2.5 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer">
                <img src="${emp.foto}" class="w-9 h-9 rounded-lg object-cover">
                <div><p class="text-xs font-bold text-white">${emp.nome}</p><p class="text-[10px] text-emerald-400">${emp.arroba}</p></div>
            </div>
        `;
    });
    abrirJanela("janela-seguidores");
}

/* Secção 3: Mensagens, Ligações e Grupos */
function guardarLigacao(empresa) {
    if (!memoria.ligacoes.some(l => l.id === empresa.id)) {
        memoria.ligacoes.unshift({ id: empresa.id, nome: empresa.nome, arroba: empresa.arroba, foto: empresa.foto, data: new Date().toLocaleDateString("pt-PT") });
    }
    if (!memoria.conversas[empresa.id]) {
        memoria.conversas[empresa.id] = [{ autor: empresa.id, nome: empresa.nome, texto: `Olá! Obrigado pelo contacto com a ${empresa.nome}.`, hora: "Agora" }];
    }
    gravarMemoria();
}

function falarComLigacao() {
    fecharJanela("janela-ligacao");
    if (memoria.ultimaLigacao) abrirChat(memoria.ultimaLigacao, false);
}

function desenharMensagens() {
    const fila = document.getElementById("fila-ligacoes");
    const grelha = document.getElementById("grelha-conversas");
    fila.innerHTML = "";
    grelha.innerHTML = "";

    memoria.ligacoes.forEach(lig => {
        fila.innerHTML += `
            <div onclick="abrirChat('${lig.id}', false)" class="flex flex-col items-center cursor-pointer min-w-[64px]">
                <img src="${lig.foto}" class="w-14 h-14 rounded-full object-cover border-2 border-emerald-500">
                <span class="text-[10px] font-bold text-slate-300 truncate w-16 text-center mt-1">${lig.nome.split(" ")[0]}</span>
            </div>
        `;
    });

    memoria.grupos.forEach(grupo => {
        grelha.innerHTML += `
            <div onclick="abrirChat('${grupo.id}', true)" class="flex items-center space-x-3 p-3 bg-slate-900 border border-emerald-500/30 rounded-2xl cursor-pointer">
                <div class="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center"><i class="fa-solid fa-users"></i></div>
                <div><h4 class="text-xs font-black text-white">${grupo.nome}</h4><p class="text-[10px] text-emerald-400">${grupo.membros.length} participantes</p></div>
            </div>
        `;
    });

    memoria.ligacoes.forEach(lig => {
        const msgs = memoria.conversas[lig.id] || [];
        const ultima = msgs[msgs.length - 1];
        grelha.innerHTML += `
            <div onclick="abrirChat('${lig.id}', false)" class="flex items-center space-x-3 p-3 bg-slate-900 border border-slate-800 rounded-2xl cursor-pointer">
                <img src="${lig.foto}" class="w-12 h-12 rounded-full object-cover">
                <div class="overflow-hidden">
                    <h4 class="text-xs font-black text-white truncate">${lig.nome}</h4>
                    <p class="text-[11px] text-slate-400 truncate">${ultima ? ultima.texto : "Nova ligação"}</p>
                </div>
            </div>
        `;
    });
}

function abrirChat(id, eGrupo) {
    if (eGrupo) {
        const grupo = memoria.grupos.find(g => g.id === id);
        memoria.chatAberto = { id: grupo.id, nome: grupo.nome, eGrupo: true };
        document.getElementById("chat-imagem").src = "https://placehold.co/100x100/0f172a/10b981?text=GRP";
        document.getElementById("chat-titulo").innerText = grupo.nome;
        document.getElementById("chat-subtitulo").innerText = `${grupo.membros.length} empresas no grupo`;
    } else {
        const emp = memoria.empresas.find(e => e.id === id) || memoria.ligacoes.find(l => l.id === id);
        memoria.chatAberto = { id: emp.id, nome: emp.nome, eGrupo: false };
        document.getElementById("chat-imagem").src = emp.foto;
        document.getElementById("chat-titulo").innerText = emp.nome;
        document.getElementById("chat-subtitulo").innerText = "Online";
    }
    abrirJanela("janela-chat");
    desenharMensagensChat();
}

function fecharChat() {
    memoria.chatAberto = null;
    fecharJanela("janela-chat");
    desenharMensagens();
}

function desenharMensagensChat() {
    const area = document.getElementById("chat-area-mensagens");
    area.innerHTML = "";
    const lista = memoria.conversas[memoria.chatAberto.id] || [];
    const meuId = memoria.conta?.id || "eu";

    lista.forEach((msg, indice) => {
        const minha = msg.autor === meuId || msg.autor === "eu";
        if (msg.votacao) {
            const botoes = msg.opcoes.map((op, i) => `
                <button type="button" onclick="votar(${indice}, ${i})" class="w-full text-left p-2 rounded-lg bg-slate-950 border border-slate-700 text-xs mb-1 flex justify-between">
                    <span>${op.texto}</span><span class="text-emerald-400 font-bold">${op.votos} votos</span>
                </button>
            `).join("");
            area.innerHTML += `<div class="bg-slate-900 border border-slate-700 p-3 rounded-2xl max-w-xs"><p class="text-xs font-black text-emerald-400 mb-2">📊 ${msg.texto}</p>${botoes}</div>`;
        } else {
            area.innerHTML += `
                <div class="flex flex-col ${minha ? "items-end" : "items-start"}">
                    <div class="max-w-[80%] px-3.5 py-2.5 rounded-2xl text-xs ${minha ? "bg-emerald-500/20 border border-emerald-500/40 text-white" : "bg-slate-900 border border-slate-800 text-slate-200"}">
                        <p class="whitespace-pre-wrap">${msg.texto}</p>
                        <span class="text-[9px] text-slate-400 block text-right mt-1">${msg.hora}</span>
                    </div>
                </div>
            `;
        }
    });
    area.scrollTop = area.scrollHeight;
}

function mandarTexto(evento) {
    evento.preventDefault();
    const campo = document.getElementById("chat-campo-texto");
    const texto = campo.value.trim();
    if (!texto) return;
    gravarMensagem({ autor: memoria.conta?.id || "eu", nome: memoria.conta?.nome || "Eu", texto: texto, hora: new Date().toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" }) });
    campo.value = "";
}

function mandarProposta(titulo, descricao) {
    gravarMensagem({ autor: memoria.conta?.id || "eu", nome: memoria.conta?.nome || "Eu", texto: `📄 PROPOSTA: ${titulo}\n${descricao}`, hora: "Agora" });
    document.getElementById("chat-opcoes").classList.add("hidden");
}

function mandarVotacao(evento) {
    evento.preventDefault();
    const pergunta = document.getElementById("votacao-pergunta").value.trim();
    const op1 = document.getElementById("votacao-op1").value.trim();
    const op2 = document.getElementById("votacao-op2").value.trim();
    gravarMensagem({ votacao: true, autor: memoria.conta?.id || "eu", texto: pergunta, opcoes: [{ texto: op1, votos: 0 }, { texto: op2, votos: 0 }] });
    evento.target.reset();
    document.getElementById("chat-opcoes").classList.add("hidden");
}

function votar(indiceMsg, indiceOp) {
    const msg = memoria.conversas[memoria.chatAberto.id][indiceMsg];
    if (msg && msg.votacao) {
        msg.opcoes[indiceOp].votos++;
        gravarMemoria();
        desenharMensagensChat();
    }
}

function gravarMensagem(novaMsg) {
    const id = memoria.chatAberto.id;
    if (!memoria.conversas[id]) memoria.conversas[id] = [];
    memoria.conversas[id].push(novaMsg);
    gravarMemoria();
    desenharMensagensChat();
}

function abrirNovoGrupo() {
    const lista = document.getElementById("lista-membros-grupo");
    lista.innerHTML = "";
    memoria.empresas.filter(e => e.id !== memoria.conta?.id).forEach(emp => {
        lista.innerHTML += `
            <label class="flex items-center space-x-2 p-2 bg-slate-950 rounded-xl border border-slate-800 text-xs">
                <input type="checkbox" value="${emp.id}" class="escolher-membro accent-emerald-500">
                <span>${emp.nome} (${emp.arroba})</span>
            </label>
        `;
    });
    abrirJanela("janela-grupo");
}

function criarGrupo() {
    const nome = document.getElementById("nome-novo-grupo").value.trim();
    const escolhidos = Array.from(document.querySelectorAll(".escolher-membro:checked")).map(c => c.value);
    if (!nome || escolhidos.length === 0) return mostrarAviso("Escreve o nome e escolhe empresas.", true);

    const grupo = { id: "grp_" + Date.now(), nome: nome, membros: [memoria.conta.id, ...escolhidos] };
    memoria.grupos.unshift(grupo);
    memoria.conversas[grupo.id] = [{ autor: "sistema", texto: `Grupo "${nome}" criado!`, hora: "Agora" }];
    gravarMemoria();
    fecharJanela("janela-grupo");
    desenharMensagens();
    mostrarAviso("Grupo criado!");
}

function descarregarCsv() {
    if (memoria.ligacoes.length === 0) return mostrarAviso("Não há ligações para exportar.", true);
    let conteudo = "Empresa,Identificador,Data\n" + memoria.ligacoes.map(l => `"${l.nome}","${l.arroba}","${l.data}"`).join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([conteudo], { type: "text/csv" }));
    link.download = "nexfunder_ligacoes.csv";
    link.click();
}

/* Secção 4: O Meu Perfil, VIP e Definições */
function desenharPerfil() {
    const conta = memoria.conta;
    if (!conta) return;

    document.getElementById("perfil-tipo").innerText = memoria.eAdmin ? `Admin • ${conta.cargoNome}` : "Conta Empresarial";
    document.getElementById("foto-perfil").src = conta.foto;
    document.getElementById("nome-perfil").innerText = conta.nome;
    document.getElementById("arroba-perfil").innerText = conta.arroba;
    document.getElementById("local-perfil").innerText = `${conta.cargoNome || conta.setor} • ${conta.local}`;
    document.getElementById("bio-perfil").innerText = conta.bio;

    const temVip = conta.vip || memoria.eAdmin;
    document.getElementById("moldura-perfil").classList.toggle("borda-vip", temVip);
    document.getElementById("selo-perfil-vip").classList.toggle("hidden", !temVip);
    document.getElementById("caixa-obter-vip").classList.toggle("hidden", temVip);
    document.getElementById("estado-perfil-vip").innerText = temVip ? "VIP Verificado" : "Conta Normal";

    document.getElementById("conta-seguidores").innerText = memoria.seguidores.length;
    document.getElementById("conta-a-seguir").innerText = memoria.aSeguir.length;

    atualizarRelogioDestaque();

    const caixa = document.getElementById("meus-interesses");
    caixa.innerHTML = "";
    INTERESSES.forEach(item => {
        const ativo = (conta.interesses || []).includes(item);
        caixa.innerHTML += `<button type="button" onclick="mudarInteresse('${item}')" class="px-3 py-1.5 rounded-full text-[10px] font-bold border ${ativo ? "bg-emerald-500/20 text-emerald-300 border-emerald-500" : "bg-slate-950 text-slate-400 border-slate-800"}">${item}</button>`;
    });
}

function mudarInteresse(item) {
    const conta = memoria.conta;
    if (!conta.interesses) conta.interesses = [];
    const pos = conta.interesses.indexOf(item);
    if (pos > -1) conta.interesses.splice(pos, 1);
    else conta.interesses.push(item);
    atualizarContaGuardada();
    desenharPerfil();
}

function atualizarContaGuardada() {
    if (memoria.eAdmin && memoria.credencialAtiva) {
        memoria.admins[memoria.credencialAtiva] = memoria.conta;
    } else {
        const pos = memoria.empresas.findIndex(e => e.id === memoria.conta.id);
        if (pos > -1) memoria.empresas[pos] = memoria.conta;
    }
    gravarMemoria();
}

function trocarFotoPerfil(evento) {
    const ficheiro = evento.target.files[0];
    if (!ficheiro) return;
    const leitor = new FileReader();
    leitor.onload = (e) => {
        memoria.conta.foto = e.target.result;
        atualizarContaGuardada();
        desenharPerfil();
        mostrarAviso("Fotografia atualizada!");
    };
    leitor.readAsDataURL(ficheiro);
}

function ligarDestaque(horas) {
    if (!memoria.conta.vip && !memoria.eAdmin) {
        mostrarAviso("Exclusivo para contas VIP Verificadas.", true);
        return abrirJanelaVip();
    }
    memoria.conta.destaqueAte = Date.now() + horas * 3600000;
    atualizarContaGuardada();
    atualizarRelogioDestaque();
    mostrarAviso(`Destaque ativo por ${horas}h!`);
}

function desativarDestaque() {
    memoria.conta.destaqueAte = 0;
    atualizarContaGuardada();
    atualizarRelogioDestaque();
    mostrarAviso("Destaque parado.");
}

function atualizarRelogioDestaque() {
    const barra = document.getElementById("barra-destaque-ativo");
    if (!barra || !memoria.conta) return;
    if (temDestaqueAtivo(memoria.conta)) {
        barra.classList.remove("hidden");
        const minutos = Math.ceil((memoria.conta.destaqueAte - Date.now()) / 60000);
        document.getElementById("tempo-destaque").innerText = `Termina em ${minutos} minuto(s)`;
    } else {
        barra.classList.add("hidden");
    }
}

function abrirJanelaVip() {
    const c = memoria.conta;
    const regras = [
        { texto: "Descrição e página web preenchidas", ok: !!(c.bio && c.site) },
        { texto: "Pelo menos 3 interesses escolhidos", ok: (c.interesses || []).length >= 3 },
        { texto: "Pelo menos 1 ligação empresarial", ok: memoria.ligacoes.length >= 1 },
        { texto: "Pelo menos 2 seguidores", ok: memoria.seguidores.length >= 2 }
    ];
    const cumpridas = regras.filter(r => r.ok).length;
    document.getElementById("vip-conta").innerText = `${cumpridas}/4`;
    document.getElementById("vip-requisitos").innerHTML = regras.map(r => `<p class="${r.ok ? "text-emerald-400" : "text-slate-400"}">${r.ok ? "✔" : "•"} ${r.texto}</p>`).join("");

    const botao = document.getElementById("btn-vip-merito");
    if (cumpridas === 4) {
        botao.className = "w-full py-2.5 bg-emerald-500 text-slate-950 font-black rounded-xl text-xs cursor-pointer";
        botao.innerText = "Ativar VIP Agora!";
    } else {
        botao.className = "w-full py-2.5 bg-slate-800 text-slate-500 font-black rounded-xl text-xs";
        botao.innerText = `Completa os requisitos (${cumpridas}/4)`;
    }
    abrirJanela("janela-vip");
}

function ganharVipMerito() {
    memoria.conta.vip = true;
    atualizarContaGuardada();
    fecharJanela("janela-vip");
    desenharPerfil();
    mostrarAviso("Parabéns! Conta VIP Verificada!");
}

function pedirVipAdmin(evento) {
    evento.preventDefault();
    memoria.pedidosVip.unshift({
        id: "pv_" + Date.now(),
        empId: memoria.conta.id,
        nome: memoria.conta.nome,
        ganhos: document.getElementById("pedido-vip-ganhos").value,
        motivo: document.getElementById("pedido-vip-motivo").value
    });
    gravarMemoria();
    evento.target.reset();
    fecharJanela("janela-vip");
    mostrarAviso("Pedido VIP enviado aos administradores!");
}

function resgatarCodigoVip(evento) {
    evento.preventDefault();
    const codigo = document.getElementById("campo-codigo-vip").value.trim().toUpperCase();
    const encontrado = memoria.codigosVip.find(c => c.codigo === codigo && c.usos > 0);
    if (!encontrado) return mostrarAviso("Código inválido ou esgotado.", true);

    encontrado.usos--;
    memoria.conta.vip = true;
    atualizarContaGuardada();
    evento.target.reset();
    fecharJanela("janela-vip");
    desenharPerfil();
    mostrarAviso("Código VIP ativado!");
}

function abrirDefinicoes() {
    const c = memoria.conta;
    document.getElementById("edit-nome").value = c.nome || "";
    document.getElementById("edit-arroba").value = c.arroba || "";
    document.getElementById("edit-setor").value = c.setor || SETORES[0];
    document.getElementById("edit-local").value = c.local || "";
    document.getElementById("edit-site").value = c.site || "";
    document.getElementById("edit-bio").value = c.bio || "";

    const minutos = Math.floor(memoria.tempoSegundos / 60);
    document.getElementById("tempo-no-site").innerText = `${Math.floor(minutos / 60)}h ${minutos % 60}m`;
    abrirJanela("janela-definicoes");
}

function guardarEdicaoPerfil() {
    const c = memoria.conta;
    c.nome = document.getElementById("edit-nome").value.trim() || c.nome;
    let arroba = document.getElementById("edit-arroba").value.trim();
    if (arroba && !arroba.startsWith("@")) arroba = "@" + arroba;
    c.arroba = arroba || c.arroba;
    c.setor = document.getElementById("edit-setor").value;
    c.local = document.getElementById("edit-local").value.trim();
    c.site = corrigirLink(document.getElementById("edit-site").value);
    c.bio = document.getElementById("edit-bio").value.trim();

    atualizarContaGuardada();
    desenharPerfil();
    fecharJanela("janela-definicoes");
    mostrarAviso("Perfil guardado!");
}

function apagarConta() {
    fazerPergunta("Eliminar Conta", "Tens a certeza que queres apagar a tua conta?", false, () => {
        memoria.empresas = memoria.empresas.filter(e => e.id !== memoria.conta.id);
        fecharJanela("janela-definicoes");
        sairDaConta();
    });
}

/* Notificações e Pedidos para Seguir */
function atualizarPontoNotif() {
    document.getElementById("ponto-notif").classList.toggle("hidden", memoria.pedidosSeguir.length === 0);
}

function abrirNotificacoes() {
    const caixaPedidos = document.getElementById("lista-pedidos");
    caixaPedidos.innerHTML = "";
    memoria.pedidosSeguir.forEach(p => {
        caixaPedidos.innerHTML += `
            <div class="flex items-center justify-between p-3 bg-slate-950 border border-amber-500/40 rounded-2xl">
                <div class="flex items-center space-x-2.5">
                    <img src="${p.foto}" class="w-10 h-10 rounded-xl object-cover">
                    <div><p class="text-xs font-black text-white">${p.nome}</p><p class="text-[10px] text-slate-400">Quer seguir-te</p></div>
                </div>
                <div class="flex space-x-1.5">
                    <button type="button" onclick="responderPedido('${p.id}', true)" class="px-3 py-1 bg-emerald-500 text-slate-950 font-black text-[10px] rounded-lg">Aceitar</button>
                    <button type="button" onclick="responderPedido('${p.id}', false)" class="px-3 py-1 bg-slate-800 text-slate-300 font-bold text-[10px] rounded-lg">Recusar</button>
                </div>
            </div>
        `;
    });

    const caixaNotif = document.getElementById("lista-notif");
    caixaNotif.innerHTML = memoria.notificacoes.length === 0 && memoria.pedidosSeguir.length === 0
        ? `<p class="text-xs text-slate-500 text-center py-6">Sem notificações.</p>`
        : memoria.notificacoes.map(n => `<div class="p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-300">${n}</div>`).join("");

    abrirJanela("janela-notif");
}

function responderPedido(id, aceitar) {
    const pos = memoria.pedidosSeguir.findIndex(p => p.id === id);
    if (pos === -1) return;
    const pedido = memoria.pedidosSeguir.splice(pos, 1)[0];
    if (aceitar) {
        memoria.seguidores.push(pedido.id);
        memoria.notificacoes.unshift(`Aceitaste o pedido de ${pedido.nome}.`);
        mostrarAviso(`${pedido.nome} agora segue-te!`);
    } else {
        mostrarAviso("Pedido recusado.");
    }
    gravarMemoria();
    atualizarPontoNotif();
    desenharPerfil();
    abrirNotificacoes();
}

/* Janela Sobre a NexFunder e Secção 5: Painel Admin */
function direitosAtuais() {
    if (!memoria.eAdmin || !memoria.conta) return [];
    return CARGOS[memoria.conta.cargo]?.direitos || [];
}

function atualizarSobre() {
    const s = memoria.sobre;
    document.getElementById("sobre-nome").innerText = s.nome;
    document.getElementById("sobre-estado").innerText = s.estado;
    document.getElementById("sobre-texto").innerText = s.texto;
    document.getElementById("sobre-sede").innerText = s.sede;
    document.getElementById("sobre-horas").innerText = s.horas;
    const link = corrigirLink(s.url);
    document.getElementById("sobre-url").innerText = link;
    document.getElementById("sobre-link").href = link;

    const podeEditar = direitosAtuais().includes("sobre");
    document.getElementById("btn-editar-sobre").classList.toggle("hidden", !podeEditar);
    if (podeEditar) {
        document.getElementById("edit-sobre-nome").value = s.nome;
        document.getElementById("edit-sobre-texto").value = s.texto;
        document.getElementById("edit-sobre-sede").value = s.sede;
        document.getElementById("edit-sobre-horas").value = s.horas;
        document.getElementById("edit-sobre-estado").value = s.estado;
        document.getElementById("edit-sobre-url").value = link;
    }

    const listaEquipa = document.getElementById("sobre-equipa");
    listaEquipa.innerHTML = "";
    Object.values(memoria.admins).filter(a => a.ativo).forEach(adm => {
        listaEquipa.innerHTML += `
            <div onclick="fecharJanela('janela-sobre'); verPerfilCompleto(memoria.admins['${Object.keys(memoria.admins).find(k => memoria.admins[k].id === adm.id)}'])" class="flex items-center space-x-3 p-3 bg-slate-950 border border-slate-800 rounded-2xl cursor-pointer">
                <img src="${adm.foto}" class="w-10 h-10 rounded-full object-cover">
                <div><p class="text-xs font-black text-white">${adm.nome}</p><p class="text-[10px] text-amber-400 font-bold">${adm.cargoNome}</p></div>
            </div>
        `;
    });
}

function guardarSobre(evento) {
    evento.preventDefault();
    memoria.sobre = {
        nome: document.getElementById("edit-sobre-nome").value.trim(),
        texto: document.getElementById("edit-sobre-texto").value.trim(),
        sede: document.getElementById("edit-sobre-sede").value.trim(),
        horas: document.getElementById("edit-sobre-horas").value.trim(),
        estado: document.getElementById("edit-sobre-estado").value.trim(),
        url: corrigirLink(document.getElementById("edit-sobre-url").value)
    };
    gravarMemoria();
    document.getElementById("form-sobre").classList.add("hidden");
    atualizarSobre();
    mostrarAviso("Informação atualizada!");
}

function desenharAdmin() {
    const direitos = direitosAtuais();
    const cargo = CARGOS[memoria.conta.cargo] || CARGOS.COLABORADOR;

    document.getElementById("admin-cabecalho-info").innerText = `${memoria.conta.nome} • ${cargo.nome}`;
    const badge = document.getElementById("admin-cargo-badge");
    badge.className = `text-xs font-black px-3 py-1 rounded-full border ${cargo.cor}`;
    badge.innerText = cargo.nome;

    document.getElementById("admin-resumo").innerHTML = `
        <div class="bg-slate-900 border border-slate-800 p-3 rounded-xl text-center"><span class="text-[10px] text-slate-400 block">Empresas</span><strong class="text-xl text-white">${memoria.empresas.length}</strong></div>
        <div class="bg-slate-900 border border-slate-800 p-3 rounded-xl text-center"><span class="text-[10px] text-slate-400 block">Ligações</span><strong class="text-xl text-emerald-400">${memoria.ligacoes.length}</strong></div>
        <div class="bg-slate-900 border border-slate-800 p-3 rounded-xl text-center"><span class="text-[10px] text-slate-400 block">VIPs</span><strong class="text-xl text-sky-400">${memoria.empresas.filter(e => e.vip).length}</strong></div>
    `;

    document.getElementById("btn-criar-teste").classList.toggle("hidden", !direitos.includes("testes"));
    document.getElementById("btn-limpar-tudo").classList.toggle("hidden", !direitos.includes("repor"));

    const zonaEquipa = document.getElementById("zona-equipa");
    zonaEquipa.classList.toggle("hidden", !direitos.includes("equipa"));
    if (direitos.includes("equipa")) {
        document.getElementById("lista-equipa").innerHTML = Object.entries(memoria.admins).map(([num, adm]) => `
            <div class="flex justify-between items-center p-2 bg-slate-950 border border-slate-800 rounded-xl text-xs">
                <span>${adm.ativo ? adm.nome : "Por registar"} (${num}) — <strong>${CARGOS[adm.cargo].nome}</strong></span>
                ${adm.cargo !== "CEO" ? `<button type="button" onclick="apagarCredencial('${num}')" class="text-rose-400"><i class="fa-solid fa-trash"></i></button>` : ""}
            </div>
        `).join("");
    }

    const zonaVip = document.getElementById("zona-vip-admin");
    zonaVip.classList.toggle("hidden", !direitos.includes("vip"));
    if (direitos.includes("vip")) {
        document.getElementById("lista-pedidos-vip").innerHTML = memoria.pedidosVip.length === 0
            ? `<p class="text-[11px] text-slate-500">Sem pedidos pendentes.</p>`
            : memoria.pedidosVip.map(p => `
                <div class="p-2.5 bg-slate-950 border border-slate-800 rounded-xl flex justify-between items-center text-xs">
                    <div><strong>${p.nome}</strong><p class="text-[10px] text-slate-400">${p.ganhos} • ${p.motivo}</p></div>
                    <button type="button" onclick="aceitarPedidoVip('${p.id}')" class="px-2.5 py-1 bg-sky-400 text-slate-950 font-black rounded-lg text-[10px]">Aprovar</button>
                </div>
            `).join("");

        document.getElementById("zona-codigos-vip").classList.toggle("hidden", !direitos.includes("codigos"));
        document.getElementById("lista-codigos-vip").innerHTML = memoria.codigosVip.map(c => `
            <span class="inline-flex items-center space-x-2 text-[10px] font-mono bg-slate-950 border border-amber-500/30 text-amber-400 px-2.5 py-1 rounded-lg">
                <span>${c.codigo} (${c.usos} usos)</span>
                <button type="button" onclick="apagarCodigoVip('${c.codigo}')" class="text-slate-400 hover:text-rose-400 font-sans font-bold text-xs leading-none" title="Apagar código">&times;</button>
            </span>
        `).join("");
    }

    document.getElementById("lista-empresas-admin").innerHTML = memoria.empresas.map(emp => `
        <div class="flex justify-between items-center p-3 bg-slate-900 border border-slate-800 rounded-2xl">
            <div class="truncate">
                <h4 class="text-xs font-bold text-white truncate">${emp.nome} ${emp.vip ? "✔" : ""}</h4>
                <p class="text-[10px] text-slate-400">${emp.setor}</p>
            </div>
            <div class="flex space-x-1.5">
                ${direitos.includes("vip") ? `<button type="button" onclick="mudarVipEmpresa('${emp.id}')" class="w-8 h-8 rounded-lg bg-slate-950 text-sky-400"><i class="fa-solid fa-circle-check text-xs"></i></button>` : ""}
                ${direitos.includes("eliminar") ? `<button type="button" onclick="apagarEmpresa('${emp.id}')" class="w-8 h-8 rounded-lg bg-slate-950 text-rose-400"><i class="fa-solid fa-trash text-xs"></i></button>` : ""}
            </div>
        </div>
    `).join("");
}

function adicionarCredencial(evento) {
    evento.preventDefault();
    const num = document.getElementById("nova-credencial").value.trim();
    const cargo = document.getElementById("novo-cargo").value;
    if (!/^[0-9]{7}$/.test(num) || memoria.admins[num]) return mostrarAviso("Credencial inválida ou já usada.", true);
    memoria.admins[num] = { cargo: cargo, ativo: false };
    evento.target.reset();
    gravarMemoria();
    desenharAdmin();
    mostrarAviso("Credencial criada!");
}

function apagarCredencial(num) {
    delete memoria.admins[num];
    gravarMemoria();
    desenharAdmin();
}

function gerarCodigoVip(evento) {
    evento.preventDefault();
    const codigo = document.getElementById("texto-codigo-vip").value.trim().toUpperCase();
    const usos = parseInt(document.getElementById("limite-codigo-vip").value, 10) || 1;
    memoria.codigosVip.unshift({ codigo: codigo, usos: usos });
    evento.target.reset();
    gravarMemoria();
    desenharAdmin();
    mostrarAviso("Código VIP criado!");
}

function apagarCodigoVip(codigo) {
    memoria.codigosVip = memoria.codigosVip.filter(c => c.codigo !== codigo);
    gravarMemoria();
    desenharAdmin();
    mostrarAviso(`Código ${codigo} apagado.`);
}

function aceitarPedidoVip(idPedido) {
    const pos = memoria.pedidosVip.findIndex(p => p.id === idPedido);
    if (pos === -1) return;
    const pedido = memoria.pedidosVip.splice(pos, 1)[0];
    const emp = memoria.empresas.find(e => e.id === pedido.empId);
    if (emp) emp.vip = true;
    gravarMemoria();
    desenharAdmin();
    mostrarAviso("VIP aprovado!");
}

function mudarVipEmpresa(id) {
    const emp = memoria.empresas.find(e => e.id === id);
    if (emp) emp.vip = !emp.vip;
    gravarMemoria();
    desenharAdmin();
}

function apagarEmpresa(id) {
    memoria.empresas = memoria.empresas.filter(e => e.id !== id);
    gravarMemoria();
    desenharAdmin();
    mostrarAviso("Empresa eliminada.");
}

function criarEmpresaTeste() {
    const numero = Math.floor(100 + Math.random() * 900);
    memoria.empresas.push({
        id: "teste_" + Date.now(),
        nome: `InovaB2B ${numero}`,
        arroba: `@inovab2b_${numero}`,
        email: `geral@inova${numero}.pt`,
        setor: SETORES[numero % SETORES.length],
        bio: "Empresa criada para testes.",
        local: "Lisboa, Portugal",
        site: "https://www.nexfunder.pt",
        vip: true,
        destaqueAte: Date.now() + 3600000,
        foto: `https://placehold.co/400x400/0f172a/10b981?text=B2B`,
        interesses: ["Parcerias Estratégicas B2B"]
    });
    gravarMemoria();
    desenharAdmin();
    mostrarAviso("Empresa de teste criada!");
}

function limparDadosSite() {
    fazerPergunta("Repor Dados", "Queres apagar tudo e voltar aos dados iniciais?", false, () => {
        localStorage.clear();
        window.location.reload();
    });
}
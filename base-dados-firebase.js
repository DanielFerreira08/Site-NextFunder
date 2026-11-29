// Importa as funções necessárias do Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut }
    from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, setDoc, getDoc, serverTimestamp }
    from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Configuração do projeto Firebase
const configuracaoFirebase = {
    apiKey: "AIzaSyCg1G9JhGd241wWymxwUV3J1jDXhUj9wM4",
    authDomain: "nextfunder-1261325.firebaseapp.com",
    projectId: "nextfunder-1261325",
    storageBucket: "nextfunder-1261325.firebasestorage.app",
    messagingSenderId: "1078709676010",
    appId: "1:1078709676010:web:d6f1a8eb8a440cdc68f493",
};

// Liga o site ao Firebase
const aplicacao = initializeApp(configuracaoFirebase);
const autenticacao = getAuth(aplicacao);
const baseDados = getFirestore(aplicacao);

// Liga o formulário de entrada/registo existente ao Firebase
const formularioEntrada = document.querySelector("#ecra-entrada form");
if (formularioEntrada) {
    formularioEntrada.onsubmit = null;
    formularioEntrada.addEventListener("submit", async (evento) => {
        evento.preventDefault();

        const emailEmpresa = document.getElementById("campo-email-entrada").value.trim();
        const palavraPasse = document.getElementById("campo-senha-entrada").value;
        const estaARegistar = !document.getElementById("campo-nome-empresa").classList.contains("hidden");

        try {
            if (estaARegistar) {
                const nomeEmpresa = document.getElementById("campo-nome-empresa").value.trim();

                // Cria a conta no Authentication
                const credencial = await createUserWithEmailAndPassword(autenticacao, emailEmpresa, palavraPasse);

                // Guarda os dados da empresa no Firestore
                await setDoc(doc(baseDados, "empresas", credencial.user.uid), {
                    nome: nomeEmpresa,
                    email: emailEmpresa,
                    tipo: SETORES[0],
                    criadoEm: serverTimestamp()
                });

                const novaEmpresa = {
                    id: credencial.user.uid,
                    nome: nomeEmpresa,
                    arroba: "@" + nomeEmpresa.toLowerCase().replace(/[^a-z0-9]/g, ""),
                    email: emailEmpresa,
                    setor: SETORES[0],
                    bio: "Nova empresa registada na NexFunder.",
                    local: "Portugal",
                    site: "https://www.nexfunder.pt",
                    vip: false,
                    destaqueAte: 0,
                    foto: `https://placehold.co/400x400/0f172a/10b981?text=${encodeURIComponent(nomeEmpresa[0].toUpperCase())}`,
                    interesses: ["Parcerias Estratégicas B2B"]
                };

                memoria.conta = novaEmpresa;
                if (!memoria.empresas.some(e => e.id === novaEmpresa.id)) {
                    memoria.empresas.push(novaEmpresa);
                }
                mostrarAviso("Conta criada com sucesso!");
            } else {
                // Inicia sessão com uma conta existente
                const credencial = await signInWithEmailAndPassword(autenticacao, emailEmpresa, palavraPasse);
                const documentoEmpresa = await getDoc(doc(baseDados, "empresas", credencial.user.uid));

                let encontrada = memoria.empresas.find(e => e.id === credencial.user.uid || e.email === emailEmpresa);
                if (!encontrada) {
                    const dados = documentoEmpresa.exists() ? documentoEmpresa.data() : {};
                    const prefixo = emailEmpresa.split("@")[0];
                    const nomeFinal = dados.nome || (prefixo.charAt(0).toUpperCase() + prefixo.slice(1) + " Lda");
                    encontrada = {
                        id: credencial.user.uid,
                        nome: nomeFinal,
                        arroba: "@" + nomeFinal.toLowerCase().replace(/[^a-z0-9]/g, ""),
                        email: emailEmpresa,
                        setor: dados.tipo || "Consultoria Empresarial",
                        bio: "Empresa registada na NexFunder.",
                        local: "Porto, Portugal",
                        site: "https://www.nexfunder.pt",
                        vip: false,
                        destaqueAte: 0,
                        foto: `https://placehold.co/400x400/0f172a/10b981?text=${encodeURIComponent(nomeFinal[0].toUpperCase())}`,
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
        } catch (erro) {
            mostrarAviso(traduzirErro(erro.code), true);
        }
    });
}

// Termina também a sessão no Firebase quando o utilizador sai da conta
const sairOriginal = window.sairDaConta;
window.sairDaConta = async function () {
    try { await signOut(autenticacao); } catch (e) {}
    if (sairOriginal) sairOriginal();
};

// Deteta quando alguém entra ou sai da conta
onAuthStateChanged(autenticacao, (utilizador) => {
    console.log(utilizador ? "Com sessão: " + utilizador.email : "Sem sessão");
});

// Converte os códigos de erro do Firebase em mensagens em português
function traduzirErro(codigoErro) {
    const mensagensErro = {
        "auth/email-already-in-use": "Este email já tem conta.",
        "auth/weak-password": "A palavra-passe tem de ter pelo menos 6 caracteres.",
        "auth/invalid-credential": "Email ou palavra-passe incorretos.",
        "auth/invalid-email": "Email inválido."
    };
    return mensagensErro[codigoErro] || "Ocorreu um erro. Tenta novamente.";
}
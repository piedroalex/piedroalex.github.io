/* ============================================================
   PASSO 3: RENDERIZAÇÃO DINÂMICA DE PROJETOS
   ============================================================ */
const meusProjetos = [
    {
        titulo: "Projeto 01 - E-commerce",
        descricao: "Uma loja virtual feita com HTML, CSS e JavaScript.",
        link: "https://github.com/pedroalex/ecommerce"
    },
    {
        titulo: "Projeto 02 - Portfólio",
        descricao: "Meu portfólio de apresentação feito com tecnologias modernas.",
        link: "https://github.com/pedroalex/portfolio"
    },
    {
        titulo: "Projeto 03 - App de Clima",
        descricao: "Consulta de previsão do tempo utilizando API externa.",
        link: "https://github.com/pedroalex/clima"
    }
];

function renderizarProjetos() {
    const container = document.querySelector('.projetos-container');
    
    // Limpamos o container antes de começar o loop para não duplicar itens
    container.innerHTML = "";

    // O forEach percorre o array e executa uma ação para cada item
    meusProjetos.forEach(projeto => {
        // Criamos a estrutura HTML para cada projeto
        const cardHTML = `
            <article class="card-projeto">
                <h3>${projeto.titulo}</h3>
                <p>${projeto.descricao}</p>
                <a href="${projeto.link}" target="_blank">Ver no GitHub</a>
            </article>
        `;
        
        // Inserimos o card dentro do container (efeito colateral)
        container.innerHTML += cardHTML;
    });
}

/* ============================================================
   PASSO 2: MANIPULAÇÃO DE CLASSES (DARK MODE)
   ============================================================ */
const btnTema = document.querySelector('#btn-tema');
const body = document.body;

function alternarTema() {
    body.classList.toggle('dark-theme');
    
    // Altera o texto do botão conforme o tema
    if (body.classList.contains('dark-theme')) {
        btnTema.innerText = "Claro";
    } else {
        btnTema.innerText = "Escuro";
    }
}

btnTema.addEventListener('click', alternarTema);

/* ============================================================
   PASSO 1: SELEÇÃO E EVENTOS (FORMULÁRIO)
   ============================================================ */
const formulario = document.querySelector('#meu-formulario');

function validarFormulario(event) {
    event.preventDefault(); // Impede o recarregamento da página

    const nome = document.querySelector('#nome').value;
    const email = document.querySelector('#email').value;
    const msg = document.querySelector('#msg').value;

    if (nome === "" || email === "" || msg === "") {
        alert("Por favor, preencha todos os campos antes de enviar.");
    } else {
        alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`);
        formulario.reset(); // Limpa os campos após o sucesso
    }
}

formulario.addEventListener('submit', validarFormulario);

/* ============================================================
   INICIALIZAÇÃO
   ============================================================ */
// Chama a renderização assim que o script carregar
renderizarProjetos();
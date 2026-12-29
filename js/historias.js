
const historias = [
  {
    id: "receitas",
    titulo: "As receitas de Vó Benedita",
    capa: "assets/capas/as-receitas-de-vo-benedita.png",
    resumo:
      "Dandara encontra um antigo caderno de receitas. Que histórias ele guarda?",
    descricao:
      "Em uma manhã de domingo, Dandara descobre que as receitas de sua avó guardam lembranças de muitas gerações. Entre sabores, temperos e histórias, uma nova aventura está prestes a começar.",
  },
  {
    id: "boto",
    titulo: "O segredo do boto",
    capa: "assets/capas/boto.png",
    resumo:
      "Um boto cor-de-rosa chama Iara para um passeio. Aonde ele vai levá-la?",
  },
  {
    id: "estrela",
    titulo: "Uma estrela no bolso",
    capa: "assets/capas/estrela.png",
    resumo:
      "Uma estrelinha caiu no quintal de Bento. Como levá-la de volta ao céu?",
  },
  {
    id: "arara",
    titulo: "A carta da arara",
    capa: "assets/capas/arara.png",
    resumo:
      "A arara trouxe uma carta sem nome. Dentro dela, um mapa de quê?",
  },
];

// Elementos do catálogo de histórias
const listaLivros = document.querySelector(".historias-lista");
const modeloLivro = document.querySelector("#modelo-livro");
const avisoHistoria = document.querySelector(".historias-aviso");
const listaModos = document.querySelector(".modos-lista");

// Elementos do card expandido
const overlay = document.getElementById("overlay");
const cardHistoria = document.querySelector(".historia-expandida");
const capaExpandida = document.querySelector(".historia-expandida-capa");
const tituloExpandido = document.querySelector(".historia-expandida-titulo");
const descricaoExpandida = document.querySelector(".historia-expandida-descricao");
const botaoFechar = document.querySelector(".historia-fechar");

// Variáveis de controle
let historiaPendente = null;
let capaSelecionada = null;
let transicaoEmAndamento = false;


// ========================================
// CRIAÇÃO DOS LIVROS
// ========================================

function criarLivro(historia) {
  const livro = modeloLivro.content.firstElementChild.cloneNode(true);

  livro.dataset.historia = historia.id;

  livro.querySelector("img").src = historia.capa;

  livro.querySelector(".livro-titulo").textContent =
    historia.titulo;

  livro.querySelector(".livro-resumo").textContent =
    historia.resumo;

  livro.addEventListener("click", () => {
    escolherHistoria(historia);
  });

  return livro;
}


// ========================================
// SELEÇÃO DA HISTÓRIA
// ========================================

function atualizarSelecaoHistoria() {
  const parametros = new URLSearchParams(location.search);

  const escolhida = historias.find(
    (item) => item.id === parametros.get("historia")
  );

  const modo = listaModos.querySelector("[aria-current] h3");

  for (const livro of listaLivros.children) {
    const selecionado = Boolean(
      modo && livro.dataset.historia === escolhida?.id
    );

    livro.setAttribute("aria-pressed", String(selecionado));
  }

  avisoHistoria.textContent =
    escolhida && modo
      ? `“${escolhida.titulo}” · ${modo.textContent}.`
      : "";
}


function escolherHistoria(historia) {
  // Impede novos cliques durante a animação
  if (transicaoEmAndamento) return;

  // Verifica se o modo de criação foi selecionado
  if (!listaModos.querySelector("[aria-current]")) {
    historiaPendente = historia;

    avisoHistoria.textContent =
      "Escolha com quem você vai criar esta história.";

    listaModos.querySelector("a").focus();

    return;
  }

  // Atualiza a URL com a história escolhida
  const destino = new URL(location.href);

  destino.searchParams.set("historia", historia.id);
  destino.hash = "historias";

  if (destino.href !== location.href) {
    history.pushState(null, "", destino);
  }

  atualizarSelecaoHistoria();

  // Abre o card de apresentação
  abrirHistoria(historia);
}


// ========================================
// VIEW TRANSITIONS API
// ========================================

async function executarTransicao(alteracao) {
  const movimentoReduzido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Verifica se o navegador suporta a API
  if (document.startViewTransition && !movimentoReduzido) {
    const transicao = document.startViewTransition(alteracao);

    await transicao.finished;
  } else {
    // Executa normalmente caso não exista suporte
    alteracao();
  }
}


// ========================================
// ABRIR CARD DA HISTÓRIA
// ========================================

async function abrirHistoria(historia) {
  if (transicaoEmAndamento || !cardHistoria.hidden) return;

  // Localiza a capa original no catálogo
  capaSelecionada = listaLivros.querySelector(
    `[data-historia="${historia.id}"] .livro-capa`
  );

  if (!capaSelecionada) return;

  transicaoEmAndamento = true;

  // Preenche o card com os dados da história
  capaExpandida.src = historia.capa;

  tituloExpandido.textContent = historia.titulo;

  descricaoExpandida.textContent =
    historia.descricao || historia.resumo;

  // Identifica a capa que será animada
  capaSelecionada.style.viewTransitionName =
    "capa-selecionada";

  try {
    await executarTransicao(() => {
      // Remove a identificação da capa original
      // sem esconder a imagem
      capaSelecionada.style.viewTransitionName = "none";

      // Transfere a identificação para a capa expandida
      capaExpandida.style.viewTransitionName =
        "capa-selecionada";

      // Exibe o card
      cardHistoria.hidden = false;

      // Escurece o fundo
      overlay.classList.add("ativo");

      // Impede a rolagem da página
      document.body.classList.add("historia-aberta");
    });
  } finally {
    transicaoEmAndamento = false;
  }

  botaoFechar.focus({ preventScroll: true });
}


// ========================================
// FECHAR CARD DA HISTÓRIA
// ========================================

async function fecharHistoria() {
  if (
    transicaoEmAndamento ||
    cardHistoria.hidden ||
    !capaSelecionada
  ) {
    return;
  }

  transicaoEmAndamento = true;

  try {
    await executarTransicao(() => {
      // Esconde o card expandido
      cardHistoria.hidden = true;

      // Remove a identificação da capa expandida
      capaExpandida.style.viewTransitionName = "none";

      // Devolve a animação para a capa original
      capaSelecionada.style.viewTransitionName =
        "capa-selecionada";

      // Remove o escurecimento
      overlay.classList.remove("ativo");

      // Libera a rolagem da página
      document.body.classList.remove("historia-aberta");
    });
  } finally {
    transicaoEmAndamento = false;

    capaSelecionada.style.viewTransitionName = "none";
  }

  // Devolve o foco ao livro selecionado
  capaSelecionada.closest(".livro").focus({
    preventScroll: true,
  });

  capaSelecionada = null;
}


// ========================================
// EVENTOS
// ========================================

// Seleção do modo de criação
listaModos.addEventListener("click", (evento) => {
  if (
    !evento.defaultPrevented ||
    !evento.target.closest("a")
  ) {
    return;
  }

  if (historiaPendente) {
    const historia = historiaPendente;

    historiaPendente = null;

    escolherHistoria(historia);
  } else {
    atualizarSelecaoHistoria();
  }
});

// Fecha pelo botão X
botaoFechar.addEventListener("click", fecharHistoria);

// Fecha ao clicar fora do card
overlay.addEventListener("click", fecharHistoria);

// Fecha utilizando a tecla Escape
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") {
    fecharHistoria();
  }
});

// Atualiza a seleção ao navegar pelo histórico
window.addEventListener("popstate", () => {
  historiaPendente = null;

  fecharHistoria();

  atualizarSelecaoHistoria();
});


// ========================================
// INICIALIZAÇÃO
// ========================================

// Cria todos os livros do catálogo
listaLivros.append(...historias.map(criarLivro));

// Verifica se existe uma história selecionada na URL
atualizarSelecaoHistoria();

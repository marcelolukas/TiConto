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
let livroSelecionado = null;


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

  avisoHistoria.textContent = "";
}


function escolherHistoria(historia) {
  // Impede novos cliques durante a animação
  if (!cardHistoria.hidden) return;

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


// A capa continua no catálogo. Apenas o painel se move a partir do livro.
function abrirHistoria(historia) {
  livroSelecionado = listaLivros.querySelector('[data-historia="' + historia.id + '"]');
  if (!livroSelecionado) return;

  const livro = livroSelecionado.getBoundingClientRect();
  const x = livro.left + livro.width / 2 - window.innerWidth / 2;
  const y = livro.top + livro.height / 2 - window.innerHeight / 2;
  cardHistoria.style.setProperty("--origem-x", x + "px");
  cardHistoria.style.setProperty("--origem-y", y + "px");

  capaExpandida.src = historia.capa;
  cardHistoria.querySelector(".btn-primario").href = "historia.html" + location.search;
  tituloExpandido.textContent = historia.titulo;
  descricaoExpandida.textContent = historia.descricao || historia.resumo;

  cardHistoria.hidden = false;
  cardHistoria.scrollTop = 0;
  overlay.classList.add("ativo");
  document.body.classList.add("historia-aberta");
  botaoFechar.focus({ preventScroll: true });
}

function fecharHistoria() {
  if (cardHistoria.hidden) return;

  cardHistoria.hidden = true;
  overlay.classList.remove("ativo");
  document.body.classList.remove("historia-aberta");
  livroSelecionado.focus({ preventScroll: true });
  livroSelecionado = null;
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

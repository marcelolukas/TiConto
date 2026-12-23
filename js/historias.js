// Cada história precisa de um identificador único para os links salvos.
// A ordem dos objetos determina a ordem das capas. Para incluir um livro, copie um objeto e ajuste os quatro campos.
const historias = [
  {
    // O id é usado na URL e no botão. Mantenha-o estável mesmo se o título mudar.
    id: "tambor",
    // Texto que aparece logo abaixo da capa.
    titulo: "O tambor de Dandara",
    // Caminho da ilustração a partir de index.html.
    capa: "assets/capas/tambor.png",
    // Chamada curta exibida no cartão.
    resumo: "Dandara toca três batidas. Quem responde lá do alto da ladeira?",
  },
  {
    id: "boto",
    titulo: "O segredo do boto",
    capa: "assets/capas/boto.png",
    resumo: "Um boto cor-de-rosa chama Iara para um passeio. Aonde ele vai levá-la?",
  },
  {
    id: "estrela",
    titulo: "Uma estrela no bolso",
    capa: "assets/capas/estrela.png",
    resumo: "Uma estrelinha caiu no quintal de Bento. Como levá-la de volta ao céu?",
  },
  {
    id: "arara",
    titulo: "A carta da arara",
    capa: "assets/capas/arara.png",
    resumo: "A arara trouxe uma carta sem nome. Dentro dela, um mapa de quê?",
  },
];

// querySelector localiza o primeiro elemento que corresponde ao seletor CSS.
const listaLivros = document.querySelector(".historias-lista");
// O modelo HTML fornece a estrutura que será copiada para cada história.
const modeloLivro = document.querySelector("#modelo-livro");
// Região de status usada para avisos e confirmações.
const avisoHistoria = document.querySelector(".historias-aviso");
// A lista de modos permite consultar o link que recebeu aria-current.
const listaModos = document.querySelector(".modos-lista");
// null significa que nenhum livro aguarda a escolha de um modo.
let historiaPendente = null;

// Recebe um objeto do catálogo e devolve seu botão pronto para entrar no DOM.
function criarLivro(historia) {
  // content acessa o conteúdo do template. O argumento true copia também os elementos filhos.
  const livro = modeloLivro.content.firstElementChild.cloneNode(true);
  // dataset.historia cria o atributo data-historia, que liga o botão ao id do livro.
  livro.dataset.historia = historia.id;
  // Atribui o endereço da imagem ao elemento desta cópia.
  livro.querySelector("img").src = historia.capa;
  // textContent insere texto simples, sem interpretar marcação HTML.
  livro.querySelector(".livro-titulo").textContent = historia.titulo;
  // A busca começa no botão atual para não alterar os outros cartões.
  livro.querySelector(".livro-resumo").textContent = historia.resumo;
  // A função de clique mantém uma referência à história desta chamada de criarLivro.
  livro.addEventListener("click", () => escolherHistoria(historia));
  // Retorna o botão ainda fora da página. A inserção acontece no fim do arquivo.
  return livro;
}

// Recupere a seleção também ao abrir um link ou voltar pelo navegador.
function atualizarSelecaoHistoria() {
  // location.search contém a consulta da URL, por exemplo ?modo=dupla&historia=boto.
  const parametros = new URLSearchParams(location.search);
  // find devolve o primeiro livro com o id pedido ou undefined se o id não existir.
  const escolhida = historias.find((item) => item.id === parametros.get("historia"));
  // O modo selecionado é identificado pelo atributo atualizado em modos-criacao.js.
  const modo = listaModos.querySelector("[aria-current] h3");

  // Percorre só os elementos filhos da lista, ignorando espaços e quebras de linha.
  for (const livro of listaLivros.children) {
    // O operador ?. evita acessar id quando não há livro válido. Boolean converte o teste em verdadeiro ou falso.
    const selecionado = Boolean(modo && livro.dataset.historia === escolhida?.id);
    // O atributo usa texto e também controla o contorno da capa pelo CSS.
    livro.setAttribute("aria-pressed", String(selecionado));
  }

  // Mostra a confirmação apenas quando os dois dados são válidos. Caso contrário, limpa o aviso.
  avisoHistoria.textContent = escolhida && modo
    ? `“${escolhida.titulo}” · ${modo.textContent}. A criação estará disponível em breve.`
    : "";
}

// Trata tanto o clique no livro quanto a conclusão de uma escolha pendente.
function escolherHistoria(historia) {
  // Se a criança começou pelo livro, guarde a escolha enquanto ela define o modo.
  // Sem um link marcado, ainda falta saber quem vai participar.
  if (!listaModos.querySelector("[aria-current]")) {
    // Preserva o objeto em memória enquanto a criança escolhe o modo.
    historiaPendente = historia;
    avisoHistoria.textContent = "Escolha com quem você vai criar esta história.";
    // Leva o foco do teclado ao primeiro link e permite que o navegador o traga à vista.
    listaModos.querySelector("a").focus();
    // Interrompe a função para não registrar uma seleção incompleta na URL.
    return;
  }

  // A URL mantém o modo anterior. Quando houver editor, envie esta URL a ele.
  // Uma cópia do endereço atual preserva o parâmetro modo e os demais dados da consulta.
  const destino = new URL(location.href);
  // set acrescenta historia ou substitui seu valor se a criança mudou de livro.
  destino.searchParams.set("historia", historia.id);
  // Define o fragmento que identifica a seção do catálogo.
  destino.hash = "historias";
  // pushState atualiza o histórico sem recarregar. O teste evita repetir o mesmo endereço.
  if (destino.href !== location.href) history.pushState(null, "", destino);
  // pushState não dispara popstate por conta própria, por isso atualizamos a tela aqui.
  atualizarSelecaoHistoria();
}

// O seletor de modos já atualizou a URL quando o clique chega à lista.
// Um único ouvinte na lista recebe os cliques que sobem dos links e de seus filhos.
listaModos.addEventListener("click", (evento) => {
  // Só continua se o outro script tratou o clique. closest procura o link a partir do elemento clicado.
  if (!evento.defaultPrevented || !evento.target.closest("a")) return;
  // Se a história veio primeiro, agora já temos as duas escolhas.
  if (historiaPendente) {
    escolherHistoria(historiaPendente);
    // Devolve o foco ao livro que acabou de ganhar o atributo de seleção.
    listaLivros.querySelector('[aria-pressed="true"]').focus();
    // Descarta a pendência para não escolher a mesma história de novo ao trocar de modo.
    historiaPendente = null;
  } else {
    // Sem pendência, apenas sincroniza os cartões com o novo endereço.
    atualizarSelecaoHistoria();
  }
});

// Voltar ou avançar no histórico exige reler os parâmetros da entrada recuperada.
window.addEventListener("popstate", () => {
  // Descarta uma escolha temporária que pertencia ao estado anterior.
  historiaPendente = null;
  atualizarSelecaoHistoria();
});

// map cria um botão por objeto. Os três pontos passam os botões separadamente para append.
listaLivros.append(...historias.map(criarLivro));
// Só marca o livro depois de inserir todos os botões na página.
atualizarSelecaoHistoria();

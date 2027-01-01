const listaLivros = document.querySelector(".historias-lista");
const modeloLivro = document.querySelector("#modelo-livro");
const apresentacao = document.querySelector("#historia-expandida");
const capaExpandida = apresentacao.querySelector(".historia-expandida-capa");
const movimentoReduzido = matchMedia("(prefers-reduced-motion: reduce)");

function criarLivro(historia) {
  const livro = modeloLivro.content.firstElementChild.cloneNode(true);
  livro.querySelector(".livro-capa").dataset.historia = historia.id;
  livro.querySelector("img").src = historia.capa;
  livro.querySelector(".livro-titulo").textContent = historia.titulo;
  livro.addEventListener("click", () => abrirHistoria(livro, historia));
  return livro;
}

// A capa parte da posição real do livro, inclusive quando está inclinado.
function animarCapa(livro, capa) {
  if (movimentoReduzido.matches) return;
  const origem = livro.getBoundingClientRect();
  const destino = capa.getBoundingClientRect();
  const x = origem.left + origem.width / 2 - destino.left - destino.width / 2;
  const y = origem.top + origem.height / 2 - destino.top - destino.height / 2;
  const escala = livro.offsetWidth / capa.offsetWidth;
  const matriz = new DOMMatrix(getComputedStyle(livro).transform);
  // O centro medido já inclui o deslocamento do hover.
  matriz.e = matriz.f = 0;
  const inicio = new DOMMatrix().translate(x, y).scale(escala).multiply(matriz);
  capa.animate([
    { transform: inicio.toString() },
    { transform: "none" }
  ], { duration: 460, easing: "cubic-bezier(.2,.8,.22,1)" });
}

function abrirHistoria(livro, historia) {
  const capa = livro.querySelector(".livro-capa").cloneNode(true);
  capa.querySelector("img").loading = "eager";
  capaExpandida.replaceChildren(capa);
  apresentacao.querySelector("h2").textContent = historia.titulo;
  apresentacao.querySelector("p").textContent = historia.descricao || historia.resumo;

  // Preserva o modo de criação sem alterar o endereço da seleção.
  const destino = new URL("historia.html", location.href);
  destino.search = location.search;
  destino.searchParams.set("historia", historia.id);
  apresentacao.querySelector("a").href = destino.href;

  apresentacao.showModal();
  apresentacao.scrollTop = 0;
  animarCapa(livro, capa);
}

// O diálogo nativo cuida do Escape, do foco e do retorno à capa de origem.
apresentacao.querySelector(".historia-fechar").addEventListener("click", () => apresentacao.close());
apresentacao.addEventListener("click", (evento) => {
  if (evento.target !== apresentacao) return;
  const caixa = apresentacao.getBoundingClientRect();
  if (evento.clientX < caixa.left || evento.clientX > caixa.right ||
      evento.clientY < caixa.top || evento.clientY > caixa.bottom) apresentacao.close();
});
window.addEventListener("popstate", () => apresentacao.close());

listaLivros.append(...historias.map(criarLivro));

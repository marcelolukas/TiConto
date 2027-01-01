// As sugestões de discussão são independentes dos dados oficiais do catálogo.
const propostas = {
  receitas: {
    pergunta: "Como uma receita pode guardar lembranças de diferentes gerações?",
  },
  boto: {
    objetivo: "Formular hipóteses sobre a origem da voz usando pistas da cena no rio.",
    pergunta: "Por que Iara se aproxima das bolhas? Que pistas sugerem quem chamou seu nome?",
  },
  estrela: {
    objetivo: "Identificar o problema da personagem e imaginar soluções em sequência.",
    pergunta: "Por que a estrela tem pressa? Como Bento poderia ajudá-la antes do amanhecer?",
  },
};

const modelo = document.querySelector("#livro-professor");
const livros = document.querySelector("#livros");

for (const historia of historias) {
  const livro = modelo.content.firstElementChild.cloneNode(true);
  const proposta = propostas[historia.id];
  livro.querySelector("img").src = historia.capa;
  livro.querySelector("h3").textContent = historia.titulo;
  livro.querySelector(".resumo").textContent = historia.resumo;
  livro.querySelector(".tema").textContent = historia.tematicaCultural || "Ainda não definida no catálogo.";
  if (!historia.objetivoPedagogico) {
    livro.querySelector(".rotulo-objetivo").textContent = "Objetivo sugerido";
  }
  livro.querySelector(".objetivo").textContent =
    historia.objetivoPedagogico || proposta?.objetivo || "A definir.";
  livro.querySelector(".pergunta").textContent =
    proposta?.pergunta || historia.perguntaInicial || historia.resumo;

  // O leitor usa os mesmos parâmetros da página inicial.
  const link = livro.querySelector("a");
  link.search = new URLSearchParams({ modo: "grupo", historia: historia.id });
  link.setAttribute("aria-label", "Ler em grupo — " + historia.titulo);
  livros.append(livro);
}

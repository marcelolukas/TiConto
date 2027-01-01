// O rótulo visível em cada atividade também identifica a categoria no filtro.
const filtros = document.querySelector(".filtros");
const botoes = filtros.querySelectorAll("button");
const atividades = document.querySelectorAll(".atividades article");
const contagem = document.querySelector(".contagem");

function filtrarAtividades(selecionado) {
  const mostrarTodas = selecionado === botoes[0];
  let total = 0;

  for (const botao of botoes) {
    botao.setAttribute("aria-pressed", String(botao === selecionado));
  }

  for (const atividade of atividades) {
    const categoria = atividade.querySelector(".categoria").textContent.trim();
    atividade.hidden = !mostrarTodas && categoria !== selecionado.textContent.trim();
    if (!atividade.hidden) total++;
  }

  // A região de aviso também informa leitores de tela sobre o resultado.
  contagem.textContent = total === 1 ? "1 atividade" : total + " atividades";
}

for (const botao of botoes) {
  botao.addEventListener("click", () => filtrarAtividades(botao));
}
filtros.hidden = false;
filtrarAtividades(botoes[0]);

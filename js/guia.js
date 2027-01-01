// A sugestão organiza a fala na roda sem alterar os turnos do livro.
const quantidade = document.querySelector("#quantidade");
const sugestao = document.querySelector("#sugestao");
const respostas = 5;

function distribuirFalas() {
  const total = quantidade.valueAsNumber;
  if (!Number.isSafeInteger(total) || total < 1) {
    sugestao.textContent = "Informe um número inteiro de crianças a partir de 1.";
    return;
  }

  if (total < respostas) {
    sugestao.textContent = "Ouça uma criança por pergunta. Quando a roda terminar, volte ao início até completar as cinco respostas.";
    return;
  }

  // Distribui as falas extras entre as primeiras perguntas.
  const porVez = Math.floor(total / respostas);
  const extras = total % respostas;
  const falas = Array.from({ length: respostas }, (_, i) => porVez + (i < extras ? 1 : 0));
  sugestao.textContent = "Número de falas por pergunta, da primeira à última — " + falas.join(" · ") + ".";
}

quantidade.addEventListener("input", distribuirFalas);
document.querySelector("#planejamento").hidden = false;
distribuirFalas();

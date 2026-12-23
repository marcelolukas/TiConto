// A lista contém todos os links de modo na ordem em que aparecem no HTML.
const modosCriacao = document.querySelectorAll(".modos-lista a");
// Este parágrafo recebe o resultado e anuncia a mudança por meio de role="status".
const confirmacaoModo = document.querySelector(".modo-confirmacao");

// A URL permite recuperar a escolha ao recarregar ou voltar pelo navegador.
function mostrarModoEscolhido() {
  // Lê a parte da URL após a interrogação. get devolve null se o parâmetro modo estiver ausente.
  const modoAtual = new URLSearchParams(location.search).get("modo");
  // Limpa a mensagem anterior, inclusive quando a URL não indica nenhum modo válido.
  confirmacaoModo.textContent = "";

  // Examina cada cartão para remover a seleção antiga e encontrar a atual.
  for (const link of modosCriacao) {
    // link.href contém a URL completa. Extraímos apenas o valor de modo para comparar.
    const modo = new URL(link.href).searchParams.get("modo");
    // Remove a marcação que o CSS e o catálogo usam para identificar o modo ativo.
    link.removeAttribute("aria-current");

    // A comparação estrita exige que os dois valores coincidam.
    if (modo === modoAtual) {
      // O atributo sinaliza a opção atual para tecnologias assistivas e para o CSS.
      link.setAttribute("aria-current", "true");
      // Lê o nome diretamente do título para acompanhar futuras mudanças no HTML.
      const nome = link.querySelector("h3").textContent;
      // As crases permitem inserir o nome escolhido dentro da mensagem.
      confirmacaoModo.textContent = `Você escolheu “${nome}”. A criação de histórias estará disponível em breve.`;
    }
  }
}

// Quando o editor existir, basta apontar os links para a página de criação.
// O navegador fornece o objeto evento quando o link é ativado.
function escolherModo(evento) {
  // currentTarget é o link que recebeu o ouvinte, mesmo se o clique ocorreu sobre a figura.
  const destino = new URL(evento.currentTarget.href);
  // Se o caminho mudar, deixa o navegador seguir o link normalmente.
  if (destino.pathname !== location.pathname) return;
  // Preserva atalhos como Ctrl + clique para abrir outra aba.
  if (evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;

  // Impede a navegação padrão porque a escolha será tratada na própria página.
  evento.preventDefault();
  // Só cria uma entrada no histórico se o endereço for diferente. O destino contém o novo modo.
  if (destino.href !== location.href) history.pushState(null, "", destino);
  // Atualiza a marcação imediatamente, antes de o clique chegar ao contêiner da lista.
  mostrarModoEscolhido();
}

// Registra o mesmo tratamento em cada opção sem executar a função durante a montagem.
for (const link of modosCriacao) {
  link.addEventListener("click", escolherModo);
}

// popstate permite recuperar a seleção ao voltar ou avançar no histórico.
window.addEventListener("popstate", mostrarModoEscolhido);
// Inicializa a tela também para quem abriu diretamente um link com modo definido.
mostrarModoEscolhido();

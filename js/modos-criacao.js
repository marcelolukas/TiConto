const modosCriacao = document.querySelectorAll(".modos-lista a");
const confirmacaoModo = document.querySelector(".modo-confirmacao");

// Estas mensagens usam innerHTML. Mantenha aqui apenas conteúdo confiável.
const mensagens = {
  sozinho: "Só <span>você</span> vai decidir o que acontece depois!",
  dupla: "<span>Cada um de vocês</span> vai criar um pedacinho da história!",
  grupo: "<span>Cada pessoa</span> terá sua vez de continuar a história!",
};
// A URL permite restaurar o modo ao recarregar, voltar ou avançar.
function mostrarModoEscolhido() {
  const modoAtual = new URLSearchParams(location.search).get("modo");
  confirmacaoModo.textContent = "";
  delete confirmacaoModo.dataset.modo;

  for (const link of modosCriacao) {
    const modo = new URL(link.href).searchParams.get("modo");
    link.removeAttribute("aria-current");

    if (modo === modoAtual) {
      link.setAttribute("aria-current", "true");

      confirmacaoModo.innerHTML = mensagens[modo];
      confirmacaoModo.dataset.modo = modo;
    }
  }
}

function escolherModo(evento) {
  const destino = new URL(evento.currentTarget.href);
  // Deixe o navegador tratar outras páginas e cliques com teclas modificadoras.
  if (destino.pathname !== location.pathname) return;
  if (evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey)
    return;

  evento.preventDefault();
  if (destino.href !== location.href) history.pushState(null, "", destino);
  mostrarModoEscolhido();
}

for (const link of modosCriacao) {
  link.addEventListener("click", escolherModo);
}

window.addEventListener("popstate", mostrarModoEscolhido);
mostrarModoEscolhido();

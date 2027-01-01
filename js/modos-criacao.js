const modosCriacao = document.querySelectorAll(".modos-lista a");
// A URL permite restaurar o modo ao recarregar, voltar ou avançar.
function mostrarModoEscolhido() {
  const modoAtual = new URLSearchParams(location.search).get("modo");

  for (const link of modosCriacao) {
    const modo = new URL(link.href).searchParams.get("modo");
    link.removeAttribute("aria-current");

    if (modo === modoAtual) {
      link.setAttribute("aria-current", "true");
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

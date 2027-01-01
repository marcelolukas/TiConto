// O rodapé mantém as marcas originais quando o JavaScript está desativado.
const zoomMarca = document.createElement("dialog");
zoomMarca.className = "rodape-zoom";
zoomMarca.setAttribute("aria-labelledby", "nome-marca");
zoomMarca.innerHTML = `
  <button type="button" aria-label="Fechar ampliação">×</button>
  <img alt="">
  <p id="nome-marca"></p>
`;
document.body.append(zoomMarca);
zoomMarca.querySelector("button").addEventListener("click", () => zoomMarca.close());
zoomMarca.addEventListener("click", (evento) => {
  if (evento.target === zoomMarca) zoomMarca.close();
});

for (const marca of document.querySelectorAll(".rodape img")) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "rodape-ampliar";
  botao.title = "Ampliar " + marca.alt;
  botao.setAttribute("aria-label", botao.title);
  botao.setAttribute("aria-haspopup", "dialog");
  marca.replaceWith(botao);
  botao.append(marca);

  botao.addEventListener("click", () => {
    const imagem = zoomMarca.querySelector("img");
    imagem.src = marca.src;
    imagem.classList.toggle("rodape-neabi", marca.classList.contains("rodape-neabi"));
    zoomMarca.querySelector("p").textContent = marca.alt;
    zoomMarca.showModal();
  });
}

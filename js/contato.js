const formulario = document.querySelector("#contato form");
const campos = formulario.querySelectorAll("[name]");
const copiar = document.querySelector("#copiar");
const estado = document.querySelector("#estado");
const alternativa = document.querySelector("#alternativa");
const rascunho = document.querySelector("#rascunho");

const avisos = {
  nome: "Informe seu nome completo.",
  email: "Informe seu e-mail.",
  motivo: "Escolha o motivo do contato.",
  mensagem: "Escreva uma mensagem sobre sua ideia.",
};

// Cada erro fica ligado ao campo, preservando a orientação sobre privacidade.
function validarCampo(campo) {
  const id = "erro-" + campo.id;
  let erro = document.getElementById(id);
  let texto = "";
  if (campo.required && !campo.value.trim()) texto = avisos[campo.name];
  else if (campo.validity.typeMismatch) texto = "Confira o e-mail. Use o formato nome@exemplo.com.";

  const descricao = campo.id === "mensagem" ? "privacidade" : "";
  if (!texto) {
    erro?.remove();
    campo.removeAttribute("aria-invalid");
    if (descricao) campo.setAttribute("aria-describedby", descricao);
    else campo.removeAttribute("aria-describedby");
    return true;
  }

  if (!erro) {
    erro = document.createElement("p");
    erro.id = id;
    erro.className = "erro";
    campo.after(erro);
  }
  erro.textContent = texto;
  campo.setAttribute("aria-invalid", "true");
  campo.setAttribute("aria-describedby", (descricao + " " + id).trim());
  return false;
}

function validarFormulario() {
  const invalidos = Array.from(campos).filter(campo => !validarCampo(campo));
  if (!invalidos.length) return true;
  estado.textContent = "Revise os campos indicados antes de continuar.";
  invalidos[0].focus();
  return false;
}

// A mensagem só é copiada por iniciativa da pessoa. Não há envio ou armazenamento.
async function copiarMensagem() {
  if (!validarFormulario()) return;
  const texto = Array.from(campos)
    .filter(campo => campo.value.trim())
    .map(campo => campo.labels[0].firstChild.textContent.trim() + ": " + campo.value.trim())
    .join("\n\n");

  try {
    await navigator.clipboard.writeText(texto);
    estado.textContent = "Mensagem copiada. Cole o texto no seu e-mail para enviá-lo. Nenhum dado foi enviado pelo site.";
  } catch {
    alternativa.hidden = false;
    rascunho.value = texto;
    rascunho.focus();
    rascunho.select();
    estado.textContent = "Copie o texto selecionado e cole no seu e-mail.";
  }
}

formulario.addEventListener("input", evento => {
  if (evento.target.hasAttribute("aria-invalid")) validarCampo(evento.target);
  estado.textContent = "";
  alternativa.hidden = true;
  rascunho.value = "";
});

// Ao integrar o servidor, habilite o botão e implemente o envio após a validação.
formulario.addEventListener("submit", evento => {
  evento.preventDefault();
  if (validarFormulario()) estado.textContent = "Envio indisponível. Use a opção de copiar.";
});
copiar.addEventListener("click", copiarMensagem);
copiar.hidden = false;

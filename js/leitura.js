const parametros = new URLSearchParams(location.search);
const historia = historias.find(item => item.id === parametros.get("historia")) || historias[0];
const modos = { sozinho: "Sozinho", dupla: "Em dupla", grupo: "Em grupo" };
const modo = Object.hasOwn(modos, parametros.get("modo")) ? parametros.get("modo") : "sozinho";
const maxInteracoes = historia.maxInteracoes || 5;
const perguntaInicial = historia.perguntaInicial || historia.resumo;
const titulo = document.querySelector("#titulo");
const texto = document.querySelector(".texto");
const continuacoes = document.querySelector(".continuacoes");
const escrita = document.querySelector(".escrita");
const mensagem = document.querySelector("#mensagem");
const botaoEnviar = document.querySelector(".enviar");
const estadoIA = document.querySelector(".estado-ia");
const tentarIA = document.querySelector(".tentar-ia");
const perguntaIA = document.querySelector(".pergunta-ia");
const progresso = document.querySelector("#progresso");
const contadorProgresso = document.querySelector(".contador-progresso");
const vez = document.querySelector(".vez");
const anterior = document.querySelector(".anterior");
const proxima = document.querySelector(".proxima");
const ouvir = document.querySelector(".ouvir");
const aviso = document.querySelector(".aviso");
const api = location.port === "5500" && ["localhost", "127.0.0.1"].includes(location.hostname)
  ? "http://127.0.0.1:3210/api" : "/api";
const errosIA = {
  configuracao: "A Maritaca precisa de uma chave válida. Peça ajuda a um adulto ou continue escrevendo.",
  limite: "A Maritaca atingiu o limite de uso. Tente mais tarde ou continue escrevendo.",
  dados_pessoais: "Esse trecho pode conter dados pessoais e não foi enviado à IA. Retire essas informações e tente novamente.",
  pedido_invalido: "Não consegui continuar esta etapa. Comece uma nova história ou peça ajuda a um adulto.",
  formato: "A aventura não conseguiu organizar a continuação. Tente novamente.",
  indisponivel: "Não foi possível obter resposta da IA. Sua contribuição está guardada; verifique a conexão e se o servidor está ligado, depois tente novamente.",
  tempo_esgotado: "A IA demorou para responder. Sua contribuição está guardada; tente novamente em instantes.",
};
let pedido = null;
let pagina = 0;
let livro = { paginas: [], rascunho: "", finalizado: false };

async function identificarProvedor() {
  if (location.protocol === "file:") return;
  try {
    const resposta = await fetch(api + "/provedor");
    if ((await resposta.json()).provedor === "local") {
      document.querySelector("#nota-ia").textContent = "A IA deste computador ajuda a contar a história. Não escreva dados pessoais.";
    }
  } catch {
    // A escrita manual continua disponível mesmo sem servidor.
  }
}

identificarProvedor();
const catalogo = "index.html?modo=" + modo + "&historia=" + historia.id + "#historias";
document.title = historia.titulo + " | TiConto";
titulo.textContent = historia.titulo;
document.querySelector(".inicio-historia").textContent = historia.inicio;
document.querySelector(".voltar").href = catalogo;
document.querySelector(".outra-historia").href = catalogo;
document.querySelector(".capa").src = historia.capa;
document.querySelector(".modo").textContent = modos[modo];
progresso.max = maxInteracoes;
if (historia.inspiracao) {
  const credito = document.createElement("p");
  credito.className = "inspiracao";
  credito.textContent = historia.inspiracao;
  document.querySelector(".ilustracao").append(credito);
}

// Cada aventura e modalidade mantém um livro independente nesta aba.
const chave = "ticonto:" + historia.id + ":" + modo;
try {
  const salvo = JSON.parse(sessionStorage.getItem(chave));
  if (Array.isArray(salvo?.paginas)) {
    livro = {
      paginas: salvo.paginas.map(item => typeof item === "string" ? { autor: item } : item),
      rascunho: typeof salvo.rascunho === "string" ? salvo.rascunho : "",
      finalizado: Boolean(salvo.finalizado),
    };
  }
} catch {
  aviso.textContent = "O navegador não conseguiu recuperar o rascunho.";
}
pagina = livro.paginas.length;
mensagem.value = livro.rascunho;

function salvar() {
  livro.rascunho = mensagem.value;
  try {
    sessionStorage.setItem(chave, JSON.stringify(livro));
  } catch {
    aviso.textContent = "O texto só ficará disponível até você sair da página.";
  }
}

function criarTrecho(turno, classe) {
  if (!turno) return;
  const paragrafo = document.createElement("p");
  paragrafo.textContent = turno;
  if (classe) paragrafo.className = classe;
  continuacoes.append(paragrafo);
}

function mostrarPagina(moverFoco = true) {
  pararLeitura();
  const ultima = pagina === livro.paginas.length;
  const turnoAtual = livro.paginas.at(-1);
  const aguardandoIA = ultima && Boolean(turnoAtual?.pendente);
  document.querySelector(".livro").classList.toggle("finalizado", livro.finalizado);
  document.querySelector(".numero").textContent = livro.finalizado
    ? "História completa"
    : "Página " + Math.min(pagina + 1, maxInteracoes) + " de " + maxInteracoes;
  anterior.disabled = pagina === 0 || livro.finalizado;
  proxima.disabled = ultima || livro.finalizado;

  continuacoes.replaceChildren();
  for (const item of livro.paginas.slice(0, pagina)) {
    criarTrecho(item.autor);
    criarTrecho(item.ia, "narrador");
  }
  continuacoes.scrollTop = livro.finalizado ? 0 : continuacoes.scrollHeight;

  const podeResponder = ultima && !livro.finalizado && !aguardandoIA
    && livro.paginas.length < maxInteracoes;
  escrita.hidden = !ultima || livro.finalizado;
  escrita.classList.toggle("processando", Boolean(pedido));
  escrita.querySelector('label[for="mensagem"]').hidden = !podeResponder;
  mensagem.hidden = !podeResponder;
  document.querySelector("#nota-ia").hidden = !podeResponder;
  document.querySelector(".acoes-enviar").hidden = !podeResponder;
  mensagem.readOnly = Boolean(pedido);
  mensagem.disabled = !podeResponder;
  botaoEnviar.disabled = Boolean(pedido);
  tentarIA.hidden = !aguardandoIA || Boolean(pedido);
  progresso.value = Math.min(livro.paginas.length, maxInteracoes);
  contadorProgresso.textContent = `${progresso.value} de ${maxInteracoes}`;
  perguntaIA.hidden = !podeResponder;
  perguntaIA.textContent = podeResponder
    ? turnoAtual?.perguntaProxima || perguntaInicial
    : "";
  vez.hidden = !podeResponder;
  if (modo === "dupla") vez.textContent = "Vez da pessoa " + (livro.paginas.length % 2 + 1);
  if (modo === "grupo") vez.textContent = "Vez da pessoa " + (livro.paginas.length + 1);

  estadoIA.textContent = pedido
    ? "Sua aventura está ganhando vida..."
    : aguardandoIA
      ? errosIA[turnoAtual.erro] || "Sua parte está guardada. Tente novamente para continuar a aventura."
      : "";
  document.querySelector(".fim").hidden = !ultima || !livro.finalizado;

  if (moverFoco) {
    titulo.focus({ preventScroll: true });
    if (livro.finalizado) window.scrollTo(0, 0);
    else if (ultima && pagina) continuacoes.scrollIntoView({ block: "nearest" });
    else document.querySelector(".folha").scrollIntoView({ block: "start" });
  }
}

mensagem.addEventListener("input", () => {
  mensagem.setCustomValidity("");
  salvar();
});

// O servidor recebe o histórico completo das contribuições e continuações anteriores.
async function continuarComIA() {
  const turno = livro.paginas.at(-1);
  if (pedido || !turno?.pendente || livro.finalizado) return;
  const controle = new AbortController();
  pedido = controle;
  const limite = setTimeout(() => controle.abort(), 60000);
  mostrarPagina(false);
  try {
    delete turno.erro;
    const historico = livro.paginas.slice(0, -1).map(item => ({
      resposta: item.autor,
      continuacao: item.ia,
    }));
    const resposta = await fetch(api + "/continuar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        historia: historia.id,
        modo,
        etapa: livro.paginas.length,
        maxInteracoes,
        historico,
        perguntaAnterior: turno.perguntaAnterior,
        respostaAtual: turno.autor,
      }),
      signal: controle.signal,
    });
    const dados = await resposta.json();
    if (!resposta.ok || typeof dados.continuacao !== "string") {
      turno.erro = dados.erro || "indisponivel";
      throw new Error("Falha ao gerar a continuação.");
    }
    if (pedido !== controle) return;
    turno.ia = dados.continuacao;
    turno.perguntaProxima = dados.pergunta;
    turno.pendente = false;
    livro.finalizado = dados.finalizada;
    salvar();
  } catch {
    if (pedido !== controle) return;
    turno.pendente = true;
    turno.erro = turno.erro || (controle.signal.aborted ? "tempo_esgotado" : "indisponivel");
    salvar();
  } finally {
    clearTimeout(limite);
    if (pedido === controle) {
      pedido = null;
      pagina = livro.paginas.length;
      mostrarPagina(false);
      continuacoes.scrollIntoView({ block: "nearest" });
    }
  }
}

function enviar(evento) {
  evento.preventDefault();
  if (pedido || livro.finalizado || livro.paginas.length >= maxInteracoes) return;
  const respostaAtual = mensagem.value.trim();
  if (!respostaAtual) {
    mensagem.setCustomValidity("Escreva sua ideia antes de continuar a história.");
    mensagem.reportValidity();
    return;
  }

  livro.paginas.push({
    autor: respostaAtual,
    perguntaAnterior: livro.paginas.at(-1)?.perguntaProxima || perguntaInicial,
    pendente: true,
  });
  mensagem.value = "";
  pagina = livro.paginas.length;
  salvar();
  mostrarPagina();
  continuarComIA();
}

escrita.addEventListener("submit", enviar);
tentarIA.addEventListener("click", continuarComIA);
document.querySelector(".recomecar").addEventListener("click", () => {
  livro = { paginas: [], rascunho: "", finalizado: false };
  pagina = 0;
  mensagem.value = "";
  mensagem.setCustomValidity("");
  salvar();
  mostrarPagina();
});
anterior.addEventListener("click", () => {
  pagina--;
  mostrarPagina();
});
proxima.addEventListener("click", () => {
  pagina++;
  mostrarPagina();
});
window.addEventListener("pagehide", () => pedido?.abort());

// A narração usa a voz em português disponível no navegador.
let narracao;
function pararLeitura() {
  if (!narracao) return;
  narracao = null;
  speechSynthesis.cancel();
  ouvir.querySelector("span").textContent = "Ouvir";
}

if ("speechSynthesis" in window && "SpeechSynthesisUtterance" in window) {
  ouvir.hidden = false;
  ouvir.addEventListener("click", () => {
    if (narracao) return pararLeitura();
    const fala = new SpeechSynthesisUtterance([titulo, texto].map(el => el.innerText).join(". "));
    fala.lang = "pt-BR";
    fala.rate = 0.9;
    fala.onend = () => {
      if (narracao === fala) pararLeitura();
    };
    fala.onerror = () => {
      if (narracao !== fala) return;
      pararLeitura();
      aviso.textContent = "Não foi possível ler em voz alta neste dispositivo.";
    };
    narracao = fala;
    ouvir.querySelector("span").textContent = "Parar";
    speechSynthesis.speak(fala);
  });
  window.addEventListener("pagehide", pararLeitura);
}

mostrarPagina(false);
if (livro.paginas.at(-1)?.pendente) continuarComIA();

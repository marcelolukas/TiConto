export const etapasNarrativas = [
  "apresentação",
  "desenvolvimento",
  "descoberta ou desafio",
  "resolução",
  "conclusão",
];

const modosValidos = new Set(["sozinho", "dupla", "grupo"]);
const email = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/iu;
const numeroLongo = /\b(?:\d[ .()-]*){8,}\b/u;

export function contemDadosPessoais(texto) {
  return email.test(texto) || numeroLongo.test(texto);
}

export function validarPedidoNarrativo(dados, historia) {
  if (!dados || typeof dados !== "object" || Array.isArray(dados)) return null;
  const maxInteracoes = historia.maxInteracoes || 5;
  if (!Number.isInteger(maxInteracoes) || maxInteracoes < 1 || maxInteracoes > 10) return null;
  if (!modosValidos.has(dados.modo)) return null;
  if (!Number.isInteger(dados.etapa) || dados.etapa < 1 || dados.etapa > maxInteracoes) return null;
  if (!Array.isArray(dados.historico) || dados.historico.length !== dados.etapa - 1
      || dados.historico.length > maxInteracoes - 1) return null;
  if (typeof dados.perguntaAnterior !== "string" || dados.perguntaAnterior.length > 300) return null;
  if (typeof dados.respostaAtual !== "string" || !dados.respostaAtual.trim()
      || dados.respostaAtual.length > 1200) return null;

  const historico = [];
  for (const turno of dados.historico) {
    if (!turno || typeof turno !== "object"
        || typeof turno.resposta !== "string" || !turno.resposta.trim() || turno.resposta.length > 1200
        || typeof turno.continuacao !== "string" || !turno.continuacao.trim() || turno.continuacao.length > 900) {
      return null;
    }
    historico.push({
      resposta: turno.resposta.trim(),
      continuacao: turno.continuacao.trim(),
    });
  }

  const textos = [
    dados.perguntaAnterior,
    dados.respostaAtual,
    ...historico.flatMap(turno => [turno.resposta, turno.continuacao]),
  ];
  if (textos.some(contemDadosPessoais)) return { erro: "dados_pessoais" };

  const indiceEtapa = Math.min(
    etapasNarrativas.length - 1,
    Math.floor((dados.etapa - 1) * etapasNarrativas.length / maxInteracoes),
  );
  return {
    etapa: dados.etapa,
    maxInteracoes,
    etapaNarrativa: etapasNarrativas[indiceEtapa],
    modo: dados.modo,
    historico,
    perguntaAnterior: dados.perguntaAnterior.trim(),
    respostaAtual: dados.respostaAtual.trim(),
    contexto: {
      titulo: historia.titulo,
      tematicaCultural: historia.tematicaCultural || "Aventura imaginária; não apresente elementos culturais inventados como fatos.",
      objetivoPedagogico: historia.objetivoPedagogico || "Estimular a imaginação, a escuta e a colaboração.",
      personagens: historia.personagens || [],
      contextoInicial: historia.inicio,
      historicoTrechos: historico,
      perguntaAnterior: dados.perguntaAnterior.trim(),
      respostaAtual: dados.respostaAtual.trim(),
      etapa: etapasNarrativas[indiceEtapa],
      numeroInteracao: dados.etapa,
      quantidadeMaximaInteracoes: maxInteracoes,
      modalidade: dados.modo,
    },
  };
}

export function validarRespostaNarrativa(conteudo, etapa, maxInteracoes) {
  let resposta;
  try {
    if (typeof conteudo !== "string") return null;
    const texto = conteudo.trim()
      .replace(/^```(?:json)?\s*/iu, "")
      .replace(/\s*```$/u, "");
    try {
      resposta = JSON.parse(texto);
    } catch {
      const inicio = texto.indexOf("{");
      const fim = texto.lastIndexOf("}");
      if (inicio < 0 || fim <= inicio) return null;
      resposta = JSON.parse(texto.slice(inicio, fim + 1));
    }
  } catch {
    return null;
  }
  if (!resposta || typeof resposta !== "object" || Array.isArray(resposta)
      || Object.keys(resposta).some(chave => !["continuacao", "pergunta", "finalizada"].includes(chave))
      || typeof resposta.continuacao !== "string"
      || !resposta.continuacao.trim()
      || resposta.continuacao.trim().length > 900
      || resposta.continuacao.includes("?")
      || typeof resposta.finalizada !== "boolean") return null;

  const finalDaHistoria = etapa === maxInteracoes;
  if (resposta.finalizada !== finalDaHistoria) return null;
  if (finalDaHistoria) {
    if (resposta.pergunta !== null) return null;
  } else if (typeof resposta.pergunta !== "string"
      || !resposta.pergunta.trim()
      || resposta.pergunta.trim().length > 300
      || (resposta.pergunta.match(/\?/gu) || []).length !== 1) {
    return null;
  }
  if (contemDadosPessoais(resposta.continuacao)
      || (typeof resposta.pergunta === "string" && contemDadosPessoais(resposta.pergunta))) return null;

  return {
    continuacao: resposta.continuacao.trim(),
    pergunta: finalDaHistoria ? null : resposta.pergunta.trim(),
    finalizada: finalDaHistoria,
  };
}

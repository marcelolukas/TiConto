import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import historias from "./js/catalogo.js";
import { continuarMaritaca, instrucoesNarrativa } from "./maritaca.mjs";
import { validarPedidoNarrativo, validarRespostaNarrativa } from "./narrativa.mjs";

const porta = 3210;
const endereco = "http://127.0.0.1:" + porta;
const provedor = process.argv.includes("--local")
  ? "local"
  : process.env.TICONTO_AI_PROVIDER?.trim() || "maritaca";
if (!["maritaca", "local"].includes(provedor)) {
  throw new Error("TICONTO_AI_PROVIDER deve ser 'maritaca' ou 'local'.");
}
const local = provedor === "local";
let contexto, LlamaChatSession;
if (local) {
  const { prepararModelo } = await import("./modelo.mjs");
  const llamaCpp = await import("node-llama-cpp");
  LlamaChatSession = llamaCpp.LlamaChatSession;
  const llama = await llamaCpp.getLlama({ gpu: false, build: "never" });
  const modelo = await llama.loadModel({ modelPath: await prepararModelo() });
  contexto = await modelo.createContext({ contextSize: 4096, threads: 5 });
} else if (!process.env.MARITACA_API_KEY?.trim()) {
  console.warn("Defina MARITACA_API_KEY e reinicie o servidor para gerar continuações.");
}
let ocupado = false;

async function continuarLocal(contextoNarrativo, etapa, maxInteracoes, signal) {
  const sessao = new LlamaChatSession({
    contextSequence: contexto.getSequence(),
    systemPrompt: instrucoesNarrativa,
  });
  try {
    const resposta = await sessao.prompt(JSON.stringify(contextoNarrativo), {
      maxTokens: 350,
      temperature: 0.55,
      topP: 0.9,
      signal,
      customStopTriggers: ["\n\n"],
      repeatPenalty: { lastTokens: 256, penalty: 1.12 },
    });
    return validarRespostaNarrativa(resposta.trim(), etapa, maxInteracoes) || { erro: "formato" };
  } finally {
    sessao.dispose({ disposeSequence: true });
  }
}

async function gerar(req, res) {
  if (ocupado) return res.writeHead(429).end();
  if (req.headers["content-type"] !== "application/json") return res.writeHead(415).end();
  let corpo = "";
  req.setEncoding("utf8");
  for await (const parte of req) {
    corpo += parte;
    if (Buffer.byteLength(corpo, "utf8") > 20000) return res.writeHead(413).end();
  }
  const dados = JSON.parse(corpo);
  const historia = historias.find(item => item.id === dados?.historia);
  if (!historia) return res.writeHead(400).end();
  const pedido = validarPedidoNarrativo(dados, historia);
  if (!pedido) return responder(res, 400, { erro: "pedido_invalido" });
  if (pedido.erro) return responder(res, 422, { erro: pedido.erro });
  if (ocupado) return res.writeHead(429).end();
  ocupado = true;
  const controle = new AbortController();
  res.on("close", () => controle.abort());
  try {
    const signal = controle.signal;
    const resultado = local
      ? await continuarLocal(pedido.contexto, pedido.etapa, pedido.maxInteracoes, signal)
      : await continuarMaritaca({
        contexto: pedido.contexto,
        etapa: pedido.etapa,
        maxInteracoes: pedido.maxInteracoes,
        signal,
      });
    if (!resultado.continuacao || /https?:|www\.|<[^>]+>/iu.test(resultado.continuacao)) {
      return responder(res, 502, { erro: resultado.erro || "indisponivel" });
    }
    responder(res, 200, resultado);
  } catch (erro) {
    console.error("Falha na geração da continuação:", erro.name || "Erro");
    if (!res.destroyed) responder(res, 503, { erro: "indisponivel" });
  } finally {
    ocupado = false;
  }
}

function responder(res, status, dados) {
  res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
  res.end(JSON.stringify(dados));
}

// Serve somente os arquivos públicos do TiConto e aceita o Live Server local.
const tipos = { html: "text/html", css: "text/css", js: "text/javascript", mjs: "text/javascript", png: "image/png", jpg: "image/jpeg", mp4: "video/mp4" };
createServer(async (req, res) => {
  if (!["127.0.0.1:3210", "localhost:3210"].includes(req.headers.host)) return res.writeHead(403).end();
  const origem = req.headers.origin;
  if (origem) {
    if (!/^http:\/\/(localhost|127\.0\.0\.1):(5500|3210)$/.test(origem)) return res.writeHead(403).end();
    res.setHeader("Access-Control-Allow-Origin", origem);
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  }
  try {
    const caminho = new URL(req.url, endereco).pathname;
    if (caminho === "/api/provedor") return responder(res, 200, { provedor });
    if (caminho === "/api/continuar") {
      if (req.method === "OPTIONS") return res.writeHead(204).end();
      if (req.method !== "POST") return res.writeHead(405).end();
      return await gerar(req, res);
    }
    const nome = caminho === "/" ? "index.html" : caminho.slice(1);
    if (!/^(index\.html|historia\.html|como-funciona\.html|sobre\.html|para-professores\.html|para-familias\.html|contato\.html|style\.css|(?:js|css|assets)\/[\w/-]+\.(?:js|css|png|jpg|mp4))$/.test(nome)) {
      return res.writeHead(404).end();
    }
    const conteudo = await readFile(new URL(nome, import.meta.url));
    res.writeHead(200, { "Content-Type": tipos[nome.split(".").pop()] });
    res.end(conteudo);
  } catch (erro) {
    res.writeHead(erro.code === "ENOENT" ? 404 : erro instanceof SyntaxError ? 400 : 500).end();
  }
}).listen(porta, "127.0.0.1", () => console.log("TiConto com IA (" + provedor + ") em " + endereco));

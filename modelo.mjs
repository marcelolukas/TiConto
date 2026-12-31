import { homedir } from "node:os";
import { join } from "node:path";
import { mkdir, rename, stat } from "node:fs/promises";
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { createHash } from "node:crypto";

// O modelo fica fora do site e só precisa ser baixado na primeira execução.
const pasta = join(homedir(), ".cache", "ticonto");
const arquivo = join(pasta, "qwen.gguf");
const url = "https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF/resolve/91cad51170dc346986eccefdc2dd33a9da36ead9/qwen2.5-1.5b-instruct-q4_k_m.gguf";
const tamanho = 1117320736;
const esperado = "6a1a2eb6d15622bf3c96857206351ba97e1af16c30d7a74ee38970e434e9407e";

export async function prepararModelo() {
  if ((await stat(arquivo).catch(() => null))?.size === tamanho) return arquivo;
  console.log("Baixando o modelo de linguagem do TiConto (1,1 GB)...");
  await mkdir(pasta, { recursive: true });
  const temporario = arquivo + ".download";
  const resposta = await fetch(url);
  if (!resposta.ok) throw new Error("Falha no download do modelo: " + resposta.status);
  const hash = createHash("sha256");
  await pipeline(resposta.body, async function* (fluxo) {
    for await (const dados of fluxo) {
      hash.update(dados);
      yield dados;
    }
  }, createWriteStream(temporario));
  if (hash.digest("hex") !== esperado) throw new Error("Download do modelo incompleto.");
  await rename(temporario, arquivo);
  return arquivo;
}

# TiConto

O **TiConto** é um projeto do NEABI da UTFPR, Campus Cornélio Procópio. Crianças de 6 a 9 anos criam histórias a partir de seis aventuras ilustradas inspiradas nas culturas afro-brasileiras e indígenas.

Cada participante escreve uma ideia com suas próprias palavras. A IA incorpora essa ideia à narrativa e faz uma pergunta aberta para o próximo turno. Na quinta contribuição, a IA escreve o desfecho e o livro exibe a história completa.

## Executar no computador

Use **Node.js 22 ou superior** e npm. Os comandos abaixo são para PowerShell, na pasta que contém `package.json`. Em outros terminais, use `npm` no lugar de `npm.cmd` e copie [.env.example](.env.example) para `.env` se o arquivo ainda não existir.

```powershell
node --version
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

Os dois comandos de inicialização precisam do arquivo `.env`. Escolha um dos provedores abaixo e execute apenas um servidor por vez.

### Maritaca AI (padrão)

1. Obtenha uma chave na [plataforma da Maritaca](https://chat.maritaca.ai/).
2. No arquivo `.env`, preencha `MARITACA_API_KEY` com a chave completa. Guarde a chave apenas no servidor. O Git ignora esse arquivo.
3. Execute o comando a seguir. O modo Maritaca usa o `fetch` do Node.js e dispensa a instalação do modelo local.

```powershell
npm.cmd start
```

Abra [o TiConto](http://127.0.0.1:3210/) e confira o [provedor ativo](http://127.0.0.1:3210/api/provedor). A geração pela [API de chat da Maritaca](https://docs.maritaca.ai/api/pt/completion) pode consumir créditos da conta. Para parar o servidor, use `Ctrl+C`. Reinicie depois de editar o arquivo `.env`.

### Modelo local (opcional)

Para gerar as continuações na CPU do computador, sem chave da Maritaca, instale as dependências uma vez e inicie o modo local.

```powershell
npm.cmd ci --ignore-scripts
npm.cmd run local
```

Na primeira execução, o servidor baixa o [Qwen2.5 1.5B Instruct Q4_K_M](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF) de aproximadamente 1,1 GB, verifica o arquivo e o guarda em `~/.cache/ticonto/qwen.gguf`. Aguarde o endereço aparecer no terminal e abra [o TiConto](http://127.0.0.1:3210/). Nas próximas execuções, basta usar `npm.cmd run local`.

### Configuração

| Variável | Padrão | Uso |
| --- | --- | --- |
| `MARITACA_API_KEY` | Sem valor | Credencial necessária para gerar com a Maritaca. |
| `TICONTO_AI_PROVIDER` | `maritaca` | Aceita `maritaca` ou `local`. O comando `npm.cmd run local` força a execução local. |
| `MARITACA_MODEL` | `sabia-4` | Identificador do modelo de chat. |
| `MARITACA_API_URL` | `https://chat.maritaca.ai/api/chat/completions` | Endereço que recebe a chave e o contexto. Use apenas um serviço de confiança. |

**Usando o Live Server** — Mantenha o servidor Node.js na porta 3210. A interface em `localhost:5500` ou `127.0.0.1:5500` encaminha os pedidos de IA para ele. Abrir o HTML diretamente pelo sistema de arquivos não inicia a API.

## Criar uma história

1. Clique em **Criar uma história!** e escolha **Sozinho**, **Em dupla** ou **Em grupo**. Duplas e grupos compartilham o mesmo dispositivo. A dupla alterna entre duas pessoas e o grupo segue a numeração dos turnos.
2. Escolha uma capa e clique em **Começar a história!**. Se escolher a capa primeiro, a página pedirá o modo e abrirá a apresentação em seguida.
3. Leia o início ou use **Ouvir**, quando o navegador oferecer síntese de voz. Responda à pergunta em até 1.200 caracteres e clique em **Continuar história**.
4. Acompanhe a contribuição em roxo e a continuação da IA abaixo dela. As setas permitem reler trechos anteriores. Volte à última página para escrever.
5. Após a quinta resposta, leia o texto completo. **Começar de novo** limpa aquela aventura no modo atual. **Outra história** volta ao catálogo.

A aba guarda o rascunho, as contribuições e o desfecho em `sessionStorage`, separados por história e modo. Recarregar a página mantém a história, inclusive depois do final. Fechar a aba pode apagar o conteúdo. O link identifica a aventura e o modo, sem incluir o que os participantes escreveram.

### Aventuras disponíveis

Com o servidor ligado, abra uma aventura diretamente pelos links abaixo. Para mudar o modo, use `modo=sozinho`, `modo=dupla` ou `modo=grupo` na URL.

| História | Identificador |
| --- | --- |
| [As receitas de Vó Benedita](http://127.0.0.1:3210/historia.html?modo=dupla&historia=receitas) | `receitas` |
| [O segredo do boto](http://127.0.0.1:3210/historia.html?modo=sozinho&historia=boto) | `boto` |
| [Uma estrela no bolso](http://127.0.0.1:3210/historia.html?modo=sozinho&historia=estrela) | `estrela` |
| [A carta da arara](http://127.0.0.1:3210/historia.html?modo=sozinho&historia=arara) | `arara` |
| [O chamado do tambor](http://127.0.0.1:3210/historia.html?modo=grupo&historia=tambor) | `tambor` |
| [O mapa das tranças](http://127.0.0.1:3210/historia.html?modo=sozinho&historia=trancas) | `trancas` |

*O mapa das tranças* é uma história original inspirada em *Betina*, de Nilma Lino Gomes, com ilustrações de Denise Nascimento, publicada pela Mazza Edições. A capa do TiConto foi criada para esta aventura.

## Privacidade e uso com crianças

- No modo **Maritaca**, o servidor envia ao provedor o contexto da aventura, o modo, a etapa, o histórico de contribuições e continuações, a pergunta anterior e a resposta atual.
- No modo **local**, o computador gera o texto. O primeiro download do modelo e o carregamento da fonte Schoolbell pelo Google Fonts usam a internet.
- Oriente as crianças a usar nomes fictícios e a evitar dados pessoais. O servidor verifica padrões de e-mail e sequências numéricas longas. Essa verificação é parcial. Acompanhe a atividade e revise o conteúdo gerado pela IA.
- O servidor atende apenas no computador local e processa uma geração por vez. O projeto ainda não oferece contas, compartilhamento entre dispositivos ou geração de ilustrações. A página **Login** ainda não está disponível.

## Solução de problemas

| Sintoma | O que verificar |
| --- | --- |
| Erro ao abrir `.env` | Crie o arquivo na mesma pasta de `package.json`, mesmo para o modo local. |
| Maritaca retorna HTTP 401 | Confirme se a chave está ativa e completa. Uma variável do Windows pode ter prioridade sobre o arquivo. Veja o comando abaixo. |
| Limite da Maritaca | Confira os créditos e os limites de uso da conta. |
| Geração interrompida | Verifique o servidor e use **Tentar novamente**. A contribuição pendente permanece na aba. |
| Porta 3210 em uso | Confira o provedor ativo antes de iniciar outro servidor. Encerre a execução anterior com `Ctrl+C` no terminal correspondente. |

Para usar a chave do arquivo quando o PowerShell herdou uma chave antiga, execute os comandos abaixo em um terminal novo. A remoção vale apenas para a sessão atual e preserva a configuração permanente do Windows.

```powershell
Remove-Item Env:MARITACA_API_KEY -ErrorAction SilentlyContinue
npm.cmd start
```

## Desenvolvimento

| Arquivo | Responsabilidade |
| --- | --- |
| [index.html](index.html), [style.css](style.css) e [css/](css/) | Página inicial, catálogo, rodapé e estilos responsivos. |
| [sobre.html](sobre.html) e [css/sobre.css](css/sobre.css) | Apresentação do projeto, do NEABI, do fluxo criativo e dos princípios de representatividade e educação antirracista. |
| [como-funciona.html](como-funciona.html), [para-familias.html](para-familias.html), [para-professores.html](para-professores.html) e [contato.html](contato.html) | Guias de uso para famílias e educadores, explicação do fluxo de criação e informações de contato. |
| [css/base.css](css/base.css) e [css/hero.css](css/hero.css) | Estilos globais, transições entre páginas e apresentação visual da página inicial. |
| [js/modos-criacao.js](js/modos-criacao.js) e [js/historias.js](js/historias.js) | Seleção, histórico de navegação e apresentação do livro. |
| [historia.html](historia.html), [css/leitura.css](css/leitura.css) e [js/leitura.js](js/leitura.js) | Livro, turnos, escrita, leitura em voz alta e armazenamento na aba. |
| [js/catalogo.js](js/catalogo.js) | Dados das aventuras compartilhados pelo navegador e pelo servidor. |
| [servidor.mjs](servidor.mjs) | Arquivos públicos, `GET /api/provedor` e `POST /api/continuar`. |
| [narrativa.mjs](narrativa.mjs) | Validação das etapas, construção do contexto e verificação da resposta. |
| [maritaca.mjs](maritaca.mjs) e [modelo.mjs](modelo.mjs) | Instruções narrativas, integração com a Maritaca e download do modelo local. |

### Adicionar uma aventura

Salve a capa em [assets/capas/](assets/capas/) e acrescente um objeto à lista de [js/catalogo.js](js/catalogo.js). Use um identificador único e estável para manter os links e os rascunhos associados à aventura.

```javascript
{
  id: "canoa",
  titulo: "A canoa viajante",
  capa: "assets/capas/canoa.png",
  resumo: "Uma canoa chegou sozinha à margem. Quem deixou pegadas na areia?",
  inicio: "Lia encontrou uma canoa sem remos. No fundo dela havia um bilhete molhado.",
  tematicaCultural: "Aventura imaginária junto ao rio.",
  objetivoPedagogico: "Estimular a imaginação, a escuta e a colaboração.",
  personagens: ["Lia"],
  perguntaInicial: "O que Lia conseguiu ler no bilhete?",
  maxInteracoes: 5
}
```

A apresentação usa `descricao` quando disponível ou `resumo` como alternativa. A primeira página mostra `inicio`. A pergunta inicial usa `perguntaInicial` ou, na ausência desse campo, `resumo`. O servidor aceita de 1 a 10 interações por história, com 5 por padrão. Reinicie o servidor depois de alterar o catálogo.

### Testes

```powershell
npm.cmd test
```

A [suíte de testes](tests/narrativa.test.mjs) usa o executor nativo do Node.js e simula as chamadas à Maritaca. Verifica a sequência das etapas, o contexto enviado ao modelo, a detecção de dados pessoais e a validação das respostas, inclusive o desfecho sem pergunta.

Para conferir a interface, abra uma aventura em dupla, envie uma ideia, recarregue a página e confirme a alternância de turnos. Complete as cinco contribuições, confira a história inteira e use **Começar de novo**. Repita em uma tela pequena e teste a navegação por teclado.

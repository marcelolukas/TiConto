# TiConto

O TiConto convida crianças de 6 a 9 anos a imaginar histórias inspiradas nas culturas afro-brasileiras e indígenas. Na página inicial, elas podem escolher com quem criar e selecionar uma de seis aventuras ilustradas.

A página registra a aventura e o modo na URL. Os participantes escrevem suas próprias continuações com a ajuda da Maritaca AI. A geração de ilustrações e o compartilhamento ainda não estão disponíveis. Os links **Sobre**, **Contato** e **Login** apontam para páginas que ainda não fazem parte do projeto.

## Como executar

Use Node.js 22 ou superior. Na raiz do projeto, copie `.env.example` para `.env` e preencha sua chave da API da Maritaca:

```env
MARITACA_API_KEY=sua_chave_aqui
```

Obtenha a chave na sua conta da Maritaca AI. Não a compartilhe nem a coloque em arquivos HTML ou JavaScript do navegador. O arquivo `.env` é ignorado pelo Git.

O arquivo `.env.example` é apenas um modelo e deixa `MARITACA_API_KEY` vazio de propósito. O servidor carrega a chave de `.env`. No Windows, uma variável `MARITACA_API_KEY` já definida no ambiente do processo tem prioridade sobre o valor do arquivo. Se houver uma chave antiga no PowerShell atual, remova-a apenas dessa sessão antes de iniciar:

`Remove-Item Env:MARITACA_API_KEY -ErrorAction SilentlyContinue`

Depois de editar `.env`, reinicie o servidor para carregar a alteração. Se a interface disser que a chave é inválida e o terminal registrar HTTP 401, a Maritaca rejeitou a credencial enviada: confirme que copiou a chave completa e ativa, não o nome ou uma versão mascarada. Nunca cole chaves em issues, capturas de tela ou no repositório.

Instale as dependências uma vez e inicie o servidor:

```powershell
npm.cmd ci --ignore-scripts
npm.cmd start
```

Abra [o TiConto com IA](http://127.0.0.1:3210/). Para encerrar o servidor, pressione `Ctrl+C`. Nas próximas execuções basta usar `npm.cmd start`. Se preferir o Live Server na porta 5500, mantenha o servidor em execução na porta 3210.

O comando `npm.cmd start` usa a Maritaca AI (modelo `sabia-4`). A chave é lida somente pelo servidor. Para usar o modelo local em vez da API, execute `npm.cmd run local`; na primeira execução, [modelo.mjs](modelo.mjs) baixa o [Qwen2.5 1.5B Instruct Q4_K_M](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF) de aproximadamente 1,1 GB e verifica o arquivo antes de guardá-lo em `~/.cache/ticonto`. A geração local usa a CPU por meio de [node-llama-cpp](https://node-llama-cpp.withcat.ai/guide/). A fonte Schoolbell vem do Google Fonts.

O provedor pode ser escolhido com `TICONTO_AI_PROVIDER=maritaca` ou `TICONTO_AI_PROVIDER=local`; o modelo e o endpoint da Maritaca podem ser definidos por `MARITACA_MODEL` e `MARITACA_API_URL`. Esses valores são opcionais e podem ser acrescentados ao `.env`.

Na leitura, a criança responde a uma pergunta aberta, e a IA incorpora a ideia ao próximo trecho e faz outra pergunta. A história avança por cinco contribuições; a última recebe um desfecho sem nova pergunta. Em dupla, os turnos alternam entre duas pessoas; em grupo, são numerados em sequência. O histórico e as configurações canônicas da aventura são reunidos no servidor a cada pedido. O formato JSON da resposta é validado antes de chegar ao navegador; respostas estruturadas em bloco Markdown também são aceitas.

O [servidor](servidor.mjs) aceita uma geração por vez em `POST /api/continuar`. As contribuições ficam no `sessionStorage` da aba para preservar o rascunho e não são gravadas pelo servidor. A IA pode cometer erros e gerar conteúdo inadequado, mesmo com instruções para o público infantil. Revise o uso com um adulto. Este servidor é para uso local.

## Percurso pela página

| Seção | Como funciona |
| --- | --- |
| Início (`#inicio`) | O vídeo apresenta os personagens. O botão **Criar uma história!** e o link **Como funciona** levam à escolha do modo. |
| Modo de criação (`#escolha-historia`) | **Sozinho**, **Em dupla** e **Em grupo** exibem mensagens próprias, com um trecho na cor do cartão. |
| Histórias (`#historias`) | Cada livro mostra capa, título e resumo. Ao escolher um livro e um modo, a criança vê a apresentação ampliada da história. |
| Leitura e escrita ([historia.html](historia.html)) | A pergunta aberta conduz a criação colaborativa. **Continuar história** envia a ideia ao servidor, que devolve um trecho e uma nova pergunta até o desfecho. Se a geração falhar, a contribuição fica preservada para tentar novamente. **Ouvir** usa a síntese de voz do navegador, quando disponível. |

Se a criança escolher o livro primeiro, a página guarda essa escolha em memória e leva o foco ao primeiro modo. Assim que a criança escolhe um modo, a apresentação do livro se abre sobre o catálogo.

Para fechar a apresentação, clique no **×**, pressione `Esc` ou clique fora do cartão. O foco volta ao livro escolhido.

Duplas e grupos compartilham o mesmo dispositivo. As setas permitem reler as páginas. A última página aceita novos trechos. **Finalizar história** inclui o último texto digitado, mostra a história inteira e limpa o rascunho da aventura e do modo atuais. **Começar de novo** ou recarregar após finalizar abre a história do zero.

O navegador guarda as páginas e o rascunho em `sessionStorage`, separados por aventura e modo. Recarregar a aba mantém o texto. Fechar a aba pode apagá-lo.

### Links e histórico

O parâmetro `modo` aceita `sozinho`, `dupla` ou `grupo`. Use um dos identificadores abaixo em `historia`.

| História | Identificador |
| --- | --- |
| As receitas de Vó Benedita | `receitas` |
| O segredo do boto | `boto` |
| Uma estrela no bolso | `estrela` |
| A carta da arara | `arara` |
| O chamado do tambor | `tambor` |
| O mapa das tranças | `trancas` |

[O mapa das tranças](historia.html?modo=sozinho&historia=trancas) é uma história original inspirada em *Betina*, de Nilma Lino Gomes, com ilustrações de Denise Nascimento, publicada pela Mazza Edições. A capa do TiConto foi criada para esta aventura.

Experimente [selecionar As receitas de Vó Benedita em dupla](http://127.0.0.1:5500/index.html?modo=dupla&historia=receitas#historias). Abrir o link, recarregar a página ou navegar pelo histórico restaura a seleção com a apresentação fechada. Para vê-la novamente, clique no livro. Escolher outro modo limpa a seleção do livro.

## Onde estudar e modificar o código

Os arquivos têm comentários em português. Comece pelo [HTML da página](index.html) para relacionar as seções aos seletores CSS e aos elementos que os scripts manipulam.

| Arquivos | O que procurar |
| --- | --- |
| [style.css](style.css) e [css/base.css](css/base.css) | Importações, paleta, tipografia, curva acima do catálogo e preferência por menos movimento. |
| [css/cabecalho.css](css/cabecalho.css) e [css/hero.css](css/hero.css) | Navegação, vídeo, posicionamento dos textos e adaptação a telas pequenas. |
| [css/modos-criacao.css](css/modos-criacao.css) e [js/modos-criacao.js](js/modos-criacao.js) | Ilustrações individuais dos cartões, seleção do modo e histórico de navegação. |
| [css/historias.css](css/historias.css) e [js/historias.js](js/historias.js) | Catálogo, apresentação ampliada, animação da capa e retorno do foco ao livro. |
| [css/leitura.css](css/leitura.css) e [js/leitura.js](js/leitura.js) | Livro aberto, navegação entre trechos e leitura em voz alta. |

### Como personalizar as mensagens

Edite o objeto `mensagens` em [js/modos-criacao.js](js/modos-criacao.js). Cada chave corresponde ao valor de `modo` no link do cartão. Envolva apenas o trecho que deve receber cor em `<span>`, como em `Só <span>você</span> vai decidir o que acontece depois!`. A regra `.modo-confirmacao[data-modo="sozinho"] span` define a cor desse trecho em [css/modos-criacao.css](css/modos-criacao.css).

O script usa `innerHTML` para renderizar o destaque. Mantenha as mensagens como textos fixos do projeto e evite inserir conteúdo recebido de usuários ou da URL.

### Imagens e vídeo

- O cabeçalho usa [logo-site.png](assets/logo-site.png). O vídeo [hero.mp4](assets/hero.mp4) toca em loop e sem som. A página oculta o vídeo quando o navegador indica preferência por movimento reduzido.
- Cada modo usa um PNG de [capas-quantas-pessoas](assets/capas-quantas-pessoas). Os arquivos são `uma-pessoa.png`, `duas-pessoa.png` e `quatro-pessoa.png`, respectivamente para **Sozinho**, **Em dupla** e **Em grupo**. Ajuste o tamanho de cada ilustração em [modos-criacao.css](css/modos-criacao.css).
- As capas ficam em [assets/capas](assets/capas). A apresentação e a leitura usam a mesma imagem do catálogo.

### Como adicionar uma aventura

Salve a ilustração em [assets/capas](assets/capas), de preferência na proporção vertical 3:4. Acrescente um objeto à lista `historias` em [js/catalogo.js](js/catalogo.js), separando os objetos por vírgulas.

```javascript
{
  id: "canoa",
  inicio: "Na beira do rio, Lia encontrou uma canoa sem remos. No fundo dela havia um bilhete molhado.",
  titulo: "A canoa viajante",
  capa: "assets/capas/canoa.png",
  resumo: "Uma canoa chegou sozinha à margem. Quem deixou pegadas lá dentro?",
  descricao: "Na areia, Lia encontra pegadas que começam dentro da canoa e seguem até uma árvore. De um galho vem um assobio.",
  tematicaCultural: "Aventura imaginária junto ao rio.",
  objetivoPedagogico: "Estimular a imaginação, a escuta e a colaboração.",
  personagens: ["Lia"],
  perguntaInicial: "O que Lia vai descobrir dentro da canoa?",
  maxInteracoes: 5
}
```

O campo `inicio` fornece o texto da primeira página. A apresentação usa a `descricao` quando preenchida. Se esse campo estiver vazio ou ausente, ela repete o `resumo`. Os campos narrativos configuram a mediação da IA; `maxInteracoes` define quantas contribuições encerram a aventura (de 1 a 10).

Use um `id` único e mantenha-o estável ao renomear a história para preservar os links salvos. O caminho da capa é relativo a `index.html`. A ordem dos objetos determina a ordem de exibição.

## Verificação manual

- Teste a página em computador e celular. A grade de livros passa de quatro para duas colunas em até `60rem` e para uma em até `34rem`. Os modos ficam em uma coluna em até `48rem`.
- Confira se **Criar uma história!** e **Como funciona** levam aos três cartões ilustrados.
- Use `Tab` e `Enter` para escolher um modo e um livro. Teste também a ordem inversa.
- Abra **As receitas de Vó Benedita** para conferir a descrição completa e **O segredo do boto** para conferir o uso do resumo.
- Teste as três formas de fechar a apresentação. Confira se o foco volta ao livro e se a página volta a rolar.
- Recarregue a página e use voltar e avançar. Compare a confirmação abaixo do catálogo com os parâmetros da URL.
- Ative a preferência por movimento reduzido e confira se a apresentação abre e fecha sem a animação da capa.

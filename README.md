# TiConto

O TiConto convida crianças de 6 a 9 anos a imaginar histórias inspiradas nas culturas afro-brasileiras e indígenas. Na página inicial, elas podem escolher com quem criar e selecionar uma de quatro aventuras ilustradas.

**Estado atual** — A página registra as escolhas na URL. O editor de histórias, a geração de ilustrações e o compartilhamento ainda não estão disponíveis. Os links **Sobre**, **Contato** e **Login** apontam para páginas que ainda não fazem parte do projeto.

## Como executar

O projeto usa HTML, CSS e JavaScript puro, sem instalação de pacotes ou compilação. A fonte Schoolbell vem do Google Fonts e precisa de internet para o primeiro carregamento.

Para testar a seleção de modos e histórias, use um servidor local. Abra o terminal na raiz do projeto e execute o comando abaixo com Python 3 instalado.

```powershell
python -m http.server 5500 --bind 127.0.0.1
```

Abra [a página inicial](http://127.0.0.1:5500/). Para encerrar o servidor, pressione `Ctrl+C`.

## Percurso pela página

| Seção | Como funciona |
| --- | --- |
| Início (`#inicio`) | O vídeo apresenta os personagens. O botão **Criar uma história!** e o link **Como funciona** levam à escolha do modo. |
| Modo de criação (`#escolha-historia`) | **Sozinho**, **Em dupla** e **Em grupo** exibem mensagens próprias, com um trecho na cor do cartão. |
| Histórias (`#historias`) | Cada livro mostra capa, título e resumo. Ao escolher um livro e um modo, a criança vê a apresentação ampliada da história. |

Se a criança escolher o livro primeiro, a página guarda essa escolha em memória e leva o foco ao primeiro modo. Assim que a criança escolhe um modo, a apresentação do livro se abre sobre o catálogo.

Para fechar a apresentação, clique no **×**, pressione `Esc` ou clique fora do cartão. O foco volta ao livro e a confirmação abaixo do catálogo mantém o título e o modo escolhido. Na navegação por teclado, o título sublinhado identifica o livro em foco.

### Links e histórico

O parâmetro `modo` aceita `sozinho`, `dupla` ou `grupo`. Use um dos identificadores abaixo em `historia`.

| História | Identificador |
| --- | --- |
| As receitas de Vó Benedita | `receitas` |
| O segredo do boto | `boto` |
| Uma estrela no bolso | `estrela` |
| A carta da arara | `arara` |

Experimente [selecionar As receitas de Vó Benedita em dupla](http://127.0.0.1:5500/index.html?modo=dupla&historia=receitas#historias). Abrir o link, recarregar a página ou navegar pelo histórico restaura a seleção com a apresentação fechada. Para vê-la novamente, clique no livro. Escolher outro modo limpa a seleção do livro.

## Onde estudar e modificar o código

Os arquivos têm comentários em português. Comece pelo [HTML da página](index.html) para relacionar as seções aos seletores CSS e aos elementos que os scripts manipulam.

| Arquivos | O que procurar |
| --- | --- |
| [style.css](style.css) e [css/base.css](css/base.css) | Importações, paleta, tipografia, curva acima do catálogo e preferência por menos movimento. |
| [css/cabecalho.css](css/cabecalho.css) e [css/hero.css](css/hero.css) | Navegação, vídeo, posicionamento dos textos e adaptação a telas pequenas. |
| [css/modos-criacao.css](css/modos-criacao.css) e [js/modos-criacao.js](js/modos-criacao.js) | Ilustrações individuais dos cartões, seleção do modo e histórico de navegação. |
| [css/historias.css](css/historias.css) e [js/historias.js](js/historias.js) | Catálogo, apresentação ampliada, animação da capa e retorno do foco ao livro. |

### Como personalizar as mensagens

Edite o objeto `mensagens` em [js/modos-criacao.js](js/modos-criacao.js). Cada chave corresponde ao valor de `modo` no link do cartão. Envolva apenas o trecho que deve receber cor em `<span>`, como em `Só <span>você</span> vai decidir o que acontece depois!`. A regra `.modo-confirmacao[data-modo="sozinho"] span` define a cor desse trecho em [css/modos-criacao.css](css/modos-criacao.css).

O script usa `innerHTML` para renderizar o destaque. Mantenha as mensagens como textos fixos do projeto e evite inserir conteúdo recebido de usuários ou da URL.

### Imagens e vídeo

- O cabeçalho usa [logo-site.png](assets/logo-site.png). O vídeo [hero.mp4](assets/hero.mp4) toca em loop e sem som. A página oculta o vídeo quando o navegador indica preferência por movimento reduzido.
- Cada modo usa um PNG de [capas-quantas-pessoas](assets/capas-quantas-pessoas). Os arquivos são `uma-pessoa.png`, `duas-pessoa.png` e `quatro-pessoa.png`, respectivamente para **Sozinho**, **Em dupla** e **Em grupo**. Ajuste o tamanho de cada ilustração em [modos-criacao.css](css/modos-criacao.css).
- As capas ficam em [assets/capas](assets/capas). A apresentação usa a mesma imagem do catálogo. A capa se expande com a View Transitions API quando o navegador oferece suporte e a preferência por movimento reduzido está desativada.

### Como adicionar uma aventura

Salve a ilustração em [assets/capas](assets/capas), de preferência na proporção vertical 3:4. Acrescente um objeto à lista `historias` em [js/historias.js](js/historias.js), separando os objetos por vírgulas.

```javascript
{
  id: "canoa",
  titulo: "A canoa viajante",
  capa: "assets/capas/canoa.png",
  resumo: "Uma canoa chegou sozinha à margem. Quem deixou pegadas lá dentro?",
  descricao: "Na areia, Lia encontra pegadas que começam dentro da canoa e seguem até uma árvore. De um galho vem um assobio."
}
```

O catálogo exibe o `resumo`. A apresentação usa a `descricao` quando preenchida. Se esse campo estiver vazio ou ausente, ela repete o `resumo`.

Use um `id` único e mantenha-o estável ao renomear a história para preservar os links salvos. O caminho da capa é relativo a `index.html`. A ordem dos objetos determina a ordem de exibição.

## Verificação manual

- Teste a página em computador e celular. A grade de livros passa de quatro para duas colunas em até `60rem` e para uma em até `34rem`. Os modos ficam em uma coluna em até `48rem`.
- Confira se **Criar uma história!** e **Como funciona** levam aos três cartões ilustrados.
- Use `Tab` e `Enter` para escolher um modo e um livro. Teste também a ordem inversa.
- Abra **As receitas de Vó Benedita** para conferir a descrição completa e **O segredo do boto** para conferir o uso do resumo.
- Teste as três formas de fechar a apresentação. Confira se o foco volta ao livro e se a página volta a rolar.
- Recarregue a página e use voltar e avançar. Compare a confirmação abaixo do catálogo com os parâmetros da URL.
- Ative a preferência por movimento reduzido e confira se a apresentação abre e fecha sem a animação da capa.

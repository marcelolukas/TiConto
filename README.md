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
| Modo de criação (`#escolha-historia`) | Os cartões oferecem **Sozinho**, **Em dupla** e **Em grupo**. |
| Histórias (`#historias`) | Cada livro reúne capa, título e resumo. A seleção destaca a capa e confirma a escolha. |

O parâmetro `modo` aceita `sozinho`, `dupla` ou `grupo`. O parâmetro `historia` recebe o identificador do livro. Por exemplo, [esta seleção no servidor local](http://127.0.0.1:5500/index.html?modo=dupla&historia=boto#historias) abre **O segredo do boto** em dupla.

Se a criança escolher o livro primeiro, a página guarda a história em memória e leva o foco às opções de criação. Depois da escolha do modo, o foco volta ao livro. Alterar o modo depois de uma seleção completa limpa a história anterior. Os botões de voltar e avançar do navegador recuperam as escolhas registradas na URL.

## Onde estudar e modificar o código

Os arquivos têm comentários em português. Comece pelo [HTML da página](index.html) para relacionar as seções aos seletores CSS e aos elementos que os scripts manipulam.

| Arquivos | O que procurar |
| --- | --- |
| [style.css](style.css) e [css/base.css](css/base.css) | Importações, paleta, tipografia, curva acima do catálogo e preferência por menos movimento. |
| [css/cabecalho.css](css/cabecalho.css) e [css/hero.css](css/hero.css) | Navegação, vídeo, posicionamento dos textos e adaptação a telas pequenas. |
| [css/modos-criacao.css](css/modos-criacao.css) e [js/modos-criacao.js](js/modos-criacao.js) | Ilustrações individuais dos cartões, seleção do modo e histórico de navegação. |
| [css/historias.css](css/historias.css) e [js/historias.js](js/historias.js) | Catálogo, cópia do modelo HTML de cada livro, destaque da capa e confirmação da escolha. |

### Imagens e vídeo

- O cabeçalho usa [logo-site.png](assets/logo-site.png). O vídeo [hero.mp4](assets/hero.mp4) toca em loop e sem som. A página oculta o vídeo quando o navegador indica preferência por movimento reduzido.
- Cada modo usa um PNG de [capas-quantas-pessoas](assets/capas-quantas-pessoas). Os arquivos são `uma-pessoa.png`, `duas-pessoa.png` e `quatro-pessoa.png`, respectivamente para **Sozinho**, **Em dupla** e **Em grupo**. Ajuste o tamanho de cada ilustração em [modos-criacao.css](css/modos-criacao.css).
- As quatro capas ficam em [assets/capas](assets/capas). O catálogo associa cada imagem ao título e ao resumo da história.

### Como adicionar uma aventura

Salve a ilustração em [assets/capas](assets/capas), de preferência na proporção vertical 3:4. Acrescente um objeto à lista `historias` em [js/historias.js](js/historias.js), separando os objetos por vírgulas.

```javascript
{
  id: "canoa",
  titulo: "A canoa viajante",
  capa: "assets/capas/canoa.png",
  resumo: "Uma canoa chegou sozinha à margem. Quem deixou pegadas lá dentro?"
}
```

Use um `id` único e mantenha-o estável ao renomear a história para preservar os links salvos. O caminho da capa é relativo a `index.html`. A ordem dos objetos determina a ordem de exibição.

## Verificação manual

- Teste a página em computador e celular. A grade de livros passa de quatro para duas colunas em até `60rem` e para uma em até `34rem`. Os modos ficam em uma coluna em até `48rem`.
- Confira se **Criar uma história!** e **Como funciona** levam aos três cartões ilustrados.
- Use `Tab` e `Enter` para escolher um modo e um livro. Teste também a ordem inversa.
- Recarregue a página após a seleção e use voltar e avançar para conferir a URL e os destaques dos cartões.

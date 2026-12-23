# TiConto

O TiConto convida crianças de 6 a 9 anos a imaginar histórias inspiradas nas culturas afro-brasileiras e indígenas. Na página inicial, elas podem abrir um caderno animado, escolher com quem criar e selecionar uma de quatro aventuras ilustradas.

**Estado atual** — A página registra as escolhas na URL. O editor de histórias, a geração de ilustrações e o compartilhamento ainda não estão disponíveis. Os links **Sobre**, **Contato** e **Login** apontam para páginas que ainda não fazem parte do projeto.

## Como executar

Abra [index.html](index.html) em um navegador moderno com JavaScript ativado. O projeto usa HTML, CSS e JavaScript puro, sem instalação de pacotes ou compilação. A fonte Schoolbell vem do Google Fonts e precisa de internet para o primeiro carregamento.

Se preferir usar um servidor local, execute este comando na raiz do projeto com Python 3 instalado.

```powershell
python -m http.server 5500 --bind 127.0.0.1
```

Abra [a página inicial](http://127.0.0.1:5500/). Para encerrar o servidor, pressione `Ctrl+C`.

## Percurso pela página

| Seção | Como funciona |
| --- | --- |
| Início (`#inicio`) | O vídeo apresenta os personagens. O botão **Criar uma história!** e o link **Como funciona** levam ao caderno. |
| Caderno (`#como-funciona`) | Ao rolar a página, o caderno se abre e revela as crianças e a arara. |
| Modo de criação (`#escolha-historia`) | Os cartões oferecem **Sozinho**, **Em dupla** e **Em grupo**. |
| Histórias (`#historias`) | Cada livro reúne capa, título e resumo. A seleção destaca a capa e confirma a escolha. |

O parâmetro `modo` aceita `sozinho`, `dupla` ou `grupo`. O parâmetro `historia` recebe o identificador do livro. Por exemplo, [esta seleção no servidor local](http://127.0.0.1:5500/index.html?modo=dupla&historia=boto#historias) abre **O segredo do boto** em dupla.

Se a criança escolher o livro primeiro, a página guarda a história em memória e leva o foco às opções de criação. Depois da escolha do modo, o foco volta ao livro. Alterar o modo depois de uma seleção completa limpa a história anterior. Os botões de voltar e avançar do navegador recuperam as escolhas registradas na URL.

## Onde estudar e modificar o código

Os arquivos têm comentários em português. Comece pelo [HTML da página](index.html) para relacionar as seções aos seletores CSS e aos elementos que os scripts manipulam.

| Arquivos | O que procurar |
| --- | --- |
| [style.css](style.css) e [css/base.css](css/base.css) | Importações, paleta, tipografia, curvas entre seções e preferência por menos movimento. |
| [css/cabecalho.css](css/cabecalho.css) e [css/hero.css](css/hero.css) | Navegação, vídeo, posicionamento dos textos e adaptação a telas pequenas. |
| [css/caderno.css](css/caderno.css) e [js/caderno.js](js/caderno.js) | Dimensões do Canvas, rolagem, desenho das páginas e movimento dos personagens. |
| [css/modos-criacao.css](css/modos-criacao.css) e [js/modos-criacao.js](js/modos-criacao.js) | Recorte das três ilustrações, seleção do modo e histórico de navegação. |
| [css/historias.css](css/historias.css) e [js/historias.js](js/historias.js) | Catálogo, cópia do modelo HTML de cada livro, destaque da capa e confirmação da escolha. |

### Como funciona a animação

1. `verificarPosicao()` inicia a animação depois que a página sai do topo e pelo menos 80% da altura do Canvas fica visível. Ao voltar ao topo ou tirar o Canvas inteiro da tela, a cena reinicia.
2. `animar()` calcula o tempo em segundos e solicita o próximo quadro com `requestAnimationFrame`. A velocidade da rolagem não determina a velocidade da abertura.
3. `desenharCena()` desenha a sombra, a luz, os personagens e o caderno nessa ordem. `criarProjecao()` converte a inclinação e a curvatura de cada folha em coordenadas na tela.
4. `redimensionar()` ajusta a resolução interna à área definida pelo CSS e à densidade da tela. O desenho usa uma grade de 840 × 528 unidades.

| Ajuste | Variáveis |
| --- | --- |
| Ritmo geral em JavaScript | `velocidade` vale `1`. Com `0.5`, a cena leva o dobro do tempo. |
| Abertura e personagens em JavaScript | `inicioAbertura` e `inicioPersonagens` definem os instantes de entrada em segundos. `velocidadeAbertura` altera só o ritmo do livro após o início da abertura. |
| Tamanho e posição no CSS | `--largura-maxima` limita a largura. `--deslocamento-x` e `--deslocamento-y` movem o desenho. `--elevacao` desloca o conjunto com a frase. |

A [demonstração independente](ticonto-animacao.html) reúne HTML, CSS, JavaScript e imagem incorporada em um único arquivo. Ela usa um limite de 30% da seção visível. Para alterar a página inicial, edite os arquivos separados indicados na tabela. A imagem da página fica em [assets/criancas-e-arara.webp](assets/criancas-e-arara.webp).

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
- Entre na seção do caderno, volte ao topo e desça novamente. Com a redução de movimento ativada no sistema, confira se o caderno aparece aberto e o vídeo fica oculto.
- Use `Tab` e `Enter` para escolher um modo e um livro. Teste também a ordem inversa.
- Recarregue a página após a seleção e use voltar e avançar para conferir a URL e os destaques dos cartões.
